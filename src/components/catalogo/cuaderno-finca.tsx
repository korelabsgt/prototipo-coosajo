"use client";

import * as React from "react";
import {
  ClipboardList,
  Download,
  Leaf,
  MapPin,
  Trash2,
} from "lucide-react";
import { SplitCta } from "@/components/ui/split-cta";
import { PRACTICAS } from "@/data/practicas";
import { useLocalStorageState } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";

export interface RegistroCuaderno {
  id: string;
  fecha: string;
  municipio: "Olopa" | "Esquipulas";
  lote: string;
  practicaCodigo: string;
  problema: string;
  cantidadRealizada: string;
  seguimiento: string;
  costoMaterialesQ: number;
  jornales: number;
  tarifaJornalQ: number;
}

const REGISTROS_INICIALES: RegistroCuaderno[] = [
  {
    id: "reg-1",
    fecha: "2026-11-18",
    municipio: "Olopa",
    lote: "Lote El Mirador · Tuticopote",
    practicaCodigo: "M09",
    problema: "Surcos de escorrentía en ladera después de lluvias de octubre",
    cantidadRealizada: "85 metros lineales de vetiver",
    seguimiento: "82 metros prendidos y reteniendo sedimento tras dos lluvias",
    costoMaterialesQ: 340,
    jornales: 4,
    tarifaJornalQ: 110,
  },
  {
    id: "reg-2",
    fecha: "2026-12-02",
    municipio: "Esquipulas",
    lote: "Lote La Loma · Chanmagua",
    practicaCodigo: "M06",
    problema: "Cierre de cosecha con focos de frutos brocados",
    cantidadRealizada: "18 trampas artesanales instaladas (1.5 mz)",
    seguimiento:
      "Primera revisión quincenal: 42 brocas capturadas, 2.8% infestación",
    costoMaterialesQ: 225,
    jornales: 2,
    tarifaJornalQ: 110,
  },
  {
    id: "reg-3",
    fecha: "2026-12-10",
    municipio: "Esquipulas",
    lote: "Vivero Comunitario Atulapa",
    practicaCodigo: "M12",
    problema: "Reserva de agua para aclimatación de plántulas en época seca",
    cantidadRealizada: "Tanque 2,500 L conectado a 45 m² de techo",
    seguimiento: "1,850 litros almacenados; cero fugas en bajantes",
    costoMaterialesQ: 1480,
    jornales: 3,
    tarifaJornalQ: 110,
  },
];

interface CuadernoFincaProps {
  practicaCodigo: string;
  onPracticaCodigoChange: (codigo: string) => void;
  onAbrirPractica: (codigo: string) => void;
}

export function CuadernoFinca({
  practicaCodigo,
  onPracticaCodigoChange,
  onAbrirPractica,
}: CuadernoFincaProps) {
  const [registros, setRegistros] = useLocalStorageState<RegistroCuaderno[]>(
    "coosajo_cuaderno_v1",
    REGISTROS_INICIALES
  );

  const [filtroMunicipio, setFiltroMunicipio] = React.useState<
    "Todos" | "Olopa" | "Esquipulas"
  >("Todos");

  const [fecha, setFecha] = React.useState("2026-12-16");
  const [municipio, setMunicipio] = React.useState<"Olopa" | "Esquipulas">(
    "Olopa"
  );
  const [lote, setLote] = React.useState("");
  const [problema, setProblema] = React.useState("");
  const [cantidadRealizada, setCantidadRealizada] = React.useState("");
  const [seguimiento, setSeguimiento] = React.useState("");
  const [costoMaterialesQ, setCostoMaterialesQ] = React.useState(0);
  const [jornales, setJornales] = React.useState(1);
  const [tarifaJornalQ, setTarifaJornalQ] = React.useState(110);

  const agregarRegistro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lote.trim() || !cantidadRealizada.trim()) return;

    const nuevo: RegistroCuaderno = {
      id: `reg-${Date.now()}`,
      fecha,
      municipio,
      lote: lote.trim(),
      practicaCodigo,
      problema: problema.trim() || "Seguimiento preventivo de lote",
      cantidadRealizada: cantidadRealizada.trim(),
      seguimiento: seguimiento.trim() || "Pendiente de evaluación tras evento",
      costoMaterialesQ: Math.max(0, Number(costoMaterialesQ)),
      jornales: Math.max(0, Number(jornales)),
      tarifaJornalQ: Math.max(0, Number(tarifaJornalQ)),
    };

    setRegistros((prev) => [nuevo, ...prev]);
    setLote("");
    setProblema("");
    setCantidadRealizada("");
    setSeguimiento("");
    setCostoMaterialesQ(0);
    setJornales(1);
  };

  const eliminarRegistro = (id: string) => {
    setRegistros((prev) => prev.filter((r) => r.id !== id));
  };

  const registrosFiltrados = React.useMemo(
    () =>
      filtroMunicipio === "Todos"
        ? registros
        : registros.filter((r) => r.municipio === filtroMunicipio),
    [registros, filtroMunicipio]
  );

  const totales = React.useMemo(() => {
    let inversionQ = 0;
    let totalJornales = 0;
    for (const r of registrosFiltrados) {
      inversionQ += r.costoMaterialesQ + r.jornales * r.tarifaJornalQ;
      totalJornales += r.jornales;
    }
    return { inversionQ, totalJornales };
  }, [registrosFiltrados]);

  const exportarCsv = () => {
    const headers = [
      "Fecha",
      "Municipio",
      "Lote",
      "Practica",
      "Problema observado",
      "Medida y cantidad",
      "Resultado / Seguimiento",
      "Materiales (Q)",
      "Jornales",
      "Tarifa jornal (Q)",
      "Costo total (Q)",
    ];
    const filas = registrosFiltrados.map((r) => {
      const total = r.costoMaterialesQ + r.jornales * r.tarifaJornalQ;
      return [
        r.fecha,
        r.municipio,
        r.lote,
        r.practicaCodigo,
        r.problema,
        r.cantidadRealizada,
        r.seguimiento,
        r.costoMaterialesQ,
        r.jornales,
        r.tarifaJornalQ,
        total,
      ]
        .map((val) => `"${String(val).replaceAll('"', '""')}"`)
        .join(",");
    });
    const csv = [headers.join(","), ...filas].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cuaderno-finca-coosajo.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Columna izquierda: Bitácora limpia y métricas sin cajas pesadas */}
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4 rounded-2xl bg-secondary/70 p-5">
          <div>
            <p className="text-xs text-muted-foreground">Labores anotadas</p>
            <p className="mt-1 text-2xl font-extrabold">
              {registrosFiltrados.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Jornales sumados</p>
            <p className="mt-1 text-2xl font-extrabold">
              {totales.totalJornales}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Inversión real</p>
            <p className="mt-1 text-2xl font-extrabold text-[#117A37] dark:text-[#B8E953]">
              Q {totales.inversionQ.toLocaleString("es-GT")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(["Todos", "Olopa", "Esquipulas"] as const).map((mun) => (
              <button
                key={mun}
                type="button"
                onClick={() => setFiltroMunicipio(mun)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                  filtroMunicipio === mun
                    ? "bg-[#117A37] text-white dark:bg-[#B8E953] dark:text-[#0F2318]"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {mun}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={exportarCsv}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#117A37] hover:underline dark:text-[#B8E953] cursor-pointer"
          >
            <Download className="size-3.5" />
            Exportar CSV
          </button>
        </div>

        <div className="divide-y divide-border">
          {registrosFiltrados.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-sm text-muted-foreground">
              <ClipboardList className="mb-2 size-8 opacity-40" />
              No hay registros en este municipio todavía.
            </div>
          ) : (
            registrosFiltrados.map((r) => {
              const practica = PRACTICAS.find(
                (p) => p.codigo === r.practicaCodigo
              );
              const costoTotal =
                r.costoMaterialesQ + r.jornales * r.tarifaJornalQ;
              return (
                <article key={r.id} className="py-5 first:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => onAbrirPractica(r.practicaCodigo)}
                          className="rounded-md bg-[#117A37] px-2 py-0.5 font-mono text-[11px] font-bold text-white hover:opacity-90 cursor-pointer"
                        >
                          {r.practicaCodigo}
                        </button>
                        <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
                          <MapPin className="size-3" />
                          {r.municipio}
                        </span>
                        <span className="text-muted-foreground">· {r.fecha}</span>
                      </div>
                      <h4 className="text-base font-bold">{r.lote}</h4>
                      {practica && (
                        <p className="text-xs text-muted-foreground">
                          {practica.titulo}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-base font-extrabold">
                          Q {costoTotal.toLocaleString("es-GT")}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {r.jornales} jor. + Q {r.costoMaterialesQ} mat.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => eliminarRegistro(r.id)}
                        aria-label="Eliminar registro"
                        className="rounded-full p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                    <p>
                      <strong className="text-foreground">Problema: </strong>
                      {r.problema}
                    </p>
                    <p>
                      <strong className="text-foreground">Labor: </strong>
                      {r.cantidadRealizada}
                    </p>
                    <p>
                      <strong className="text-foreground">Seguimiento: </strong>
                      {r.seguimiento}
                    </p>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Columna derecha: Panel verde bosque estilo "Book a Free Consultation" */}
      <div className="relative pt-5">
        <div className="mx-auto -mb-5 flex size-12 items-center justify-center rounded-full bg-[#117A37] text-[#B8E953] shadow-md ring-4 ring-background">
          <Leaf className="size-5" />
        </div>
        <form
          onSubmit={agregarRegistro}
          className="space-y-4 rounded-3xl bg-[#117A37] p-6 pt-9 text-white shadow-xl dark:bg-[#125B2C] sm:p-8 sm:pt-10"
        >
          <div>
            <h3 className="text-xl font-bold tracking-tight">
              Registrar labor en Cuaderno de Finca
            </h3>
            <p className="mt-1 text-xs text-white/80">
              Guarda fechas, cantidades, sobrevivencia y costos locales en
              quetzales directamente en tu dispositivo.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs font-medium text-white/90">
              <span>Fecha</span>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
                className="w-full rounded-xl bg-white px-3 py-2.5 text-xs text-[#0F2318] outline-none"
              />
            </label>
            <label className="space-y-1 text-xs font-medium text-white/90">
              <span>Municipio</span>
              <select
                value={municipio}
                onChange={(e) =>
                  setMunicipio(e.target.value as "Olopa" | "Esquipulas")
                }
                className="w-full rounded-xl bg-white px-3 py-2.5 text-xs text-[#0F2318] outline-none"
              >
                <option value="Olopa">Olopa</option>
                <option value="Esquipulas">Esquipulas</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1 text-xs font-medium text-white/90">
            <span>Finca / Lote</span>
            <input
              type="text"
              placeholder="Ej. Lote El Cerro, Tuticopote"
              value={lote}
              onChange={(e) => setLote(e.target.value)}
              required
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs text-[#0F2318] placeholder:text-[#52685B] outline-none"
            />
          </label>

          <label className="block space-y-1 text-xs font-medium text-white/90">
            <span>Práctica del catálogo (M01–M16)</span>
            <select
              value={practicaCodigo}
              onChange={(e) => onPracticaCodigoChange(e.target.value)}
              className="w-full rounded-xl bg-white px-3 py-2.5 text-xs text-[#0F2318] outline-none"
            >
              {PRACTICAS.map((p) => (
                <option key={p.codigo} value={p.codigo}>
                  {p.codigo} · {p.titulo}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1 text-xs font-medium text-white/90">
              <span>Problema observado</span>
              <input
                type="text"
                placeholder="Ej. Surcos tras lluvia"
                value={problema}
                onChange={(e) => setProblema(e.target.value)}
                className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs text-[#0F2318] placeholder:text-[#52685B] outline-none"
              />
            </label>
            <label className="block space-y-1 text-xs font-medium text-white/90">
              <span>Cantidad realizada</span>
              <input
                type="text"
                placeholder="Ej. 60 m barrera / 12 trampas"
                value={cantidadRealizada}
                onChange={(e) => setCantidadRealizada(e.target.value)}
                required
                className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs text-[#0F2318] placeholder:text-[#52685B] outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs font-medium text-white/90">
            <span>Resultado / Seguimiento</span>
            <input
              type="text"
              placeholder="Ej. 95% sobrevivencia al cierre del verano"
              value={seguimiento}
              onChange={(e) => setSeguimiento(e.target.value)}
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs text-[#0F2318] placeholder:text-[#52685B] outline-none"
            />
          </label>

          <div className="grid grid-cols-3 gap-2.5">
            <label className="space-y-1 text-xs font-medium text-white/90">
              <span>Materiales (Q)</span>
              <input
                type="number"
                min={0}
                value={costoMaterialesQ}
                onChange={(e) => setCostoMaterialesQ(Number(e.target.value))}
                className="w-full rounded-xl bg-white px-3 py-2 text-xs text-[#0F2318] outline-none"
              />
            </label>
            <label className="space-y-1 text-xs font-medium text-white/90">
              <span>Jornales</span>
              <input
                type="number"
                min={0}
                step={0.5}
                value={jornales}
                onChange={(e) => setJornales(Number(e.target.value))}
                className="w-full rounded-xl bg-white px-3 py-2 text-xs text-[#0F2318] outline-none"
              />
            </label>
            <label className="space-y-1 text-xs font-medium text-white/90">
              <span>Q / jornal</span>
              <input
                type="number"
                min={0}
                value={tarifaJornalQ}
                onChange={(e) => setTarifaJornalQ(Number(e.target.value))}
                className="w-full rounded-xl bg-white px-3 py-2 text-xs text-[#0F2318] outline-none"
              />
            </label>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-black/15 px-4 py-2.5 text-xs">
            <span className="text-white/85">Costo total estimado</span>
            <span className="text-base font-extrabold text-[#B8E953]">
              Q{" "}
              {(
                Math.max(0, costoMaterialesQ) +
                Math.max(0, jornales) * Math.max(0, tarifaJornalQ)
              ).toLocaleString("es-GT")}
            </span>
          </div>

          <SplitCta
            type="submit"
            variant="lime"
            className="w-full justify-between [&>span:first-child]:flex-1"
          >
            Guardar en cuaderno
          </SplitCta>
        </form>
      </div>
    </div>
  );
}
