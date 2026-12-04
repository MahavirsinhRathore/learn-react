import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { FieldDescription, Field, FieldLabel, FieldContent } from "../ui/field";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import type { ComponentProps } from "react";

export interface IRadioGroupOption {
  id: string;
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

interface IFormRadioGroupProps<T extends FieldValues> extends Omit<
  ComponentProps<typeof RadioGroup>,
  "name"
> {
  id: string;
  name: Path<T>;
  label: string;
  items: IRadioGroupOption[];
  itemStyle?: "default" | "card";
  description?: string;
}

export default function FormRadioGroup<T>({
  id,
  name,
  label,
  items,
  itemStyle = "default",
  description = null,
  ...rest
}: IFormRadioGroupProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ name, control });

  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <RadioGroup
        {...rest}
        id={id}
        name={name}
        aria-label={label}
        defaultValue={field.value}
        value={field.value}
        onChange={(c) => field.onChange(c)}
        onBlur={() => field.onBlur()}
        ref={(r) => field.ref(r)}
      >
        {items.map((item) =>
          itemStyle === "default" ? (
            <RadioGroupItemDefault
              key={item.id}
              item={item}
              invalid={fieldState.invalid}
            />
          ) : (
            <RadioGroupItemCard key={item.id} item={item} invalid={true} />
          ),
        )}
      </RadioGroup>
    </Field>
  );
}

function RadioGroupItemCard({
  item,
  invalid,
}: {
  item: IRadioGroupOption;
  invalid: boolean;
}) {
  return (
    <FieldLabel htmlFor={item.id} aria-invalid={invalid}>
      <RadioGroupItemDefault invalid={invalid} item={item} />
    </FieldLabel>
  );
}

function RadioGroupItemDefault({
  item,
  invalid,
}: {
  item: IRadioGroupOption;
  invalid: boolean;
}) {
  return (
    <Field
      orientation="horizontal"
      data-invalid={invalid}
      data-disabled={item.disabled}
    >
      <RadioGroupItem
        value={item.value}
        id={item.id}
        disabled={item.disabled}
        aria-invalid={invalid}
      />
      <FieldContent>
        <FieldLabel htmlFor={item.id} className="font-normal">
          {item.label}
        </FieldLabel>
        {item.description && (
          <FieldDescription>{item.description}</FieldDescription>
        )}
      </FieldContent>
    </Field>
  );
}
