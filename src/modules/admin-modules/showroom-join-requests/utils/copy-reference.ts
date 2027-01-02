import { toast } from "@/shared/lib/toast";

export const copyRequestReference = async (reference: string) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(reference);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = reference;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    toast.success("تم نسخ الطلب بنجاح");
  } catch {
    toast.error("تعذر نسخ معرف الطلب");
  }
};
