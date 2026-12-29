"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import ReactGA from "react-ga4";

const Analytics = () => {
  const pathname = usePathname();
  const initialized = useRef(false);

  useEffect(() => {
    const measurementId = process.env.NEXT_PUBLIC_ANALYTICS_ID;
    if (!measurementId) return;

    if (!initialized.current) {
      ReactGA.initialize(measurementId);
      initialized.current = true;
    }

    ReactGA.send({
      hitType: "pageview",
      page: pathname + window.location.search,
    });
  }, [pathname]);

  return null;
};

export default Analytics;
