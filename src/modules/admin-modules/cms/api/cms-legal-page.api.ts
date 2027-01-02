import { httpClient } from "@/shared/api/http-client";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number => (typeof v === "number" ? v : 0);
const payload = (data: unknown): Rec => rec(rec(data).data);
const statusValue = (v: unknown): number => num(rec(v).value);
const statusLabel = (v: unknown): string => str(rec(v).label) || "—";

export interface LegalPage {
  documentId: string;
  titleAr: string;
  titleEn: string;
  status: number;
  statusLabel: string;
  lastUpdated: string;
  sectionsAr: { order: number; title: string; content: string }[];
  sectionsEn: { order: number; title: string; content: string }[];
}

const mapSections = (v: unknown) =>
  Array.isArray(v)
    ? v.map((raw) => {
        const s = rec(raw);
        return {
          order: num(s.order),
          title: str(s.title),
          content: str(s.content),
        };
      })
    : [];

export const fetchLegalPage = async (slug: string): Promise<LegalPage> => {
  const { data } = await httpClient.get(`/v1/admin/cms/pages/${slug}`);
  const d = payload(data);
  const sections = rec(d.sections);
  return {
    documentId: str(d.documentCode) || "—",
    titleAr: str(d.titleAr),
    titleEn: str(d.titleEn),
    status: statusValue(d.status),
    statusLabel: statusLabel(d.status),
    lastUpdated: str(d.lastUpdatedDate) || "—",
    sectionsAr: mapSections(sections.ar),
    sectionsEn: mapSections(sections.en),
  };
};

export const legalBody = (page: LegalPage) => ({
  titleAr: page.titleAr,
  titleEn: page.titleEn,
  documentCode: page.documentId,
  lastUpdatedDate: new Date().toISOString().slice(0, 10),
  status: page.status,
  sections: {
    ar: page.sectionsAr,
    en: page.sectionsEn,
  },
});
