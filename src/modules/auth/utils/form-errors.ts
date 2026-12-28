import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

import { parseApiError } from "@/shared/api/api-error";

// Maps backend 422 field errors onto form fields (renaming via
// fieldMap, e.g. login -> email, otp -> code). Returns the message to
// show in a form alert, or null when every error landed on a field.
export const applyApiErrors = <TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  error: unknown,
  fieldMap: Record<string, string> = {},
): string | null => {
  const parsed = parseApiError(error);
  const knownFields = new Set(Object.keys(form.getValues()));
  let unmapped = false;

  for (const [field, message] of Object.entries(parsed.fieldErrors)) {
    const target = fieldMap[field] ?? field;
    if (knownFields.has(target)) {
      form.setError(target as FieldPath<TFieldValues>, { message });
    } else {
      unmapped = true;
    }
  }

  if (Object.keys(parsed.fieldErrors).length === 0 || unmapped) {
    return parsed.message;
  }
  return null;
};
