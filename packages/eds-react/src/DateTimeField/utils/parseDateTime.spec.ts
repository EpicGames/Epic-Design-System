import { parseDateTime } from "./parseDateTime";

describe("parseDateTime", () => {
  it("returns undefined when dateTime is undefined", () => {
    expect(parseDateTime(undefined)).toBeUndefined();
  });

  it("returns null when dateTime is null", () => {
    expect(parseDateTime(null)).toBeNull();
  });

  it("uses customParser when provided", () => {
    const customParser = jest.fn().mockReturnValue("custom-result");
    const result = parseDateTime("2024-06-15", customParser);
    expect(customParser).toHaveBeenCalledWith("2024-06-15");
    expect(result).toBe("custom-result");
  });

  it("parses a zoned datetime string", () => {
    const result = parseDateTime("2024-06-15T10:30:00[America/New_York]");
    // Should be a ZonedDateTime with the exact calendar fields and timezone.
    expect(result).toMatchObject({
      year: 2024,
      month: 6,
      day: 15,
      hour: 10,
      minute: 30,
      timeZone: "America/New_York",
    });
  });

  it("falls back to parseDateTime for non-zoned datetime", () => {
    const result = parseDateTime("2024-06-15T10:30:00");
    // Should be a CalendarDateTime with no timezone field set.
    expect(result).toMatchObject({
      year: 2024,
      month: 6,
      day: 15,
      hour: 10,
      minute: 30,
    });
    // Narrow via `in` rather than an unsafe cast so the assertion fails
    // when parseDateTime starts returning a zoned result for this input.
    if (result && typeof result === "object" && "timeZone" in result) {
      throw new Error(
        "CalendarDateTime fallback should not expose a timeZone field"
      );
    }
  });

  it("falls back to parseAbsoluteToLocal for ISO absolute datetime", () => {
    const result = parseDateTime("2024-06-15T10:30:00Z");
    // parseAbsoluteToLocal returns a ZonedDateTime in the local timezone.
    expect(result).toMatchObject({
      year: 2024,
      month: 6,
      day: 15,
    });
    // Narrow via `in` instead of unsafe casts; assert timezone presence.
    if (!result || typeof result !== "object" || !("timeZone" in result)) {
      throw new Error(
        "parseAbsoluteToLocal should return a ZonedDateTime with timeZone"
      );
    }
    expect(typeof result.timeZone).toBe("string");
  });

  it("returns null for completely invalid string", () => {
    const result = parseDateTime("not-a-date");
    expect(result).toBeNull();
  });

  it("returns fallback for invalid string when fallback is provided", () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any
    const fallback = { toString: () => "fallback" } as any;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const result = parseDateTime("not-a-date", undefined, fallback);
    expect(result).toBe(fallback);
  });
});
