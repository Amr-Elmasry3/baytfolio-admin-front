import { z } from "zod";

export const permissionsFormSchema = z.object({
  permissions: z.array(z.string()),
});

export type PermissionsFormInput = z.input<typeof permissionsFormSchema>;
export type PermissionsFormValues = z.output<typeof permissionsFormSchema>;
