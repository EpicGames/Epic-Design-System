import {
  type Time,
  type ZonedDateTime,
  parseTime as baseParseTime,
} from "@internationalized/date";

export const parseTime = (
  time?: string | null,
  parseTime: (value: string) => Time | ZonedDateTime = baseParseTime
) => {
  if (typeof time !== "string") return time;
  return parseTime(time);
};
