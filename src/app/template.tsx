"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ease: "easeInOut", duration: 0.75 }}
      // Note: AnimatePresence wrapper isn't strictly necessary per-page in App Router unless we control the key.
      // But wrapping the template creates a smooth entry animation for every newly loaded route.
    >
      {children}
    </motion.div>
  );
}
