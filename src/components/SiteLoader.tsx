"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const MIN_DURATION_MS = 1200;

export function SiteLoader() {
  const pathname = usePathname();
  const [show, setShow] = useState(
    () => !pathname?.startsWith("/studio"),
  );

  useEffect(() => {
    if (!show) return;

    document.body.style.overflow = "hidden";

    let cancelled = false;
    const minDelay = new Promise<void>((r) => setTimeout(r, MIN_DURATION_MS));
    const pageReady = new Promise<void>((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", () => r(), { once: true });
    });

    Promise.all([minDelay, pageReady]).then(() => {
      if (!cancelled) setShow(false);
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!show) {
      document.body.style.overflow = "";
    }
  }, [show]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!show}
      className={
        "fixed inset-0 z-[60] flex flex-col items-center justify-center bg-primary " +
        (show ? "" : "pointer-events-none")
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col items-center"
      >
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-secondary/70">
          Karyanya
        </span>
        <span className="font-display text-5xl tracking-tight text-secondary sm:text-6xl">
          MANGGALA<span className="text-ink">.</span>
        </span>
      </motion.div>

      <div className="mt-10 h-0.5 w-24 overflow-hidden rounded-full bg-secondary/20">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-full bg-secondary"
        />
      </div>
    </motion.div>
  );
}
