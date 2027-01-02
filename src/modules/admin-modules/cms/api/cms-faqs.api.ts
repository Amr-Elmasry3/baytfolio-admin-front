import { httpClient } from "@/shared/api/http-client";

import type {
  HelpCenterCategory,
  HelpCenterQuestion,
  HelpCenterQuestionInput,
} from "../types/help-center";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number => (typeof v === "number" ? v : 0);
const payload = (data: unknown): Rec => rec(rec(data).data);
const statusValue = (v: unknown): number => num(rec(v).value);

// Live-verified 2027-01-02: search, category=<slug>, status 1/0 and
// page/perPage filter the FAQ list; categoryId is ignored.
export interface FaqListResult {
  items: HelpCenterQuestion[];
  total: number;
}

const mapFaq = (raw: unknown): HelpCenterQuestion => {
  const item = rec(raw);
  return {
    id: num(item.id),
    order: str(item.order) || "—",
    question: str(item.question),
    questionEn: str(item.questionEn),
    answer: "",
    answerEn: "",
    category: str(item.categoryKey),
    categoryName: str(item.category) || "—",
    status: statusValue(item.status) === 1 ? "active" : "draft",
  };
};

export const fetchFaqs = async (query: {
  search: string;
  category: string;
  status: string;
  page: number;
  pageSize: number;
}): Promise<FaqListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: query.pageSize,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.category !== "all") params.category = query.category;
  if (query.status !== "all") params.status = query.status === "active" ? 1 : 0;
  const { data } = await httpClient.get("/v1/admin/cms/faqs", { params });
  const d = payload(data);
  return {
    items: Array.isArray(d.items) ? d.items.map(mapFaq) : [],
    total: num(rec(d.pagination).total),
  };
};

export const fetchFaqCategories = async (): Promise<HelpCenterCategory[]> => {
  const { data } = await httpClient.get("/v1/admin/cms/faqs/categories");
  const list = rec(data).data;
  return Array.isArray(list)
    ? list.map((raw) => {
        const item = rec(raw);
        return { id: num(item.id), name: str(item.name), slug: str(item.slug) };
      })
    : [];
};

export const fetchFaqDetails = async (
  id: number,
): Promise<HelpCenterQuestion> => {
  const { data } = await httpClient.get(`/v1/admin/cms/faqs/${id}`);
  const d = payload(data);
  return {
    id: num(d.id),
    order: str(d.orderCode) || "—",
    question: str(d.questionAr),
    questionEn: str(d.questionEn),
    answer: str(d.answerAr),
    answerEn: str(d.answerEn),
    category: str(d.categorySlug),
    categoryName: str(d.categoryName) || "—",
    status: statusValue(d.status) === 1 ? "active" : "draft",
  };
};

const faqBody = (input: HelpCenterQuestionInput, categoryId: number) => ({
  categoryId,
  questionAr: input.question,
  questionEn: input.questionEn,
  answerAr: input.answer,
  answerEn: input.answerEn,
  isActive: input.status === "active",
});

export const createFaq = async (
  input: HelpCenterQuestionInput,
  categoryId: number,
) => {
  await httpClient.post("/v1/admin/cms/faqs/store", faqBody(input, categoryId));
};

export const updateFaq = async (
  id: number,
  input: HelpCenterQuestionInput,
  categoryId: number,
) => {
  await httpClient.put(
    `/v1/admin/cms/faqs/update/${id}`,
    faqBody(input, categoryId),
  );
};

export const updateFaqStatus = async (id: number, active: boolean) => {
  await httpClient.patch(`/v1/admin/cms/faqs/status/${id}`, {
    status: active ? 1 : 0,
  });
};
