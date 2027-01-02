import type { LucideIcon } from "lucide-react";

export type GeneralSettingsTabKey = "platform" | "content" | "notifications";

export interface PlatformSettingsValues {
  platformNameAr: string;
  platformNameEn: string;
  officialEmail: string;
  defaultCurrency: string;
  defaultLanguage: string;
  contractDurationMonths: number;
  renewalReminderDays: number;
  dailyPromotionPrice: number;
  requireAdminReview: boolean;
  acceptWebJoinRequests: boolean;
}

export type PublishingMode = "live-with-post-review" | "pre-review";

export interface ContentSettingsValues {
  minRoomImages: number;
  maxRoomImages: number;
  requireItemPricing: boolean;
  requireProductDimensions: boolean;
  minRoomDescriptionLength: number;
  minBundleRooms: number;
  maxBundleRooms: number;
  bundleDiscountPolicy: string;
  minBundleSavingPercent: number;
  showLiveStockStatus: boolean;
  maxImageSizeMb: number;
  watermarkPolicy: string;
  allowedFormats: string[];
  publishingMode: PublishingMode;
  autoSuspendReportThreshold: number;
  bannedWordsFilterEnabled: boolean;
}

export interface NotificationsSettingsValues {
  smtpHost: string;
  senderIdentity: string;
  selectedTemplate: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface NotificationEventChannels {
  push: boolean;
  email: boolean;
  sms: boolean;
}

export interface NotificationEvent {
  id: number;
  key: string;
  title: string;
  description: string;
  channels: NotificationEventChannels;
  recipientsTitle: string;
  recipientsDetail: string;
  status: string;
  isActive: boolean;
}

export type DeliveryChannel = "email" | "sms" | "push";

export interface DeliveryAttempt {
  key: string;
  channel: DeliveryChannel;
  title: string;
  meta: string;
  recipient: string;
  statusLabel: string;
  timeAgo: string;
}

export interface ImageFormatOption {
  key: string;
  label: string;
  description: string;
}

export interface PublishingModeOption {
  value: PublishingMode;
  title: string;
  description: string;
  footnote: string;
}

export interface SettingsTabDefinition {
  value: GeneralSettingsTabKey;
  label: string;
  icon: LucideIcon;
  showActiveDot?: boolean;
}

export interface SectionPresentation {
  icon: LucideIcon;
  badgeClassName: string;
}

export interface NotificationTemplate {
  id: number;
  key: string;
  title: string;
  titleAr: string;
  titleEn: string;
  subjectAr: string;
  subjectEn: string;
  emailBody: string;
  smsBody: string;
  senderName: string;
  senderEmail: string;
  variables: string[];
  isActive: boolean;
}

export interface GatewayInfo {
  provider: string;
  connected: boolean;
  protocol: string;
  host: string;
  senderName: string;
  senderEmail: string;
}

export interface ContentStandards {
  compliancePercent: number;
  dimensions: string;
  ratio: string;
  minSize: string;
  colorSpace: string;
  maxFileSize: string;
}

export interface GeneralSettingsData {
  platform: PlatformSettingsValues;
  content: ContentSettingsValues;
  gateway: GatewayInfo;
  standards: ContentStandards;
  blockedKeywords: string[];
}
