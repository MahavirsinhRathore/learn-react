import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Checkbox } from "../ui/checkbox";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
  FieldDescription,
  FieldContent,
} from "../ui/field";
import type { ComponentProps } from "react";

export interface IFormCheckboxProps<T extends FieldValues> extends Omit<
  ComponentProps<typeof Checkbox>,
  "name"
> {
  id: string;
  name: Path<T>;
  label: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
}

export default function FormCheckbox<T>({
  id,
  name,
  label,
  description = null,
  required = false,
  disabled = false,
  ...rest
}: IFormCheckboxProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name });
  const errorId = `${id}-error`;
  return (
    <FieldGroup>
      <Field
        orientation="horizontal"
        data-invalid={fieldState.invalid}
        data-disabled={disabled}
      >
        <Checkbox
          {...rest}
          id={id}
          name={name}
          aria-invalid={fieldState.invalid}
          aria-describedby={fieldState.invalid ? errorId : undefined}
          required={required}
          disabled={disabled}
          checked={field.value === true}
          onCheckedChange={(checked) => field.onChange(checked == true)}
          onBlur={() => field.onBlur()}
          ref={(r) => field.ref(r)}
        />
        <FieldContent>
          <FieldLabel htmlFor={id}>
            {label} {required && <span className="text-destructive">*</span>}
          </FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}
          {fieldState.invalid && (
            <FieldError id={errorId} errors={[fieldState.error]} />
          )}
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
