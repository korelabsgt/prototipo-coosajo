"use client";

import * as React from "react";
import {
  Bug,
  CloudRain,
  Droplet,
  Leaf,
  Mountain,
  TreePine,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { SplitCta } from "@/components/ui/split-cta";
import { cn } from "@/lib/utils";

interface CalculadorasCampoProps {
  lluvia30Dias?: number;
  initialTab?: "roya" | "broca" | "lluvia" | "sombra" | "acequia";
  compact?: boolean;
  onAbrirPractica?: (codigo: string) => void;
}

export function CalculadorasCampo({
  lluvia30Dias = 118,
  initialTab = "roya",
  compact = false,
  onAbrirPractica,
}: CalculadorasCampoProps) {
  const [tab, setTab] = React.useState<string>(initialTab);

  // Roya (M07)
  const [hojasRevisadas, setHojasRevisadas] = React.useState(80);
  const [hojasRoya, setHojasRoya] = React.useState(8);
  const incidenciaRoya =
    hojasRevisadas > 0
      ? Math.min(100, Math.round((hojasRoya / hojasRevisadas) * 1000) / 10)
      : 0;

  // Broca (M06)
  const [frutosRevisados, setFrutosRevisados] = React.useState(200);
  const [frutosBrocados, setFrutosBrocados] = React.useState(7);
  const [manzanasCafe, setManzanasCafe] = React.useState(1.5);
  const infestacionBroca =
    frutosRevisados > 0
      ? Math.min(
          100,
          Math.round((frutosBrocados / frutosRevisados) * 1000) / 10
        )
      : 0;
  const trampasBroca = Math.ceil(Math.max(0, manzanasCafe) * 12);

  // Captación de lluvia (M12)
  const [areaTecho, setAreaTecho] = React.useState(40);
  const [lluviaMm, setLluviaMm] = React.useState(50);
  const [coefTecho, setCoefTecho] = React.useState(0.8);
  const [demandaDiaria, setDemandaDiaria] = React.useState(80);
  const litrosCaptados = Math.round(
    Math.max(0, areaTecho) * Math.max(0, lluviaMm) * coefTecho
  );
  const diasReserva =
    demandaDiaria > 0
      ? Math.round((litrosCaptados / demandaDiaria) * 10) / 10
      : 0;

  // Sombra (M02)
  const [hectareasSombra, setHectareasSombra] = React.useState(1);
  const [marcoSombra, setMarcoSombra] = React.useState<8 | 10 | 12 | 15>(10);
  const [precioArbol, setPrecioArbol] = React.useState(12);
  const arbolesPorHa = Math.round(10000 / (marcoSombra * marcoSombra));
  const totalArboles = Math.round(arbolesPorHa * Math.max(0, hectareasSombra));
  const costoArboles = totalArboles * Math.max(0, precioArbol);

  // Acequias (M15)
  const [longitudAcequia, setLongitudAcequia] = React.useState(50);
  const [pendientePct, setPendientePct] = React.useState(0.75);
  const caidaTotalCm =
    Math.round(Math.max(0, longitudAcequia) * pendientePct * 10) / 10;

  const inputClass =
    "w-full rounded-xl bg-background px-3.5 py-2.5 text-sm outline-none ring-1 ring-border transition focus:ring-2 focus:ring-[#117A37] dark:focus:ring-[#B8E953]";

  return (
    <div
      className={cn(
        "rounded-3xl bg-secondary/65",
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      )}
    >
      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-2xl bg-background/80 p-1.5">
          <TabsTrigger value="roya" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm">
            <Leaf className="size-3.5 text-amber-500" />
            Roya (M07)
          </TabsTrigger>
          <TabsTrigger value="broca" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm">
            <Bug className="size-3.5 text-rose-500" />
            Broca (M06)
          </TabsTrigger>
          <TabsTrigger value="lluvia" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm">
            <CloudRain className="size-3.5 text-sky-500" />
            Lluvia (M12)
          </TabsTrigger>
          <TabsTrigger value="sombra" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm">
            <TreePine className="size-3.5 text-emerald-600" />
            Sombra (M02)
          </TabsTrigger>
          <TabsTrigger value="acequia" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm">
            <Mountain className="size-3.5 text-amber-600" />
            Acequias (M15)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roya" className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Hojas revisadas en el lote</span>
              <input
                type="number"
                min={1}
                value={hojasRevisadas}
                onChange={(e) => setHojasRevisadas(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Hojas con polvo anaranjado (roya)</span>
              <input
                type="number"
                min={0}
                value={hojasRoya}
                onChange={(e) => setHojasRoya(Number(e.target.value))}
                className={inputClass}
              />
            </label>
          </div>
          <div className="rounded-2xl bg-background p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">
                  Incidencia estimada en lote (Fórmula M07)
                </p>
                <p className="mt-0.5 text-4xl font-extrabold tracking-tight text-[#117A37] dark:text-[#B8E953]">
                  {incidenciaRoya} %
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold",
                  incidenciaRoya < 5
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : incidenciaRoya <= 15
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                )}
              >
                {incidenciaRoya < 5
                  ? "Nivel bajo · Mantener vigilancia"
                  : incidenciaRoya <= 15
                    ? "Alerta media · Revisar sombra y ventilación"
                    : "Incidencia alta · Solicitar visita COOSAJO"}
              </span>
            </div>
            <Progress value={Math.min(100, incidenciaRoya)} className="mt-4 h-2" />
            {onAbrirPractica && (
              <div className="mt-4 flex justify-end">
                <SplitCta
                  variant="subtle"
                  size="sm"
                  onClick={() => onAbrirPractica("M07")}
                >
                  Ver ficha M07
                </SplitCta>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="broca" className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Frutos revisados</span>
              <input
                type="number"
                min={1}
                value={frutosRevisados}
                onChange={(e) => setFrutosRevisados(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Frutos brocados</span>
              <input
                type="number"
                min={0}
                value={frutosBrocados}
                onChange={(e) => setFrutosBrocados(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Área del lote (manzanas)</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={manzanasCafe}
                onChange={(e) => setManzanasCafe(Number(e.target.value))}
                className={inputClass}
              />
            </label>
          </div>
          <div className="grid gap-4 rounded-2xl bg-background p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Porcentaje de frutos brocados
              </p>
              <p className="mt-0.5 text-3xl font-extrabold text-[#117A37] dark:text-[#B8E953]">
                {infestacionBroca} %
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {infestacionBroca >= 3
                  ? "Evalúe con COOSAJO si la broca está expuesta para aplicar Beauveria bassiana."
                  : "Continúe repase post-cosecha y conteo quincenal de trampas."}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Trampas sugeridas (ref. Anacafé: 12 / manzana)
              </p>
              <p className="mt-0.5 text-3xl font-extrabold">
                {trampasBroca} trampas
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Instalar a ~1.5 m de altura con la abertura hacia la calle.
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="lluvia" className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-4">
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Área del techo (m²)</span>
              <input
                type="number"
                min={1}
                value={areaTecho}
                onChange={(e) => setAreaTecho(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Lluvia (mm)</span>
              <input
                type="number"
                min={0}
                value={lluviaMm}
                onChange={(e) => setLluviaMm(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Coeficiente techo</span>
              <select
                value={coefTecho}
                onChange={(e) => setCoefTecho(Number(e.target.value))}
                className={inputClass}
              >
                <option value={0.85}>Lámina metálica (0.85)</option>
                <option value={0.8}>Estándar manual (0.80)</option>
                <option value={0.7}>Teja / rugoso (0.70)</option>
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Consumo diario (L)</span>
              <input
                type="number"
                min={1}
                value={demandaDiaria}
                onChange={(e) => setDemandaDiaria(Number(e.target.value))}
                className={inputClass}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-background p-5">
            <div className="flex items-center gap-8">
              <div>
                <p className="text-xs text-muted-foreground">
                  Agua captada estimada
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-3xl font-extrabold text-sky-600 dark:text-sky-400">
                  <Droplet className="size-5" />
                  {litrosCaptados.toLocaleString("es-GT")} L
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Reserva útil</p>
                <p className="mt-0.5 text-3xl font-extrabold">
                  {diasReserva} días
                </p>
              </div>
            </div>
            <SplitCta
              variant="lime"
              size="sm"
              onClick={() => setLluviaMm(Math.round(lluvia30Dias))}
            >
              Usar lluvia 30d ({Math.round(lluvia30Dias)} mm)
            </SplitCta>
          </div>
        </TabsContent>

        <TabsContent value="sombra" className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Superficie (hectáreas)</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={hectareasSombra}
                onChange={(e) => setHectareasSombra(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Marco de plantación (M02)</span>
              <select
                value={marcoSombra}
                onChange={(e) =>
                  setMarcoSombra(Number(e.target.value) as 8 | 10 | 12 | 15)
                }
                className={inputClass}
              >
                <option value={8}>8 × 8 m (~156/ha)</option>
                <option value={10}>10 × 10 m (~100/ha)</option>
                <option value={12}>12 × 12 m (~69/ha)</option>
                <option value={15}>15 × 15 m (~44/ha)</option>
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Precio por planta (Q)</span>
              <input
                type="number"
                min={0}
                value={precioArbol}
                onChange={(e) => setPrecioArbol(Number(e.target.value))}
                className={inputClass}
              />
            </label>
          </div>
          <div className="grid gap-4 rounded-2xl bg-background p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Puntos de sombra (chalum, cushín, madrecacao, pito)
              </p>
              <p className="mt-0.5 text-3xl font-extrabold text-[#117A37] dark:text-[#B8E953]">
                {totalArboles} árboles
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Costo base en plantas
              </p>
              <p className="mt-0.5 text-3xl font-extrabold">
                Q {costoArboles.toLocaleString("es-GT")}
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="acequia" className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Longitud de la acequia (m)</span>
              <input
                type="number"
                min={1}
                value={longitudAcequia}
                onChange={(e) => setLongitudAcequia(Number(e.target.value))}
                className={inputClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-muted-foreground">
              <span>Caída longitudinal PASOLAC (0.5% – 1.0%)</span>
              <input
                type="number"
                min={0.5}
                max={1}
                step={0.05}
                value={pendientePct}
                onChange={(e) => setPendientePct(Number(e.target.value))}
                className={inputClass}
              />
            </label>
          </div>
          <div className="rounded-2xl bg-background p-5">
            <p className="text-xs text-muted-foreground">
              Desnivel total hacia la descarga protegida
            </p>
            <p className="mt-0.5 text-3xl font-extrabold text-amber-600 dark:text-amber-400">
              {caidaTotalCm} cm de caída total
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Equivalente a{" "}
              <strong>{Math.round(pendientePct * 10 * 10) / 10} cm</strong> cada
              10 m de recorrido.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
