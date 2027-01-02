export interface ContactInformation {
  phone: string;
  whatsapp: string;
  email: string;
  serviceHours: string;
}

export type ContactInformationField = keyof ContactInformation;

export interface ContactStat {
  count: number | null;
  trend: string;
}

export interface ContactInformationMeta {
  updatedAt: string;
  previewUrl: string;
  previewTitle: string;
  previewSubtitle: string;
  copyright: string;
  phoneCalls: ContactStat;
  whatsappChats: ContactStat;
  bannerTitle: string;
  bannerDescription: string;
}
