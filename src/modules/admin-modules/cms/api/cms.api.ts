import { httpClient } from "@/shared/api/http-client";

import type { CMSOverviewData } from "../types/cms";
import type {
  ContactInformation,
  ContactInformationMeta,
} from "../types/contact-information";
import { fetchFaqCategories, fetchFaqs } from "./cms-faqs.api";
import { fetchLegalPage } from "./cms-legal.api";

export * from "./cms-faqs.api";
export * from "./cms-legal.api";

export const isCmsApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number => (typeof v === "number" ? v : 0);
const payload = (data: unknown): Rec => rec(rec(data).data);

export interface ContactResult {
  settings: ContactInformation;
  meta: ContactInformationMeta;
}

export const fetchContactInfo = async (): Promise<ContactResult> => {
  const { data } = await httpClient.get("/v1/admin/cms/contact-info");
  const d = payload(data);
  const preview = rec(d.preview);
  const stats = rec(d.stats);
  const security = rec(d.security);
  const stat = (v: unknown) => ({
    count: typeof rec(v).count === "number" ? num(rec(v).count) : null,
    trend: str(rec(v).trend) || "—",
  });
  return {
    settings: {
      phone: str(d.phone),
      whatsapp: str(d.whatsapp),
      email: str(d.email),
      serviceHours: str(d.workingHours),
    },
    meta: {
      updatedAt: str(d.updatedAt),
      previewUrl: str(preview.clientUrl) || "—",
      previewTitle: str(preview.headerTitle) || "—",
      previewSubtitle: str(preview.headerSubtitle) || "—",
      copyright: str(preview.copyright) || "—",
      phoneCalls: stat(stats.phoneCalls),
      whatsappChats: stat(stats.whatsappChats),
      bannerTitle: str(security.bannerTitle),
      bannerDescription: str(security.bannerDescription),
    },
  };
};

export const updateContactInfo = async (settings: ContactInformation) => {
  await httpClient.put("/v1/admin/cms/contact-info/update", {
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    email: settings.email,
    workingHours: settings.serviceHours,
  });
};

export const fetchCmsOverview = async (): Promise<CMSOverviewData> => {
  const [faqs, categories, contact, privacy, terms] = await Promise.all([
    fetchFaqs({
      search: "",
      category: "all",
      status: "active",
      page: 1,
      pageSize: 1,
    }),
    fetchFaqCategories(),
    fetchContactInfo(),
    fetchLegalPage("privacy-policy"),
    fetchLegalPage("terms-and-conditions"),
  ]);
  const legal = (page: Awaited<ReturnType<typeof fetchLegalPage>>) => ({
    status: page.status === 1 ? ("published" as const) : ("draft" as const),
    statusLabel: page.statusLabel,
    lastUpdated: page.lastUpdated,
    languages: [
      ...(page.sectionsAr.length ? ["العربية"] : []),
      ...(page.sectionsEn.length ? ["English"] : []),
    ],
    scope: "—",
  });
  return {
    helpCenter: {
      publishedQuestions: faqs.total,
      categories: categories.map((c) => c.name),
    },
    contactInfo: {
      phone: contact.settings.phone || "—",
      whatsapp: contact.settings.whatsapp || "—",
      email: contact.settings.email || "—",
      workingHours: contact.settings.serviceHours || "—",
    },
    privacyPolicy: legal(privacy),
    termsConditions: legal(terms),
  };
};
