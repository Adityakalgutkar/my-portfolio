"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

/** Shows the current time where I am, e.g. "1:37 am IST". */
export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: SITE.timezone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()).toLowerCase());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  return <p>Local time {time} IST</p>;
}
