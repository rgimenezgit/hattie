import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ARTE, Tracos } from "../art/Art";
import { Card, Rotulo } from "../components/Card";
import { C, E, mix, p, pop, rnd } from "../theme";
import { CardsTipo } from "./Tipografia";

// os oito desenhos do slide 14, cada um com o centro medido
const DESENHOS = [
  { idx: [0], c: [282, 313] },
  { idx: [1], c: [734, 312.5] },
  { idx: [2], c: [1186.5, 313.5] },
  { idx: [3], c: [1638, 313.5] },
  { idx: [4, 5], c: [282, 796.5] },
  { idx: [6, 7, 8], c: [734, 797] },
  { idx: [9, 10], c: [1186, 797] },
  { idx: [11, 12, 13, 14, 15], c: [1638, 797] },
];
const NOMES = ["plimm", "tcharam", "cling", "zap", "zooom", "home", "hmm", "library"];

const SORTEIO_DE = 68;
const SORTEIO_ATE = 140;
/** Um par de cards troca de desenho a cada `PASSO` quadros. */
const PASSO = 2;

/**
 * Qual desenho o card `i` mostra neste quadro e há quanto tempo. Os oito
 * desenhos sempre aparecem uma vez cada: o que muda é a ordem.
 */
const desenhoEm = (frame: number, i: number) => {
  if (frame < SORTEIO_DE || frame >= SORTEIO_ATE) {
    return { d: i, idade: frame >= SORTEIO_ATE ? frame - SORTEIO_ATE : 99 };
  }
  const ordem = [0, 1, 2, 3, 4, 5, 6, 7];
  let mudou = SORTEIO_DE;
  const passos = Math.floor((frame - SORTEIO_DE) / PASSO);
  for (let n = 0; n <= passos; n++) {
    // o primeiro card do par percorre a grade, o segundo é sorteado
    const a = (n * 3) % 8;
    const b = (a + 1 + Math.floor(rnd(`troca-${n}`) * 7)) % 8;
    [ordem[a], ordem[b]] = [ordem[b], ordem[a]];
    if (a === i || b === i) mudou = SORTEIO_DE + n * PASSO;
  }
  return { d: ordem[i], idade: frame - mudou };
};

/** 7. Card do chapéu e, depois, a grade de grafismos se embaralhando. */
export const Grafismos: React.FC = () => {
  const frame = useCurrentFrame();

  const troca = p(frame, 0, 22, E.camera);
  const saiChapeu = p(frame, 46, 22, E.camera);
  const cone = pop(frame, 16, 9);

  return (
    <AbsoluteFill style={{ background: C.lima, overflow: "hidden" }}>
      {frame < 24 ? (
        <AbsoluteFill style={{ transform: `translateY(${-troca * 1120}px)` }}>
          <CardsTipo titulo />
        </AbsoluteFill>
      ) : null}

      {frame < 70 ? (
        <Card
          x={60}
          y={60}
          w={1800}
          h={960}
          dx={-saiChapeu * 1960}
          dy={(1 - troca) * 1120}
          svg={
            <>
              <Rotulo x={80} y={97.76}>
                lilas hattie
              </Rotulo>
              <rect x={80} y={110} width={1760} height={890} rx={10} fill={C.lilas} />
              <g transform={`translate(0 ${(1 - cone) * -260}) rotate(${(1 - cone) * -14} 1033 600)`}>
                <Tracos lista={[ARTE.s15[1]]} />
              </g>
              <g
                transform={`translate(960 720) scale(${mix(0.4, 1, pop(frame, 10, 12))} 1) translate(-960 -720)`}
              >
                <Tracos lista={[ARTE.s15[0]]} />
              </g>
            </>
          }
        />
      ) : null}

      {NOMES.map((nome, i) => {
        const x = 60 + (i % 4) * 452;
        const y = i < 4 ? 60 : 544;
        const ordem = (i % 4) + (i < 4 ? 0 : 0.6);
        const entra = p(frame, 48 + ordem * 3.5, 22, E.out);
        const sai = p(frame, 156 + ordem * 2.5, 14, E.in);
        if (frame < 46) return null;
        const { d, idade } = desenhoEm(frame, i);
        const desenho = DESENHOS[d];
        const destino = DESENHOS[i].c;
        const pulso = mix(0.72, 1, p(idade, 0, 5, E.back));
        return (
          <Card
            key={nome}
            x={x}
            y={y}
            w={444}
            h={476}
            dx={(1 - entra) * 1960}
            dy={-sai * 1150 * (i < 4 ? 1 : -1)}
            svg={
              <>
                <Rotulo x={x + 20} y={y + 37.76}>
                  {nome}
                </Rotulo>
                <rect x={x + 20} y={y + 50} width={404} height={406} rx={10} fill={C.lilas} />
                <g
                  transform={`translate(${destino[0]} ${destino[1]}) scale(${pulso}) translate(${-desenho.c[0]} ${-desenho.c[1]})`}
                >
                  <Tracos lista={desenho.idx.map((n) => ARTE.s14[n])} />
                </g>
              </>
            }
          />
        );
      })}
    </AbsoluteFill>
  );
};
