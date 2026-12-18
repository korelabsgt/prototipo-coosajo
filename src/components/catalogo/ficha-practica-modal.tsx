"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Circle,
  ClipboardPlus,
  Coins,
  Info,
  ListChecks,
  TrendingUp,
  Wrench,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CalculadorasCampo } from "@/components/catalogo/calculadoras-campo";
import { CATEGORIAS, PRACTICAS, type Practica } from "@/data/practicas";
import { cn } from "@/lib/utils";

interface FichaPracticaModalProps {
  practica: Practica | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pasosCompletados: Record<string, string[]>;
  onTogglePaso: (codigo: string, numeroPaso: string) => void;
  onSelectPractica: (codigo: string) => void;
  onRegistrarCuaderno: (codigo: string) => void;
  lluvia30Dias: number;
}

export function FichaPracticaModal({
  practica,
  open,
  onOpenChange,
  pasosCompletados,
  onTogglePaso,
  onSelectPractica,
  onRegistrarCuaderno,
  lluvia30Dias,
}: FichaPracticaModalProps) {
  if (!practica) return null;

  const categoria = CATEGORIAS[practica.categoria];
  const marcados = pasosCompletados[practica.codigo] ?? [];
  const totalPasos = practica.procedimiento.length;
  const pct =
    totalPasos > 0 ? Math.round((marcados.length / totalPasos) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="inset-0 top-0 left-0 h-[100dvh] max-h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 overflow-hidden rounded-none border-0 p-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:h-auto sm:max-h-[92vh] sm:w-full sm:max-w-4xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl">
        <ScrollArea className="h-[100dvh] sm:h-auto sm:max-h-[92vh]">
          <div className="p-5 sm:p-7">
            <DialogHeader className="pr-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-primary px-2.5 py-1 font-mono text-xs font-bold text-primary-foreground">
                  {practica.codigo}
                </span>
                <Badge variant="outline" className={categoria.badgeClass}>
                  {categoria.nombre}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {practica.subcategoria}
                </Badge>
              </div>
              <DialogTitle className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                {practica.titulo}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm">
                Manual de campo COOSAJO · Olopa y Esquipulas, Chiquimula
              </DialogDescription>
            </DialogHeader>

            {/* Encabezado con imagen real del PDF + secciones 1, 2, 3 */}
            <div className="mt-5 grid gap-5 md:grid-cols-[240px_1fr]">
              <figure className="overflow-hidden rounded-xl border border-border bg-muted/40">
                <div className="relative aspect-[2/3] w-full">
                  <Image
                    src={practica.imagen}
                    alt={practica.pieIlustracion}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-border p-2.5 text-xs text-muted-foreground">
                  <strong className="text-foreground">Ilustración.</strong>{" "}
                  {practica.pieIlustracion}
                </figcaption>
              </figure>

              <div className="space-y-4 text-sm">
                <section className="rounded-xl border border-border bg-muted/30 p-3.5">
                  <h4 className="mb-1 flex items-center gap-1.5 font-bold text-foreground">
                    <BookOpenCheck className="size-4 text-primary" />
                    1. Qué es
                  </h4>
                  <p className="leading-relaxed text-muted-foreground">
                    {practica.queEs}
                  </p>
                </section>

                <section className="rounded-xl border border-border bg-muted/30 p-3.5">
                  <h4 className="mb-1 flex items-center gap-1.5 font-bold text-foreground">
                    <Info className="size-4 text-sky-500" />
                    2. Tomar en cuenta
                  </h4>
                  <p className="leading-relaxed text-muted-foreground">
                    {practica.tomarEnCuenta}
                  </p>
                </section>

                <section className="rounded-xl border border-border bg-muted/30 p-3.5">
                  <h4 className="mb-1 flex items-center gap-1.5 font-bold text-foreground">
                    <Wrench className="size-4 text-amber-500" />
                    3. Implementación y materiales
                  </h4>
                  <p className="leading-relaxed text-muted-foreground">
                    {practica.implementacion}
                  </p>
                </section>
              </div>
            </div>

            <Separator className="my-6" />

            {/* 4. Procedimiento paso a paso interactivo */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="flex items-center gap-2 text-base font-bold">
                    <ListChecks className="size-4 text-primary" />
                    4. Procedimiento paso a paso (Checklist de campo)
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Marca cada paso conforme lo aplicas en tu parcela; el
                    avance se guarda en tu dispositivo.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span>
                    {marcados.length}/{totalPasos} pasos ({pct}%)
                  </span>
                </div>
              </div>
              <Progress value={pct} className="h-2" />

              <div className="grid gap-2.5 sm:grid-cols-2">
                {practica.procedimiento.map((paso) => {
                  const hecho = marcados.includes(paso.numero);
                  return (
                    <button
                      key={paso.numero}
                      type="button"
                      onClick={() =>
                        onTogglePaso(practica.codigo, paso.numero)
                      }
                      className={cn(
                        "flex items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer",
                        hecho
                          ? "border-primary/50 bg-primary/10"
                          : "border-border bg-card hover:border-primary/30 hover:bg-muted/30"
                      )}
                    >
                      <div className="mt-0.5 shrink-0">
                        {hecho ? (
                          <CheckCircle2 className="size-5 text-primary" />
                        ) : (
                          <Circle className="size-5 text-muted-foreground/50" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary">
                            {paso.numero}
                          </span>
                          <span
                            className={cn(
                              "text-sm font-bold",
                              hecho && "line-through opacity-80"
                            )}
                          >
                            {paso.titulo}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {paso.detalle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5. Beneficios y 6. Costos */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                <h4 className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  <TrendingUp className="size-4" />
                  5. Beneficios económicos
                </h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {practica.beneficiosEconomicos}
                </p>
              </section>

              <section className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
                <h4 className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
                  <Coins className="size-4" />
                  6. Costos
                </h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {practica.costos}
                </p>
              </section>
            </div>

            {/* Calculadora contextual si aplica */}
            {practica.calculadora && (
              <section className="mt-6 space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-bold">
                  <Calculator className="size-4 text-primary" />
                  Calculadora rápida para {practica.codigo}
                </h4>
                <CalculadorasCampo
                  compact
                  initialTab={practica.calculadora}
                  lluvia30Dias={lluvia30Dias}
                />
              </section>
            )}

            {/* Pie del modal: prácticas relacionadas + acción hacia cuaderno */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  Relacionadas:
                </span>
                {practica.relacionadas.map((relCod) => {
                  const rel = PRACTICAS.find((x) => x.codigo === relCod);
                  return (
                    <button
                      key={relCod}
                      type="button"
                      onClick={() => onSelectPractica(relCod)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium hover:border-primary/50 hover:text-primary cursor-pointer"
                    >
                      <span className="font-mono font-bold">{relCod}</span>
                      {rel ? `· ${rel.titulo}` : ""}
                      <ArrowUpRight className="size-3 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <Button
                onClick={() => {
                  onOpenChange(false);
                  onRegistrarCuaderno(practica.codigo);
                }}
                className="gap-2"
              >
                <ClipboardPlus className="size-4" />
                Registrar en Cuaderno de Finca
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
