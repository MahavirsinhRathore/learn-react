import { Field, FieldError, FieldLabel } from "../ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import { useState } from "react";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Button } from "../ui/button";
import { format } from "date-fns";

interface IFormDatePickerProps_CN<T extends FieldValues> {
  id: string;
  name: Path<T>;
  placeHolder: string;
  label: string;
  isRequired?: boolean;
  dateFormat?: string;
}

export default function FormDatePicker_CN<T>({
  id,
  name,
  placeHolder,
  label,
  isRequired = false,
  dateFormat = "MM-dd-yyyy",
}: IFormDatePickerProps_CN<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ name, control });

  const [open, setOpen] = useState(false);

  const selected: Date | null = field.value
    ? new Date(field.value as string)
    : null;

  const isValidDate = selected && !isNaN(selected.getTime());
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>
        {label}
        {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={id}
          ref={(r) => field.ref(r)}
          render={
            <Button
              type="button"
              variant="outline"
              className="w-32 justify-between font-normal"
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
              aria-required={isRequired}
              aria-describedby={fieldState.invalid ? errorId : undefined}
            >
              {isValidDate ? format(selected, dateFormat) : placeHolder}
              <CalendarIcon data-icon="inline-end" />
            </Button>
          }
        />
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={isValidDate ? selected : undefined}
            defaultMonth={isValidDate ? selected : undefined}
            captionLayout="dropdown"
            onSelect={(date) => {
              field.onChange(date ?? null);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {fieldState.invalid && (
        <FieldError id={errorId} errors={[fieldState.error]} />
      )}
    </Field>
  );
}
