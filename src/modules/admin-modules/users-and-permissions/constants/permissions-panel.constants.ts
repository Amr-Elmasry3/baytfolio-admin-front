import {
  BarChart3,
  ClipboardList,
  FileText,
  History,
  Megaphone,
  Settings,
  Shield,
  Star,
  Store,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react";

// Icons follow the module order returned by the role permissions
// endpoint (join requests, showrooms, app users, catalog, reviews,
// promotions, CMS, analytics, admins, settings, audit log).
export const permissionGroupIcons: LucideIcon[] = [
  ClipboardList,
  Store,
  Users,
  Tags,
  Star,
  Megaphone,
  FileText,
  BarChart3,
  Shield,
  Settings,
  History,
];
