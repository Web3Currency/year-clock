import { useMemo } from "react";
import { angleFromProgress, getCalendarReading, MONTHS, polarPoint } from "../engine/calendar";

type Props = { date: Date };

const SIZE = 600;
const CENTER = SIZE / 2;
const RADIUS = 272;
const WEEK_HAND_LENGTH = 150;
const MONTH_HAND_LENGTH = WEEK_HAND_LENGTH * 0.6;
const HOUR_HAND_LENGTH = 218;
const DIAL_MONTHS = ["DEC", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV"];

function dialPosition(calendarMonthIndex: number) {
  return (calendarMonthIndex + 1) % 12;
}

function handPoint(progress: number, length: number) {
  return polarPoint(CENTER, CENTER, length, angleFromProgress(progress));
}

export function YearClock({ date }: Props) {
  const reading = useMemo(() => getCalendarReading(date), [date]);
  const position = dialPosition(reading.monthIndex);
  const monthHand = handPoint(position / 12, MONTH_HAND_LENGTH);
  const weekHand = handPoint((position + reading.weekProgress) / 12, WEEK_HAND_LENGTH);
  // Map a 12-hour clock onto the 12 month positions, including minute and second progress.
  const hourProgress = (
    (date.getHours() % 12) +
    date.getMinutes() / 60 +
    date.getSeconds() / 3600 +
    date.getMilliseconds() / 3_600_000
  ) / 12;
  const hourHand = handPoint(hourProgress, HOUR_HAND_LENGTH);

  const dialMarks = useMemo(() => {
    const marks = [];

    for (let month = 0; month < 12; month++) {
      const monthPosition = dialPosition(month);
      const monthAngle = (monthPosition / 12) * 360 - 90;
      const monthOuter = polarPoint(CENTER, CENTER, RADIUS + 1, monthAngle);
      const monthInner = polarPoint(CENTER, CENTER, RADIUS - 43, monthAngle);

      marks.push(
        <line
          key={`month-${month}`}
          x1={monthOuter.x}
          y1={monthOuter.y}
          x2={monthInner.x}
          y2={monthInner.y}
          className="month-tick"
        />,
      );

      // Three evenly spaced subdivision marks create four equal intervals per month.
      for (let division = 1; division <= 3; division++) {
        const progress = (monthPosition + division / 4) / 12;
        const angle = progress * 360 - 90;
        const outer = polarPoint(CENTER, CENTER, RADIUS - 7, angle);
        const inner = polarPoint(CENTER, CENTER, RADIUS - 24, angle);

        marks.push(
          <line
            key={`division-${month}-${division}`}
            x1={outer.x}
            y1={outer.y}
            x2={inner.x}
            y2={inner.y}
            className="division-tick"
          />,
        );
      }
    }

    return marks;
  }, []);

  return (
    <svg
      className="year-clock"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={`Year clock showing ${MONTHS[reading.monthIndex]} ${reading.dayOfMonth}, ${reading.year}`}
    >
      <circle cx={CENTER} cy={CENTER} r={RADIUS + 24} className="clock-bezel" />
      <circle cx={CENTER} cy={CENTER} r={RADIUS + 5} className="clock-face" />
      {dialMarks}
      {DIAL_MONTHS.map((month, index) => {
        const angle = (index / 12) * 360 - 90;
        const point = polarPoint(CENTER, CENTER, 204, angle);
        return (
          <text
            key={month}
            x={point.x}
            y={point.y}
            className="month-label"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {month}
          </text>
        );
      })}
      <line
        x1={CENTER}
        y1={CENTER}
        x2={monthHand.x}
        y2={monthHand.y}
        className="month-hand"
      />
      <line
        x1={CENTER}
        y1={CENTER}
        x2={weekHand.x}
        y2={weekHand.y}
        className="week-hand"
      />
      <line
        x1={CENTER}
        y1={CENTER}
        x2={hourHand.x}
        y2={hourHand.y}
        className="hour-hand"
      />
      <circle cx={CENTER} cy={CENTER} r="13" className="pivot-outer" />
      <circle cx={CENTER} cy={CENTER} r="8" className="pivot-inner" />
    </svg>
  );
}
