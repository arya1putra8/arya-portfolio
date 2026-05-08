"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const MIN_DURATION_MS = 1500;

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
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-44 overflow-hidden sm:w-56"
      >
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Karyanya Manggala"
            className="block h-auto w-full"
          />
        </motion.div>

      </motion.div>

      <div className="mt-12 h-0.5 w-24 overflow-hidden rounded-full bg-secondary/20">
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
