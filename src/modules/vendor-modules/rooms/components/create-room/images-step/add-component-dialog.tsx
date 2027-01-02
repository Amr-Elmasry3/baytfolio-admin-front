import { useState, type ReactNode } from "react";
import { BtnV2, Textarea } from "@/shared/components/common";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from "@/shared/components/ui";
import {
  ComponentProperties,
  type PropertyRow,
} from "../../../atoms/create-room/component-properties";
import type { RoomComponentItem } from "../../../types/rooms.types";
import { Box, Check, Minus, Plus } from "lucide-react";
interface AddComponentDialogProps {
  children: ReactNode;
  onAdd: (component: RoomComponentItem) => void;
}
export const AddComponentDialog = ({
  children,
  onAdd,
}: AddComponentDialogProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");
  const [rows, setRows] = useState<PropertyRow[]>([]);
  const save = () => {
    if (!name.trim()) return;
    const rawAttributes = rows.filter(
      (row) => row.name.trim() && row.value.trim(),
    );
    onAdd({
      id: `local-${Date.now()}`,
      name: name.trim(),
      quantity,
      description: description.trim(),
      attributes: rawAttributes.map((row) =>
        `${row.name}: ${row.value} ${row.unit}`.trim(),
      ),
      rawAttributes,
    });
    setName("");
    setQuantity(1);
    setDescription("");
    setRows([]);
    setOpen(false);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-navy text-primary-foreground">
              <Box className="size-5" />
            </span>
            <div>
              <DialogTitle>إضافة مكوّن جديد للغرفة</DialogTitle>
              <DialogDescription>
                أدخل مواصفات القطعة لإضافتها لتجهيز الغرفة
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="space-y-5">
          <Field>
            <FieldLabel htmlFor="component-name">
              اسم القطعة
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="component-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: سرير King Size، كومودينو جانبي، تسريحة..."
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel>
                الكمية
                <span className="text-destructive">*</span>
              </FieldLabel>
              <div className="flex h-11 items-center justify-between rounded-xl border border-border bg-background px-2">
                <BtnV2
                  type="button"
                  variant="none"
                  aria-label="زيادة الكمية"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="size-8! rounded-lg hover:bg-white"
                >
                  <Plus className="size-4" />
                </BtnV2>
                <span className="font-bold text-text-primary">{quantity}</span>
                <BtnV2
                  type="button"
                  variant="none"
                  aria-label="تقليل الكمية"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="size-8! rounded-lg hover:bg-white"
                >
                  <Minus className="size-4" />
                </BtnV2>
              </div>
            </Field>
          </div>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="component-description">وصف مختصر</FieldLabel>
              <span className="text-[11px] text-text-secondary">اختياري</span>
            </div>
            <Textarea
              id="component-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف اختياري للمواصفات أو خامات القطعة..."
              className="min-h-20"
            />
          </Field>
          <ComponentProperties rows={rows} onChange={setRows} />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <BtnV2 type="button" variant="white">
              إلغاء
            </BtnV2>
          </DialogClose>
          <BtnV2 type="button" onClick={save} disabled={!name.trim()}>
            <Check className="size-4" />
            حفظ المكوّن
          </BtnV2>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
