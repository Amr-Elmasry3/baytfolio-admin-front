import { BtnV2 } from "@/shared/components/common";
import { Badge, Field, FieldError, FieldLabel } from "@/shared/components/ui";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/shared/components/ui/combobox";
import { ItemTypeChip } from "../promotions/promotion-badges";

import { useState } from "react";

import { Archive, Check, DoorOpen } from "lucide-react";

import { Controller, type Control } from "react-hook-form";

import { promotionItemOptions } from "../../data/promotions.data";

import type { CreatePromotionValues } from "../../schemas/create-promotion.schema";
import type { PromotionItemType } from "../../types/promotions.types";

interface ItemPickerFieldProps {
  control: Control<CreatePromotionValues>;
  itemType: PromotionItemType;
}

export const ItemPickerField = ({
  control,
  itemType,
}: ItemPickerFieldProps) => {
  const options = promotionItemOptions[itemType];
  const items = options.map((option) => ({
    value: option.code,
    label: option.name,
  }));
  const TriggerIcon = itemType === "room" ? DoorOpen : Archive;
  // The dialog is a Radix modal: it traps focus and blocks pointer events
  // outside its content, so the combobox popup must portal inside it.
  const [container, setContainer] = useState<HTMLElement | null>(null);

  return (
    <Controller
      control={control}
      name="itemIds"
      render={({ field, fieldState }) => {
        const selectedNames = field.value
          .map((code) => options.find((item) => item.code === code)?.name)
          .filter(Boolean);

        return (
          <Field
            data-invalid={fieldState.invalid}
            ref={(element: HTMLElement | null) => {
              const dialog = element?.closest<HTMLElement>(
                '[data-slot="dialog-content"]',
              );
              setContainer((previous) =>
                previous === (dialog ?? null) ? previous : (dialog ?? null),
              );
            }}
          >
            <FieldLabel>
              العنصر المراد ترويجه
              <span className="text-destructive">*</span>
            </FieldLabel>

            <Combobox
              multiple
              items={items}
              value={field.value}
              onValueChange={(value) => field.onChange(value)}
            >
              <ComboboxTrigger
                render={
                  <BtnV2
                    type="button"
                    variant="white"
                    aria-invalid={fieldState.invalid}
                    className="h-11 w-full justify-between px-3 font-normal"
                  />
                }
              >
                <span className="flex min-w-0 items-center gap-2">
                  <TriggerIcon className="size-4 shrink-0 text-text-secondary" />
                  <span
                    className={
                      selectedNames.length > 0
                        ? "truncate text-text-primary"
                        : "truncate text-text-secondary"
                    }
                  >
                    {selectedNames.length > 0
                      ? selectedNames.join("، ")
                      : itemType === "room"
                        ? "اختر غرفة من غرف معرضك..."
                        : "اختر باقة من باقات معرضك..."}
                  </span>
                </span>
              </ComboboxTrigger>

              <ComboboxContent container={container}>
                <ComboboxInput
                  showTrigger={false}
                  placeholder="ابحث باسم العنصر أو الكود..."
                />

                <ComboboxEmpty>لا توجد نتائج مطابقة</ComboboxEmpty>

                <ComboboxList>
                  {(item: { value: string; label: string }) => {
                    const option = options.find(
                      (entry) => entry.code === item.value,
                    );

                    if (!option) return null;

                    const selected = field.value.includes(option.code);

                    return (
                      <ComboboxItem
                        key={option.code}
                        value={item.value}
                        className={`gap-3 px-3 py-2 ring-1 [&>span:last-child]:hidden ${
                          selected
                            ? "bg-background ring-border"
                            : "bg-white ring-border/60"
                        }`}
                      >
                        <img
                          src={option.image}
                          alt={option.name}
                          className="size-10 shrink-0 rounded-lg object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="truncate font-medium text-text-primary">
                              {option.name}
                            </span>
                            <ItemTypeChip itemType={itemType} />
                          </span>
                          <span className="block text-xs text-text-secondary">
                            {option.code}
                          </span>
                        </span>
                        <Badge className="gap-1.5 bg-success/10 text-success">
                          <span className="size-1.5 rounded-full bg-success" />
                          منشورة
                        </Badge>
                        {selected ? (
                          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-success">
                            <Check className="size-4" />
                            تم الاختيار
                          </span>
                        ) : (
                          <span className="shrink-0 text-xs font-semibold text-text-secondary">
                            اختيار
                          </span>
                        )}
                      </ComboboxItem>
                    );
                  }}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>

            <FieldError errors={[fieldState.error]} />
          </Field>
        );
      }}
    />
  );
};
