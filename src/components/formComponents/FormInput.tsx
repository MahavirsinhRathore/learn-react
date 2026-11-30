import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

type NumberInputProps = {
  type: "number";
  steps?: string;
  min?: number;
  max?: number;
};

export interface TextInputProps {
  type: "text";
}

export type FormInputProps<T extends FieldValues> = (
  | TextInputProps
  | NumberInputProps
) & {
  type: string;
  id: string;
  name: Path<T>;
  label: string;
  placeholder: string;
  isRequired?: boolean;
};

export function FormInput<T extends FieldValues>({
  type,
  id,
  name,
  label,
  placeholder,
  isRequired = false,
}: FormInputProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ name, control });
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>
        {label} {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.invalid ? errorId : undefined}
        onChange={field.onChange}
        onBlur={() => field.onBlur()}
        ref={(r) => field.ref(r)}
        min={min}
        step={steps}
      />
      {fieldState.invalid && (
        <FieldError id={errorId} errors={[fieldState.error]} />
      )}
    </Field>
  );
}
