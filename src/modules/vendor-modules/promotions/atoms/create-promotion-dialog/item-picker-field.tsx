import { Badge } from "@/shared/components/ui";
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
} from "@/shared/components/ui/combobox";
import { useComboboxAnchor } from "@/shared/components/ui/combobox-anchor";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui";
import { ItemTypeChip } from "../promotions/promotion-badges";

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
  const anchor = useComboboxAnchor();
  const options = promotionItemOptions[itemType];
  const items = options.map((option) => ({
    value: option.code,
    label: option.name,
  }));

  return (
    <Controller
      control={control}
      name="itemIds"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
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
            <ComboboxChips ref={anchor} className="min-h-11 bg-white">
              <ComboboxValue>
                {(values: string[]) => (
                  <>
                    {values.map((code) => {
                      const option = options.find((item) => item.code === code);

                      return (
                        <ComboboxChip key={code}>
                          {option?.name ?? code}
                        </ComboboxChip>
                      );
                    })}
                    <ComboboxChipsInput
                      placeholder={
                        itemType === "room"
                          ? "اختر غرفة من غرف معرضك..."
                          : "اختر باقة من باقات معرضك..."
                      }
                    />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>

            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>لا توجد نتائج مطابقة</ComboboxEmpty>
              <ComboboxList>
                {(item: { value: string; label: string }) => {
                  const option = options.find(
                    (entry) => entry.code === item.value,
                  );

                  if (!option) return null;

                  return (
                    <ComboboxItem key={option.code} value={item.value}>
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
                    </ComboboxItem>
                  );
                }}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
};
