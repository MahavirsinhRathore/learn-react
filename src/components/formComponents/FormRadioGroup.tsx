import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  FieldSet,
  FieldLegend,
  FieldDescription,
  Field,
  FieldLabel,
  FieldContent,
} from "../ui/field";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import type { ComponentProps } from "react";

export interface IRadioGroupItem {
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
  items: IRadioGroupItem[];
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
    <FieldSet>
      <FieldLegend variant="label">{label}</FieldLegend>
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
            <RadioGroupItemDefault item={item} invalid={fieldState.invalid} />
          ) : (
            <RadioGroupItemCard item={item} invalid={true} />
          ),
        )}
      </RadioGroup>
    </FieldSet>
  );
}

function RadioGroupItemCard({
  item,
  invalid,
}: {
  item: IRadioGroupItem;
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
  item: IRadioGroupItem;
  invalid: boolean;
}) {
  return (
    <Field
      key={item.id}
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
