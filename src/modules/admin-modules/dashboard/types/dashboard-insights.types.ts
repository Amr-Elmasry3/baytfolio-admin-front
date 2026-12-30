export interface ExpiringContract {
  id: string;
  organization: string;
  expiryDate: string;
  remainingDays: number;
  contractNumber?: string;
  remainingText?: string;
  statusLabel?: string;
  badgeColor?: string;
}

export interface RecentActivity {
  id: string;
  title: string;
  user: string;
  time: string;
  status: "success" | "info" | "error" | "warning";
}

export interface ActiveShowroom {
  id: string;
  name: string;
  rooms: number;
  packages: number;
  city?: string;
  totalContent?: number;
  views?: string;
  interactions?: string;
  growth?: number;
}
