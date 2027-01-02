import { Input } from "@/shared/components/ui";

interface DateFilterInputProps {
  value?: string;
  onChange?: (value: string) => void;
}

export const DateFilterInput = ({ value, onChange }: DateFilterInputProps) => {
  return (
    <Input
      type="date"
      aria-label="تاريخ السجل"
      value={value ?? ""}
      onChange={(event) => onChange?.(event.target.value)}
      className="h-11 shadow-none bg-background"
    />
  );
};
