import { Badge } from "@/shared/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

interface BlockedKeywordsDialogProps {
  open: boolean;
  keywords: string[];
  onOpenChange: (open: boolean) => void;
}

export const BlockedKeywordsDialog = ({
  open,
  keywords,
  onOpenChange,
}: BlockedKeywordsDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>قائمة الكلمات المحظورة</DialogTitle>

        <DialogDescription>تعديل القائمة غير متاح حاليًا</DialogDescription>
      </DialogHeader>

      {keywords.length ? (
        <ul className="flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <li key={keyword}>
              <Badge variant="secondary">{keyword}</Badge>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-6 text-center text-sm text-text-secondary">
          لا يوجد حاليًا
        </p>
      )}
    </DialogContent>
  </Dialog>
);
