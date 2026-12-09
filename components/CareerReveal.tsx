"use client";

import * as m from "motion/react-m";
import MotionProvider from "@/components/motion/MotionProvider";
import { easeOut } from "@/components/motion/shared";

/** Short fade/rise for marketing sections (respects reduced motion via MotionConfig). */
export function CareerReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionProvider>
      <m.div
        className={className}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, delay, ease: easeOut }}
      >
        {children}
      </m.div>
    </MotionProvider>
  );
}

/** Hero brand + actions stagger on first paint. */
export function CareerHeroMotion({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <m.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
        }}
      >
        {children}
      </m.div>
    </MotionProvider>
  );
}

export function CareerHeroItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
      }}
    >
      {children}
    </m.div>
  );
}

/** Kept for call sites — no hover lift (unslop: surface change only via CSS). */
export function CareerHoverLift({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
