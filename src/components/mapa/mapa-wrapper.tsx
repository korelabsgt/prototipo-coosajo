"use client";

import dynamic from "next/dynamic";

const VisorTerritorialCoosajo = dynamic(
  () => import("@/components/mapa/visor-territorial-coosajo"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[680px] sm:h-[760px] w-full flex-col items-center justify-center gap-3 bg-muted/40 text-sm text-muted-foreground">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span>Cargando visor territorial Leaflet y capas climáticas...</span>
      </div>
    ),
  }
);

interface MapaWrapperProps {
  onSelectPractica: (codigo: string) => void;
  onLluvia30DiasChange?: (mm: number) => void;
}

export function MapaWrapper({
  onSelectPractica,
  onLluvia30DiasChange,
}: MapaWrapperProps) {
  return (
    <VisorTerritorialCoosajo
      onSelectPractica={onSelectPractica}
      onLluvia30DiasChange={onLluvia30DiasChange}
    />
  );
}
