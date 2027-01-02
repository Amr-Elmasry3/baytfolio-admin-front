export function formatUserDate(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat("en-GB").format(parsed);
}

export function formatUserLastLogin(date: string) {
  const loginDate = new Date(date);
  if (Number.isNaN(loginDate.getTime())) return date;
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const time = new Intl.DateTimeFormat("ar-EG", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(loginDate);

  if (loginDate.toDateString() === today.toDateString())
    return `اليوم، ${time}`;
  if (loginDate.toDateString() === yesterday.toDateString()) {
    return `أمس، ${time}`;
  }

  return formatUserDate(date);
}
