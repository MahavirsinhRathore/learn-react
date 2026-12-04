import { useState, type ComponentProps } from "react";
import { Input } from "../ui/input";

const MAX = { hour: 23, minute: 59, second: 59 } as const;
export type TimePart = keyof typeof MAX;

type TimeInputProps = Omit<
  ComponentProps<"input">,
  "value" | "onChange" | "type"
> & {
  part: TimePart;
  value: number | null;
  onChange: (value: number | null) => void;
};

export default function FormTimeInput({
  part,
  value = 0,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  ...inputProps
}: TimeInputProps) {
  const [focused, setFocused] = useState(false);
  const max = MAX[part];

  const display = !value
    ? ""
    : focused
      ? String(value)
      : String(value).padStart(2, "0");

  return (
    <Input
      {...inputProps}
      type="text"
      inputMode="numeric"
      maxLength={2}
      value={display}
      className="w-12 rounded bg-transparent text-center text-sm tabular-nums outline-none focus:bg-accent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "");
        onChange(digits === "" ? null : Math.min(Number(digits), max));
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const step = e.key === "ArrowUp" ? 1 : -1;
        const next =
          value === null
            ? step === 1
              ? 0
              : max
            : (value + step + max + 1) % (max + 1);
        onChange(next);
      }}
    />
  );
}
