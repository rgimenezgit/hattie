import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ARTE, Tracos } from "../art/Art";
import { Card, Foto, Rotulo } from "../components/Card";
import { C, E, mix, p, pop } from "../theme";

const CROP: [number, number, number, number] = [1.02, 1, -0.01, 0];

type Post = {
  x: number;
  y: number;
  w: number;
  h: number;
  img: string;
  giro?: number;
};

// posições dos slides 18, 19 e 20 (canto superior esquerdo antes do giro)
const QUADROS: Post[][] = [
  [
    { x: 112, y: -20, w: 444, h: 584, img: "post-ideia.png" },
    { x: 619, y: 526, w: 444, h: 584, img: "post-todomundo.png" },
    { x: 1139, y: 128, w: 444, h: 584, img: "post-25mil.png" },
    { x: 1506, y: 768, w: 444, h: 584, img: "post-precisa.png" },
  ],
  [
    { x: -43, y: 522, w: 444, h: 584, img: "foto-embalagem.png" },
    { x: 571.4, y: 247.3, w: 444, h: 584, img: "foto-confeiteiro.png", giro: 12 },
    { x: 1088, y: 115, w: 444, h: 584, img: "foto-cafe.png" },
    { x: 1559, y: 609.5, w: 444, h: 584, img: "foto-notebook.png", giro: -9 },
  ],
  [
    { x: 205.9, y: -12, w: 496.3, h: 652.8, img: "post-solucao.png", giro: 15 },
    { x: 626, y: 512.4, w: 496.3, h: 652.8, img: "post-magododesign.png", giro: -15 },
    { x: 1275, y: 158, w: 496.3, h: 652.8, img: "post-deixa.png" },
  ],
];

const CONECTORES = [ARTE.s18, ARTE.s19, ARTE.s20];
const PASSO = 2050;

/** 9. Posts: a câmera puxa uma composição depois da outra. */
export const Posts: React.FC = () => {
  const frame = useCurrentFrame();

  const camX =
    PASSO * p(frame, 46, 34, E.camera) +
    PASSO * p(frame, 108, 34, E.camera) +
    // deriva contínua, para nada ficar parado
    mix(0, 90, p(frame, 0, 196, (t) => t)) -
    45;
  const sai = p(frame, 168, 20, E.in);
  const chegadas = [0, 52, 114];

  return (
    <AbsoluteFill style={{ background: C.lima, overflow: "hidden" }}>
      <div style={{ position: "absolute", transform: `translateX(${-camX}px)` }}>
        {CONECTORES.map((c, q) => {
          const t = p(frame, chegadas[q] + 2, 26);
          return (
            <svg
              key={q}
              width={1920}
              height={1080}
              style={{
                position: "absolute",
                left: q * PASSO,
                top: 0,
                overflow: "visible",
                filter: "drop-shadow(0 6px 14px rgba(16,16,16,0.16))",
                opacity: t * (1 - sai),
                transform: `scale(${mix(0.86, 1, t)})`,
              }}
            >
              <Tracos lista={c} />
            </svg>
          );
        })}
        {QUADROS.map((posts, q) =>
          posts.map((c, i) => {
            const t = pop(frame, chegadas[q] + i * 4, 14);
            const flutua = Math.sin((frame + i * 23 + q * 11) / 17) * 9;
            const fuga = (i % 2 ? 1 : -1) * sai * 1500;
            const ladoImg = c.w - 40;
            return (
              <Card
                key={c.img}
                x={q * PASSO + c.x}
                y={c.y}
                w={c.w}
                h={c.h}
                giro={(c.giro ?? 0) + (1 - t) * (i % 2 ? 18 : -18)}
                origem="0 0"
                dy={(1 - t) * 700 + flutua + fuga}
                opacidade={frame < chegadas[q] + i * 4 ? 0 : 1}
              >
                <svg width={c.w} height={50} style={{ position: "absolute" }}>
                  <Rotulo x={20} y={37.76}>
                    lilas hattie
                  </Rotulo>
                </svg>
                <div style={{ position: "absolute", left: 20, top: 50, width: ladoImg, height: c.h - 70 }}>
                  <Foto nome={c.img} crop={CROP} />
                </div>
              </Card>
            );
          }),
        )}
      </div>
    </AbsoluteFill>
  );
};
