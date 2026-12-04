import type { FieldValues, Path } from "react-hook-form";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "./ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { Input } from "./ui/input";
import FormTimeInput from "./formComponents/FormTimeInput";

export interface ICustomDatePickerProps<T extends FieldValues> {
  id: string;
  name: Path<T>;
  label: string;
  placeHolder?: string;
  dateFormat?: string;
  required?: boolean;
  disabled?: boolean;
}

export default function CustomDateTimePicker<T>({
  id,
  name,
  label,
  placeHolder = "DD-MM-YYYY",
  dateFormat = "dd-MM-yyyy",
  required = false,
  disabled = false,
}: ICustomDatePickerProps<T>) {
  const [displayDate, setDisplayDate] = useState<string>();
  const [date, setDate] = useState<Date | undefined>();
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [hour, setHour] = useState<number | undefined>();
  const hasTime = dateFormat.toLowerCase().includes("h");
  const is12HourFormat = dateFormat.toLowerCase().includes("a");

  const handleDateChange = (date: Date | undefined) => {
    setDate(date);
    console.log(date);
    setDisplayDate(date ? tryFormatDate(date, dateFormat) : placeHolder);
    setCalendarOpen(false);
  };

  return (
    <Field>
      <FieldLabel>
        {label} {required && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
        <PopoverTrigger
          render={
            <Button
              type="button"
              id={id}
              name={name}
              disabled={disabled}
              variant="outline"
              className="w-full justify-between font-normal text-muted-foreground"
            />
          }
        >
          <span>{displayDate ?? placeHolder}</span>
          <CalendarIcon className="size-4 opacity-70" />
        </PopoverTrigger>
        <PopoverContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => handleDateChange(d)}
            captionLayout="dropdown"
            autoFocus
          />
          <Field orientation="horizontal">
            <FieldLabel htmlFor="time-picker-optional">Time</FieldLabel>
            <FormTimeInput
              onChange={setHour}
              part="hour"
              value={hour}
              placeholder="00"
            />
            <Input
              type="text"
              inputMode="numeric"
              min={0}
              max={60}
              maxLength={2}
              step="1"
              defaultValue="00"
              className="w-12 rounded bg-transparent text-center text-sm tabular-nums outline-none focus:bg-accent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </Field>
        </PopoverContent>
      </Popover>
      <FieldDescription></FieldDescription>
    </Field>
  );
}

function tryFormatDate(date, dateFormat): string {
  try {
    return format(date, dateFormat);
  } catch (error) {
    console.error(error);
    return format(date, "dd-MM-yyyy");
  }
}
