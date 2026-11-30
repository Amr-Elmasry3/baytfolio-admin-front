import { useEffect, useRef } from "react";
import tinymce from "tinymce/tinymce";
import "tinymce/icons/default";
import "tinymce/themes/silver";
import "tinymce/models/dom";
import "tinymce/plugins/advlist";
import "tinymce/plugins/anchor";
import "tinymce/plugins/autolink";
import "tinymce/plugins/charmap";
import "tinymce/plugins/code";
import "tinymce/plugins/directionality";
import "tinymce/plugins/fullscreen";
import "tinymce/plugins/image";
import "tinymce/plugins/insertdatetime";
import "tinymce/plugins/link";
import "tinymce/plugins/lists";
import "tinymce/plugins/media";
import "tinymce/plugins/preview";
import "tinymce/plugins/searchreplace";
import "tinymce/plugins/table";
import "tinymce/plugins/visualblocks";
import "tinymce/plugins/wordcount";
import "tinymce/skins/ui/oxide/skin.min.css";

import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";

import type { Editor as TinyMCEEditor } from "tinymce";

interface TemplateEditorDialogProps {
  open: boolean;
  initialContent: string;
  onOpenChange: (open: boolean) => void;
  onSave: (content: string) => void;
}

export const TemplateEditorDialog = ({
  open,
  initialContent,
  onOpenChange,
  onSave,
}: TemplateEditorDialogProps) => {
  const copy = notificationsCopy.templates;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const editorRef = useRef<TinyMCEEditor | null>(null);

  useEffect(() => {
    if (!open || !textareaRef.current) return;

    void tinymce.init({
      target: textareaRef.current,
      license_key: "gpl",
      height: 460,
      menubar: false,
      directionality: "rtl",
      skin: false,
      content_css: false,
      promotion: false,
      branding: false,
      plugins:
        "advlist autolink lists link image charmap preview anchor searchreplace visualblocks code fullscreen insertdatetime media table wordcount directionality",
      toolbar:
        "undo redo | blocks | bold italic underline strikethrough | alignright aligncenter alignleft alignjustify | bullist numlist outdent indent | link image table | ltr rtl | removeformat | preview fullscreen code",
      content_style:
        "body { font-family: inherit; font-size: 14px; line-height: 1.8; direction: rtl; }",
      setup: (editor) => {
        editorRef.current = editor;
        editor.on("init", () => {
          editor.setContent(initialContent);
        });
      },
    });

    return () => {
      editorRef.current?.destroy();
      editorRef.current = null;
    };
  }, [open, initialContent]);

  const handleSave = () => {
    onSave(editorRef.current?.getContent() ?? initialContent);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{copy.editorTitle}</DialogTitle>
          <DialogDescription>{copy.editorDescription}</DialogDescription>
        </DialogHeader>

        <textarea ref={textareaRef} className="hidden" />

        <DialogFooter>
          <BtnV2
            type="button"
            variant="white"
            onClick={() => onOpenChange(false)}
          >
            {copy.editorCancel}
          </BtnV2>

          <BtnV2 type="button" onClick={handleSave}>
            {copy.editorSave}
          </BtnV2>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
