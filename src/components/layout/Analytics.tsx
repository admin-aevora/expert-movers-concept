"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/tracking";

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Track page views on route change
    trackPageView(pathname);
  }, [pathname]);

  // This component doesn't render anything visible
  // It's used purely for tracking side effects
  return null;
}
