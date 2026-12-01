import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import type { TextareaHTMLAttributes } from "react";
import { Textarea } from "../ui/textarea";

export interface FormTextAreaProps<T extends FieldValues> extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "name" | "onchange" | "vlaue"
> {
  name: Path<T>;
  id: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
}

export default function FormTextArea<T>({
  id,
  name,
  label,
  required = false,
  disabled = false,
  ...props
}: FormTextAreaProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name });
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={fieldState.invalid} data-disabled={disabled}>
      <FieldLabel htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Textarea
        {...props}
        id={id}
        name={name}
        disabled={disabled}
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.invalid ? errorId : undefined}
        onChange={(e) => field.onChange(e)}
        onBlur={() => field.onBlur()}
        ref={(r) => field.ref(r)}
        value={(field.value as string) ?? ""}
      />
      {fieldState.invalid && (
        <FieldError id={errorId} errors={[fieldState.error]} />
      )}
    </Field>
  );
}
