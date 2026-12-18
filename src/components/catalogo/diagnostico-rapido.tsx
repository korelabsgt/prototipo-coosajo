"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { SplitCta } from "@/components/ui/split-cta";
import {
  CATEGORIAS,
  COMO_USARLO,
  PRACTICAS,
  SINTOMAS_DIAGNOSTICO,
} from "@/data/practicas";
import { cn } from "@/lib/utils";

interface DiagnosticoRapidoProps {
  onSelectPractica: (codigo: string) => void;
}

export function DiagnosticoRapido({
  onSelectPractica,
}: DiagnosticoRapidoProps) {
  const [seleccionados, setSeleccionados] = React.useState<string[]>([
    "erosion",
  ]);

  const toggleSintoma = (id: string) => {
    setSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const practicasSugeridas = React.useMemo(() => {
    const codigos = new Set<string>();
    for (const s of SINTOMAS_DIAGNOSTICO) {
      if (seleccionados.includes(s.id)) {
        for (const cod of s.practicasRecomendadas) {
          codigos.add(cod);
        }
      }
    }
    return PRACTICAS.filter((p) => codigos.has(p.codigo));
  }, [seleccionados]);

  return (
    <div className="space-y-14">
      {/* 3 pasos editoriales fluidos sin cajas pesadas */}
      <div className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-border">
        {COMO_USARLO.map((item, idx) => (
          <motion.div
            key={item.paso}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={cn("space-y-3", idx > 0 && "md:pl-8")}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#B8E953] text-xs font-extrabold text-[#0F2318]">
                {item.paso}
              </span>
              <h3 className="text-lg font-bold tracking-tight">{item.titulo}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.descripcion}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Selector de síntomas sin cajas duras */}
      <div className="rounded-3xl bg-secondary/65 p-6 sm:p-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#117A37] uppercase dark:text-[#B8E953]">
              <Sparkles className="size-3.5" />
              Asistente de observación en parcela
            </div>
            <h3 className="text-2xl font-bold tracking-tight">
              ¿Qué observas hoy en tu cafetal?
            </h3>
            <p className="text-sm text-muted-foreground">
              Toca una o varias situaciones reales y el manual te mostrará las
              fichas técnicas exactas para actuar.
            </p>
          </div>

          {seleccionados.length > 0 && (
            <button
              type="button"
              onClick={() => setSeleccionados([])}
              className="text-xs font-semibold text-muted-foreground underline underline-offset-4 transition hover:text-foreground cursor-pointer"
            >
              Limpiar selección ({seleccionados.length})
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {SINTOMAS_DIAGNOSTICO.map((s) => {
            const activo = seleccionados.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSintoma(s.id)}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-left text-xs font-medium transition-all cursor-pointer sm:text-sm",
                  activo
                    ? "bg-[#117A37] text-white shadow-sm dark:bg-[#B8E953] dark:text-[#0F2318]"
                    : "bg-background text-foreground hover:bg-background/80"
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-4 shrink-0 items-center justify-center rounded-full transition",
                    activo
                      ? "bg-white/20 dark:bg-black/15"
                      : "bg-secondary text-transparent"
                  )}
                >
                  <Check className="size-3" />
                </span>
                <span>{s.sintoma}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {practicasSugeridas.length > 0 && (
            <motion.div
              key={seleccionados.join(",")}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {practicasSugeridas.map((p) => (
                <div
                  key={p.codigo}
                  onClick={() => onSelectPractica(p.codigo)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectPractica(p.codigo);
                    }
                  }}
                  className="group flex flex-col justify-between gap-4 rounded-2xl bg-background p-4 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={p.imagen}
                        alt={p.pieIlustracion}
                        fill
                        sizes="64px"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#117A37] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          {p.codigo}
                        </span>
                        <span className="text-[11px] font-medium text-muted-foreground">
                          {CATEGORIAS[p.categoria].nombreCorto}
                        </span>
                      </div>
                      <h4 className="line-clamp-2 text-sm font-bold leading-snug">
                        {p.titulo}
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {p.procedimiento.length} pasos guiados
                    </span>
                    <SplitCta variant="subtle" size="sm">
                      Abrir ficha
                    </SplitCta>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
