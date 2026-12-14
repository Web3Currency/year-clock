import { useMemo } from "react";
import { angleFromProgress, getCalendarReading, MONTHS, polarPoint } from "../engine/calendar";

type Props = { date: Date };

const SIZE = 600;
const CENTER = SIZE / 2;
const RADIUS = 272;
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

  // Three independent calendar resolutions, sharing the same month segment.
  const monthHand = handPoint(position / 12, 150);
  const weekHand = handPoint((position + reading.weekProgress) / 12, 215);
  const dayHand = handPoint((position + reading.dayProgress) / 12, 245);

  const marks = useMemo(() => {
    const result = [];
    for (let month = 0; month < 12; month++) {
      const days = new Date(reading.year, month + 1, 0).getDate();
      const monthPosition = dialPosition(month);
      for (let day = 0; day < days; day++) {
        const angle = ((monthPosition + day / days) / 12) * 360 - 90;
        const point1 = polarPoint(CENTER, CENTER, RADIUS - 7, angle);
        const isWeek = day > 0 && day % 7 === 0;
        const point2 = polarPoint(CENTER, CENTER, isWeek ? RADIUS - 31 : RADIUS - 18, angle);
        result.push(
          <line
            key={`${month}-${day}`}
            x1={point1.x} y1={point1.y} x2={point2.x} y2={point2.y}
            className={isWeek ? "week-tick" : "day-tick"}
          />,
        );
      }
      const monthAngle = (monthPosition / 12) * 360 - 90;
      const a = polarPoint(CENTER, CENTER, RADIUS + 1, monthAngle);
      const b = polarPoint(CENTER, CENTER, RADIUS - 43, monthAngle);
      result.push(<line key={`month-${month}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="month-tick" />);
    }
    return result;
  }, [reading.year]);

  return (
    <svg className="year-clock" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Year clock showing ${MONTHS[reading.monthIndex]} ${reading.dayOfMonth}, ${reading.year}`}>
      <circle cx={CENTER} cy={CENTER} r={RADIUS + 24} className="clock-bezel" />
      <circle cx={CENTER} cy={CENTER} r={RADIUS + 5} className="clock-face" />
      {marks}
      {DIAL_MONTHS.map((month, index) => {
        const angle = (index / 12) * 360 - 90;
        const point = polarPoint(CENTER, CENTER, 204, angle);
        return <text key={month} x={point.x} y={point.y} className="month-label" textAnchor="middle" dominantBaseline="central">{month}</text>;
      })}
      <line x1={CENTER} y1={CENTER} x2={monthHand.x} y2={monthHand.y} className="month-hand" />
      <line x1={CENTER} y1={CENTER} x2={weekHand.x} y2={weekHand.y} className="week-hand" />
      <line x1={CENTER} y1={CENTER} x2={dayHand.x} y2={dayHand.y} className="day-hand" />
      <circle cx={CENTER} cy={CENTER} r="13" className="pivot-outer" />
      <circle cx={CENTER} cy={CENTER} r="8" className="pivot-inner" />
    </svg>
  );
}