import axios from "axios";

export interface ParsedApiError {
  status: number | null;
  message: string;
  fieldErrors: Record<string, string>;
}

const FALLBACK_MESSAGE = "حدث خطأ غير متوقع، حاول مرة أخرى.";
const NETWORK_MESSAGE = "تعذر الاتصال بالخادم، تحقق من اتصالك وحاول مرة أخرى.";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

// Normalizes backend errors: { message, errors: { field: [msgs] } }.
// Network failures and unexpected shapes still produce an Arabic
// message so forms never dead-end.
export const parseApiError = (error: unknown): ParsedApiError => {
  if (!axios.isAxiosError(error)) {
    return { status: null, message: FALLBACK_MESSAGE, fieldErrors: {} };
  }
  if (!error.response) {
    return { status: null, message: NETWORK_MESSAGE, fieldErrors: {} };
  }
  const body: unknown = error.response.data;
  const message =
    isRecord(body) && typeof body.message === "string" && body.message
      ? body.message
      : FALLBACK_MESSAGE;
  const fieldErrors: Record<string, string> = {};
  if (isRecord(body) && isRecord(body.errors)) {
    for (const [field, messages] of Object.entries(body.errors)) {
      if (Array.isArray(messages) && typeof messages[0] === "string") {
        fieldErrors[field] = messages[0];
      } else if (typeof messages === "string") {
        fieldErrors[field] = messages;
      }
    }
  }
  return { status: error.response.status, message, fieldErrors };
};
