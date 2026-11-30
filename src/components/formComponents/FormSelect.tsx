import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Field, FieldError, FieldLabel } from "../ui/field";
import type { DropDownModel } from "../RHF/RHF.types";

export interface FormSelectProps<T extends FieldValues> {
  id: string;
  name: Path<T>;
  label: string;
  options: DropDownModel[];
  defaultOption: DropDownModel;
  isLoading: boolean;
  isRequired: boolean;
}

export function FormSelect<T extends FieldValues>({
  id,
  name,
  label,
  options,
  defaultOption,
  isLoading,
  isRequired,
}: FormSelectProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ name, control });
  const items = [defaultOption, ...options];

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>
        {label} {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Select
        id={id}
        name={name}
        items={items}
        value={
          isLoading
            ? null
            : String(
                !field.value || field.value === 0
                  ? defaultOption.value
                  : field.value,
              )
        }
        onValueChange={(v) =>
          field.onChange(
            Number.isNaN(v) || v === defaultOption.value
              ? isRequired
                ? 0
                : null
              : Number(v),
          )
        }
        disabled={isLoading}
      >
        <SelectTrigger
          ref={(e) => field.ref(e)}
          onBlur={() => field.onBlur()}
          aria-invalid={fieldState.invalid}
        >
          <SelectValue
            placeholder={isLoading ? "Loading..." : defaultOption.label}
          />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
