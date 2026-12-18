export interface ClimaActual {
  lat: number;
  lng: number;
  nombre: string;
  temperaturaC: number;
  sensacionC: number;
  humedadPct: number;
  nubosidadPct: number;
  precipitacionMm: number;
  presionHpa: number;
  vientoKmh: number;
  vientoDireccionDeg: number;
  rafagasKmh: number;
  lluvia30DiasMm: number;
  ica: number;
  pm25: number;
  esFallback: boolean;
  actualizadoIso: string;
}

export interface PromedioMensual {
  mesKey: string; // YYYY-MM
  etiqueta: string;
  tempMediaC: number;
  lluviaTotalMm: number;
  vientoMaxMedioKmh: number;
}

export interface AlertaAgro {
  id: string;
  nivel: "alta" | "media" | "info";
  titulo: string;
  detalle: string;
  practicas: string[];
}

const MESES_ES = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

export function direccionVientoTexto(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8] ?? "N";
}

export function etiquetaIca(ica: number): {
  texto: string;
  colorClass: string;
} {
  if (ica <= 20) {
    return {
      texto: "Buena",
      colorClass: "text-emerald-600 dark:text-emerald-400",
    };
  }
  if (ica <= 40) {
    return {
      texto: "Razonable",
      colorClass: "text-sky-600 dark:text-sky-400",
    };
  }
  if (ica <= 60) {
    return {
      texto: "Moderada",
      colorClass: "text-amber-600 dark:text-amber-400",
    };
  }
  return {
    texto: "Elevada",
    colorClass: "text-rose-600 dark:text-rose-400",
  };
}

export function generarAlertasAgro(clima: ClimaActual): AlertaAgro[] {
  const alertas: AlertaAgro[] = [];

  if (clima.vientoKmh >= 16 || clima.rafagasKmh >= 26) {
    alertas.push({
      id: "viento",
      nivel: "alta",
      titulo: `Viento activo (${Math.round(clima.vientoKmh)} km/h · ráfagas ${Math.round(clima.rafagasKmh)} km/h)`,
      detalle:
        "Riesgo de quiebre de ramas y deshidratación en bordes expuestos. Evalúe cortinas rompevientos permeables.",
      practicas: ["M04", "M03"],
    });
  }

  if (
    clima.humedadPct >= 75 &&
    clima.temperaturaC >= 18 &&
    clima.temperaturaC <= 27
  ) {
    alertas.push({
      id: "roya",
      nivel: "alta",
      titulo: `Condición favorable para roya (${Math.round(clima.humedadPct)}% HR · ${clima.temperaturaC.toFixed(1)} °C)`,
      detalle:
        "Alta humedad y temperatura templada favorecen germinación de esporas. Priorice muestreo de hojas y ventilación.",
      practicas: ["M07", "M03", "M08"],
    });
  }

  if (clima.precipitacionMm >= 2 || clima.lluvia30DiasMm >= 140) {
    alertas.push({
      id: "erosion",
      nivel: "media",
      titulo: `Escorrentía acumulada (${Math.round(clima.lluvia30DiasMm)} mm / 30 días)`,
      detalle:
        "Verifique surcos de erosión, limpieza de acequias y estabilidad de barreras vivas o de piedra en laderas.",
      practicas: ["M09", "M15", "M16"],
    });
  }

  if (clima.lluvia30DiasMm < 45 || clima.temperaturaC >= 27) {
    alertas.push({
      id: "hidrico",
      nivel: "media",
      titulo: `Balance hídrico ajustado (${Math.round(clima.lluvia30DiasMm)} mm / 30 días)`,
      detalle:
        "Proteja humedad del suelo con acolchado, ajuste sombra y revise reservas de agua para viveros y cafetales jóvenes.",
      practicas: ["M10", "M12", "M13", "M14"],
    });
  }

  if (alertas.length === 0) {
    alertas.push({
      id: "estable",
      nivel: "info",
      titulo: "Condiciones estables para labores de campo",
      detalle:
        "Buen momento para muestreo de suelo, mantenimiento de viveros, trazado en curvas a nivel y registro en cuaderno.",
      practicas: ["M01", "M06", "M11"],
    });
  }

  return alertas;
}

export async function obtenerClimaEnVivo(
  lat: number,
  lng: number,
  nombre: string
): Promise<ClimaActual> {
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
    `&daily=precipitation_sum&past_days=30&forecast_days=1&timezone=America%2FGuatemala`;

  const airUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}` +
    `&current=european_aqi,pm2_5&timezone=America%2FGuatemala`;

  try {
    const [resForecast, resAir] = await Promise.all([
      fetch(forecastUrl),
      fetch(airUrl),
    ]);

    if (!resForecast.ok) {
      throw new Error("Error al consultar Open-Meteo Forecast");
    }

    const forecastJson = await resForecast.json();
    const airJson = resAir.ok ? await resAir.json() : null;

    const c = forecastJson.current ?? {};
    const dailyPrecip: Array<number | null> =
      forecastJson.daily?.precipitation_sum ?? [];
    const lluvia30DiasMm = dailyPrecip.reduce<number>(
      (acc, val) => acc + (typeof val === "number" ? val : 0),
      0
    );

    return {
      lat,
      lng,
      nombre,
      temperaturaC: Number(c.temperature_2m ?? 21.5),
      sensacionC: Number(c.apparent_temperature ?? 21.8),
      humedadPct: Number(c.relative_humidity_2m ?? 72),
      nubosidadPct: Number(c.cloud_cover ?? 45),
      precipitacionMm: Number(c.precipitation ?? 0),
      presionHpa: Number(c.surface_pressure ?? 885),
      vientoKmh: Number(c.wind_speed_10m ?? 12.4),
      vientoDireccionDeg: Number(c.wind_direction_10m ?? 65),
      rafagasKmh: Number(c.wind_gusts_10m ?? 22),
      lluvia30DiasMm: Math.round(lluvia30DiasMm * 10) / 10,
      ica: Number(airJson?.current?.european_aqi ?? 18),
      pm25: Number(airJson?.current?.pm2_5 ?? 6.2),
      esFallback: false,
      actualizadoIso: c.time ?? new Date().toISOString(),
    };
  } catch {
    return {
      lat,
      lng,
      nombre,
      temperaturaC: 21.4,
      sensacionC: 21.9,
      humedadPct: 76,
      nubosidadPct: 52,
      precipitacionMm: 0.4,
      presionHpa: 884,
      vientoKmh: 14.5,
      vientoDireccionDeg: 68,
      rafagasKmh: 24.0,
      lluvia30DiasMm: 118.0,
      ica: 19,
      pm25: 6.4,
      esFallback: true,
      actualizadoIso: new Date().toISOString(),
    };
  }
}

export async function obtenerPromediosMensuales(
  lat: number,
  lng: number
): Promise<PromedioMensual[]> {
  const hoy = new Date();
  const fin = new Date(hoy.getTime() - 2 * 24 * 60 * 60 * 1000);
  const inicio = new Date(fin.getFullYear() - 1, fin.getMonth() + 1, 1);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const archiveUrl =
    `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lng}` +
    `&start_date=${fmt(inicio)}&end_date=${fmt(fin)}` +
    `&daily=temperature_2m_mean,precipitation_sum,wind_speed_10m_max&timezone=America%2FGuatemala`;

  try {
    const res = await fetch(archiveUrl);
    if (!res.ok) throw new Error("Error al consultar Open-Meteo Archive");
    const json = await res.json();

    const fechas: string[] = json.daily?.time ?? [];
    const temps: Array<number | null> = json.daily?.temperature_2m_mean ?? [];
    const lluvias: Array<number | null> = json.daily?.precipitation_sum ?? [];
    const vientos: Array<number | null> =
      json.daily?.wind_speed_10m_max ?? [];

    const grupos = new Map<
      string,
      {
        tempSum: number;
        tempCount: number;
        lluviaSum: number;
        vientoSum: number;
        vientoCount: number;
      }
    >();

    for (let i = 0; i < fechas.length; i++) {
      const f = fechas[i];
      if (!f) continue;
      const key = f.slice(0, 7);
      const actual = grupos.get(key) ?? {
        tempSum: 0,
        tempCount: 0,
        lluviaSum: 0,
        vientoSum: 0,
        vientoCount: 0,
      };
      const t = temps[i];
      const l = lluvias[i];
      const v = vientos[i];
      if (typeof t === "number") {
        actual.tempSum += t;
        actual.tempCount += 1;
      }
      if (typeof l === "number") {
        actual.lluviaSum += l;
      }
      if (typeof v === "number") {
        actual.vientoSum += v;
        actual.vientoCount += 1;
      }
      grupos.set(key, actual);
    }

    const salida: PromedioMensual[] = [];
    for (const [mesKey, val] of grupos.entries()) {
      const [anio, mesStr] = mesKey.split("-");
      const mesIdx = Math.max(0, Math.min(11, Number(mesStr) - 1));
      salida.push({
        mesKey,
        etiqueta: `${MESES_ES[mesIdx]} ${anio}`,
        tempMediaC:
          val.tempCount > 0
            ? Math.round((val.tempSum / val.tempCount) * 10) / 10
            : 21,
        lluviaTotalMm: Math.round(val.lluviaSum * 10) / 10,
        vientoMaxMedioKmh:
          val.vientoCount > 0
            ? Math.round((val.vientoSum / val.vientoCount) * 10) / 10
            : 15,
      });
    }

    return salida.slice(-12);
  } catch {
    return [
      { mesKey: "2026-01", etiqueta: "Ene 2026", tempMediaC: 19.2, lluviaTotalMm: 18, vientoMaxMedioKmh: 21.4 },
      { mesKey: "2026-02", etiqueta: "Feb 2026", tempMediaC: 20.1, lluviaTotalMm: 14, vientoMaxMedioKmh: 22.8 },
      { mesKey: "2026-03", etiqueta: "Mar 2026", tempMediaC: 21.8, lluviaTotalMm: 22, vientoMaxMedioKmh: 19.6 },
      { mesKey: "2026-04", etiqueta: "Abr 2026", tempMediaC: 23.1, lluviaTotalMm: 46, vientoMaxMedioKmh: 17.2 },
      { mesKey: "2026-05", etiqueta: "May 2026", tempMediaC: 22.9, lluviaTotalMm: 165, vientoMaxMedioKmh: 15.8 },
      { mesKey: "2026-06", etiqueta: "Jun 2026", tempMediaC: 22.0, lluviaTotalMm: 230, vientoMaxMedioKmh: 16.4 },
      { mesKey: "2026-07", etiqueta: "Jul 2026", tempMediaC: 21.7, lluviaTotalMm: 182, vientoMaxMedioKmh: 18.1 },
      { mesKey: "2026-08", etiqueta: "Ago 2026", tempMediaC: 22.1, lluviaTotalMm: 195, vientoMaxMedioKmh: 17.5 },
      { mesKey: "2026-09", etiqueta: "Sep 2026", tempMediaC: 21.6, lluviaTotalMm: 254, vientoMaxMedioKmh: 15.1 },
      { mesKey: "2026-10", etiqueta: "Oct 2026", tempMediaC: 20.9, lluviaTotalMm: 178, vientoMaxMedioKmh: 16.9 },
      { mesKey: "2026-11", etiqueta: "Nov 2026", tempMediaC: 20.0, lluviaTotalMm: 54, vientoMaxMedioKmh: 20.2 },
      { mesKey: "2026-12", etiqueta: "Dic 2026", tempMediaC: 19.4, lluviaTotalMm: 24, vientoMaxMedioKmh: 21.9 },
    ];
  }
}
