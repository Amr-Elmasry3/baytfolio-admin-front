import * as React from "react";

import { BtnV2 } from "@/shared/components/common";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";
import { CategoriesAndTagsFormFields } from "../atoms/categories-and-tags-form/categories-and-tags-form-fields";

import { PlusCircle, Save } from "lucide-react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  categoriesAndTagsSchema,
  type CategoriesAndTagsFormValues,
} from "../schemas/categories-and-tags.schema";

import { useQueryStates } from "nuqs";
import { cateAndTagsParams } from "../utils/categories-and-tags-params";

import { cateAndTagsCopy } from "../constants/categories-and-tags-form";

import { useCateAndTagsMutations } from "../hooks/use-categories-and-tags";

import type { CateAndTagsItem } from "../types/categories-and-tags.types";

interface CategoriesAndTagsFormDialogContentProps {
  item?: CateAndTagsItem;
  onSave?: (item: CateAndTagsItem) => void;
  onClose: () => void;
}

export const CategoriesAndTagsFormDialogContent = ({
  item,
  onSave,
  onClose,
}: CategoriesAndTagsFormDialogContentProps) => {
  const [{ type }] = useQueryStates(cateAndTagsParams);
  const copy = cateAndTagsCopy[type];
  const formId = React.useId().replace(/:/g, "");

  const { save } = useCateAndTagsMutations(type);

  const form = useForm<CategoriesAndTagsFormValues>({
    resolver: zodResolver(categoriesAndTagsSchema),
    defaultValues: {
      image: item?.image ?? "",
      nameAr: item?.nameAr ?? "",
      nameEn: item?.nameEn ?? "",
      order: String(item?.order ?? ""),
      status: item?.status ?? "نشط",
    },
  });

  const onSubmit = (values: CategoriesAndTagsFormValues) => {
    save.mutate(
      {
        item,
        values: {
          nameAr: values.nameAr,
          nameEn: values.nameEn,
          order: Number(values.order),
          status: values.status,
          imageFile: values.imageFile ?? null,
        },
      },
      {
        onSuccess: () => {
          onSave?.(item as CateAndTagsItem);
          onClose();
        },
      },
    );
  };

  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{item ? copy.editTitle : copy.addTitle}</DialogTitle>

        <DialogDescription>{copy.description}</DialogDescription>
      </DialogHeader>

      <form
        id={formId}
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid gap-4"
      >
        <CategoriesAndTagsFormFields
          control={form.control}
          setValue={form.setValue}
          formId={formId}
          nameLabel={copy.nameLabel}
          namePlaceholder={copy.namePlaceholder}
          nameEnPlaceholder={copy.nameEnPlaceholder}
          imageChangeDisabled={type === "tags" && Boolean(item)}
        />

        <DialogFooter>
          <BtnV2 type="button" variant="white" onClick={onClose}>
            إلغاء
          </BtnV2>

          <BtnV2 type="submit" form={formId} disabled={save.isPending}>
            {item ? (
              <>
                <Save />
                حفظ التعديلات
              </>
            ) : (
              <>
                <PlusCircle />
                {copy.saveLabel}
              </>
            )}
          </BtnV2>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};
