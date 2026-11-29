import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Asterisco, Tela } from "../art/Art";
import { Explosao, OndaFaiscas } from "../components/Faiscas";
import { C, CLASH, E, mix, p, pop } from "../theme";

// slide 16
const PILULA = { x: 607, y: 431, w: 705.6, h: 219 };

const LETRAS = "Plimm";
const DIGITA_DE = 32;
const POR_LETRA = 4;
const CLIQUE = 100;

const Cursor: React.FC<{ x: number; y: number; escala: number }> = ({ x, y, escala }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <path
      d="M0 0L0 104L27 80L45 121L64 113L46 73L82 71Z"
      fill="#FFFFFF"
      stroke={C.preto}
      strokeWidth={7}
      strokeLinejoin="round"
    />
  </g>
);

/** 8. ✱ aparece, "Plimm" é digitado, vira o botão, clique e faíscas. */
export const Plimm: React.FC = () => {
  const frame = useCurrentFrame();

  // o ✱ nasce no centro e abre espaço para a palavra
  const nasce = pop(frame, 2, 11);
  const abre = p(frame, 16, 14, E.camera);
  const astX = mix(960, 745, abre);

  const n = Math.max(0, Math.min(LETRAS.length, Math.floor((frame - DIGITA_DE) / POR_LETRA) + 1));
  const digitando = frame >= DIGITA_DE - 1 && frame < 56;
  const cursorVisivel = digitando && (n < LETRAS.length || frame % 10 < 5);

  // a tela lima se fecha no botão da plataforma
  const fecha = p(frame, 58, 18, E.camera);
  const fundo = {
    x: mix(-20, PILULA.x, fecha),
    y: mix(-20, PILULA.y, fecha),
    w: mix(1960, PILULA.w, fecha),
    h: mix(1120, PILULA.h, fecha),
    r: mix(0, PILULA.h / 2, fecha),
  };

  // aperto do botão
  const aperto = p(frame, CLIQUE - 2, 4) - p(frame, CLIQUE + 3, 10, E.back);
  const escala = 1 - 0.07 * aperto;
  const giro = mix(-180, 0, nasce) + 180 * p(frame, CLIQUE, 14, E.out);

  const chega = p(frame, 76, 22, E.out);
  const cursorX = mix(1840, 1168, chega);
  const cursorY = mix(1160, 566, chega);

  // a faísca abre por trás do botão; o ✱ e o nome se apagam no fim
  const onda = p(frame, CLIQUE + 10, 30, E.suave);
  const apaga = p(frame, CLIQUE + 34, 9, E.suave);

  return (
    <AbsoluteFill style={{ background: C.violeta }}>
      <OndaFaiscas t={onda} caixa={PILULA} />
      <Tela style={{ overflow: "hidden" }}>
        <g transform={`translate(960 540) scale(${escala}) translate(-960 -540)`}>
          <rect x={fundo.x} y={fundo.y} width={fundo.w} height={fundo.h} rx={fundo.r} fill={C.lima} />
          <g opacity={1 - apaga}>
            <Asterisco cx={astX} cy={540.5} largura={130 * nasce} cor={C.logo} giro={giro} />
            <text
              x={874.6}
              y={576.3}
              fontFamily={CLASH}
              fontSize={113.4}
              fontWeight={600}
              letterSpacing={3.2}
              fill={C.preto}
            >
              {LETRAS.slice(0, n)}
              {cursorVisivel ? <tspan fill={C.violeta}>|</tspan> : null}
            </text>
          </g>
        </g>
        <Explosao frame={frame - CLIQUE} caixa={PILULA} />
      </Tela>
      {frame >= 76 && frame < CLIQUE + 24 ? (
        <Tela style={{ opacity: 1 - p(frame, CLIQUE + 14, 8) }}>
          <Cursor x={cursorX} y={cursorY} escala={1 - 0.16 * aperto} />
        </Tela>
      ) : null}
    </AbsoluteFill>
  );
};
