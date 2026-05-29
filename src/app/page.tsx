"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Droplets,
  Sparkles,
  Shield,
  SprayCan,
  Car,
  CircleDot,
  Wind,
  Gem,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ChevronDown,
  Star,
  ArrowRight,
  CalendarCheck,
  Truck,
  HandMetal,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { AnimatedCounter } from "@/components/animated-counter";
import { SectionHeading } from "@/components/section-heading";
import { ProjectGallery } from "@/components/project-gallery";
import { HeroParticles } from "@/components/hero-particles";
import { LangProvider, useLang } from "@/components/language-context";

const WHATSAPP_URL =
  "https://wa.me/18187938003?text=Hi%20Lila's%20Carwash!%20I'd%20like%20to%20book%20a%20detailing%20service.";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

function PageContent() {
  const { lang, t } = useLang();

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-dvh items-center justify-center overflow-hidden"
      >
        <Image
          src="/images/hero.webp"
          alt="Mobile car detailing in progress"
          fill
          className="object-cover"
          priority
        />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/40" />
        <HeroParticles />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-xl font-heading text-lg font-light uppercase tracking-[0.2em] text-white/70 md:text-xl"
          >
            {t.hero.subtitle[lang]}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mx-auto mt-6 max-w-4xl font-heading text-5xl font-bold uppercase leading-tight tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            {t.hero.titleStart[lang]}{" "}
            <span className="text-gradient">{t.hero.titleHighlight[lang]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70 md:text-xl"
          >
            {t.hero.description[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "cursor-pointer gap-2 bg-[#DC2626] px-8 font-heading text-base font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#EF4444] hover:shadow-lg hover:shadow-red-500/25"
              )}
            >
              <MessageCircle className="h-5 w-5" />
              {t.hero.cta[lang]}
            </a>
            <a
              href="#services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "cursor-pointer gap-2 border-white/20 bg-white/10 px-8 font-heading text-base font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/20"
              )}
            >
              {t.hero.ctaSecondary[lang]}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#stats" aria-label="Scroll down" className="cursor-pointer">
            <ChevronDown className="h-6 w-6 animate-bounce text-white/40" />
          </a>
        </motion.div>
      </section>

      {/* Stats */}
      <section
        id="stats"
        className="relative overflow-hidden border-y border-white/5 bg-[#0A0A0A]"
      >
        <div className="pointer-events-none absolute inset-0 hexagon-pattern" />
        <div className="pointer-events-none absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-[#DC2626]/8 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-[#DC2626]/8 to-transparent" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/5 md:grid-cols-4">
          {[
            { end: 2500, suffix: "+", label: t.stats.cars[lang] },
            { end: 8, suffix: "+", label: t.stats.years[lang] },
            { end: 100, suffix: "%", label: t.stats.satisfaction[lang] },
            { end: 5, suffix: ".0", label: t.stats.rating[lang] },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-14 md:py-16">
              <AnimatedCounter end={stat.end} suffix={stat.suffix} label={stat.label} />
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 hexagon-pattern" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading title={t.services.title[lang]} subtitle={t.services.subtitle[lang]} />

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Droplets, title: t.services.exteriorWash[lang], desc: t.services.exteriorWashDesc[lang] },
              { icon: Sparkles, title: t.services.interiorDetail[lang], desc: t.services.interiorDetailDesc[lang] },
              { icon: Shield, title: t.services.ceramicCoating[lang], desc: lang === "en" ? "Long-lasting ceramic protection that repels water, dirt, and UV rays." : "Protección cerámica duradera que repele agua, suciedad y rayos UV." },
              { icon: SprayCan, title: t.services.paintCorrection[lang], desc: t.services.paintCorrectionDesc[lang] },
              { icon: Car, title: t.services.fullDetail[lang], desc: t.services.fullDetailDesc[lang] },
              { icon: CircleDot, title: t.services.wheelTire[lang], desc: t.services.wheelTireDesc[lang] },
              { icon: Wind, title: t.services.engineBay[lang], desc: t.services.engineBayDesc[lang] },
              { icon: Gem, title: t.services.headlight[lang], desc: t.services.headlightDesc[lang] },
            ].map((svc, i) => (
              <motion.div
                key={svc.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#DC2626]/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#DC2626]/10 transition-colors duration-300 group-hover:bg-[#DC2626]/20">
                  <svc.icon className="h-6 w-6 text-[#DC2626]" />
                </div>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white">
                  {svc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                  {svc.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.5 }} className="mt-12 text-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "cursor-pointer gap-2 bg-[#DC2626] px-8 font-heading font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#EF4444] hover:shadow-lg hover:shadow-red-500/25")}>
              <MessageCircle className="h-5 w-5" />
              {t.services.cta[lang]}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative border-t border-white/5 bg-[#0A0A0A] py-24 md:py-32">
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading title={t.projects.title[lang]} subtitle={t.projects.subtitle[lang]} />
          <div className="mt-16">
            <ProjectGallery />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative overflow-hidden border-t border-white/5 bg-[#0A0A0A] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 hexagon-pattern" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading title={t.process.title[lang]} subtitle={t.process.subtitle[lang]} />

          <div className="relative mt-20">
            <div className="pointer-events-none absolute left-0 right-0 top-[60px] hidden h-px bg-gradient-to-r from-transparent via-[#DC2626]/30 to-transparent md:block" />
            <div className="grid gap-12 md:grid-cols-4 md:gap-6">
              {[
                { icon: MessageCircle, step: "01", title: t.process.step1[lang], desc: t.process.step1Desc[lang] },
                { icon: CalendarCheck, step: "02", title: t.process.step2[lang], desc: t.process.step2Desc[lang] },
                { icon: Truck, step: "03", title: t.process.step3[lang], desc: t.process.step3Desc[lang] },
                { icon: CheckCircle2, step: "04", title: t.process.step4[lang], desc: t.process.step4Desc[lang] },
              ].map((item, i) => (
                <motion.div key={item.step} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.12 }} viewport={{ once: true }} className="group relative text-center">
                  <div className="relative mx-auto mb-6 flex h-[120px] w-[120px] items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-[#DC2626]/20 transition-colors duration-300 group-hover:border-[#DC2626]/40" />
                    <div className="absolute inset-2 rounded-full bg-[#DC2626]/5 transition-colors duration-300 group-hover:bg-[#DC2626]/10" />
                    <div className="relative flex flex-col items-center">
                      <item.icon className="h-8 w-8 text-[#DC2626] transition-transform duration-300 group-hover:scale-110" />
                      <span className="mt-1 font-heading text-xs font-bold uppercase tracking-widest text-[#DC2626]/50">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white">{item.title}</h3>
                  <p className="mx-auto mt-2 max-w-[220px] text-sm leading-relaxed text-[#A3A3A3]">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 hexagon-pattern" />
        <div className="relative mx-auto max-w-5xl px-6">
          <SectionHeading title={t.whyUs.title[lang]} subtitle={t.whyUs.subtitle[lang]} />
          <div className="mt-16 space-y-0 divide-y divide-white/5">
            {[
              { num: "01", title: t.whyUs.reason1[lang], text: t.whyUs.reason1Desc[lang] },
              { num: "02", title: t.whyUs.reason2[lang], text: t.whyUs.reason2Desc[lang] },
              { num: "03", title: t.whyUs.reason3[lang], text: t.whyUs.reason3Desc[lang] },
            ].map((item, i) => (
              <motion.div key={item.num} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.12 }} className="group grid items-center gap-6 py-10 md:grid-cols-[80px_1fr_1.5fr] md:gap-10">
                <span className="font-heading text-5xl font-bold text-[#DC2626]/20 transition-colors duration-300 group-hover:text-[#DC2626]/50 md:text-6xl">{item.num}</span>
                <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-white">{item.title}</h3>
                <p className="leading-relaxed text-[#A3A3A3]">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden border-y border-white/5">
        <Image src="/images/hero.webp" alt="" fill className="object-cover" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-black/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#DC2626]/15 via-transparent to-[#DC2626]/15" />
        <motion.div {...fadeUp} className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-white md:text-5xl lg:text-6xl">
            {t.cta.title[lang]} <span className="text-gradient">{t.cta.highlight[lang]}</span> {t.cta.titleEnd[lang]}
          </h2>
          <p className="mt-5 text-lg text-white/60 md:text-xl">{t.cta.desc[lang]}</p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "cursor-pointer gap-3 bg-[#DC2626] px-10 py-6 font-heading text-lg font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#EF4444] hover:shadow-xl hover:shadow-red-500/25")}>
              <MessageCircle className="h-6 w-6" />
              {t.cta.whatsapp[lang]}
            </a>
            <a href="tel:+18187938003" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "cursor-pointer gap-2 border-white/20 bg-white/10 px-8 py-6 font-heading text-lg font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/20")}>
              <Phone className="h-5 w-5" />
              {t.cta.call[lang]}
            </a>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 hexagon-pattern" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading title={t.contact.title[lang]} subtitle={t.contact.subtitle[lang]} />

          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0 }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-[#DC2626]/20 bg-[#DC2626]/5 p-6 transition-all duration-300 hover:border-[#DC2626]/40 hover:bg-[#DC2626]/10">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/20 transition-colors duration-300 group-hover:bg-[#DC2626]/30">
                  <MessageCircle className="h-7 w-7 text-[#DC2626]" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">{t.contact.whatsapp[lang]}</h3>
                  <p className="mt-1 text-lg font-medium text-white">(818) 793-8003</p>
                </div>
              </a>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.08 }}>
              <a href="tel:+18187938003" className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 transition-colors duration-300 group-hover:bg-white/10">
                  <Phone className="h-7 w-7 text-white/60" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">{t.contact.phone[lang]}</h3>
                  <p className="mt-1 text-lg font-medium text-white">(818) 793-8003</p>
                  <p className="text-sm text-white/50">(818) 932-7397</p>
                </div>
              </a>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.16 }}>
              <a href="mailto:angelicalhernandez@gmail.com" className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 transition-colors duration-300 group-hover:bg-white/10">
                  <Mail className="h-7 w-7 text-white/60" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">{t.contact.email[lang]}</h3>
                  <p className="mt-1 text-base font-medium text-white">angelicalhernandez@gmail.com</p>
                </div>
              </a>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.24 }}>
              <div className="flex items-center gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5">
                  <Clock className="h-7 w-7 text-white/60" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">{t.contact.hours[lang]}</h3>
                  <p className="mt-1 text-lg font-medium text-white">{t.contact.hoursValue[lang]}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.3 }} className="mt-12 flex items-center justify-center gap-2 text-sm text-[#A3A3A3]">
            <MapPin className="h-4 w-4" />
            <span>{t.contact.area[lang]}</span>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0A0A0A] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <Image src="/images/logo.webp" alt="Lila's Carwash" width={120} height={36} className="h-8 w-auto opacity-60" />
            <nav className="flex flex-wrap justify-center gap-6">
              {[
                { label: t.nav.home[lang], href: "#home" },
                { label: t.nav.services[lang], href: "#services" },
                { label: t.nav.projects[lang], href: "#projects" },
                { label: t.nav.contact[lang], href: "#contact" },
              ].map((link) => (
                <a key={link.href} href={link.href} className="cursor-pointer font-heading text-xs font-medium uppercase tracking-wider text-white/40 transition-colors duration-200 hover:text-white/70">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-8 border-t border-white/5 pt-8 text-center text-sm text-white/30">
            <p>&copy; {new Date().getFullYear()} Lila&apos;s Carwash. {t.footer.rights[lang]}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-green-500/25 transition-transform duration-200 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </motion.a>
    </>
  );
}

export default function Home() {
  return (
    <LangProvider>
      <PageContent />
    </LangProvider>
  );
}
