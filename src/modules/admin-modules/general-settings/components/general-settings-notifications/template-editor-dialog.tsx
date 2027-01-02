import { useState } from "react";

import { Editor } from "@tinymce/tinymce-react";

import { BtnV2 } from "@/shared/components/common";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import {
  TINYMCE_API_KEY,
  TINYMCE_UPLOADCARE_PUBLIC_KEY,
} from "../../constants/tinymce.constants";
import { useTinyMceAiTokenProvider } from "../../hooks/use-tinymce-ai-token-provider";

interface TemplateEditorDialogProps {
  open: boolean;
  initialContent: string;
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (content: string) => Promise<void>;
}

export const TemplateEditorDialog = ({
  open,
  initialContent,
  isSaving,
  onOpenChange,
  onSave,
}: TemplateEditorDialogProps) => {
  const copy = notificationsCopy.templates;

  const handleSave = async (content: string) => {
    await onSave(content);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{copy.editorTitle}</DialogTitle>

          <DialogDescription>{copy.editorDescription}</DialogDescription>
        </DialogHeader>

        {open ? (
          <TemplateEditorForm
            initialContent={initialContent}
            isSaving={isSaving}
            onCancel={() => onOpenChange(false)}
            onSave={handleSave}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

interface TemplateEditorFormProps {
  initialContent: string;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (content: string) => Promise<void>;
}

const TemplateEditorForm = ({
  initialContent,
  isSaving,
  onCancel,
  onSave,
}: TemplateEditorFormProps) => {
  const copy = notificationsCopy.templates;
  const tokenProvider = useTinyMceAiTokenProvider();
  const [draft, setDraft] = useState(initialContent);

  return (
    <>
      <Editor
        apiKey={TINYMCE_API_KEY}
        init={{
          plugins:
            "anchor autolink charmap codesample emoticons link lists media searchreplace table visualblocks wordcount checklist mediaembed casechange formatpainter pageembed a11ychecker tinymcespellchecker permanentpen powerpaste advtable advcode advtemplate tinymceai uploadcare mentions tinycomments tableofcontents footnotes mergetags autocorrect typography inlinecss markdown importword exportword exportpdf".split(
              " ",
            ),
          toolbar:
            "undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
          tinycomments_mode: "embedded",
          tinycomments_author: "Author name",
          mergetags_list: [
            { value: "First.Name", title: "First Name" },
            { value: "Email", title: "Email" },
          ],
          tinymceai_token_provider: tokenProvider,
          uploadcare_public_key: TINYMCE_UPLOADCARE_PUBLIC_KEY,
        }}
        initialValue={initialContent}
        onEditorChange={(content) => setDraft(content)}
      />

      <DialogFooter>
        <BtnV2 type="button" variant="white" onClick={onCancel}>
          {copy.editorCancel}
        </BtnV2>

        <BtnV2
          type="button"
          disabled={isSaving || draft === initialContent}
          className={draft === initialContent ? "opacity-50" : "opacity-100"}
          onClick={() => void onSave(draft)}
        >
          {isSaving ? <Loader2 className="size-4 animate-spin" /> : null}
          {isSaving ? "جاري حفظ التعديلات..." : copy.saveTemplate}
        </BtnV2>
      </DialogFooter>
    </>
  );
};
