import { useEffect, useState } from "react";
import { YearClock } from "./components/YearClock";

export default function App() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="app-shell">
      <section className="clock-stage" aria-label="Live Year Clock">
        <YearClock date={now} />
      </section>
    </main>
  );
}