import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/shared/components/ui/input-group";

interface SettingsNumberFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  suffix: string;
  boxed?: boolean;
}

export const SettingsNumberField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  suffix,
  boxed = false,
}: SettingsNumberFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={boxed ? "rounded-lg bg-light-sand/30 p-4" : undefined}>
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className="text-sm font-semibold">
              {label}
            </FieldLabel>

            {boxed && helper && (
              <p className="text-xs leading-5 text-text-muted">{helper}</p>
            )}

            <InputGroup className="h-11 bg-white">
              <InputGroupInput
                {...field}
                id={field.name}
                type="number"
                dir="ltr"
                value={Number.isNaN(field.value) ? "" : (field.value ?? "")}
                onChange={(event) => field.onChange(event.target.valueAsNumber)}
                aria-invalid={fieldState.invalid}
                className="h-full text-left font-semibold"
              />

              <InputGroupAddon align="inline-end">
                <InputGroupText className="text-xs text-text-muted">
                  {suffix}
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>

            {!boxed && helper && (
              <p className="text-xs leading-5 text-text-muted">{helper}</p>
            )}

            <FieldError errors={[fieldState.error]} />
          </Field>
        </div>
      )}
    />
  );
};
