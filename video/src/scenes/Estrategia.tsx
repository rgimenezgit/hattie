import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ARTE, Menu, Tela, Tracos } from "../art/Art";
import { Card, Rotulo } from "../components/Card";
import { C, CLASH, E, H, POPPINS, W, mix, p, pop } from "../theme";

/** Aproxima um desenho em torno do ponto (fx, fy) até ele tomar a tela. */
const mergulho = (k: number, max: number, fx: number, fy: number) => {
  const s = Math.pow(max, k);
  const a = (1 - 1 / s) / (1 - 1 / max);
  const cx = mix(W / 2, fx, a);
  const cy = mix(H / 2, fy, a);
  return `translate(${W / 2 - cx * s} ${H / 2 - cy * s}) scale(${s})`;
};

const Titulo: React.FC<{
  x: number;
  y: number;
  tamanho: number;
  t: number;
  children: string;
}> = ({ x, y, tamanho, t, children }) => (
  <g>
    <clipPath id={`linha-${x}-${y}`}>
      <rect x={x - 10} y={y - tamanho} width={1100} height={tamanho * 1.35} />
    </clipPath>
    <g clipPath={`url(#linha-${x}-${y})`}>
      <text
        x={x}
        y={y + (1 - t) * tamanho * 1.2}
        fill={C.texto}
        fontFamily={CLASH}
        fontSize={tamanho}
        fontWeight={700}
        letterSpacing={0.4}
      >
        {children}
      </text>
    </g>
  </g>
);

const ATRIBUTOS = [
  { y: 250, palavra: "sábio", x: 478 },
  { y: 446, palavra: "criativo", x: 768.3 },
  { y: 642, palavra: "amigável", x: 994.6 },
];

/** 10. A tela lima vira o chapéu; descem sábio, criativo e amigável. */
export const Atributos: React.FC = () => {
  const frame = useCurrentFrame();
  const recua = p(frame, 0, 28, E.suave);
  const saiChapeu = p(frame, 92, 18, E.in);

  return (
    <AbsoluteFill style={{ background: C.violeta, overflow: "hidden" }}>
      <Tela>
        <g transform={`translate(0 ${saiChapeu * 1150}) rotate(${saiChapeu * 9} 960 900)`}>
          <g transform={mergulho(1 - recua, 5, 1290, 520)}>
            <Tracos lista={ARTE.s21} />
          </g>
        </g>
      </Tela>
      {ATRIBUTOS.map((a, i) => {
        // o de baixo cai primeiro, para nenhum card passar por cima do outro
        const t = pop(frame, 16 + (2 - i) * 6, 15);
        const sai = p(frame, 88 + (2 - i) * 4, 15, E.in);
        return (
          <Card
            key={a.palavra}
            x={458}
            y={a.y}
            w={1004}
            h={188}
            dy={-(1 - t) * (a.y + 260) - sai * (a.y + 260)}
            giro={(1 - t) * (i % 2 ? 5 : -5)}
            svg={
              <>
                <Rotulo x={478} y={a.y + 37.76}>
                  {`atributo ${i + 1}`}
                </Rotulo>
                <Menu x={1430} y={a.y + 26} />
                <Titulo x={a.x} y={a.y + 139.7} tamanho={96} t={p(frame, 34 + i * 7, 16)}>
                  {a.palavra}
                </Titulo>
              </>
            }
          />
        );
      })}
    </AbsoluteFill>
  );
};

const PILARES = [
  { x: 60, y: 357, h: 179, titulo: "Criação estratégica", texto: "toda solução criativa tem fundamento estratégico por trás.", ty: 467, dy: 510.3 },
  { x: 964, y: 355.5, h: 182, titulo: "IA como amplificadora", texto: "a IA multiplica a capacidade dos designers empreendedores e criadores", ty: 465.5, dy: 510.3 },
  { x: 60, y: 545.5, h: 179, titulo: "Gerenciamento contínuo", texto: "A marca se desdobra com consistência e continuidade ao longo do tempo.", ty: 655.5, dy: 698.8 },
  { x: 964, y: 545.5, h: 179, titulo: "Branding acessível", texto: "metodologia e qualidade de branding para todos, de forma lúdica e intuitiva.", ty: 655.5, dy: 698.8 },
];

/** 11. O caderno entra ao fundo e os quatro pilares se organizam. */
export const Pilares: React.FC = () => {
  const frame = useCurrentFrame();
  const livro = p(frame, 0, 26, E.back);
  const vira = p(frame, 102, 26, E.camera);

  return (
    <AbsoluteFill style={{ background: C.violeta, overflow: "hidden" }}>
      <Tela>
        <g transform={mergulho(vira, 22, 520, 178)}>
          <g
            transform={`translate(${(1 - livro) * -500} ${(1 - livro) * 900}) rotate(${(1 - livro) * -28 + Math.sin(frame / 40) * 1.2} 560 600)`}
          >
            <Tracos lista={ARTE.s22} />
          </g>
        </g>
      </Tela>
      {PILARES.map((c, i) => {
        const t = p(frame, 14 + i * 5, 22, E.back);
        const sai = p(frame, 98 + i * 2, 14, E.in);
        const lado = c.x < 900 ? -1 : 1;
        return (
          <Card
            key={c.titulo}
            x={c.x}
            y={c.y}
            w={896}
            h={c.h}
            dx={lado * ((1 - t) * 1100 + sai * 1100)}
            svg={
              <>
                <Rotulo x={c.x + 20} y={c.y + 37.8}>
                  {`pilar ${i + 1}`}
                </Rotulo>
                <Menu x={c.x + 864} y={c.y + 26} />
                <Titulo x={c.x + 20} y={c.ty} tamanho={64} t={p(frame, 28 + i * 6, 16)}>
                  {c.titulo}
                </Titulo>
                <text
                  x={c.x + 20}
                  y={c.dy}
                  fill={C.texto}
                  fontFamily={POPPINS}
                  fontSize={18}
                  letterSpacing={0.4}
                  opacity={p(frame, 40 + i * 6, 14)}
                >
                  {c.texto}
                </text>
              </>
            }
          />
        );
      })}
      <AbsoluteFill style={{ background: C.lima, opacity: p(frame, 124, 5, (t) => t) }} />
    </AbsoluteFill>
  );
};
