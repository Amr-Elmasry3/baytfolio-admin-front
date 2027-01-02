import { httpClient } from "@/shared/api/http-client";

import type { PrivacyPolicy } from "../types/privacy-policy";
import type { TermsAndConditions } from "../types/terms-and-conditions";
import { fetchLegalPage, legalBody } from "./cms-legal-page.api";

export { fetchLegalPage } from "./cms-legal-page.api";

export const fetchPrivacyPolicy = async (): Promise<PrivacyPolicy> => {
  const page = await fetchLegalPage("privacy-policy");
  return {
    documentId: page.documentId,
    titleAr: page.titleAr,
    titleEn: page.titleEn,
    status: page.status === 1 ? "published" : "draft",
    statusValue: page.status,
    statusLabel: page.statusLabel,
    lastUpdated: page.lastUpdated,
    sections: page.sectionsAr.map((section, index) => ({
      id: section.order || index + 1,
      label: "—",
      titleAr: section.title,
      titleEn: page.sectionsEn[index]?.title ?? "",
      contentAr: section.content,
      contentEn: page.sectionsEn[index]?.content ?? "",
    })),
  };
};

export const savePrivacyPolicy = async (policy: PrivacyPolicy) => {
  await httpClient.put(
    "/v1/admin/cms/pages/update/privacy-policy",
    legalBody({
      documentId: policy.documentId,
      titleAr: policy.titleAr,
      titleEn: policy.titleEn,
      status: policy.statusValue,
      statusLabel: policy.statusLabel,
      lastUpdated: policy.lastUpdated,
      sectionsAr: policy.sections.map((s) => ({
        order: s.id,
        title: s.titleAr,
        content: s.contentAr,
      })),
      sectionsEn: policy.sections.map((s) => ({
        order: s.id,
        title: s.titleEn,
        content: s.contentEn,
      })),
    }),
  );
};

export const fetchTerms = async (): Promise<TermsAndConditions> => {
  const page = await fetchLegalPage("terms-and-conditions");
  return {
    documentId: page.documentId,
    titleAr: page.titleAr,
    titleEn: page.titleEn,
    status: page.status === 1 ? "published" : "draft",
    statusValue: page.status,
    statusLabel: page.statusLabel,
    lastUpdated: page.lastUpdated,
    sections: page.sectionsAr.map((section, index) => ({
      id: section.order || index + 1,
      label: "—",
      descriptionAr: "—",
      descriptionEn: "—",
      titleAr: section.title.replace(/^\d+\.\s*/, ""),
      titleEn: (page.sectionsEn[index]?.title ?? "").replace(/^\d+\.\s*/, ""),
      contentAr: section.content,
      contentEn: page.sectionsEn[index]?.content ?? "",
      noteAr: "—",
      noteEn: "—",
    })),
  };
};

export const saveTerms = async (terms: TermsAndConditions) => {
  await httpClient.put(
    "/v1/admin/cms/pages/update/terms-and-conditions",
    legalBody({
      documentId: terms.documentId,
      titleAr: terms.titleAr,
      titleEn: terms.titleEn,
      status: terms.statusValue,
      statusLabel: terms.statusLabel,
      lastUpdated: terms.lastUpdated,
      sectionsAr: terms.sections.map((s) => ({
        order: s.id,
        title: `${s.id}. ${s.titleAr}`,
        content: s.contentAr,
      })),
      sectionsEn: terms.sections.map((s) => ({
        order: s.id,
        title: `${s.id}. ${s.titleEn}`,
        content: s.contentEn,
      })),
    }),
  );
};
