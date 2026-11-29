import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { ARTE, Asterisco, Tela, Tracos } from "../art/Art";
import { C, E, mix, p, pop } from "../theme";

/* ---------------------------------------------------------------- */
/* 3. O personagem: canto, centro feliz, normal, zoom, logo inteiro */
/* ---------------------------------------------------------------- */

type Cam = { s: number; tx: number; ty: number };

// transformações medidas nos slides 29, 28, 6 e 8 sobre o desenho do slide 28
const CANTO: Cam = { s: 0.3777, tx: 1454.4, ty: 646 };
const CENTRO: Cam = { s: 1, tx: 0, ty: 0 };
const PERTO: Cam = { s: 1.298, tx: -28.4, ty: -7.8 };
const NO_LOGO: Cam = { s: 0.4654, tx: -81.8, ty: 647.3 };

const FOCO = { x: 960, y: 460 };

/** Interpola a câmera: escala em progressão geométrica, foco em linha reta. */
const entre = (a: Cam, b: Cam, t: number): Cam => {
  const s = a.s * Math.pow(b.s / a.s, t);
  const fx = mix(FOCO.x * a.s + a.tx, FOCO.x * b.s + b.tx, t);
  const fy = mix(FOCO.y * a.s + a.ty, FOCO.y * b.s + b.ty, t);
  return { s, tx: fx - FOCO.x * s, ty: fy - FOCO.y * s };
};

const matriz = (c: Cam) => `translate(${c.tx} ${c.ty}) scale(${c.s})`;

const simbolo = ARTE.s8.slice(0, 8);
// h, a, t, t, i (haste e pingo), e
const LETRAS = [[11], [12], [13], [14], [8, 9], [10]].map((g) =>
  g.map((i) => ARTE.s8[i]),
);

export const Personagem: React.FC = () => {
  const frame = useCurrentFrame();

  const chega = pop(frame, 2, 15);
  let cam: Cam = {
    ...CANTO,
    tx: CANTO.tx + (1 - chega) * 560,
  };
  if (frame >= 26) cam = entre(CANTO, CENTRO, p(frame, 26, 26, E.camera));
  if (frame >= 98) cam = entre(CENTRO, PERTO, p(frame, 98, 18, E.camera));
  if (frame >= 126) cam = entre(PERTO, NO_LOGO, p(frame, 126, 30, E.camera));

  const feliz = frame >= 44 && frame < 82;

  // pulinho quando a cara muda
  const pulo = (em: number) =>
    frame >= em && frame < em + 14
      ? Math.sin(((frame - em) / 14) * Math.PI) * (1 - (frame - em) / 20)
      : 0;
  const quique = pulo(54) * 34 + pulo(82) * 18;
  const amassa =
    1 - 0.035 * (pulo(43) + pulo(68) + pulo(81));

  // a base do desenho sobe até o corte do logo
  const base = mix(1080, 838.5, p(frame, 126, 24, E.camera));
  const troca = frame >= 155;

  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <Tela>
        {troca ? (
          <Tracos lista={simbolo} />
        ) : (
          <g transform={matriz(cam)}>
            <g
              transform={`translate(960 ${1028 - quique}) scale(${2 - amassa} ${amassa}) translate(-960 -1028)`}
            >
              <clipPath id="base-mago">
                <rect x={0} y={-100} width={1920} height={base + 100} />
              </clipPath>
              <g clipPath="url(#base-mago)">
                <Tracos lista={feliz ? ARTE.s27 : ARTE.s28} cor={C.logo} />
              </g>
            </g>
          </g>
        )}
        {LETRAS.map((letra, i) => {
          const t = p(frame, 140 + i * 2.5, 18, E.back);
          return (
            <g key={i} transform={`translate(0 ${(1 - t) * 420})`}>
              <Tracos lista={letra} />
            </g>
          );
        })}
      </Tela>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 4. Logo sobe e vira violeta, entra o bloco, o ✱ gigante se revela  */
/* ------------------------------------------------------------------ */

const NO_TOPO: Cam = { s: 0.574, tx: 408.4, ty: -220 };

export const AssinaturaCores: React.FC = () => {
  const frame = useCurrentFrame();

  // logo preto embaixo -> logo violeta no alto
  const sobe = p(frame, 8, 22, E.camera);
  const s = mix(1, NO_TOPO.s, sobe);
  const tx = mix(0, NO_TOPO.tx, sobe);
  const ty = mix(0, NO_TOPO.ty, sobe);
  const cor = interpolateColors(sobe, [0, 1], [C.logo, C.violeta]);

  const entraBloco = p(frame, 28, 20, E.back);
  const cresce = p(frame, 62, 20, E.camera);
  const topo = mix(mix(1080, 540, entraBloco), 0, cresce);
  const logoY = mix(topo - 540, -270, cresce);

  // o logo respira um instante e sai; o ✱ começa a encolher junto
  const respira = 1 + 0.05 * p(frame, 78, 22, E.suave);
  const sai = p(frame, 88, 18, E.in);

  const fase = frame >= 100;
  // começa já no limite de cobrir a tela, para o movimento aparecer de cara
  const t = p(frame, 100, 30, Easing.bezier(0.3, 0.35, 0.25, 1));
  const largura = 8200 * Math.pow(1763 / 8200, t);

  const logo = (
    <g
      transform={`translate(${sai * 1500} ${logoY}) translate(960 810) scale(${respira}) translate(-960 -810)`}
    >
      <Tracos lista={ARTE.s7.filter((t2) => t2.group === "Vector_2")} />
    </g>
  );

  if (fase) {
    return (
      <AbsoluteFill style={{ background: C.lima }}>
        <Tela style={{ overflow: "hidden" }}>
          <Asterisco
            cx={mix(960, 507.5, t)}
            cy={mix(540, 539.5, t)}
            largura={largura}
            cor={C.violeta}
            giro={mix(-120, 0, t)}
          />
          {sai < 1 ? logo : null}
        </Tela>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <Tela>
        <g transform={`translate(${tx} ${ty}) scale(${s})`}>
          <Tracos lista={ARTE.s8} cor={cor} />
        </g>
      </Tela>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: topo,
          width: 1920,
          height: 1100,
          background: C.violeta,
        }}
      />
      <Tela>{logo}</Tela>
    </AbsoluteFill>
  );
};
