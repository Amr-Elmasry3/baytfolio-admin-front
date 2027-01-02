export type ShowroomTabKey = "identity" | "contract" | "verification";

export interface ShowroomIdentityValues {
  showroomName: string;
  activityType: string;
  about: string;
  phone: string;
  whatsapp: string;
}

export type VerificationStatus = "unverified" | "under-review" | "verified";

export interface ShowroomProfile {
  values: ShowroomIdentityValues;
  activityLabel: string;
  logo: string | null;
  coverImage: string | null;
}

export interface ContractUsageItem {
  key: string;
  label: string;
  caption: string;
  used: number | null;
  total: number | null;
  unit: string;
}

export interface ShowroomContract {
  number: string;
  statusLabel: string;
  stateLabel: string;
  startDate: string;
  endDate: string;
  remainingDays: number | null;
  value: number | null;
  usage: ContractUsageItem[];
}

export interface VerificationHistoryRecord {
  id: string;
  period: string;
  amount: number | null;
  statusLabel: string;
}

export interface ShowroomVerification {
  status: VerificationStatus;
  statusLabel: string;
  monthlyPrice: number | null;
  submittedDate: string;
  securityId: string;
  startDate: string;
  endDate: string;
  paidAmount: number | null;
  history: VerificationHistoryRecord[];
}
