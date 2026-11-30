import type { ReactNode } from "react";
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
} from "@/shared/components/ui/input-group";

interface SettingsTextFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  type?: string;
  dir?: "ltr" | "rtl";
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  readOnly?: boolean;
}

export const SettingsTextField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  type = "text",
  dir,
  startAddon,
  endAddon,
  readOnly = false,
}: SettingsTextFieldProps<TFieldValues>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name} className="text-sm font-semibold">
            {label}
          </FieldLabel>

          <InputGroup className="h-11">
            {startAddon && (
              <InputGroupAddon align="inline-start">
                {startAddon}
              </InputGroupAddon>
            )}

            <InputGroupInput
              {...field}
              id={field.name}
              type={type}
              dir={dir}
              readOnly={readOnly}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              className="h-full"
            />

            {endAddon && (
              <InputGroupAddon align="inline-end">{endAddon}</InputGroupAddon>
            )}
          </InputGroup>

          {helper && (
            <p className="text-xs leading-5 text-text-muted">{helper}</p>
          )}

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
