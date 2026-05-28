"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "en" | "es";

const translations = {
  nav: {
    home: { en: "Home", es: "Inicio" },
    services: { en: "Services", es: "Servicios" },
    projects: { en: "Projects", es: "Proyectos" },
    contact: { en: "Contact", es: "Contacto" },
    bookNow: { en: "Book Now", es: "Reservar" },
  },
  hero: {
    subtitle: { en: "Premium Mobile Auto Detailing", es: "Detallado Automotriz Móvil Premium" },
    titleStart: { en: "We Come", es: "Vamos" },
    titleHighlight: { en: "To You", es: "A Ti" },
    description: {
      en: "Professional car detailing at your doorstep in Los Angeles. No waiting in line, no driving across town. Just results.",
      es: "Detallado profesional de autos en tu puerta en Los Ángeles. Sin filas, sin manejar por toda la ciudad. Solo resultados.",
    },
    cta: { en: "Get a Free Quote", es: "Cotización Gratis" },
    ctaSecondary: { en: "Our Services", es: "Nuestros Servicios" },
  },
  stats: {
    cars: { en: "Cars Detailed", es: "Autos Detallados" },
    years: { en: "Years Experience", es: "Años de Experiencia" },
    satisfaction: { en: "Satisfaction", es: "Satisfacción" },
    rating: { en: "Star Rating", es: "Calificación" },
  },
  services: {
    title: { en: "Our Services", es: "Nuestros Servicios" },
    subtitle: {
      en: "From a quick exterior refresh to a complete transformation, we handle every detail with care and precision.",
      es: "Desde un lavado rápido exterior hasta una transformación completa, cuidamos cada detalle con precisión.",
    },
    cta: { en: "Ask About a Service", es: "Pregunta por un Servicio" },
    exteriorWash: { en: "Exterior Wash", es: "Lavado Exterior" },
    exteriorWashDesc: {
      en: "Hand wash with premium soap, wheel cleaning, tire shine, and a streak-free dry for a showroom finish.",
      es: "Lavado a mano con jabón premium, limpieza de rines, brillo de llantas y secado sin marcas.",
    },
    interiorDetail: { en: "Interior Detailing", es: "Detallado Interior" },
    interiorDetailDesc: {
      en: "Deep vacuum, dashboard conditioning, leather treatment.",
      es: "Aspirado profundo, acondicionamiento de tablero, tratamiento de piel.",
    },
    ceramicCoating: { en: "Ceramic Coating", es: "Recubrimiento Cerámico" },
    paintCorrection: { en: "Paint Correction", es: "Corrección de Pintura" },
    paintCorrectionDesc: {
      en: "Multi-step polishing to remove swirl marks and oxidation.",
      es: "Pulido de múltiples pasos para remover marcas y oxidación.",
    },
    fullDetail: { en: "Full Detail Package", es: "Paquete Completo" },
    fullDetailDesc: {
      en: "Complete inside-out transformation. Exterior wash, clay bar, polish, interior deep clean, and protection.",
      es: "Transformación completa de adentro hacia afuera. Lavado exterior, barra de arcilla, pulido, limpieza profunda interior y protección.",
    },
    wheelTire: { en: "Wheel & Tire Care", es: "Rines y Llantas" },
    wheelTireDesc: {
      en: "Rim polishing, tire dressing, and wheel sealant.",
      es: "Pulido de rines, acondicionamiento de llantas y sellador.",
    },
    engineBay: { en: "Engine Bay", es: "Motor" },
    engineBayDesc: {
      en: "Safe degreasing and detailing of your engine.",
      es: "Desengrase seguro y detallado de tu motor.",
    },
    headlight: { en: "Headlight Restoration", es: "Restauración de Faros" },
    headlightDesc: {
      en: "Clear up foggy, yellowed headlights.",
      es: "Elimina la opacidad y amarillamiento de tus faros.",
    },
  },
  projects: {
    title: { en: "Recent Projects", es: "Proyectos Recientes" },
    subtitle: {
      en: "Real results from real clients. Tap any photo to see the full detail.",
      es: "Resultados reales de clientes reales. Toca cualquier foto para ver el detalle.",
    },
  },
  process: {
    title: { en: "How It Works", es: "Cómo Funciona" },
    subtitle: {
      en: "Four simple steps to a spotless ride. No hassle, no wasted time.",
      es: "Cuatro simples pasos para un auto impecable. Sin complicaciones.",
    },
    step1: { en: "Message Us", es: "Escríbenos" },
    step1Desc: {
      en: "Send us a WhatsApp message with your car type and what you need. We reply within minutes.",
      es: "Envíanos un mensaje de WhatsApp con tu tipo de auto y lo que necesitas. Respondemos en minutos.",
    },
    step2: { en: "Book a Time", es: "Agenda tu Cita" },
    step2Desc: {
      en: "Pick a date, time, and location that works for you. Same-day slots are often available.",
      es: "Elige fecha, hora y ubicación. Frecuentemente hay disponibilidad el mismo día.",
    },
    step3: { en: "We Show Up", es: "Llegamos" },
    step3Desc: {
      en: "Our team arrives fully equipped — water, power, products, everything. You don't lift a finger.",
      es: "Nuestro equipo llega con todo — agua, energía, productos, todo. Tú no mueves un dedo.",
    },
    step4: { en: "Drive Clean", es: "Maneja Limpio" },
    step4Desc: {
      en: "Walk out to a car that looks and smells brand new. That's it. No catch.",
      es: "Sal a un auto que se ve y huele como nuevo. Así de simple.",
    },
  },
  whyUs: {
    title: { en: "Why Choose Us", es: "Por Qué Elegirnos" },
    subtitle: {
      en: "We bring the shop to your driveway. Here's why hundreds of LA drivers trust us.",
      es: "Llevamos el taller a tu puerta. Por eso cientos de conductores en LA confían en nosotros.",
    },
    reason1: { en: "We Come To You", es: "Vamos A Ti" },
    reason1Desc: {
      en: "Home, office, gym parking lot — wherever your car is in the Greater Los Angeles area, we show up with everything we need. No drop-offs, no waiting rooms.",
      es: "Casa, oficina, estacionamiento del gym — donde sea que esté tu auto en el área de Los Ángeles, llegamos con todo lo necesario. Sin dejar el auto, sin salas de espera.",
    },
    reason2: { en: "Professional-Grade Only", es: "Solo Calidad Profesional" },
    reason2Desc: {
      en: "We use the same products and equipment found in high-end detail shops. Your daily driver gets the same treatment as a showroom Porsche.",
      es: "Usamos los mismos productos y equipo de los mejores talleres. Tu auto recibe el mismo trato que un Porsche de exhibición.",
    },
    reason3: { en: "Guaranteed Results", es: "Resultados Garantizados" },
    reason3Desc: {
      en: "Not satisfied? We come back and redo it at no extra charge. Every single job is backed by our satisfaction guarantee.",
      es: "¿No quedó como querías? Regresamos y lo rehacemos sin costo extra. Cada trabajo tiene nuestra garantía de satisfacción.",
    },
  },
  cta: {
    title: { en: "Ready for a", es: "¿Listo para un" },
    highlight: { en: "Spotless", es: "Impecable" },
    titleEnd: { en: "Ride?", es: "Viaje?" },
    desc: {
      en: "Send us a message on WhatsApp and we'll get you scheduled. Same-day appointments often available.",
      es: "Envíanos un mensaje por WhatsApp y te agendamos. Frecuentemente hay citas el mismo día.",
    },
    whatsapp: { en: "Message Us on WhatsApp", es: "Escríbenos por WhatsApp" },
    call: { en: "Call Us", es: "Llámanos" },
  },
  contact: {
    title: { en: "Get in Touch", es: "Contáctanos" },
    subtitle: {
      en: "Have questions? Reach out via WhatsApp or give us a call. We respond fast.",
      es: "¿Tienes preguntas? Escríbenos por WhatsApp o llámanos. Respondemos rápido.",
    },
    whatsapp: { en: "WhatsApp", es: "WhatsApp" },
    phone: { en: "Phone", es: "Teléfono" },
    email: { en: "Email", es: "Correo" },
    hours: { en: "Working Hours", es: "Horario" },
    hoursValue: { en: "Mon – Sun, 7am – 7pm", es: "Lun – Dom, 7am – 7pm" },
    area: { en: "Serving the Greater Los Angeles Area", es: "Servicio en toda el área de Los Ángeles" },
  },
  footer: {
    rights: { en: "All rights reserved.", es: "Todos los derechos reservados." },
  },
} as const;

type Translations = typeof translations;

interface LangContextValue {
  lang: Lang;
  toggle: () => void;
  t: Translations;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const toggle = () => setLang((prev) => (prev === "en" ? "es" : "en"));

  return (
    <LangContext.Provider value={{ lang, toggle, t: translations }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
