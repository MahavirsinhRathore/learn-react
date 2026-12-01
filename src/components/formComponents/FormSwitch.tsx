import { type ComponentProps } from "react";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Switch } from "../ui/switch";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../ui/field";

export interface IFormSwitchProps<T extends FieldValues> extends Omit<
  ComponentProps<typeof Switch>,
  "name" | "size"
> {
  name: Path<T>;
  id: string;
  label: string;
  description?: string;
  requried?: boolean;
  disabled?: boolean;
  size?: "small" | "default";
}

export default function FormSwitch<T>({
  name,
  id,
  label,
  description = null,
  required = false,
  disabled = false,
  size = "default",
  ...rest
}: IFormSwitchProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name });
  const errorId = `${id}-error`;
  return (
    <Field
      orientation="horizontal"
      data-invalid={fieldState.invalid}
      data-disabled={disabled}
    >
      <FieldContent>
        <FieldLabel htmlFor={id}>
          {label} {required && <span className="text-destructive">*</span>}
        </FieldLabel>
        {description && <FieldDescription>{description}</FieldDescription>}
        {fieldState.invalid && (
          <FieldError id={errorId} errors={[fieldState.error]} />
        )}
      </FieldContent>
      <Switch
        {...rest}
        id={id}
        name={name}
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.invalid ? errorId : undefined}
        disabled={disabled}
        checked={field.value === true}
        value={field.value === true ? "on" : "off"}
        ref={(r) => field.ref(r)}
        onBlur={() => field.onBlur()}
        onCheckedChange={(checked) => field.onChange(checked)}
        size={size == "small" ? "sm" : "default"}
      />
    </Field>
  );
}

export function FormSwitchCard<T>({ id, ...props }: IFormSwitchProps<T>) {
  return (
    <FieldLabel htmlFor={id}>
      <FormSwitch id={id} {...props} />
    </FieldLabel>
  );
}
