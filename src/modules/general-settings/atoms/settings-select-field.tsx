import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";

import type { SelectOption } from "../types/general-settings.types";

interface SettingsSelectFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  helper?: string;
  options: SelectOption[];
  boxed?: boolean;
}

export const SettingsSelectField = <TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helper,
  options,
  boxed = false,
}: SettingsSelectFieldProps<TFieldValues>) => {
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

            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id={field.name} className="h-11 w-full bg-white">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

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
