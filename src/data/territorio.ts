export interface PuntoTerritorial {
  id: string;
  nombre: string;
  municipio: "Olopa" | "Esquipulas";
  tipo: "Agencia COOSAJO" | "Zona Cafetalera";
  lat: number;
  lng: number;
  altitudMsnm: number;
  clasificacionAltura: string;
  variedades: string;
  sombraIdeal: string;
  regionClimatica: string;
  descripcion: string;
  practicasPrioritarias: string[];
}

export const PUNTOS_TERRITORIALES: PuntoTerritorial[] = [
  {
    id: "esquipulas-sede",
    nombre: "Esquipulas · Sede Central COOSAJO",
    municipio: "Esquipulas",
    tipo: "Agencia COOSAJO",
    lat: 14.5653,
    lng: -89.3517,
    altitudMsnm: 950,
    clasificacionAltura: "Altura Media · Prime / Extra Prime",
    variedades: "Catimor, Sarchimor, Anacafé 14",
    sombraIdeal: "45% – 55% (Chalum / Madrecacao)",
    regionClimatica: "Valles de Oriente (INSIVUMEH)",
    descripcion:
      "Cabecera municipal y sede cooperativa COOSAJO R.L. es MICOOPE. Punto de asesoría técnica y gestión de créditos e insumos agroambientales.",
    practicasPrioritarias: ["M01", "M11", "M12"],
  },
  {
    id: "olopa-cabecera",
    nombre: "Olopa · Cabecera Cafetalera",
    municipio: "Olopa",
    tipo: "Agencia COOSAJO",
    lat: 14.6833,
    lng: -89.35,
    altitudMsnm: 1350,
    clasificacionAltura: "Estrictamente Duro · SHB (Strictly Hard Bean)",
    variedades: "Caturra, Bourbon, Anacafé 14, Catimor",
    sombraIdeal: "35% – 45% (Inga spp. / Cushín)",
    regionClimatica: "Valles de Oriente (INSIVUMEH)",
    descripcion:
      "Zona cafetalera de altura con laderas pronunciadas y microclimas frescos. Prioriza conservación de suelo, sombra regulada y monitoreo de roya.",
    practicasPrioritarias: ["M03", "M07", "M09"],
  },
  {
    id: "olopa-carrizal",
    nombre: "Aldea El Carrizal / Tuticopote",
    municipio: "Olopa",
    tipo: "Zona Cafetalera",
    lat: 14.702,
    lng: -89.322,
    altitudMsnm: 1520,
    clasificacionAltura: "Alta Montaña · SHB Especialidad",
    variedades: "Bourbon, Caturra, Pache, Geisha",
    sombraIdeal: "30% – 40% + Cortinas rompevientos",
    regionClimatica: "Valles de Oriente (INSIVUMEH)",
    descripcion:
      "Sector montañoso de alta exposición al viento y lluvias intensas. Foco en cortinas rompevientos, acequias de ladera y barreras muertas.",
    practicasPrioritarias: ["M04", "M15", "M16"],
  },
  {
    id: "esquipulas-chanmagua",
    nombre: "Aldea Chanmagua",
    municipio: "Esquipulas",
    tipo: "Zona Cafetalera",
    lat: 14.625,
    lng: -89.203,
    altitudMsnm: 1220,
    clasificacionAltura: "Café de Altura · HB / SHB",
    variedades: "Caturra, Catimor, Lempira, Anacafé 14",
    sombraIdeal: "40% – 50% (Chalum / Banano asociado)",
    regionClimatica: "Valles de Oriente (INSIVUMEH)",
    descripcion:
      "Reconocida zona cafetalera al noreste de Esquipulas. Ideal para manejo integrado de broca, acolchado orgánico y reservorios de agua.",
    practicasPrioritarias: ["M06", "M10", "M13"],
  },
  {
    id: "esquipulas-atulapa",
    nombre: "Aldea Atulapa",
    municipio: "Esquipulas",
    tipo: "Zona Cafetalera",
    lat: 14.595,
    lng: -89.298,
    altitudMsnm: 1090,
    clasificacionAltura: "Media-Alta · Hard Bean (HB)",
    variedades: "Anacafé 14, Catimor, Costa Rica 95",
    sombraIdeal: "40% – 50% (Cushín / Madrecacao)",
    regionClimatica: "Valles de Oriente (INSIVUMEH)",
    descripcion:
      "Zona de renovación de cafetales y viveros comunitarios junto a la subcuenca del Río Atulapa. Enfoque en viveros, sombra y riego por goteo.",
    practicasPrioritarias: ["M01", "M02", "M14"],
  },
];

export interface MunicipioProperties {
  codigo: string;
  nombre: string;
  departamento: string;
  pais: string;
  poblacion?: number;
  altitudRango: string;
  regionClimatica: string;
  familiasEstimadas: string;
  color: string;
}

export interface RioProperties {
  id: string;
  nombre: string;
  municipios: string;
  longitudKm: number;
  subcuenca: string;
  usoAgroambiental: string;
}

export interface GeoFeatureCollection<G, P> {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    properties: P;
    geometry: G;
  }>;
}

export interface GeoPolygon {
  type: "Polygon";
  coordinates: number[][][];
}

export interface GeoLineString {
  type: "LineString";
  coordinates: number[][];
}

export function anclaNorteLinea(coords: number[][]): [number, number] {
  let best = coords[0] ?? [-89.35, 14.6];
  for (const c of coords) {
    if (c[1] > best[1]) best = c;
  }
  return [best[1], best[0]];
}
