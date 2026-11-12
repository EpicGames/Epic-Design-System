import {
  type ZonedDateTime,
  parseAbsoluteToLocal,
  parseDateTime as internationalizedParseDateTime,
  parseZonedDateTime,
} from "@internationalized/date";
import { type DateValue } from "react-aria";

export const parseDateTime = (
  dateTime?: string | null,
  customParser?: (value: string) => ZonedDateTime,
  fallback?: DateValue | null
) => {
  if (typeof dateTime !== "string") return dateTime;
  if (customParser) return customParser(dateTime);
  try {
    // Try parsing as zoned datetime first
    return parseZonedDateTime(dateTime); // https://github.com/adobe/react-spectrum/issues/7539
  } catch {
    try {
      return internationalizedParseDateTime(dateTime);
    } catch {
      try {
        // Fallback to absolute datetime converted to local
        return parseAbsoluteToLocal(dateTime);
      } catch {
        return fallback || null;
      }
    }
  }
};
