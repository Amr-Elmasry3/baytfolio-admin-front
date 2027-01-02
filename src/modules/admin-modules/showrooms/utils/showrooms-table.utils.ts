import type { Showroom } from "../types/showroom";

export const activityLabels: Record<Showroom["activity"], string> = {
  showroom: "معرض",
  factory: "مصنع",
  showroom_factory: "معرض ومصنع",
  studio_manufacturing: "استوديو وتصنيع",
};

export const formatDate = (date: string) => {
  const parsed = new Date(date);
  return date && !Number.isNaN(parsed.getTime())
    ? new Intl.DateTimeFormat("en-GB").format(parsed)
    : "—";
};

export const exportShowroomsToCsv = (showrooms: Showroom[]) => {
  const rows = [
    ["Name", "Reference", "Manager", "Phone", "Status", "Contract end"],
    ...showrooms.map((s) => [
      s.name,
      s.reference,
      s.managerName,
      s.managerPhone,
      s.statusLabel ?? s.status,
      s.contractEndDate,
    ]),
  ];
  const csv = rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const url = URL.createObjectURL(
    new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "showrooms.csv";
  link.click();
  URL.revokeObjectURL(url);
};

export const getShowroomInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
