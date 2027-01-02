import type {
  TeamUserRole,
  TeamUserStatus,
} from "../types/users-and-permissions.types";

export const teamUserRoleOptions: Array<{
  value: TeamUserRole;
  label: string;
  description: string;
}> = [
  {
    value: "super_admin",
    label: "Super Admin",
    description: "وصول كامل وغير محدود إلى كل وحدات المنصة وإعداداتها.",
  },
  {
    value: "commercial_admin",
    label: "Commercial Admin",
    description: "إدارة التصنيفات والمنتجات والمعارض والقوائم التجارية.",
  },
  {
    value: "operations",
    label: "Operations Admin",
    description: "متابعة العمليات اليومية والجدولة والشؤون المالية.",
  },
  {
    value: "cms_admin",
    label: "CMS Admin",
    description: "تحرير الشروط والسياسات ومركز المساعدة ومحتوى الصفحات.",
  },
  {
    value: "moderator",
    label: "Moderator",
    description: "مراقبة أمنية على المحتوى والتقييمات والبلاغات.",
  },
];

export const teamUserStatusOptions: Array<{
  value: TeamUserStatus;
  label: string;
}> = [
  { value: "active", label: "نشط" },
  { value: "suspended", label: "معطل" },
  { value: "inactive", label: "غير نشط" },
];

export const roleNameByKey: Record<TeamUserRole, string> = {
  super_admin: "Super Admin",
  commercial_admin: "Commercial Admin",
  operations: "Operations Admin",
  cms_admin: "CMS Admin",
  moderator: "Moderator",
};

export const roleKeyByName: Record<string, TeamUserRole> = {
  "Super Admin": "super_admin",
  "Commercial Admin": "commercial_admin",
  "Operations Admin": "operations",
  "CMS Admin": "cms_admin",
  Moderator: "moderator",
};

export const teamUserRoleLabels: Record<TeamUserRole, string> = {
  super_admin: "Super Admin",
  commercial_admin: "Commercial Admin",
  operations: "Operations Admin",
  cms_admin: "CMS Admin",
  moderator: "Moderator",
};

export const teamUserStatusLabels: Record<TeamUserStatus, string> = {
  active: "نشط",
  suspended: "معطل",
  inactive: "غير نشط",
};

export const teamUserStatusBadgeClasses: Record<TeamUserStatus, string> = {
  active: "bg-status-active-bg text-status-active-fg",
  suspended: "bg-status-suspended-bg text-status-suspended-fg",
  inactive: "bg-muted text-text-secondary",
};

export const teamUserRoleBadgeClasses: Record<TeamUserRole, string> = {
  super_admin: "bg-primary text-primary-foreground",
  commercial_admin: "bg-accent text-white",
  operations: "bg-badge-info-bg text-badge-info-fg",
  cms_admin: "bg-status-pending-bg text-status-pending-fg",
  moderator: "bg-muted text-text-secondary",
};
