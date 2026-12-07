export const contractData = {
  number: "CTR-2026-084",
  statusLabel: "عقد سنوي نشط",
  stateLabel: "ساري",
  startDate: "1 يناير 2026",
  endDate: "31 ديسمبر 2026",
  remainingDays: 74,
  value: 85000,
};

export interface ContractUsageItem {
  key: string;
  label: string;
  caption: string;
  used: number;
  total: number;
  unit: string;
  barClassName: string;
}

export const contractUsage: ContractUsageItem[] = [
  {
    key: "rooms",
    label: "الغرف",
    caption: "المساحات المعروضة",
    used: 23,
    total: 30,
    unit: "غرفة",
    barClassName: "bg-brand-navy",
  },
  {
    key: "packages",
    label: "باقات التجهيز",
    caption: "الحزم المتكاملة",
    used: 8,
    total: 15,
    unit: "باقة",
    barClassName: "bg-brand-gold",
  },
];
