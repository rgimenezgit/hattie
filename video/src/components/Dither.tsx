import React, { useLayoutEffect, useRef } from "react";
import { C, E, p } from "../theme";

/** Matriz de Bayer 8x8: os pontos ordenados do grafismo (8-grafismo-e-gradiente.md). */
const BAYER = (() => {
  let m = [[0]];
  for (let n = 1; n < 8; n *= 2) {
    const g: number[][] = Array.from({ length: n * 2 }, () =>
      new Array(n * 2).fill(0),
    );
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const v = 4 * m[y][x];
        g[y][x] = v;
        g[y][x + n] = v + 2;
        g[y + n][x] = v + 3;
        g[y + n][x + n] = v + 1;
      }
    }
    m = g;
  }
  return m.map((l) => l.map((v) => (v + 0.5) / 64));
})();

const CEL = 16;
const COLS = 1920 / CEL;
const LINS = Math.ceil(1080 / CEL);

/**
 * Cortina de pontos que atravessa o quadro na diagonal. No meio do caminho ela
 * cobre a tela inteira: é ali que a cena de baixo troca.
 *
 * `t` vai de 0 a 1. `cores` = da frente para trás da cortina.
 */
export const Cortina: React.FC<{
  t: number;
  cores?: string[];
}> = ({ t, cores = [C.violeta, C.lilas, C.lima] }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 1920, 1080);
    if (t <= 0 || t >= 1) return;

    const borda = 0.42; // largura da franja pontilhada
    const corpo = 1.25; // parte cheia: maior que o quadro, para cobrir tudo
    const total = corpo + borda * 2;
    // frente da cortina: entra pela esquerda e sai pela direita
    const frente = t * (1 + total);

    for (let j = 0; j < LINS; j++) {
      for (let i = 0; i < COLS; i++) {
        const u = (i / COLS) * 0.8 + (j / LINS) * 0.2;
        const d = frente - u; // distância atrás da frente
        if (d <= 0 || d >= total) continue;
        const limiar = BAYER[j % 8][i % 8];
        const cobertura = Math.min(d / borda, (total - d) / borda, 1);
        if (cobertura <= limiar) continue;
        // cor pela posição dentro da cortina, misturada em pontos
        const pos = (d / total) * (cores.length - 1);
        const base = Math.floor(pos);
        const resto = Math.min(1, Math.max(0, (pos - base - 0.3) / 0.4));
        const outra = BAYER[(j + 3) % 8][(i + 5) % 8];
        const k = Math.min(cores.length - 1, base + (resto > outra ? 1 : 0));
        ctx.fillStyle = cores[k];
        ctx.fillRect(i * CEL, j * CEL, CEL, CEL);
      }
    }
  });

  return (
    <canvas
      ref={ref}
      width={1920}
      height={1080}
      style={{ position: "absolute", left: 0, top: 0 }}
    />
  );
};

/** Progresso da cortina: cobre a tela por volta de `meio` (quadro local). */
export const tCortina = (frame: number, meio: number, dur = 30) =>
  p(frame, meio - dur / 2, dur, E.suave);
