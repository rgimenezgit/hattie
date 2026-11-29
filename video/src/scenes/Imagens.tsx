import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Asterisco, Tela } from "../art/Art";
import { Card, Foto } from "../components/Card";
import { C, E, mix, p, pop } from "../theme";

type Bloco = {
  x: number;
  y: number;
  w: number;
  h: number;
  img: string;
  crop: [number, number, number, number];
  giraImagem?: boolean;
};

// slide 25
const LOOK: Bloco[] = [
  { x: 60, y: 60, w: 580, h: 465, img: "look-ilustracao.png", crop: [1.436, 1, -0.218, 0] },
  { x: 670, y: 60, w: 580, h: 465, img: "look-mockup.jpg", crop: [1.425, 1, -0.213, 0] },
  { x: 1280, y: 60, w: 580, h: 960, img: "foto-confeiteiro.png", crop: [1.324, 1, -0.162, 0] },
  { x: 60, y: 555, w: 275, h: 465, img: "look-pontos.png", crop: [1.778, 1.314, -0.389, 0], giraImagem: true },
  { x: 365, y: 555, w: 275, h: 465, img: "look-mesa.jpg", crop: [3.006, 1, -1.504, 0] },
  { x: 670, y: 555, w: 580, h: 465, img: "mago-1.jpg", crop: [1.432, 1, -0.351, 0] },
];

// slide 24
const MAGO: Bloco[] = [
  { x: 60, y: 60, w: 580, h: 465, img: "mago-1.jpg", crop: [1.432, 1, -0.38, 0] },
  { x: 670, y: 60, w: 580, h: 465, img: "mago-3.jpg", crop: [1.432, 1, -0.216, 0] },
  { x: 60, y: 555, w: 1190, h: 465, img: "mago-2.jpg", crop: [1, 1.433, 0, -0.216] },
  { x: 1280, y: 60, w: 580, h: 960, img: "mago-4.jpg", crop: [2.483, 1, -0.741, 0] },
];

// slide 26
const ILUSTRACOES: Bloco[] = [
  { x: 60, y: 60, w: 275, h: 465, img: "ilu-desenhando.png", crop: [1.127, 1, -0.064, 0] },
  { x: 365, y: 60, w: 580, h: 465, img: "ilu-oculos.png", crop: [1, 1.871, 0, -0.001] },
  { x: 975, y: 60, w: 275, h: 960, img: "ilu-careca.png", crop: [2.327, 1, -1.041, 0] },
  { x: 1280, y: 60, w: 550, h: 465, img: "ilu-castelo.png", crop: [1.268, 1, -0.134, 0] },
  { x: 60, y: 555, w: 580, h: 465, img: "ilu-mesa.png", crop: [1, 1.871, 0, -0.061] },
  { x: 670, y: 555, w: 275, h: 465, img: "ilu-mago.png", crop: [1.127, 1, 0, 0] },
  { x: 1280, y: 555, w: 550, h: 465, img: "ilu-megafone.png", crop: [1, 1.774, 0, -0.387] },
];

/** Card de imagem: abre por recorte, com a foto assentando por dentro. */
const Quadro: React.FC<{
  b: Bloco;
  frame: number;
  entra: number;
  sai?: number;
}> = ({ b, frame, entra, sai }) => {
  const t = pop(frame, entra, 15);
  const fora = sai === undefined ? 0 : p(frame, sai, 13, E.in);
  if (frame < entra || fora >= 1) return null;
  const zoom = mix(1.35, 1, p(frame, entra, 30)) + 0.05 * p(frame, entra + 20, 120, (v) => v);
  return (
    <Card
      x={b.x}
      y={b.y}
      w={b.w}
      h={b.h}
      r={30}
      fill={C.lima}
      sombra={false}
      escala={mix(0.6, 1, t) * (1 - 0.4 * fora)}
      dy={(1 - t) * 160}
      opacidade={Math.min(1, t * 3) * (1 - fora)}
    >
      <Foto
        nome={b.img}
        crop={b.crop}
        zoom={zoom}
        style={b.giraImagem ? { transform: "rotate(180deg)" } : undefined}
      />
    </Card>
  );
};

const ORDEM_LOOK = [0, 1, 2, 3, 4, 5];

/** 12. Look and feel das imagens. */
export const LookAndFeel: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.lima }}>
      {LOOK.map((b, i) => (
        <Quadro key={i} b={b} frame={frame} entra={2 + ORDEM_LOOK[i] * 4} sai={78 + i * 2} />
      ))}
    </AbsoluteFill>
  );
};

/** 13. O ✱ entra, chegam as fotos do mago e o ✱ toma a tela. */
export const Mago: React.FC = () => {
  const frame = useCurrentFrame();
  const nasce = p(frame, 0, 24, E.back);
  const toma = p(frame, 92, 24, E.camera);
  const largura = mix(2708 * nasce, 13000, toma);
  return (
    <AbsoluteFill style={{ background: C.lima, overflow: "hidden" }}>
      <Tela>
        <Asterisco
          cx={mix(350, 960, toma)}
          cy={mix(555.5, 540, toma)}
          largura={largura}
          cor={C.violeta}
          giro={mix(-110, 0, nasce) + frame * 0.1 * (1 - toma) + 60 * toma}
        />
      </Tela>
      {MAGO.map((b, i) => (
        <Quadro key={b.img} b={b} frame={frame} entra={14 + i * 5} sai={86 + i * 3} />
      ))}
    </AbsoluteFill>
  );
};

/** 14. Fechamento: as ilustrações. */
export const Ilustracoes: React.FC = () => {
  const frame = useCurrentFrame();
  const respiro = mix(1, 1.012, p(frame, 40, 100, E.suave));
  return (
    <AbsoluteFill style={{ background: C.violeta }}>
      <AbsoluteFill style={{ transform: `scale(${respiro})` }}>
        {ILUSTRACOES.map((b, i) => (
          <Quadro key={b.img} b={b} frame={frame} entra={3 + i * 5} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
