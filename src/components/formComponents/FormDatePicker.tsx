import { Controller, useFormContext } from "react-hook-form";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatWithPattern, parsePattern } from "@/lib/format-date";
import { useMemo, useState } from "react";
import FormTimeInput from "./FormTimePicker";

export interface FormDateTimePickerProps {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
  dateFormat?: string;
  description?: string;
}

export default function FormDateTimePicker({
  id,
  name,
  label,
  required,
  disabled,
  dateFormat = "DD/MM/YYYY hh:mm:ss A z",
  description,
}: FormDateTimePickerProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const parsed = useMemo(() => parsePattern(dateFormat), [dateFormat]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const value: Date | null = field.value ?? null;

        const handleSelectDay = (day: Date | undefined) => {
          if (!day) return;
          const base = value ?? new Date();
          const next = new Date(day);
          next.setHours(
            base.getHours(),
            base.getMinutes(),
            base.getSeconds(),
            0,
          );
          field.onChange(next);
        };

        return (
          <Field data-invalid={fieldState.invalid} data-disabled={disabled}>
            <FieldLabel htmlFor={id}>
              {label}
              {required && <span className="text-red-500">*</span>}
            </FieldLabel>

            <Popover
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                if (!next) field.onBlur(); // mark as touched on close
              }}
            >
              <PopoverTrigger
                ref={field.ref}
                id={id}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full justify-between font-normal",
                      !value && "text-muted-foreground",
                    )}
                  />
                }
              >
                <span>
                  {value ? formatWithPattern(value, dateFormat) : "Select date"}
                </span>
                <CalendarIcon className="size-4 opacity-70" />
              </PopoverTrigger>

              <PopoverContent
                className="w-auto p-0"
                align="start"
                side="bottom"
              >
                <Calendar
                  mode="single"
                  selected={value ?? undefined}
                  onSelect={handleSelectDay}
                  defaultMonth={value ?? undefined}
                  fixedWeeks
                  autoFocus
                />

                {parsed.hasTime && (
                  <div className="flex items-center justify-between gap-3 border-t p-3">
                    <span className="text-sm font-medium">Time</span>
                    <FormTimeInput
                      value={value}
                      onChange={field.onChange}
                      parsed={parsed}
                      disabled={disabled}
                    />
                  </div>
                )}
              </PopoverContent>
            </Popover>

            {description && <FieldDescription>{description}</FieldDescription>}
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        );
      }}
    />
  );
}
