export function formatShortDate(date: Date): string {
  const monthAbbr = date.toLocaleString("en-US", { month: "short" });
  const day = date.getDate();
  return `${monthAbbr} ${day}`;
}

export function formatDateWithYear(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "2-digit",
    year: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}
