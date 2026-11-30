import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "../ui/combobox";
import { Field, FieldError, FieldLabel } from "../ui/field";

export interface IFormComboboxProps<T extends FieldValues> {
  name: Path<T>;
  id: string;
  isRequired: boolean;
  label: string;
  options: { label: string; value: string }[];
  placeHolder: string;
  isLoading: boolean;
  emptyText: string;
}

export function FormCombobox<T extends FieldValues>({
  id,
  name,
  isRequired,
  label,
  options,
  placeHolder,
  isLoading,
  emptyText,
}: IFormComboboxProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ name, control });

  const selected = ((field.value ?? []) as number[]).map(String);

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>
        {label} {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Combobox
        items={options}
        multiple
        value={selected}
        onValueChange={(val: string[]) => field.onChange(val.map(Number))}
        disabled={isLoading}
      >
        <ComboboxChips>
          <ComboboxValue>
            {options
              .filter((c) => selected.includes(c.value))
              .map((item) => (
                <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
              ))}
          </ComboboxValue>
          <ComboboxChipsInput
            id={id}
            name={name}
            onBlur={() => field.onBlur()}
            ref={(e) => field.ref(e)}
            aria-invalid={fieldState.invalid}
            placeholder={isLoading ? "Loading..." : placeHolder}
          />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>{emptyText}</ComboboxEmpty>
          <ComboboxList>
            {(caseType) => (
              <ComboboxItem key={caseType.value} value={caseType.value}>
                {caseType.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
