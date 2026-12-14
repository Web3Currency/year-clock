import { useEffect, useState } from "react";
import { YearClock } from "./components/YearClock";

export default function App() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      setNow(new Date());
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="app-shell">
      <section className="clock-stage" aria-label="Live Year Clock">
        <YearClock date={now} />
      </section>
    </main>
  );
}
