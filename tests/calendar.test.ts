import { describe, expect, it } from "vitest";
import { getCalendarReading, getDaysInMonth, isLeapYear } from "../src/engine/calendar";

describe("Year Clock calendar engine", () => {
  it("handles Gregorian leap years", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });

  it("returns the correct month lengths", () => {
    expect(getDaysInMonth(2026, 1)).toBe(28);
    expect(getDaysInMonth(2024, 1)).toBe(29);
    expect(getDaysInMonth(2026, 3)).toBe(30);
  });

  it("calculates day and week positions", () => {
    const reading = getCalendarReading(new Date(2026, 0, 15, 12));
    expect(reading.monthIndex).toBe(0);
    expect(reading.dayOfMonth).toBe(15);
    expect(reading.weekOfMonth).toBe(3);
    expect(reading.dayOfWeekInMonth).toBe(1);
  });

  it("calculates the final day of a leap year", () => {
    const reading = getCalendarReading(new Date(2024, 11, 31, 12));
    expect(reading.dayOfYear).toBe(366);
    expect(reading.daysInYear).toBe(366);
  });
});