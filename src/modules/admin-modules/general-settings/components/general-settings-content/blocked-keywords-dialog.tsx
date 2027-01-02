import { useState } from "react";

import { Loader2, Plus, X } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";
import { Badge } from "@/shared/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";

interface BlockedKeywordsDialogProps {
  open: boolean;
  keywords: string[];
  onOpenChange: (open: boolean) => void;
  onSave: (keywords: string[]) => Promise<unknown>;
  isSaving: boolean;
}

export const BlockedKeywordsDialog = ({
  open,
  keywords,
  onOpenChange,
  onSave,
  isSaving,
}: BlockedKeywordsDialogProps) => {
  const [draft, setDraft] = useState<string[]>(keywords);
  const [newKeyword, setNewKeyword] = useState("");

  const isDirty =
    draft.length !== keywords.length ||
    draft.some((keyword, index) => keyword !== keywords[index]);

  const addKeyword = () => {
    const keyword = newKeyword.trim();
    if (!keyword || draft.includes(keyword)) return;
    setDraft((current) => [...current, keyword]);
    setNewKeyword("");
  };

  const save = async () => {
    try {
      await onSave(draft);
      onOpenChange(false);
    } catch {
      // Mutation shows the error toast; keep dialog open.
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>قائمة الكلمات المحظورة</DialogTitle>

          <DialogDescription>أضف أو احذف كلمة ثم احفظ</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-2">
          <Input
            value={newKeyword}
            onChange={(event) => setNewKeyword(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addKeyword();
              }
            }}
            placeholder="اكتب كلمة جديدة"
            aria-label="كلمة محظورة جديدة"
          />

          <BtnV2
            type="button"
            variant="outline"
            onClick={addKeyword}
            disabled={!newKeyword.trim()}
            className="shrink-0"
          >
            <Plus className="size-4" />
            إضافة
          </BtnV2>
        </div>

        {draft.length ? (
          <ul className="flex flex-wrap gap-2">
            {draft.map((keyword) => (
              <li key={keyword}>
                <Badge variant="secondary" className="gap-1.5">
                  {keyword}

                  <BtnV2
                    type="button"
                    variant="none"
                    onClick={() =>
                      setDraft((current) =>
                        current.filter((item) => item !== keyword),
                      )
                    }
                    aria-label={`حذف ${keyword}`}
                    className="text-text-secondary hover:text-destructive"
                  >
                    <X className="size-3.5" />
                  </BtnV2>
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-center text-sm text-text-secondary">
            لا يوجد حاليًا
          </p>
        )}

        <DialogFooter>
          <BtnV2
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            إلغاء
          </BtnV2>

          <BtnV2
            type="button"
            onClick={() => void save()}
            disabled={!isDirty || isSaving}
            className={!isDirty || isSaving ? "opacity-50" : "opacity-100"}
          >
            {isSaving ? <Loader2 className="size-4 animate-spin" /> : null}
            {isSaving ? "جاري حفظ التعديلات..." : "حفظ التعديلات"}
          </BtnV2>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
