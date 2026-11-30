import { Editor } from "@tinymce/tinymce-react";

interface TemplateEditorProps {
  initialValue: string;
  onChange: (content: string) => void;
}

export const TemplateEditor = ({
  initialValue,
  onChange,
}: TemplateEditorProps) => {
  return (
    <Editor
      apiKey="guxgg5r6ybdehmvpe0tl9bi75ixfs3w3ceuwp5fwonmvifg4"
      init={{
        plugins: [
          // Core editing features
          "anchor",
          "autolink",
          "charmap",
          "codesample",
          "emoticons",
          "link",
          "lists",
          "media",
          "searchreplace",
          "table",
          "visualblocks",
          "wordcount",
          // Premium features
          "checklist",
          "mediaembed",
          "casechange",
          "formatpainter",
          "pageembed",
          "a11ychecker",
          "tinymcespellchecker",
          "permanentpen",
          "powerpaste",
          "advtable",
          "advcode",
          "advtemplate",
          "tinymceai",
          "uploadcare",
          "mentions",
          "tinycomments",
          "tableofcontents",
          "footnotes",
          "mergetags",
          "autocorrect",
          "typography",
          "inlinecss",
          "markdown",
          "importword",
          "exportword",
          "exportpdf",
        ],
        toolbar:
          "undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
        tinycomments_mode: "embedded",
        tinycomments_author: "Author name",
        mergetags_list: [
          { value: "First.Name", title: "First Name" },
          { value: "Email", title: "Email" },
        ],
        tinymceai_token_provider: async () => {
          await fetch(
            `https://demo.api.tiny.cloud/1/guxgg5r6ybdehmvpe0tl9bi75ixfs3w3ceuwp5fwonmvifg4/auth/random`,
            { method: "POST", credentials: "include" },
          );
          return {
            token: await fetch(
              `https://demo.api.tiny.cloud/1/guxgg5r6ybdehmvpe0tl9bi75ixfs3w3ceuwp5fwonmvifg4/jwt/tinymceai`,
              { credentials: "include" },
            ).then((r) => r.text()),
          };
        },
        uploadcare_public_key: "7bc9c467bee7b3c83f1c",
      }}
      initialValue={initialValue}
      onEditorChange={(content) => onChange(content)}
    />
  );
};
