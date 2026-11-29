import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Asterisco, Menu, Tela } from "../art/Art";
import { Card, Rotulo } from "../components/Card";
import { C, H, POPPINS, W, mix, p, pop } from "../theme";

type Amostra = {
  x: number;
  y: number;
  w: number;
  h: number;
  cor: string;
  hex: string;
  tinta: string;
  borda?: string;
};

type Bloco = {
  x: number;
  y: number;
  w: number;
  h: number;
  menu: [number, number];
  nomes: [string, number, number][];
  amostras: Amostra[];
};

const BLOCOS: Bloco[] = [
  {
    x: 60, y: 60, w: 896, h: 468, menu: [924, 85],
    nomes: [["lima faisca", 80, 97.76]],
    amostras: [{ x: 80, y: 110, w: 856, h: 398, cor: C.lima, hex: C.lima, tinta: C.texto }],
  },
  {
    x: 964, y: 60, w: 896, h: 468, menu: [1828, 85],
    nomes: [["lilas hattie", 984, 97.76], ["roxo hattie", 1416, 97.76]],
    amostras: [
      { x: 984, y: 110, w: 424, h: 398, cor: C.lilas, hex: C.lilas, tinta: C.texto },
      { x: 1416, y: 110, w: 424, h: 398, cor: C.violeta, hex: C.violeta, tinta: C.lima },
    ],
  },
  {
    x: 60, y: 536, w: 896, h: 157, menu: [924, 561],
    nomes: [["rosa", 80, 573.7]],
    amostras: [{ x: 80, y: 586, w: 856, h: 87, cor: C.rosa, hex: C.rosa, tinta: C.texto }],
  },
  {
    x: 964, y: 536, w: 896, h: 157, menu: [1828, 561],
    nomes: [["azul", 984, 573.7]],
    amostras: [{ x: 984, y: 586, w: 856, h: 87, cor: C.azul, hex: C.azul, tinta: C.texto }],
  },
  {
    x: 60, y: 701, w: 595, h: 319, menu: [623, 726],
    nomes: [["branco", 80, 738.76]],
    amostras: [{ x: 80, y: 751, w: 555, h: 249, cor: C.branco, hex: C.branco, tinta: C.texto, borda: C.cinza }],
  },
  {
    x: 662.7, y: 701, w: 595, h: 319, menu: [1225.5, 726],
    nomes: [["cinza", 682.7, 738.76]],
    amostras: [{ x: 682.7, y: 751, w: 555, h: 249, cor: C.cinza, hex: C.cinza, tinta: C.texto }],
  },
  {
    x: 1265.3, y: 701, w: 595, h: 319, menu: [1828, 726],
    nomes: [["preto", 1285.3, 738.76]],
    amostras: [{ x: 1285.3, y: 751, w: 555, h: 249, cor: C.preto, hex: C.preto, tinta: "#FFFFFF" }],
  },
];

/** 5. Cores: os cards entram, ficam, e a câmera mergulha no violeta. */
export const Cores: React.FC = () => {
  const frame = useCurrentFrame();

  // os cards ficam um pouco, com a câmera sempre avançando de leve
  const deriva = 1 + 0.035 * p(frame, 0, 74, (v) => v);
  // mergulho que acelera e corta assim que o violeta cobre a tela
  const zoom = p(frame, 70, 28, Easing.bezier(0.6, 0, 0.8, 0.75));
  const s = deriva * Math.pow(5.1 / deriva, zoom);
  // ponto da tela que fica no centro: vai do meio do quadro ao meio do violeta
  const k = Math.max(0, (1 - deriva / s) / (1 - deriva / 5.1));
  const fx = mix(W / 2, 1628, k);
  const fy = mix(H / 2, 309, k);

  return (
    <AbsoluteFill style={{ background: C.lima, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          transformOrigin: "0 0",
          transform: `translate(${W / 2 - fx * s}px, ${H / 2 - fy * s}px) scale(${s})`,
        }}
      >
        <Tela>
          <Asterisco cx={507.5} cy={539.5} largura={1763} cor={C.violeta} giro={frame * 0.25} />
        </Tela>
        {BLOCOS.map((b, i) => {
          const entra = 1 + i * 3;
          const t = pop(frame, entra, 15);
          return (
            <Card
              key={i}
              {...{ x: b.x, y: b.y, w: b.w, h: b.h }}
              dy={(1 - t) * 1100}
              opacidade={frame < entra ? 0 : 1}
              giro={(1 - t) * (i % 2 ? 7 : -7)}
              svg={
                <>
                  {b.nomes.map(([n, x, y]) => (
                    <Rotulo key={n} x={x} y={y}>
                      {n}
                    </Rotulo>
                  ))}
                  <Menu x={b.menu[0]} y={b.menu[1]} />
                  {b.amostras.map((a, j) => {
                    const enche = p(frame, 14 + i * 3 + j * 5, 22);
                    return (
                      <g key={a.hex}>
                        <rect
                          x={a.x}
                          y={a.y + a.h * (1 - enche)}
                          width={a.w}
                          height={a.h * enche}
                          rx={10}
                          fill={a.cor}
                          stroke={a.borda}
                        />
                        <g opacity={p(frame, 30 + i * 3 + j * 5, 10)}>
                          <text x={a.x + 8} y={a.y + a.h - 14} fill={a.tinta} fontFamily={POPPINS} fontSize={18} letterSpacing={0.4}>
                            hex
                          </text>
                          <text
                            x={a.x + a.w - 10}
                            y={a.y + a.h - 13}
                            textAnchor="end"
                            fill={a.tinta}
                            fontFamily={POPPINS}
                            fontSize={16}
                            fontWeight={700}
                          >
                            {a.hex}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </>
              }
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
