# Year Clock

A traditional analog clock face reimagined to display the calendar year.

## Current scope

- 12 month positions, with December at 12 o'clock.
- Month, week, and day hands with traditional analog proportions.
- Month boundaries, weekly markers, and daily ticks.
- Local-device calendar calculations, including Gregorian leap years.
- Responsive web interface.

## Hand mapping

- Short, thick black hand: month / annual position.
- Longer black hand: week within the current month.
- Fine red hand: day within the current week.

## Development

```bash
npm install
npm run dev
npm test
npm run build
```

## Roadmap

1. Validate the calendar engine and dial geometry.
2. Refine the visual design against the approved mockup.
3. Add PWA installation and offline support.
4. Build a native Android home-screen widget.
