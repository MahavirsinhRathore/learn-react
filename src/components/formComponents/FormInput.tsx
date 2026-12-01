import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import type { InputHTMLAttributes } from "react";

type FormInputType = "number" | "text";

export interface FormInputProps<T extends FieldValues> extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name" | "type"
> {
  type: FormInputType;
  id: string;
  name: Path<T>;
  label: string;
  isRequired?: boolean;
}

export function FormInput<T extends FieldValues>({
  type = "text",
  id,
  name,
  label,
  isRequired = false,
  ...props
}: FormInputProps<T>) {
  const { control } = useFormContext<T>();
  const { fieldState, field } = useController({ control, name });

  const errorId = `${id}-error`;

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>
        {label} {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Input
        {...props}
        id={id}
        type={type}
        name={name}
        required={isRequired}
        value={toDisplayValue(type, field.value, isRequired)}
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.invalid ? errorId : undefined}
        onChange={(e) =>
          field.onChange(toStoredValue(type, e.target.value, isRequired))
        }
        onBlur={() => field.onBlur()}
        ref={(r) => field.ref(r)}
      />
      {fieldState.invalid && (
        <FieldError id={errorId} errors={[fieldState.error]} />
      )}
    </Field>
  );
}

const toDisplayValue = (
  type: FormInputType,
  value: unknown,
  isRequired: boolean,
): string => {
  if (type == "text") return (value as string) ?? "";
  if (value == null) return "";
  if (isRequired && value === 0) return "";
  return String(value);
};

const toStoredValue = (
  type: FormInputType,
  value: string,
  isRequired: boolean,
): string | number | null => {
  if (type === "text") return value;
  if (value === "") return isRequired ? 0 : null;
  return Number(value);
};
