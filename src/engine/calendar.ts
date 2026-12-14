export const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"] as const;

export type CalendarReading = {
  year: number;
  monthIndex: number;
  dayOfMonth: number;
  daysInMonth: number;
  dayOfYear: number;
  daysInYear: number;
  weekOfMonth: number;
  dayOfWeekInMonth: number;
  monthProgress: number;
  weekProgress: number;
  dayProgress: number;
  yearProgress: number;
};

export function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function getCalendarReading(date: Date): CalendarReading {
  const year = date.getFullYear();
  const monthIndex = date.getMonth();
  const dayOfMonth = date.getDate();
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const dayOfYear = Math.floor((new Date(year, monthIndex, dayOfMonth).getTime() - new Date(year, 0, 1).getTime()) / 86_400_000) + 1;
  const daysInYear = isLeapYear(year) ? 366 : 365;
  const elapsedToday = (date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds() + date.getMilliseconds() / 1000) / 86_400;
  const dayProgress = (dayOfMonth - 1 + elapsedToday) / daysInMonth;
  const monthProgress = (monthIndex + dayProgress) / 12;

  // Four visual week divisions per month. The final division absorbs
  // the remaining 1–3 days in 29-, 30-, and 31-day months.
  const weekIndex = Math.min(Math.floor((dayOfMonth - 1) / 7), 3);
  const daysInCurrentWeek = weekIndex === 3 ? daysInMonth - 21 : 7;
  const dayIndexInWeek = dayOfMonth - 1 - weekIndex * 7;
  const weekProgress = (weekIndex + (dayIndexInWeek + elapsedToday) / daysInCurrentWeek) / 4;
  const weekOfMonth = weekIndex + 1;
  const dayOfWeekInMonth = dayIndexInWeek + 1;
  const yearProgress = (dayOfYear - 1 + elapsedToday) / daysInYear;

  return {
    year, monthIndex, dayOfMonth, daysInMonth, dayOfYear, daysInYear,
    weekOfMonth, dayOfWeekInMonth, monthProgress, weekProgress,
    dayProgress, yearProgress,
  };
}

export function angleFromProgress(progress: number): number {
  return progress * 360 - 90;
}

export function polarPoint(cx: number, cy: number, radius: number, angleDegrees: number) {
  const radians = (angleDegrees * Math.PI) / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}