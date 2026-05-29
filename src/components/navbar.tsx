"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/language-context";

const WHATSAPP_URL =
  "https://wa.me/18187938003?text=Hi%20Lila's%20Carwash!%20I'd%20like%20to%20book%20a%20detailing%20service.";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggle, t } = useLang();

  const navLinks = [
    { href: "#home", label: t.nav.home[lang] },
    { href: "#services", label: t.nav.services[lang] },
    { href: "#projects", label: t.nav.projects[lang] },
    { href: "#contact", label: t.nav.contact[lang] },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-black backdrop-blur-xl"
          : "bg-black"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="relative z-10 flex items-center gap-3">
          <Image
            src="/images/logo.webp"
            alt="Lila's Carwash logo"
            width={160}
            height={48}
            className="h-[60px] w-auto md:h-[72px]"
            priority
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative font-heading text-sm font-medium uppercase tracking-wider text-white/70 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {/* Language Switcher */}
          <button
            onClick={toggle}
            className="group relative flex cursor-pointer items-center gap-1 overflow-hidden rounded-full border border-white/15 bg-white/5 px-1 py-1 transition-all duration-200 hover:border-white/25"
            aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}
          >
            <span
              className={`rounded-full px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                lang === "en"
                  ? "bg-[#DC2626] text-white"
                  : "text-white/50"
              }`}
            >
              ENG
            </span>
            <span
              className={`rounded-full px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                lang === "es"
                  ? "bg-[#DC2626] text-white"
                  : "text-white/50"
              }`}
            >
              ESP
            </span>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "default" }),
              "cursor-pointer gap-2 bg-[#DC2626] font-heading text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#EF4444] hover:shadow-lg hover:shadow-red-500/20"
            )}
          >
            <MessageCircle className="h-4 w-4" />
            {t.nav.bookNow[lang]}
          </a>
        </div>

        <div className="relative z-10 flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            className="flex cursor-pointer items-center gap-0.5 rounded-full border border-white/15 bg-white/5 px-1 py-1 transition-all duration-200"
            aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}
          >
            <span
              className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                lang === "en" ? "bg-[#DC2626] text-white" : "text-white/50"
              }`}
            >
              EN
            </span>
            <span
              className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                lang === "es" ? "bg-[#DC2626] text-white" : "text-white/50"
              }`}
            >
              ES
            </span>
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer p-2 text-white"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/5 bg-black/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block cursor-pointer rounded-lg px-4 py-3 font-heading text-sm font-medium uppercase tracking-wider text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "w-full cursor-pointer gap-2 bg-[#DC2626] font-heading font-semibold uppercase tracking-wider text-white hover:bg-[#EF4444]"
                  )}
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.nav.bookNow[lang]}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
