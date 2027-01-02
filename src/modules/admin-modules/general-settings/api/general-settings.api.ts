import { httpClient } from "@/shared/api/http-client";

import type {
  ContentSettingsValues,
  GeneralSettingsData,
  NotificationsSettingsValues,
  PlatformSettingsValues,
} from "../types/general-settings.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : 0);
const bool = (v: unknown) => v === true;
const payload = (data: unknown): Rec => rec(rec(data).data);

// Live-verified 2027-01-02: GET returns platform/content/mail settings;
// PUT update accepts documented platform fields and, undocumented, the
// content and mail fields with same values persisted.
export const fetchGeneralSettings = async (): Promise<GeneralSettingsData> => {
  const { data } = await httpClient.get("/v1/admin/settings");
  const d = payload(data);
  const compliance = rec(d.contentCompliance);
  const formats = Array.isArray(d.allowedImageFormats)
    ? d.allowedImageFormats.map((f) => (f === "jpeg" ? "jpg" : str(f)))
    : [];
  return {
    platform: {
      platformNameAr: str(rec(d.platformName).ar),
      platformNameEn: str(rec(d.platformName).en),
      officialEmail: str(d.supportEmail),
      defaultCurrency: str(d.defaultCurrency),
      defaultLanguage: d.defaultLocale === "en" ? "en-ltr" : "ar-rtl",
      contractDurationMonths: num(d.defaultContractMonths),
      renewalReminderDays: num(d.contractRenewalAlertDays),
      dailyPromotionPrice: num(d.defaultRoomPromotionDailyPrice),
      requireAdminReview: bool(d.requireAdminReviewBeforeActivation),
      acceptWebJoinRequests: bool(d.allowVendorRegistration),
    },
    content: {
      minRoomImages: num(d.minRoomImages),
      maxRoomImages: num(d.maxRoomImages),
      requireItemPricing: bool(d.requireRoomItemPricing),
      requireProductDimensions: bool(d.requireRoomDimensions),
      minRoomDescriptionLength: num(d.minRoomDescriptionLength),
      minBundleRooms: num(d.minPackageRooms),
      maxBundleRooms: num(d.maxPackageRooms),
      bundleDiscountPolicy:
        d.packageDiscountPolicy === "fixed_amount"
          ? "fixed-amount"
          : "percent-of-items-total",
      minBundleSavingPercent: num(d.minPackageSavingsPercentage),
      showLiveStockStatus: bool(d.showLiveStockAvailability),
      maxImageSizeMb: num(d.maxRoomImageSizeMb),
      watermarkPolicy:
        d.watermarkPolicy === "allow_platform_only"
          ? "allow-platform-only"
          : "block-external-generate-code",
      allowedFormats: [...new Set(formats)],
      publishingMode:
        d.roomPublishingMode === "pre_review"
          ? "pre-review"
          : "live-with-post-review",
      autoSuspendReportThreshold: num(d.autoSuspendReportsThreshold),
      bannedWordsFilterEnabled: bool(d.enableProfanityFilter),
    },
    gateway: {
      provider: str(d.mailProvider) || "—",
      connected: bool(d.mailGatewayConnected),
      protocol: str(d.mailEncryptionInfo) || "—",
      host: str(d.mailHost),
      senderName: str(d.mailFromName),
      senderEmail: str(d.mailFromAddress),
    },
    standards: {
      compliancePercent: num(compliance.compliancePercentage),
      dimensions: str(compliance.recommendedResolution) || "—",
      ratio: str(compliance.aspectRatio) || "—",
      minSize: str(compliance.minResolution) || "—",
      colorSpace: str(compliance.colorSpace) || "—",
      maxFileSize:
        compliance.maxFileSizeMb == null
          ? "—"
          : `${num(compliance.maxFileSizeMb).toFixed(1)} MB`,
    },
    blockedKeywords: Array.isArray(d.blockedKeywords)
      ? d.blockedKeywords.map(str).filter(Boolean)
      : [],
  };
};

const updateSettings = async (body: Rec) => {
  await httpClient.put("/v1/admin/settings/update", body);
};

export const updatePlatformSettings = (v: PlatformSettingsValues) =>
  updateSettings({
    platformName: { ar: v.platformNameAr, en: v.platformNameEn },
    supportEmail: v.officialEmail,
    defaultLocale: v.defaultLanguage === "en-ltr" ? "en" : "ar",
    defaultCurrency: v.defaultCurrency,
    defaultContractMonths: v.contractDurationMonths,
    contractRenewalAlertDays: v.renewalReminderDays,
    defaultRoomPromotionDailyPrice: v.dailyPromotionPrice,
    requireAdminReviewBeforeActivation: v.requireAdminReview,
    allowVendorRegistration: v.acceptWebJoinRequests,
  });

export const updateContentSettings = (v: ContentSettingsValues) =>
  updateSettings({
    minRoomImages: v.minRoomImages,
    maxRoomImages: v.maxRoomImages,
    requireRoomItemPricing: v.requireItemPricing,
    requireRoomDimensions: v.requireProductDimensions,
    minRoomDescriptionLength: v.minRoomDescriptionLength,
    minPackageRooms: v.minBundleRooms,
    maxPackageRooms: v.maxBundleRooms,
    packageDiscountPolicy:
      v.bundleDiscountPolicy === "fixed-amount"
        ? "fixed_amount"
        : "percentage_of_individual_total",
    minPackageSavingsPercentage: v.minBundleSavingPercent,
    showLiveStockAvailability: v.showLiveStockStatus,
    maxRoomImageSizeMb: v.maxImageSizeMb,
    watermarkPolicy:
      v.watermarkPolicy === "allow-platform-only"
        ? "allow_platform_only"
        : "block_external_generate_internal",
    allowedImageFormats: v.allowedFormats,
    roomPublishingMode:
      v.publishingMode === "pre-review"
        ? "pre_review"
        : "direct_with_post_audit",
    autoSuspendReportsThreshold: v.autoSuspendReportThreshold,
    enableProfanityFilter: v.bannedWordsFilterEnabled,
  });

// Live-verified: blockedKeywords accepted by update, undocumented in body.
export const updateBlockedKeywords = (keywords: string[]) =>
  updateSettings({ blockedKeywords: keywords });

export const updateGatewaySettings = (v: NotificationsSettingsValues) => {
  const match = v.senderIdentity.match(/^(.*?)\s*<([^>]+)>$/);
  return updateSettings({
    mailHost: v.smtpHost,
    mailFromName: match?.[1]?.trim() || v.senderIdentity,
    mailFromAddress: match?.[2]?.trim() || "",
  });
};
