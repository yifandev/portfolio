import { format, parseISO } from "date-fns";
import { id } from "date-fns/locale/id";

export function formatDate(
  date: Date | string,
  options?: {
    includeTime?: boolean;
    format?: "short" | "medium" | "long" | "full";
    timeOnly?: boolean;
  }
): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  const {
    includeTime = false,
    format: formatType = "medium",
    timeOnly = false,
  } = options || {};

  if (timeOnly) {
    return format(d, "HH:mm", { locale: id });
  }

  const dateFormats = {
    short: "dd/MM/yyyy",
    medium: "d MMM yyyy",
    long: "d MMMM yyyy",
    full: "EEEE, d MMMM yyyy",
  };

  let formatString = dateFormats[formatType];

  if (includeTime) {
    formatString += " HH:mm";
  }

  return format(d, formatString, { locale: id });
}
