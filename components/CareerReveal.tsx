"use client";

import * as m from "motion/react-m";
import MotionProvider from "@/components/motion/MotionProvider";
import { easeOut } from "@/components/motion/shared";

/** Enter animation for marketing sections (respects reduced motion via MotionConfig). */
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
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay, ease: easeOut }}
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
          show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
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
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } },
      }}
    >
      {children}
    </m.div>
  );
}

/** Soft hover lift for hub / CTA cards. */
export function CareerHoverLift({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <MotionProvider>
      <m.div className={className} whileHover={{ y: -4 }} transition={{ duration: 0.2, ease: easeOut }}>
        {children}
      </m.div>
    </MotionProvider>
  );
}
