import React from "react";
import { Asterisco } from "../art/Art";
import { C, E, p } from "../theme";

/* Escala de intensidade da marca: ponto, mais, brilho, ✱. */

const BRILHO =
  "M0 -50C3 -50 6 -47 7 -42C11 -18 18 -11 42 -7C47 -6 50 -3 50 0C50 3 47 6 42 7C18 11 11 18 7 42C6 47 3 50 0 50C-3 50 -6 47 -7 42C-11 18 -18 11 -42 7C-47 6 -50 3 -50 0C-50 -3 -47 -6 -42 -7C-18 -11 -11 -18 -7 -42C-6 -47 -3 -50 0 -50Z";

const Mais: React.FC<{ t: number; cor: string }> = ({ t, cor }) => (
  <g fill={cor}>
    <rect x={-t / 2} y={-t / 7} width={t} height={(t * 2) / 7} />
    <rect x={-t / 7} y={-t / 2} width={(t * 2) / 7} height={t} />
  </g>
);

const PARTIDAS = [
  // x, y em fração da pílula; direção do voo
  { x: 0, y: 0.5, dx: -1, dy: 0, atraso: 0 },
  { x: 1, y: 0.5, dx: 1, dy: 0, atraso: 0.6 },
  { x: 0.18, y: 0, dx: -0.56, dy: -0.81, atraso: 1.2 },
  { x: 0.55, y: 0, dx: 0.12, dy: -1, atraso: 0 },
  { x: 0.88, y: 0, dx: 0.69, dy: -0.75, atraso: 1.8 },
  { x: 0.12, y: 1, dx: -0.62, dy: 0.75, atraso: 1.5 },
  { x: 0.48, y: 1, dx: -0.06, dy: 0.88, atraso: 0.9 },
  { x: 0.84, y: 1, dx: 0.62, dy: 0.69, atraso: 0.3 },
];

/**
 * Explosão de faíscas do botão plimm, como na plataforma: nasce brilho, vira
 * mais e termina em ponto, voando em degraus.
 */
export const Explosao: React.FC<{
  frame: number;
  caixa: { x: number; y: number; w: number; h: number };
  cor?: string;
  alcance?: number;
}> = ({ frame, caixa, cor = C.lima, alcance = 150 }) => (
  <>
    {PARTIDAS.map((f, i) => {
      const t = p(frame, f.atraso, 18, (v) => v);
      if (t <= 0 || t >= 1) return null;
      const voo = Math.ceil(t * 7) / 7;
      const x = caixa.x + f.x * caixa.w + f.dx * (36 + alcance * E.out(voo));
      const y = caixa.y + f.y * caixa.h + f.dy * (36 + alcance * E.out(voo));
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          {t < 0.45 ? (
            <path d={BRILHO} fill={cor} transform="scale(0.72)" />
          ) : t < 0.75 ? (
            <Mais t={44} cor={cor} />
          ) : (
            <rect x={-10} y={-10} width={20} height={20} fill={cor} />
          )}
        </g>
      );
    })}
  </>
);

const CEL = 60;

/**
 * A faísca se abre: anéis de glifos saem do contorno do botão, por igual para
 * todos os lados, até a tela inteira ficar de uma cor só.
 */
export const OndaFaiscas: React.FC<{
  t: number;
  caixa: { x: number; y: number; w: number; h: number };
  cor?: string;
}> = ({ t, caixa, cor = C.lima }) => {
  if (t <= 0) return null;

  // distância até a pílula: um segmento central com raio de meia altura
  const r = caixa.h / 2;
  const cyPilula = caixa.y + r;
  const de = caixa.x + r;
  const ate = caixa.x + caixa.w - r;
  const distancia = (x: number, y: number) =>
    Math.max(0, Math.hypot(x - Math.min(ate, Math.max(de, x)), y - cyPilula) - r);

  const franja = 420;
  const raio = t * (distancia(0, 0) + franja * 0.9);
  const celulas: React.ReactNode[] = [];

  for (let j = 0; j < Math.ceil(1080 / CEL); j++) {
    for (let i = 0; i < 1920 / CEL; i++) {
      const cx = i * CEL + CEL / 2;
      const cy = j * CEL + CEL / 2;
      const nivel = (raio - distancia(cx, cy)) / franja;
      if (nivel <= 0) continue;
      const chave = `${i}-${j}`;
      if (nivel >= 0.86) {
        celulas.push(
          <rect key={chave} x={i * CEL - 0.5} y={j * CEL - 0.5} width={CEL + 1} height={CEL + 1} fill={cor} />,
        );
      } else if (nivel >= 0.6) {
        const g = (nivel - 0.6) / 0.26;
        celulas.push(
          <Asterisco key={chave} cx={cx} cy={cy} largura={CEL * (0.9 + g * 0.75)} cor={cor} giro={g * 45} />,
        );
      } else if (nivel >= 0.38) {
        celulas.push(
          <path key={chave} d={BRILHO} fill={cor} transform={`translate(${cx} ${cy}) scale(0.56)`} />,
        );
      } else if (nivel >= 0.18) {
        celulas.push(
          <g key={chave} transform={`translate(${cx} ${cy})`}>
            <Mais t={28} cor={cor} />
          </g>,
        );
      } else {
        celulas.push(<rect key={chave} x={cx - 6} y={cy - 6} width={12} height={12} fill={cor} />);
      }
    }
  }

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080}>
        {celulas}
      </svg>
    </div>
  );
};
