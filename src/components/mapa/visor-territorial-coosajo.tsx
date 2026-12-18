"use client";

import * as React from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  GeoJSON,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Compass,
  Droplets,
  Gauge,
  Layers,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RefreshCw,
  Satellite,
  Thermometer,
  Waves,
  Wind,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { CapaVientoAnimado } from "@/components/mapa/capa-viento-animado";
import {
  anclaNorteLinea,
  PUNTOS_TERRITORIALES,
  type GeoFeatureCollection,
  type GeoLineString,
  type GeoPolygon,
  type MunicipioProperties,
  type PuntoTerritorial,
  type RioProperties,
} from "@/data/territorio";
import {
  direccionVientoTexto,
  etiquetaIca,
  generarAlertasAgro,
  obtenerClimaEnVivo,
  obtenerPromediosMensuales,
} from "@/lib/clima-api";
import { cn } from "@/lib/utils";

interface VisorTerritorialCoosajoProps {
  onSelectPractica: (codigo: string) => void;
  onLluvia30DiasChange?: (mm: number) => void;
}

function crearIconoPunto(
  punto: PuntoTerritorial,
  activo: boolean,
  atenuado: boolean
): L.DivIcon {
  const esAgencia = punto.tipo === "Agencia COOSAJO";
  const size = activo ? 56 : 42;
  const opacity = atenuado && !activo ? 0.38 : 1;
  const pulseColor = esAgencia ? "#38BDF8" : "#B8E953";

  const pulseHtml = activo
    ? `<span class="coosajo-marker-pulse" style="position:absolute;top:50%;left:50%;width:${size}px;height:${size}px;border-radius:9999px;background:${pulseColor};pointer-events:none;"></span>`
    : "";

  const contenidoHtml = esAgencia
    ? `<div style="
        display:flex;align-items:center;justify-content:center;
        width:100%;height:100%;
        border-radius:9999px;
        background:#ffffff;
        padding:3px;
        overflow:hidden;
      ">
        <img src="/images/coosajo-logo-vertical.png" alt="COOSAJO" style="width:100%;height:100%;object-fit:contain;border-radius:9999px;" />
      </div>`
    : `<div style="
        display:flex;align-items:center;justify-content:center;
        width:100%;height:100%;
        border-radius:9999px;
        background:linear-gradient(135deg, #8B5A2B, #4E2F16);
      ">
        <svg width="${activo ? 28 : 21}" height="${activo ? 28 : 21}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="rotate(-28 12 12)">
            <ellipse cx="12" cy="12" rx="6.2" ry="8.8" fill="#F6E7D2"/>
            <path d="M12 3.5C10.2 7.2 13.8 11.2 12 20.5" stroke="#4E2F16" stroke-width="1.9" stroke-linecap="round"/>
          </g>
        </svg>
      </div>`;

  return L.divIcon({
    className: "coosajo-marker-wrapper",
    html: `<div style="position:relative;width:${size}px;height:${size}px;opacity:${opacity};transition:all 0.2s ease;">
      ${pulseHtml}
      <div style="
        position:relative;
        width:100%;height:100%;
        border-radius:9999px;
        background:#ffffff;
        padding:${esAgencia ? 2 : 3}px;
        border:${activo ? "2px solid #B8E953" : "1px solid rgba(0,0,0,0.12)"};
        box-shadow:0 8px 20px rgba(0,0,0,0.36);
      ">
        ${contenidoHtml}
      </div>
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function ControlZoomYMovil({
  pantallaCompleta,
  onAvisoScroll,
}: {
  pantallaCompleta: boolean;
  onAvisoScroll: () => void;
}) {
  const map = useMap();

  React.useEffect(() => {
    const container = map.getContainer();
    const onWheel = (e: WheelEvent) => {
      if (e.shiftKey || e.ctrlKey || e.metaKey || pantallaCompleta) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 1 : -1;
        map.setZoom(map.getZoom() + delta);
      } else {
        onAvisoScroll();
      }
    };
    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, [map, pantallaCompleta, onAvisoScroll]);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [map, pantallaCompleta]);

  return null;
}

function BotonesZoomInferior() {
  const map = useMap();
  return (
    <div className="pointer-events-auto absolute bottom-3 left-1/2 z-[500] flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background/90 p-1 shadow-lg backdrop-blur-md">
      <button
        type="button"
        onClick={() => map.zoomOut()}
        aria-label="Alejar mapa"
        className="flex size-8 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
      >
        <Minus className="size-4" />
      </button>
      <span className="px-2 text-[11px] font-medium text-muted-foreground select-none">
        Zoom
      </span>
      <button
        type="button"
        onClick={() => map.zoomIn()}
        aria-label="Acercar mapa"
        className="flex size-8 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

function CentrarEnPunto({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  React.useEffect(() => {
    map.panTo([lat, lng], { animate: true, duration: 0.45 });
  }, [map, lat, lng]);
  return null;
}

function TarjetaPuntoCafetalero({
  punto,
  indiceActual,
  totalPuntos,
  onAnterior,
  onSiguiente,
  onCerrar,
  onSelectPractica,
}: {
  punto: PuntoTerritorial;
  indiceActual: number;
  totalPuntos: number;
  onAnterior: () => void;
  onSiguiente: () => void;
  onCerrar: () => void;
  onSelectPractica: (codigo: string) => void;
}) {
  const { data: climaPunto, isLoading } = useQuery({
    queryKey: ["clima-coosajo", punto.id],
    queryFn: () => obtenerClimaEnVivo(punto.lat, punto.lng, punto.nombre),
  });

  const infoIca = climaPunto ? etiquetaIca(climaPunto.ica) : null;
  const alertasPunto = climaPunto ? generarAlertasAgro(climaPunto) : [];
  const alertaPrincipal = alertasPunto[0];

  return (
    <div className="w-full space-y-2 text-xs">
      {/* Cabecera */}
      <div>
        <div className="flex flex-wrap items-center gap-1.5 pr-28">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0B4F8A]/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0B4F8A] uppercase dark:bg-sky-500/15 dark:text-sky-300">
            🇬🇹 {punto.tipo}
          </span>
          <span className="text-[10px] font-semibold text-muted-foreground">
            {punto.altitudMsnm.toLocaleString("es-GT")} msnm
          </span>
        </div>
        <h4 className="mt-1.5 text-[15px] font-extrabold leading-tight text-[#083D68] dark:text-sky-300">
          {punto.nombre.replace("Aldea ", "")}
        </h4>
        <p className="text-[11px] font-medium text-muted-foreground">
          Municipio de {punto.municipio}, Chiquimula
        </p>
      </div>

      {/* Flechas izquierda / derecha + cerrar en esquina superior derecha */}
      <div className="absolute top-3 right-3 flex items-center gap-1">
        <button
          type="button"
          onClick={onAnterior}
          aria-label="Zona cafetalera anterior"
          title="Anterior"
          className="flex size-7 items-center justify-center rounded-full bg-muted text-foreground transition hover:bg-[#117A37] hover:text-white cursor-pointer"
        >
          <ChevronLeft className="size-3.5" />
        </button>
        <span className="min-w-[26px] text-center text-[10px] font-semibold text-muted-foreground">
          {indiceActual + 1}/{totalPuntos}
        </span>
        <button
          type="button"
          onClick={onSiguiente}
          aria-label="Siguiente zona cafetalera"
          title="Siguiente"
          className="flex size-7 items-center justify-center rounded-full bg-muted text-foreground transition hover:bg-[#117A37] hover:text-white cursor-pointer"
        >
          <ChevronRight className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar tarjeta de zona"
          title="Cerrar"
          className="ml-0.5 flex size-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition hover:bg-destructive/15 hover:text-destructive cursor-pointer"
        >
          <X className="size-3.5" />
        </button>
      </div>

      {/* Perfil Cafetalero */}
      <div className="space-y-1 rounded-xl bg-emerald-500/[0.08] p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
            Perfil Cafetalero
          </span>
          <span className="rounded-full bg-[#117A37] px-2 py-0.5 text-[10px] font-bold text-white">
            {punto.altitudMsnm >= 1300 ? "SHB Altura" : "HB / Prime"}
          </span>
        </div>
        <p className="text-xs font-bold text-foreground">
          {punto.clasificacionAltura}
        </p>
        <p className="text-[11px] text-muted-foreground">
          <strong className="text-foreground">Variedades:</strong>{" "}
          {punto.variedades}
        </p>
        <p className="text-[11px] text-muted-foreground">
          <strong className="text-foreground">Sombra ideal:</strong>{" "}
          {punto.sombraIdeal}
        </p>
      </div>

      {/* Climatología Actual */}
      <div className="space-y-1.5 rounded-xl bg-amber-500/[0.09] p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider text-amber-900 uppercase dark:text-amber-300">
            Climatología Actual
          </span>
          <span className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
            {isLoading || !climaPunto
              ? "--°C"
              : `${Math.round(climaPunto.temperaturaC)}°C`}
          </span>
        </div>

        {isLoading || !climaPunto ? (
          <p className="py-1 text-[11px] text-muted-foreground">
            Consultando estación Open-Meteo...
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[11px]">
              <p>
                Sensación:{" "}
                <strong className="text-foreground">
                  {Math.round(climaPunto.sensacionC)}°C
                </strong>
              </p>
              <p>
                Humedad:{" "}
                <strong className="text-foreground">
                  {Math.round(climaPunto.humedadPct)}%
                </strong>
              </p>
              <p>
                Lluvia:{" "}
                <strong className="text-foreground">
                  {climaPunto.precipitacionMm} mm
                </strong>
              </p>
              <p>
                Nubosidad:{" "}
                <strong className="text-foreground">
                  {Math.round(climaPunto.nubosidadPct)}%
                </strong>
              </p>
              <p>
                Viento:{" "}
                <strong className="text-foreground">
                  {Math.round(climaPunto.vientoKmh)} km/h{" "}
                  {direccionVientoTexto(climaPunto.vientoDireccionDeg)} (
                  {Math.round(climaPunto.vientoDireccionDeg)}°)
                </strong>
              </p>
              <p>
                Ráfagas:{" "}
                <strong className="text-foreground">
                  {Math.round(climaPunto.rafagasKmh)} km/h
                </strong>
              </p>
            </div>

            <div className="space-y-0.5 border-t border-amber-500/15 pt-1 text-[10px] text-muted-foreground">
              <p>
                Presión: {Math.round(climaPunto.presionHpa)} hPa · Lluvia 30d:{" "}
                {Math.round(climaPunto.lluvia30DiasMm)} mm · Open-Meteo
              </p>
              <p>
                Aire:{" "}
                <strong className={infoIca?.colorClass}>
                  ICA {Math.round(climaPunto.ica)} ({infoIca?.texto})
                </strong>{" "}
                · PM2.5: {climaPunto.pm25.toFixed(1)} µg/m³ · Copernicus CAMS
              </p>
            </div>
          </>
        )}
      </div>

      {/* Recomendación + botones */}
      <div className="space-y-1.5">
        {alertaPrincipal && (
          <p className="text-[11px] leading-snug text-muted-foreground">
            <strong className="text-foreground">Enfoque:</strong>{" "}
            {alertaPrincipal.titulo}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {punto.practicasPrioritarias.map((cod) => (
            <button
              key={cod}
              type="button"
              onClick={() => onSelectPractica(cod)}
              className="rounded-lg bg-[#117A37] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#0e682e] cursor-pointer"
            >
              Ver {cod} ↗
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function VisorTerritorialCoosajo({
  onSelectPractica,
  onLluvia30DiasChange,
}: VisorTerritorialCoosajoProps) {
  const [puntoActivo, setPuntoActivo] = React.useState<PuntoTerritorial>(
    PUNTOS_TERRITORIALES[1] // Olopa Cabecera por defecto
  );
  const [modoBase, setModoBase] = React.useState<"satelite" | "calles">(
    "satelite"
  );
  const [mostrarViento, setMostrarViento] = React.useState(true);
  const [mostrarHidrografia, setMostrarHidrografia] = React.useState(true);
  const [mostrarMunicipios, setMostrarMunicipios] = React.useState(true);
  const [panelAbierto, setPanelAbierto] = React.useState<
    "clima" | "capas" | null
  >(null);
  const [pantallaCompleta, setPantallaCompleta] = React.useState(false);
  const [mesSeleccionado, setMesSeleccionado] = React.useState<string>("");
  const [tarjetaAbierta, setTarjetaAbierta] = React.useState(false);
  const [avisoScrollVisible, setAvisoScrollVisible] = React.useState(false);
  const avisoTimeoutRef = React.useRef<number | null>(null);

  const seleccionarYAbrirPunto = React.useCallback((punto: PuntoTerritorial) => {
    setPuntoActivo(punto);
    setTarjetaAbierta(true);
  }, []);

  const navegarPunto = React.useCallback(
    (delta: -1 | 1) => {
      const idx = PUNTOS_TERRITORIALES.findIndex(
        (item) => item.id === puntoActivo.id
      );
      const base = idx >= 0 ? idx : 0;
      const nextIdx =
        (base + delta + PUNTOS_TERRITORIALES.length) %
        PUNTOS_TERRITORIALES.length;
      setPuntoActivo(PUNTOS_TERRITORIALES[nextIdx]);
      setTarjetaAbierta(true);
    },
    [puntoActivo.id]
  );

  const indiceActivo = React.useMemo(() => {
    const idx = PUNTOS_TERRITORIALES.findIndex(
      (item) => item.id === puntoActivo.id
    );
    return idx >= 0 ? idx : 0;
  }, [puntoActivo.id]);

  const dispararAvisoScroll = React.useCallback(() => {
    setAvisoScrollVisible(true);
    if (avisoTimeoutRef.current) {
      window.clearTimeout(avisoTimeoutRef.current);
    }
    avisoTimeoutRef.current = window.setTimeout(() => {
      setAvisoScrollVisible(false);
    }, 2200);
  }, []);

  React.useEffect(() => {
    if (pantallaCompleta) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [pantallaCompleta]);

  const {
    data: clima,
    isLoading: cargandoClima,
    isFetching: actualizandoClima,
    refetch: recargarClima,
  } = useQuery({
    queryKey: ["clima-coosajo", puntoActivo.id],
    queryFn: () =>
      obtenerClimaEnVivo(
        puntoActivo.lat,
        puntoActivo.lng,
        puntoActivo.nombre
      ),
  });

  const { data: promediosMensuales = [] } = useQuery({
    queryKey: ["promedios-coosajo", puntoActivo.id],
    queryFn: () => obtenerPromediosMensuales(puntoActivo.lat, puntoActivo.lng),
  });

  const { data: municipiosGeo } = useQuery<
    GeoFeatureCollection<GeoPolygon, MunicipioProperties>
  >({
    queryKey: ["geo-coosajo-municipios"],
    queryFn: async () => {
      const res = await fetch("/geo/coosajo-municipios.geojson");
      if (!res.ok) throw new Error("No se pudo cargar municipios GeoJSON");
      return res.json();
    },
    staleTime: Infinity,
  });

  const { data: hidrografiaGeo } = useQuery<
    GeoFeatureCollection<GeoLineString, RioProperties>
  >({
    queryKey: ["geo-coosajo-hidrografia"],
    queryFn: async () => {
      const res = await fetch("/geo/coosajo-hidrografia.geojson");
      if (!res.ok) throw new Error("No se pudo cargar hidrografía GeoJSON");
      return res.json();
    },
    staleTime: Infinity,
  });

  React.useEffect(() => {
    if (clima && onLluvia30DiasChange) {
      onLluvia30DiasChange(clima.lluvia30DiasMm);
    }
  }, [clima, onLluvia30DiasChange]);

  const mesActivo = React.useMemo(() => {
    if (promediosMensuales.length === 0) return null;
    if (mesSeleccionado) {
      const found = promediosMensuales.find((m) => m.mesKey === mesSeleccionado);
      if (found) return found;
    }
    return promediosMensuales[promediosMensuales.length - 1];
  }, [promediosMensuales, mesSeleccionado]);

  const alertas = React.useMemo(
    () => (clima ? generarAlertasAgro(clima) : []),
    [clima]
  );

  const infoIca = clima ? etiquetaIca(clima.ica) : null;

  return (
    <div
      className={cn(
        "relative flex w-full flex-col overflow-hidden bg-card transition-all",
        pantallaCompleta
          ? "fixed inset-0 z-[9990] h-screen w-screen rounded-none"
          : "border-y border-border"
      )}
    >
      {/* Barra superior del visor */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card/95 px-4 py-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5 border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300">
            <Compass className="size-3.5" />
            Región Trifinio · Chiquimula
          </Badge>
          <Badge variant="outline" className="gap-1 text-xs">
            INSIVUMEH: Valles de Oriente
          </Badge>
          {clima?.esFallback && (
            <Badge variant="outline" className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">
              Modo referencial sin conexión
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PUNTOS_TERRITORIALES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => seleccionarYAbrirPunto(p)}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                puntoActivo.id === p.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {p.municipio === "Olopa" ? "Olopa" : "Esquipulas"} ·{" "}
              {p.nombre.split("·")[0].replace("Aldea ", "").trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Contenedor principal del mapa */}
      <div
        className={cn(
          "relative w-full",
          pantallaCompleta ? "flex-1" : "h-[680px] sm:h-[760px]"
        )}
      >
        <MapContainer
          center={[14.624, -89.33]}
          zoom={11}
          minZoom={9}
          maxZoom={17}
          scrollWheelZoom={false}
          zoomControl={false}
          className="h-full w-full z-0"
        >
          {modoBase === "satelite" ? (
            <>
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution="Esri World Imagery"
              />
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
                opacity={0.75}
              />
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                opacity={0.9}
              />
            </>
          ) : (
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          )}

          {mostrarMunicipios && municipiosGeo && (
            <>
              {/* Halo exterior oscuro para máximo contraste sobre satélite */}
              <GeoJSON
                key="municipios-halo"
                data={municipiosGeo}
                interactive={false}
                style={() => ({
                  color: "#06140c",
                  weight: 5.5,
                  opacity: 0.65,
                  fillOpacity: 0,
                })}
              />
              <GeoJSON
                key="municipios-fill"
                data={municipiosGeo}
                style={(feature) => {
                  const props = feature?.properties as
                    | MunicipioProperties
                    | undefined;
                  const esOlopa = props?.nombre === "Olopa";
                  return {
                    color: esOlopa ? "#B8E953" : "#38BDF8",
                    weight: 2.8,
                    opacity: 0.98,
                    fillColor: esOlopa ? "#22c55e" : "#0ea5e9",
                    fillOpacity: 0.14,
                  };
                }}
                onEachFeature={(feature, layer) => {
                  const props = feature.properties as MunicipioProperties;
                  const esOlopa = props.nombre === "Olopa";
                  layer.bindTooltip(
                    `<strong>${props.nombre}</strong> (${props.departamento})<br/><span>${props.altitudRango}</span>`,
                    { sticky: true }
                  );
                  layer.on({
                    mouseover: () => {
                      (layer as L.Path).setStyle({
                        weight: 4,
                        fillOpacity: 0.25,
                      });
                    },
                    mouseout: () => {
                      (layer as L.Path).setStyle({
                        color: esOlopa ? "#B8E953" : "#38BDF8",
                        weight: 2.8,
                        fillOpacity: 0.14,
                      });
                    },
                  });
                }}
              />
            </>
          )}

          {mostrarHidrografia &&
            hidrografiaGeo?.features.map((rio) => {
              const coords = rio.geometry.coordinates.map(
                (c) => [c[1], c[0]] as [number, number]
              );
              const props = rio.properties as RioProperties;
              const ancla = anclaNorteLinea(rio.geometry.coordinates);
              return (
                <React.Fragment key={props.id}>
                  {/* Trazo base del río */}
                  <Polyline
                    positions={coords}
                    pathOptions={{
                      color: "#0284c7",
                      weight: 4.5,
                      opacity: 0.5,
                    }}
                  />
                  {/* Trazo animado de corriente */}
                  <Polyline
                    positions={coords}
                    pathOptions={{
                      color: "#7dd3fc",
                      weight: 2.2,
                      opacity: 0.95,
                      dashArray: "8 6",
                      className: "siget-rio-flujo",
                    }}
                  >
                    <Tooltip sticky>
                      <div>
                        <div className="font-semibold">{props.nombre}</div>
                        <div className="text-[11px] opacity-80">
                          {props.municipios} · ~{props.longitudKm} km
                        </div>
                      </div>
                    </Tooltip>
                    <Popup position={ancla}>
                      <div className="max-w-[230px] space-y-1.5 text-xs">
                        <p className="font-semibold text-sky-600 dark:text-sky-400">
                          {props.nombre}
                        </p>
                        <p className="text-muted-foreground">
                          {props.subcuenca} · ~{props.longitudKm} km
                        </p>
                        <p>{props.usoAgroambiental}</p>
                      </div>
                    </Popup>
                  </Polyline>
                </React.Fragment>
              );
            })}

          {PUNTOS_TERRITORIALES.map((p) => {
            const esActivo = puntoActivo.id === p.id;
            const nombreCorto = p.nombre.replace("Aldea ", "");
            return (
              <Marker
                key={`${p.id}-${esActivo && tarjetaAbierta ? "active" : "idle"}`}
                position={[p.lat, p.lng]}
                zIndexOffset={esActivo ? 1000 : 0}
                icon={crearIconoPunto(p, esActivo, tarjetaAbierta)}
                eventHandlers={{
                  click: () => seleccionarYAbrirPunto(p),
                }}
              >
                {esActivo && tarjetaAbierta ? (
                  <Tooltip
                    permanent
                    direction="top"
                    offset={[0, -30]}
                    className="coosajo-pin-label"
                  >
                    {nombreCorto}
                  </Tooltip>
                ) : (
                  <Tooltip direction="top" offset={[0, -22]}>
                    {nombreCorto}
                  </Tooltip>
                )}
              </Marker>
            );
          })}

          <CapaVientoAnimado
            visible={mostrarViento}
            velocidadKmh={clima?.vientoKmh ?? 14}
            direccionDeg={clima?.vientoDireccionDeg ?? 68}
          />
          <CentrarEnPunto lat={puntoActivo.lat} lng={puntoActivo.lng} />
          <ControlZoomYMovil
            pantallaCompleta={pantallaCompleta}
            onAvisoScroll={dispararAvisoScroll}
          />
          <BotonesZoomInferior />
        </MapContainer>

        {/* Tarjeta flotante fija: derecha en PC, abajo en móvil (sin mover el mapa) */}
        <AnimatePresence>
          {tarjetaAbierta && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto absolute right-3 bottom-14 left-3 z-[520] max-h-[60%] overflow-y-auto rounded-2xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur-md sm:top-16 sm:right-3 sm:bottom-auto sm:left-auto sm:max-h-[calc(100%-5.5rem)] sm:w-[360px]"
            >
              <TarjetaPuntoCafetalero
                punto={puntoActivo}
                indiceActual={indiceActivo}
                totalPuntos={PUNTOS_TERRITORIALES.length}
                onAnterior={() => navegarPunto(-1)}
                onSiguiente={() => navegarPunto(1)}
                onCerrar={() => setTarjetaAbierta(false)}
                onSelectPractica={onSelectPractica}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controles flotantes izquierda: botones colapsables (priorizan el mapa) */}
        <div className="pointer-events-none absolute top-3 left-3 z-[500] flex flex-col gap-2">
          <div className="pointer-events-auto flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={panelAbierto === "clima" ? "default" : "secondary"}
              onClick={() =>
                setPanelAbierto((prev) => (prev === "clima" ? null : "clima"))
              }
              className="gap-1.5 shadow-md backdrop-blur-md"
            >
              <Thermometer className="size-3.5" />
              Clima y Alertas
              {clima && !tarjetaAbierta && (
                <span className="ml-1 rounded bg-background/20 px-1.5 py-0.5 text-[11px] font-semibold">
                  {clima.temperaturaC.toFixed(1)}°C
                </span>
              )}
            </Button>

            <Button
              size="sm"
              variant={panelAbierto === "capas" ? "default" : "secondary"}
              onClick={() =>
                setPanelAbierto((prev) => (prev === "capas" ? null : "capas"))
              }
              className="gap-1.5 shadow-md backdrop-blur-md"
            >
              <Layers className="size-3.5" />
              Capas
            </Button>
          </div>

          <AnimatePresence>
            {panelAbierto === "capas" && (
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-auto w-72 rounded-xl border border-border bg-background/95 p-3.5 shadow-xl backdrop-blur-md"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Capas del Visor
                  </span>
                  <button
                    type="button"
                    onClick={() => setPanelAbierto(null)}
                    aria-label="Cerrar panel de capas"
                    className="rounded p-1 hover:bg-muted"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-muted p-1">
                    <button
                      type="button"
                      onClick={() => setModoBase("satelite")}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-md py-1.5 font-medium transition cursor-pointer",
                        modoBase === "satelite"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground"
                      )}
                    >
                      <Satellite className="size-3.5" />
                      Satélite
                    </button>
                    <button
                      type="button"
                      onClick={() => setModoBase("calles")}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-md py-1.5 font-medium transition cursor-pointer",
                        modoBase === "calles"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground"
                      )}
                    >
                      <MapPin className="size-3.5" />
                      Calles
                    </button>
                  </div>

                  <label className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium">
                      <Wind className="size-3.5 text-emerald-500" />
                      Corrientes de viento (Canvas)
                    </span>
                    <Switch
                      checked={mostrarViento}
                      onCheckedChange={setMostrarViento}
                    />
                  </label>

                  <label className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium">
                      <Waves className="size-3.5 text-sky-500" />
                      Hidrografía animada
                    </span>
                    <Switch
                      checked={mostrarHidrografia}
                      onCheckedChange={setMostrarHidrografia}
                    />
                  </label>

                  <label className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium">
                      <Layers className="size-3.5 text-amber-500" />
                      Límites Olopa / Esquipulas
                    </span>
                    <Switch
                      checked={mostrarMunicipios}
                      onCheckedChange={setMostrarMunicipios}
                    />
                  </label>
                </div>
              </motion.div>
            )}

            {panelAbierto === "clima" && (
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-auto max-h-[420px] w-80 overflow-y-auto rounded-xl border border-border bg-background/95 p-3.5 shadow-xl backdrop-blur-md sm:w-96"
              >
                <div className="mb-2.5 flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-primary">
                      {puntoActivo.municipio} · {puntoActivo.altitudMsnm} msnm
                    </p>
                    <h4 className="text-sm font-bold leading-tight">
                      {puntoActivo.nombre}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => recargarClima()}
                      aria-label="Actualizar clima"
                      className="rounded p-1 hover:bg-muted"
                    >
                      <RefreshCw
                        className={cn(
                          "size-3.5",
                          actualizandoClima && "animate-spin"
                        )}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPanelAbierto(null)}
                      aria-label="Cerrar panel de clima"
                      className="rounded p-1 hover:bg-muted"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                </div>

                {cargandoClima || !clima ? (
                  <p className="py-6 text-center text-xs text-muted-foreground">
                    Consultando Open-Meteo en vivo...
                  </p>
                ) : (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-lg bg-muted/70 p-2">
                        <span className="text-[10px] text-muted-foreground">
                          Temperatura
                        </span>
                        <p className="text-base font-bold">
                          {clima.temperaturaC.toFixed(1)} °C
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          Sens. {clima.sensacionC.toFixed(1)} °C
                        </span>
                      </div>
                      <div className="rounded-lg bg-muted/70 p-2">
                        <span className="text-[10px] text-muted-foreground">
                          Viento ({direccionVientoTexto(clima.vientoDireccionDeg)})
                        </span>
                        <p className="text-base font-bold">
                          {Math.round(clima.vientoKmh)} km/h
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          Ráfagas {Math.round(clima.rafagasKmh)} km/h
                        </span>
                      </div>
                      <div className="rounded-lg bg-muted/70 p-2">
                        <span className="text-[10px] text-muted-foreground">
                          Humedad
                        </span>
                        <p className="text-base font-bold">
                          {Math.round(clima.humedadPct)}%
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          Nubes {Math.round(clima.nubosidadPct)}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5">
                        <CloudRain className="size-3.5 text-sky-500" />
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            Lluvia 30d
                          </div>
                          <div className="font-semibold">
                            {Math.round(clima.lluvia30DiasMm)} mm
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5">
                        <Gauge className="size-3.5 text-indigo-500" />
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            Presión
                          </div>
                          <div className="font-semibold">
                            {Math.round(clima.presionHpa)} hPa
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5">
                        <Droplets className="size-3.5 text-emerald-500" />
                        <div>
                          <div className="text-[10px] text-muted-foreground">
                            ICA · PM2.5
                          </div>
                          <div className={cn("font-semibold", infoIca?.colorClass)}>
                            {Math.round(clima.ica)} · {clima.pm25.toFixed(1)}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Selector de promedio mensual (12 meses) */}
                    {promediosMensuales.length > 0 && mesActivo && (
                      <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="font-semibold">
                            Promedio mensual (12m)
                          </span>
                          <select
                            aria-label="Seleccionar mes promedio"
                            value={mesActivo.mesKey}
                            onChange={(e) => setMesSeleccionado(e.target.value)}
                            className="rounded border border-border bg-background px-1.5 py-0.5 text-[11px]"
                          >
                            {promediosMensuales.map((m) => (
                              <option key={m.mesKey} value={m.mesKey}>
                                {m.etiqueta}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-[11px]">
                          <div>
                            <span className="text-muted-foreground">Temp. media</span>
                            <p className="font-semibold">{mesActivo.tempMediaC} °C</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Lluvia mes</span>
                            <p className="font-semibold">{mesActivo.lluviaTotalMm} mm</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Viento máx.</span>
                            <p className="font-semibold">{mesActivo.vientoMaxMedioKmh} km/h</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Alertas conectadas al catálogo */}
                    <div className="space-y-1.5">
                      <span className="font-semibold text-muted-foreground">
                        Recomendación agroambiental en vivo
                      </span>
                      {alertas.map((a) => (
                        <div
                          key={a.id}
                          className="rounded-lg border border-border bg-card p-2"
                        >
                          <div className="flex items-start gap-1.5">
                            <AlertTriangle
                              className={cn(
                                "mt-0.5 size-3.5 shrink-0",
                                a.nivel === "alta"
                                  ? "text-amber-500"
                                  : a.nivel === "media"
                                    ? "text-sky-500"
                                    : "text-emerald-500"
                              )}
                            />
                            <div className="space-y-1">
                              <p className="font-semibold leading-snug">
                                {a.titulo}
                              </p>
                              <p className="text-[11px] text-muted-foreground">
                                {a.detalle}
                              </p>
                              <div className="flex flex-wrap gap-1 pt-0.5">
                                {a.practicas.map((cod) => (
                                  <button
                                    key={cod}
                                    type="button"
                                    onClick={() => onSelectPractica(cod)}
                                    className="rounded bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary hover:bg-primary/25 cursor-pointer"
                                  >
                                    Abrir {cod}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Botón Pantalla Completa + Leyenda de Viento arriba derecha */}
        <div className="pointer-events-none absolute top-3 right-3 z-[500] flex flex-col items-end gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setPantallaCompleta((v) => !v)}
            className="pointer-events-auto gap-1.5 shadow-md backdrop-blur-md"
          >
            {pantallaCompleta ? (
              <>
                <Minimize2 className="size-3.5" />
                Salir pantalla completa
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5" />
                Pantalla completa
              </>
            )}
          </Button>

          {clima && !tarjetaAbierta && (
            <div className="pointer-events-auto hidden rounded-xl border border-border bg-background/90 px-3 py-2 text-xs shadow-md backdrop-blur-md sm:block">
              <div className="flex items-center gap-2 font-semibold">
                <Wind className="size-3.5 text-emerald-500" />
                <span>
                  {Math.round(clima.vientoKmh)} km/h{" "}
                  {direccionVientoTexto(clima.vientoDireccionDeg)}
                </span>
                <span className="text-muted-foreground">·</span>
                <span>{clima.temperaturaC.toFixed(1)} °C</span>
                <span className="text-muted-foreground">·</span>
                <span>{Math.round(clima.humedadPct)}% HR</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="inline-block size-2 rounded-full bg-sky-300" /> &lt;10
                <span className="inline-block size-2 rounded-full bg-emerald-400" /> 10–18
                <span className="inline-block size-2 rounded-full bg-amber-400" /> 18–28
                <span className="inline-block size-2 rounded-full bg-rose-400" /> &gt;28 km/h
              </div>
            </div>
          )}
        </div>

        {/* Aviso de scroll sobre el mapa */}
        <AnimatePresence>
          {avisoScrollVisible && !pantallaCompleta && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-none absolute bottom-14 left-1/2 z-[550] -translate-x-1/2 rounded-full border border-border bg-background/95 px-3.5 py-1.5 text-xs font-medium shadow-lg backdrop-blur"
            >
              Mantén <kbd className="rounded bg-muted px-1">Ctrl</kbd> /{" "}
              <kbd className="rounded bg-muted px-1">Shift</kbd> + rueda o usa{" "}
              <strong>+ / −</strong> para hacer zoom
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pie resumen rápido debajo del visor */}
      <div className="grid gap-3 border-t border-border bg-muted/30 px-4 py-3 text-xs sm:grid-cols-3">
        <div className="flex items-center justify-between sm:justify-start sm:gap-2">
          <span className="text-muted-foreground">Punto seleccionado:</span>
          <span className="font-semibold">{puntoActivo.nombre}</span>
        </div>
        <div className="flex items-center justify-between sm:justify-start sm:gap-2">
          <span className="text-muted-foreground">Clima / Lluvia 30d:</span>
          <span className="font-semibold">
            {clima
              ? `${clima.temperaturaC.toFixed(1)} °C · ${Math.round(clima.humedadPct)}% HR · ${Math.round(clima.lluvia30DiasMm)} mm`
              : "Cargando..."}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span className="text-muted-foreground">Prácticas clave:</span>
          {puntoActivo.practicasPrioritarias.map((cod) => (
            <button
              key={cod}
              type="button"
              onClick={() => onSelectPractica(cod)}
              className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-semibold text-primary hover:bg-primary/20 cursor-pointer"
            >
              {cod}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
