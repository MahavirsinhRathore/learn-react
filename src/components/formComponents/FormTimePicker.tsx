import type { ParsedPattern } from "@/lib/format-date";
import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";

interface SegmentProps {
  label: string;
  value: number;
  min: number;
  max: number;
  disabled?: boolean;
  onCommit: (n: number) => void;
}

function Segment({ label, value, min, max, disabled, onCommit }: SegmentProps) {
  const [text, setText] = useState(String(value).padStart(2, "0"));

  // Keep in sync when the date changes from outside
  useEffect(() => {
    setText(String(value).padStart(2, "0"));
  }, [value]);

  const commit = () => {
    const n = parseInt(text, 10);
    if (Number.isNaN(n)) {
      setText(String(value).padStart(2, "0"));
      return;
    }
    const clamped = Math.min(max, Math.max(min, n));
    setText(String(clamped).padStart(2, "0"));
    onCommit(clamped);
  };

  return (
    <input
      aria-label={label}
      inputMode="numeric"
      maxLength={2}
      disabled={disabled}
      value={text}
      onChange={(e) => setText(e.target.value.replace(/\D/g, ""))}
      onFocus={(e) => e.target.select()}
      onBlur={commit}
      onKeyDown={(e) => e.key === "Enter" && commit()}
      className="w-8 rounded bg-transparent text-center text-sm tabular-nums outline-none focus:bg-accent"
    />
  );
}

interface FormTimeInputProps {
  value: Date | null;
  onChange: (date: Date) => void;
  parsed: ParsedPattern;
  disabled?: boolean;
}

export default function FormTimeInput({
  value,
  onChange,
  parsed,
  disabled,
}: FormTimeInputProps) {
  const base = value ?? new Date();
  const hours = base.getHours();
  const isPM = hours >= 12;
  const { is12Hour, hasMinutes, hasSeconds } = parsed;

  const update = (fn: (d: Date) => void) => {
    const d = new Date(base);
    fn(d);
    onChange(d);
  };

  const setHour = (n: number) =>
    update((d) => d.setHours(is12Hour ? (n % 12) + (isPM ? 12 : 0) : n));

  const setMeridiem = (pm: boolean) =>
    update((d) => d.setHours((d.getHours() % 12) + (pm ? 12 : 0)));

  return (
    <div className="flex items-center gap-1 rounded-md bg-muted px-2 py-1.5">
      <Segment
        label="Hours"
        value={is12Hour ? hours % 12 || 12 : hours}
        min={is12Hour ? 1 : 0}
        max={is12Hour ? 12 : 23}
        disabled={disabled}
        onCommit={setHour}
      />
      {hasMinutes && (
        <>
          <span className="text-muted-foreground">:</span>
          <Segment
            label="Minutes"
            value={base.getMinutes()}
            min={0}
            max={59}
            disabled={disabled}
            onCommit={(n) => update((d) => d.setMinutes(n))}
          />
        </>
      )}
      {hasSeconds && (
        <>
          <span className="text-muted-foreground">:</span>
          <Segment
            label="Seconds"
            value={base.getSeconds()}
            min={0}
            max={59}
            disabled={disabled}
            onCommit={(n) => update((d) => d.setSeconds(n))}
          />
        </>
      )}
      {is12Hour && (
        <ToggleGroup
          variant="outline"
          size="sm"
          className="ml-2"
          value={[isPM ? "PM" : "AM"]}
          onValueChange={(v) => v[0] && setMeridiem(v[0] === "PM")}
        >
          <ToggleGroupItem value="AM">AM</ToggleGroupItem>
          <ToggleGroupItem value="PM">PM</ToggleGroupItem>
        </ToggleGroup>
      )}
    </div>
  );
}
