"use client";

import * as React from "react";
import { useMap } from "react-leaflet";

interface CapaVientoAnimadoProps {
  visible: boolean;
  velocidadKmh: number;
  direccionDeg: number;
}

interface Particula {
  x: number;
  y: number;
  edad: number;
  vidaMax: number;
  factor: number;
}

function colorPorVelocidad(kmh: number): string {
  if (kmh < 10) return "rgba(125, 211, 252, 0.72)"; // celeste suave
  if (kmh < 18) return "rgba(52, 211, 153, 0.78)"; // esmeralda
  if (kmh < 28) return "rgba(251, 191, 36, 0.82)"; // ámbar
  return "rgba(248, 113, 113, 0.88)"; // rojo ráfaga fuerte
}

export function CapaVientoAnimado({
  visible,
  velocidadKmh,
  direccionDeg,
}: CapaVientoAnimadoProps) {
  const map = useMap();

  React.useEffect(() => {
    if (!visible) return;

    const pane = map.getPanes().mapPane;
    if (!pane) return;

    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "450";
    pane.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    let rafId = 0;
    const numParticulas = 110;
    let width = 0;
    let height = 0;

    const crearParticula = (w: number, h: number): Particula => ({
      x: Math.random() * w,
      y: Math.random() * h,
      edad: Math.floor(Math.random() * 70),
      vidaMax: 55 + Math.floor(Math.random() * 55),
      factor: 0.75 + Math.random() * 0.55,
    });

    let particulas: Particula[] = [];

    const sincronizarTamano = () => {
      const size = map.getSize();
      width = size.x;
      height = size.y;
      const topLeft = map.containerPointToLayerPoint([0, 0]);
      canvas.style.transform = `translate3d(${topLeft.x}px, ${topLeft.y}px, 0)`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particulas.length === 0) {
        particulas = Array.from({ length: numParticulas }, () =>
          crearParticula(width, height)
        );
      }
    };

    sincronizarTamano();
    map.on("move zoom resize viewreset", sincronizarTamano);

    // Convención meteorológica: direccionDeg indica de dónde VIENE el viento;
    // las partículas viajan hacia (direccionDeg + 180).
    const rad = (((direccionDeg + 180) % 360) * Math.PI) / 180;
    // En pantalla: 0° es Norte (-Y), 90° es Este (+X)
    const dirX = Math.sin(rad);
    const dirY = -Math.cos(rad);
    const rapidezBase = Math.max(0.7, Math.min(4.2, velocidadKmh / 6.5));
    const colorTrazo = colorPorVelocidad(velocidadKmh);

    const animar = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineWidth = 1.85;
      ctx.strokeStyle = colorTrazo;

      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];
        const prevX = p.x;
        const prevY = p.y;

        // Ligera turbulencia orgánica sobre laderas
        const onda = Math.sin((p.x + p.y) * 0.012 + p.edad * 0.05) * 0.16;
        const step = rapidezBase * p.factor;
        p.x += (dirX - dirY * onda) * step * 2.1;
        p.y += (dirY + dirX * onda) * step * 2.1;
        p.edad += 1;

        const alpha =
          Math.sin((p.edad / p.vidaMax) * Math.PI) * 0.9;
        ctx.globalAlpha = Math.max(0.08, alpha);
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(
          p.x + dirX * step * 4.5,
          p.y + dirY * step * 4.5
        );
        ctx.stroke();

        if (
          p.edad >= p.vidaMax ||
          p.x < -20 ||
          p.x > width + 20 ||
          p.y < -20 ||
          p.y > height + 20
        ) {
          particulas[i] = {
            x: Math.random() * width,
            y: Math.random() * height,
            edad: 0,
            vidaMax: 55 + Math.floor(Math.random() * 55),
            factor: 0.75 + Math.random() * 0.55,
          };
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animar);
    };

    rafId = window.requestAnimationFrame(animar);

    return () => {
      window.cancelAnimationFrame(rafId);
      map.off("move zoom resize viewreset", sincronizarTamano);
      canvas.remove();
    };
  }, [map, visible, velocidadKmh, direccionDeg]);

  return null;
}
