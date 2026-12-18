"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Leaf,
  MapPin,
  Mountain,
  Search,
  Wind,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Progress } from "@/components/ui/progress";
import { SplitCta } from "@/components/ui/split-cta";
import { CoosajoLogo } from "@/components/coosajo-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { DiagnosticoRapido } from "@/components/catalogo/diagnostico-rapido";
import { FichaPracticaModal } from "@/components/catalogo/ficha-practica-modal";
import { CalculadorasCampo } from "@/components/catalogo/calculadoras-campo";
import { CuadernoFinca } from "@/components/catalogo/cuaderno-finca";
import { MapaWrapper } from "@/components/mapa/mapa-wrapper";
import {
  CATEGORIAS,
  FUENTES_TECNICAS,
  PRACTICAS,
  type CategoriaId,
  type ClimaEtiqueta,
} from "@/data/practicas";
import { useLocalStorageState } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";

const INITIAL_CHECKLIST: Record<string, string[]> = {};

const CLIMA_ETIQUETAS: ClimaEtiqueta[] = [
  "Calor intenso",
  "Viento fuerte",
  "Déficit hídrico",
  "Lluvia intensa",
  "Humedad / Plagas",
  "Granizo",
];

const INSTITUCIONES_ALIADAS = [
  "COOSAJO R.L.",
  "MICOOPE",
  "Anacafé",
  "CATIE",
  "PROTCAFES",
  "PASOLAC",
  "INSIVUMEH",
  "Coffee Cloud",
  "HELVETAS",
  "GIZ",
];

const GALERIA_ARCO = [
  { codigo: "M01", offset: "md:mt-10" },
  { codigo: "M03", offset: "md:mt-3" },
  { codigo: "M04", offset: "md:mt-0" },
  { codigo: "M09", offset: "md:mt-0" },
  { codigo: "M12", offset: "md:mt-3" },
  { codigo: "M14", offset: "md:mt-10" },
];

function SectionEyebrow({
  children,
  centered = false,
}: {
  children: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#117A37] uppercase dark:text-[#B8E953]",
        centered && "justify-center"
      )}
    >
      <span className="h-0.5 w-5 rounded-full bg-[#117A37]/60 dark:bg-[#B8E953]/70" />
      <span>{children}</span>
      <span className="h-0.5 w-5 rounded-full bg-[#117A37]/60 dark:bg-[#B8E953]/70" />
    </div>
  );
}

const EASE_SUAVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: EASE_SUAVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AgroCatalogoApp() {
  const { scrollYProgress } = useScroll();
  const barraProgreso = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const springConfig = { stiffness: 100, damping: 24, restDelta: 0.001 };

  const heroRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroFotoY = useSpring(
    useTransform(heroScroll, [0, 1], [0, 78]),
    springConfig
  );
  const heroMiniY = useSpring(
    useTransform(heroScroll, [0, 1], [0, -68]),
    springConfig
  );

  const collageRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress: collageScroll } = useScroll({
    target: collageRef,
    offset: ["start end", "end start"],
  });
  const collageExtremoY = useSpring(
    useTransform(collageScroll, [0, 1], [58, -58]),
    springConfig
  );
  const collageMedioY = useSpring(
    useTransform(collageScroll, [0, 1], [30, -30]),
    springConfig
  );
  const collageCentroY = useSpring(
    useTransform(collageScroll, [0, 1], [-22, 26]),
    springConfig
  );
  const [busqueda, setBusqueda] = React.useState("");
  const [categoriaActiva, setCategoriaActiva] = React.useState<
    "todas" | CategoriaId
  >("todas");
  const [etiquetaClima, setEtiquetaClima] = React.useState<
    "todas" | ClimaEtiqueta
  >("todas");

  const [practicaActivaCodigo, setPracticaActivaCodigo] = React.useState<
    string | null
  >(null);
  const [practicaCuaderno, setPracticaCuaderno] = React.useState<string>("M01");
  const [lluvia30Dias, setLluvia30Dias] = React.useState(118);

  const [pasosCompletados, setPasosCompletados] = useLocalStorageState<
    Record<string, string[]>
  >("coosajo_checklist_v1", INITIAL_CHECKLIST);

  const totalPasosCatalogo = React.useMemo(
    () => PRACTICAS.reduce((acc, p) => acc + p.procedimiento.length, 0),
    []
  );

  const totalPasosHechos = React.useMemo(() => {
    let sum = 0;
    for (const p of PRACTICAS) {
      sum += (pasosCompletados[p.codigo] ?? []).length;
    }
    return sum;
  }, [pasosCompletados]);

  const togglePaso = (codigo: string, numeroPaso: string) => {
    setPasosCompletados((prev) => {
      const actuales = prev[codigo] ?? [];
      const siguientes = actuales.includes(numeroPaso)
        ? actuales.filter((n) => n !== numeroPaso)
        : [...actuales, numeroPaso];
      return { ...prev, [codigo]: siguientes };
    });
  };

  const practicasFiltradas = React.useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PRACTICAS.filter((p) => {
      if (categoriaActiva !== "todas" && p.categoria !== categoriaActiva) {
        return false;
      }
      if (
        etiquetaClima !== "todas" &&
        !p.etiquetasClima.includes(etiquetaClima)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.codigo.toLowerCase().includes(q) ||
        p.titulo.toLowerCase().includes(q) ||
        p.subcategoria.toLowerCase().includes(q) ||
        p.queEs.toLowerCase().includes(q) ||
        p.implementacion.toLowerCase().includes(q)
      );
    });
  }, [busqueda, categoriaActiva, etiquetaClima]);

  const practicaActiva = React.useMemo(
    () => PRACTICAS.find((p) => p.codigo === practicaActivaCodigo) ?? null,
    [practicaActivaCodigo]
  );

  const abrirPractica = (codigo: string) => {
    setPracticaActivaCodigo(codigo);
  };

  const registrarEnCuaderno = (codigo: string) => {
    setPracticaCuaderno(codigo);
    const el = document.getElementById("cuaderno");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Franja superior verde bosque institucional (estilo referencia) */}
      <div className="bg-[#117A37] text-white dark:bg-[#0D4F25]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="size-3.5 text-[#B8E953]" />
              Olopa y Esquipulas, Chiquimula · Región Trifinio
            </span>
            <span className="hidden text-white/80 sm:inline">
              Manual de Agricultura Climáticamente Inteligente · Café
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold">
              <CheckCircle2 className="size-3 text-[#B8E953]" />
              {totalPasosHechos}/{totalPasosCatalogo} pasos en campo
            </span>
          </div>
        </div>
      </div>

      {/* Navbar limpio y aireado */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md">
        {/* Barra sutil de progreso de lectura */}
        <motion.div
          style={{ scaleX: barraProgreso }}
          className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#117A37] via-[#B8E953] to-[#0B4F8A]"
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a href="#inicio" className="shrink-0">
            <CoosajoLogo variant="compact" />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
            <a href="#guia" className="transition hover:text-foreground">
              Guía de campo
            </a>
            <a href="#catalogo" className="transition hover:text-foreground">
              Catálogo
            </a>
            <a href="#mapa-clima" className="transition hover:text-foreground">
              Mapa y Clima
            </a>
            <a href="#calculadoras" className="transition hover:text-foreground">
              Calculadoras
            </a>
            <a href="#cuaderno" className="transition hover:text-foreground">
              Cuaderno
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#mapa-clima"
              className="hidden items-center gap-2 rounded-full bg-secondary px-3.5 py-2 text-xs font-semibold transition hover:bg-[#B8E953] hover:text-[#0F2318] sm:inline-flex"
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-[#B8E953] text-[#0F2318]">
                <Wind className="size-3" />
              </span>
              Clima en vivo
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* HERO EDITORIAL FOTOGRÁFICO */}
        <section
          ref={heroRef}
          className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
        >
          {/* Gradiente orgánico sutil de fondo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#B8E953]/15 blur-3xl dark:bg-[#117A37]/20"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
              {/* Columna izquierda tipográfica */}
              <div className="space-y-6">
                <BlurFade delay={0.05} inView>
                  <SectionEyebrow>
                    Transformando cafetales frente al clima
                  </SectionEyebrow>
                </BlurFade>

                <BlurFade delay={0.1} inView>
                  <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                    Caficultura Inteligente,{" "}
                    <span className="text-[#117A37] dark:text-[#B8E953]">
                      Cosechas Resilientes
                    </span>
                  </h1>
                </BlurFade>

                <BlurFade delay={0.16} inView>
                  <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    El catálogo paso a paso de{" "}
                    <strong className="font-semibold text-foreground">
                      COOSAJO R.L. es MICOOPE
                    </strong>{" "}
                    para las familias caficultoras de Olopa y Esquipulas: vivero,
                    sombra, viento, control de plagas, suelo, agua y clima en
                    tiempo real.
                  </p>
                </BlurFade>

                <BlurFade delay={0.22} inView>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <SplitCta href="#catalogo" variant="lime">
                      Explorar 16 Prácticas
                    </SplitCta>
                    <a
                      href="#mapa-clima"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-[#117A37]/40 decoration-2 underline-offset-4 transition hover:text-[#117A37] dark:hover:text-[#B8E953]"
                    >
                      Ver mapa climático y viento
                      <ArrowRight className="size-4" />
                    </a>
                  </div>
                </BlurFade>

                {/* Dos tarjetas editoriales suaves como en la referencia */}
                <BlurFade delay={0.28} inView>
                  <div className="grid max-w-md grid-cols-2 gap-4 pt-4">
                    <a
                      href="#guia"
                      className="group flex flex-col justify-between rounded-2xl bg-secondary/75 p-4 transition hover:-translate-y-0.5 hover:bg-secondary"
                    >
                      <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#117A37] text-[#B8E953]">
                        <Leaf className="size-4" />
                      </span>
                      <div className="mt-4">
                        <p className="text-sm font-bold leading-snug">
                          Diagnóstico rápido de finca
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground">
                          Empezar ahora
                          <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => abrirPractica("M01")}
                      className="group relative overflow-hidden rounded-2xl bg-muted text-left cursor-pointer"
                    >
                      <div className="relative h-full min-h-[144px] w-full">
                        <Image
                          src="/images/practicas/m01.jpg"
                          alt="Aclimatación gradual de plántulas en vivero"
                          fill
                          sizes="220px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute right-3 bottom-3 left-3 text-white">
                          <span className="rounded bg-[#B8E953] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0F2318]">
                            M01
                          </span>
                          <p className="mt-1 text-xs font-semibold leading-tight">
                            Vivero y aclimatación
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                </BlurFade>
              </div>

              {/* Columna derecha: Composición fotográfica orgánica con parallax suave */}
              <BlurFade delay={0.18} inView>
                <motion.div
                  style={{ y: heroFotoY }}
                  className="relative mx-auto max-w-lg lg:max-w-none"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[2rem] bg-muted">
                    <Image
                      src="/images/practicas/m02.jpg"
                      alt="Establecimiento del cafetal con árboles de sombra en Olopa y Esquipulas"
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091c10]/65 via-transparent to-transparent" />

                    {/* Píldora flotante limpia sobre la foto */}
                    <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/92 p-4 text-[#0F2318] backdrop-blur-md dark:bg-[#0D1A12]/90 dark:text-white">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-[#117A37] uppercase dark:text-[#B8E953]">
                          Zona cafetalera focal
                        </p>
                        <p className="text-sm font-bold">
                          Olopa · Esquipulas (950–1,650 msnm)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => abrirPractica("M04")}
                        className="rounded-lg bg-[#B8E953] px-3 py-1.5 text-xs font-bold text-[#0F2318] transition hover:bg-[#a9df3e] cursor-pointer"
                      >
                        Ver M04
                      </button>
                    </div>
                  </div>

                  {/* Mini foto flotante secundaria con contra-parallax suave */}
                  <motion.button
                    type="button"
                    style={{ y: heroMiniY }}
                    onClick={() => abrirPractica("M06")}
                    className="group absolute -top-5 -left-5 hidden w-36 overflow-hidden rounded-2xl bg-background p-1.5 shadow-xl transition hover:-translate-y-1 sm:block cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                      <Image
                        src="/images/practicas/m06.jpg"
                        alt="Manejo integrado de broca"
                        fill
                        sizes="144px"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-1.5 px-1 text-[11px] font-bold">
                      M06 · Control Broca
                    </p>
                  </motion.button>
                </motion.div>
              </BlurFade>
            </div>
          </div>
        </section>

        {/* FRANJA DE RESPALDO TÉCNICO / ALIADOS (Marquee suave) */}
        <section className="overflow-hidden bg-secondary/60 py-7">
          <div className="mx-auto mb-3 max-w-7xl px-4 text-center sm:px-6">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Respaldado por metodologías y fuentes técnicas de campo
            </p>
          </div>
          <div className="relative flex overflow-hidden">
            <div className="animate-coosajo-marquee flex shrink-0 items-center gap-12 px-6">
              {[...INSTITUCIONES_ALIADAS, ...INSTITUCIONES_ALIADAS].map(
                (inst, idx) => (
                  <span
                    key={`${inst}-${idx}`}
                    className="text-base font-bold tracking-tight text-foreground/55 transition hover:text-[#117A37] dark:hover:text-[#B8E953] sm:text-lg"
                  >
                    {inst}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* SECCIÓN EDITORIAL + COLLAGE EN ARCO (estilo "About Our Company") */}
        <section
          ref={collageRef}
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24"
        >
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <SectionEyebrow centered>Manual de Campo COOSAJO</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:leading-[1.15]">
              En COOSAJO creemos que cada cafetal merece ser{" "}
              <span className="text-muted-foreground/65">
                productivo, protegido frente al clima y rentable para las
                familias de Olopa y Esquipulas
              </span>
            </h2>
            <div className="mt-7 flex justify-center">
              <SplitCta href="#guia" variant="lime">
                Cómo aplicarlo en tu finca
              </SplitCta>
            </div>
          </ScrollReveal>

          {/* Collage escalonado de 6 fotos reales del PDF con parallax suave */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {GALERIA_ARCO.map(({ codigo, offset }, idx) => {
              const p = PRACTICAS.find((item) => item.codigo === codigo);
              if (!p) return null;
              const yMotion =
                idx === 2 || idx === 3
                  ? collageCentroY
                  : idx === 1 || idx === 4
                    ? collageMedioY
                    : collageExtremoY;
              return (
                <motion.button
                  key={codigo}
                  type="button"
                  style={{ y: yMotion }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_SUAVE }}
                  whileHover={{ y: -6 }}
                  onClick={() => abrirPractica(codigo)}
                  className={cn(
                    "group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted text-left cursor-pointer",
                    offset
                  )}
                >
                  <Image
                    src={p.imagen}
                    alt={p.pieIlustracion}
                    fill
                    sizes="(max-width: 768px) 45vw, 16vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90 transition group-hover:opacity-100" />
                  <div className="absolute right-2.5 bottom-2.5 left-2.5 text-white">
                    <span className="font-mono text-[10px] font-bold text-[#B8E953]">
                      {p.codigo}
                    </span>
                    <p className="line-clamp-2 text-xs font-semibold leading-tight">
                      {p.titulo}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* FRANJA OSCURA FOTOGRÁFICA DE IMPACTO EN NÚMEROS */}
        <section className="relative overflow-hidden bg-[#0B2616] py-14 text-white">
          <Image
            src="/images/practicas/m04.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
            <div className="max-w-xs">
              <p className="text-xs font-semibold tracking-wider text-[#B8E953] uppercase">
                Alcance del Manual
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Nuestro catálogo en números
              </h2>
            </div>

            <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4 md:w-auto md:gap-12">
              <div>
                <p className="text-3xl font-extrabold text-[#B8E953] sm:text-4xl">
                  <NumberTicker value={16} className="text-[#B8E953]" />
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Prácticas técnicas
                </p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-white sm:text-4xl">
                  <NumberTicker
                    value={totalPasosCatalogo}
                    className="text-white"
                  />
                </p>
                <p className="mt-1 text-xs text-white/75">Pasos de campo</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-white sm:text-4xl">
                  <NumberTicker value={3} className="text-white" />
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Ejes: Plantas, Suelo, Agua
                </p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-[#B8E953] sm:text-4xl">
                  <NumberTicker value={2} className="text-[#B8E953]" />
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Municipios focales
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN: GUÍA DE USO Y DIAGNÓSTICO RÁPIDO */}
        <section id="guia" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <ScrollReveal className="mb-12 max-w-2xl space-y-2">
            <SectionEyebrow>Cómo usarlo en su finca</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tres pasos simples antes de intervenir tu cafetal
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <DiagnosticoRapido onSelectPractica={abrirPractica} />
          </ScrollReveal>
        </section>

        {/* CATÁLOGO EDITORIAL DE LAS 16 PRÁCTICAS (estilo "The Outdoor Living Blog") */}
        <section
          id="catalogo"
          className="bg-secondary/45 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <SectionEyebrow centered>Catálogo Completo M01–M16</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Prácticas Agroambientales del Café
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Explora cada ficha con su procedimiento interactivo, materiales,
                beneficios económicos y costos estimados.
              </p>
            </div>

            {/* Filtros limpios sin bordes pesados */}
            <div className="mb-10 flex flex-col gap-4">
              <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
                <div className="relative flex-1 md:max-w-md">
                  <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar M06, roya, broca, acequias, goteo, viento..."
                    className="w-full rounded-full bg-background py-3 pr-4 pl-11 text-sm outline-none ring-1 ring-border transition focus:ring-2 focus:ring-[#117A37] dark:focus:ring-[#B8E953]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: "todas", label: "Todas (16)", icon: null },
                      { id: "plantas", label: "Plantas (8)", icon: Leaf },
                      { id: "suelo", label: "Suelo (5)", icon: Mountain },
                      { id: "agua", label: "Agua (3)", icon: Droplets },
                    ] as const
                  ).map((cat) => {
                    const Icon = cat.icon;
                    const active = categoriaActiva === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategoriaActiva(cat.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm",
                          active
                            ? "bg-[#117A37] text-white dark:bg-[#B8E953] dark:text-[#0F2318]"
                            : "bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {Icon && <Icon className="size-3.5" />}
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-muted-foreground">
                  Clima:
                </span>
                <button
                  type="button"
                  onClick={() => setEtiquetaClima("todas")}
                  className={cn(
                    "rounded-full px-3 py-1 font-medium transition cursor-pointer",
                    etiquetaClima === "todas"
                      ? "bg-foreground text-background"
                      : "bg-background/80 text-muted-foreground hover:text-foreground"
                  )}
                >
                  Todos
                </button>
                {CLIMA_ETIQUETAS.map((et) => (
                  <button
                    key={et}
                    type="button"
                    onClick={() =>
                      setEtiquetaClima((prev) => (prev === et ? "todas" : et))
                    }
                    className={cn(
                      "rounded-full px-3 py-1 font-medium transition cursor-pointer",
                      etiquetaClima === et
                        ? "bg-foreground text-background"
                        : "bg-background/80 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {et}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid editorial limpio (sin cajas ni sombras duras) */}
            {practicasFiltradas.length === 0 ? (
              <div className="rounded-3xl bg-background py-14 text-center text-sm text-muted-foreground">
                No se encontraron prácticas con ese filtro.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setBusqueda("");
                    setCategoriaActiva("todas");
                    setEtiquetaClima("todas");
                  }}
                  className="font-semibold text-[#117A37] underline dark:text-[#B8E953] cursor-pointer"
                >
                  Ver las 16 prácticas
                </button>
              </div>
            ) : (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {practicasFiltradas.map((p, idx) => {
                  const cat = CATEGORIAS[p.categoria];
                  const completados = (pasosCompletados[p.codigo] ?? []).length;
                  const total = p.procedimiento.length;
                  const pct =
                    total > 0 ? Math.round((completados / total) * 100) : 0;

                  return (
                    <motion.article
                      key={p.codigo}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: EASE_SUAVE }}
                      whileHover={{ y: -5 }}
                      onClick={() => abrirPractica(p.codigo)}
                      className="group flex flex-col overflow-hidden rounded-3xl bg-background p-4 transition-colors cursor-pointer"
                    >
                      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-muted">
                        <Image
                          src={p.imagen}
                          alt={p.pieIlustracion}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-lg bg-[#0F2318]/80 px-2.5 py-1 font-mono text-xs font-bold text-[#B8E953] backdrop-blur">
                          {p.codigo}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-4 px-1 pt-4 pb-1">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-muted-foreground">
                              {p.subcategoria}
                            </span>
                            <span className="rounded-md bg-[#117A37] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              {cat.nombreCorto}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold leading-snug tracking-tight transition group-hover:text-[#117A37] dark:group-hover:text-[#B8E953]">
                            {p.titulo}
                          </h3>

                          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {p.queEs}
                          </p>
                        </div>

                        <div className="space-y-3 pt-1">
                          {completados > 0 && (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                                <span>Avance en parcela</span>
                                <span>
                                  {completados}/{total} pasos
                                </span>
                              </div>
                              <Progress value={pct} className="h-1.5" />
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <SplitCta variant="subtle" size="sm">
                              Ver ficha
                            </SplitCta>
                            <span className="text-xs font-medium text-muted-foreground">
                              {total} pasos
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* VISOR TERRITORIAL Y CLIMÁTICO (Leaflet + Viento + Open-Meteo) */}
        <section id="mapa-clima" className="py-20">
          <ScrollReveal className="mx-auto mb-8 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
            <div className="max-w-2xl space-y-2">
              <SectionEyebrow>Visor Territorial · Región Trifinio</SectionEyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Clima, Viento e Hidrografía en Olopa y Esquipulas
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Corrientes de viento animadas en Canvas, ríos con flujo activo,
                satélite ArcGIS, calidad del aire (ICA/PM2.5), histórico de 12
                meses y alertas conectadas a cada ficha.
              </p>
            </div>
          </ScrollReveal>

          <MapaWrapper
            onSelectPractica={abrirPractica}
            onLluvia30DiasChange={setLluvia30Dias}
          />
        </section>

        {/* CALCULADORAS DE CAMPO */}
        <section id="calculadoras" className="bg-secondary/45 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <ScrollReveal className="mb-8 max-w-2xl space-y-2">
              <SectionEyebrow>Herramientas Cuantitativas</SectionEyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Calculadoras de Campo
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Calcula al instante incidencia de roya (M07), broca y trampas
                (M06), captación de lluvia en techos (M12), árboles de sombra
                (M02) y caída de acequias (M15).
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <CalculadorasCampo
                lluvia30Dias={lluvia30Dias}
                onAbrirPractica={abrirPractica}
              />
            </ScrollReveal>
          </div>
        </section>

        {/* CUADERNO DE FINCA (con panel verde bosque estilo referencia) */}
        <section id="cuaderno" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <ScrollReveal className="mb-10 max-w-2xl space-y-2">
            <SectionEyebrow>Seguimiento de Parcela</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Cuaderno de Finca
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Anota fechas, lotes, problemas observados, cantidades realizadas y
              costos locales en quetzales con exportación a CSV.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <CuadernoFinca
              practicaCodigo={practicaCuaderno}
              onPracticaCodigoChange={setPracticaCuaderno}
              onAbrirPractica={abrirPractica}
            />
          </ScrollReveal>
        </section>
      </main>

      {/* FOOTER EDITORIAL ESTILO REFERENCIA */}
      <footer className="bg-secondary/60 pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 pb-12 lg:grid-cols-[1.15fr_1.45fr_0.9fr]">
            <div className="space-y-4">
              <CoosajoLogo variant="full" />
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Catálogo interactivo de tecnologías y buenas prácticas
                productivas de agricultura climáticamente inteligente para el
                café en Olopa y Esquipulas, Chiquimula.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold tracking-wide uppercase">
                Fuentes para ampliar la información
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {FUENTES_TECNICAS.map((f) => (
                  <div key={f.titulo} className="text-xs">
                    <p className="font-bold text-foreground">{f.titulo}</p>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      {f.detalle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold tracking-wide uppercase">
                Galería de Campo
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {["M01", "M02", "M06", "M09", "M12", "M14"].map((cod) => {
                  const p = PRACTICAS.find((item) => item.codigo === cod);
                  if (!p) return null;
                  return (
                    <button
                      key={cod}
                      type="button"
                      onClick={() => abrirPractica(cod)}
                      className="group relative aspect-square overflow-hidden rounded-xl bg-muted cursor-pointer"
                      title={`${p.codigo} · ${p.titulo}`}
                    >
                      <Image
                        src={p.imagen}
                        alt={p.titulo}
                        fill
                        sizes="96px"
                        className="object-cover transition duration-300 group-hover:scale-110"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <span>
              © 2026 COOSAJO R.L. es MICOOPE · Olopa y
              Esquipulas, Chiquimula
            </span>
            <span>Prototipo interactivo · Agricultura Climáticamente Inteligente</span>
          </div>
        </div>
      </footer>

      {/* Modal de Ficha Completa */}
      <FichaPracticaModal
        practica={practicaActiva}
        open={practicaActiva !== null}
        onOpenChange={(open) => {
          if (!open) setPracticaActivaCodigo(null);
        }}
        pasosCompletados={pasosCompletados}
        onTogglePaso={togglePaso}
        onSelectPractica={abrirPractica}
        onRegistrarCuaderno={registrarEnCuaderno}
        lluvia30Dias={lluvia30Dias}
      />
    </div>
  );
}
