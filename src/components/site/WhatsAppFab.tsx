import { motion } from "motion/react";

import { whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vyro on WhatsApp (opens WhatsApp)"
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-brand-gradient pl-4 pr-4 text-primary-foreground shadow-glow md:bottom-8 md:right-8"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <span
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s]"
        aria-hidden="true"
      />
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-40 group-focus-visible:max-w-40">
        Chat with us
      </span>
    </motion.a>
  );
}
