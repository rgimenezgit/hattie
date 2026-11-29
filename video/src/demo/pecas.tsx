// Peças de desenho: fotos de tela, recortes que se movem e o fundo animado.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Asterisco } from "../art/Art";
import { C, rnd } from "../theme";
import { APP_H, APP_W, Caixa } from "./linha";

/** As telas dos capítulos 2 e 3 começam com c2- e c3-; as demais são do capítulo 1. */
export const foto = (nome: string) => {
  const capitulo = /^c([23])-/.exec(nome)?.[1] ?? "1";
  return staticFile(`demo/cap${capitulo}/${nome}.jpg`);
};

/** Foto da tela inteira, em uma escala `s` (pixels do quadro por pixel do app). */
export const Foto: React.FC<{ nome: string; s: number; estilo?: React.CSSProperties }> = ({ nome, s, estilo }) => (
  <Img src={foto(nome)} style={{ position: "absolute", left: 0, top: 0, width: APP_W * s, height: APP_H * s, ...estilo }} />
);

/**
 * Um pedaço da foto: `de` é a caixa na foto, `para` onde ele aparece.
 * `limite` corta o que, na foto de origem, ficava fora da área visível.
 */
export const Recorte: React.FC<{
  nome: string;
  s: number;
  de: Caixa;
  para?: { x: number; y: number };
  limite?: Caixa;
  escala?: number;
  giro?: number;
  opacidade?: number;
  sombra?: number;
  origem?: string;
  altura?: number;
}> = ({ nome, s, de, para = de, limite, escala = 1, giro = 0, opacidade = 1, sombra = 0, origem = "50% 50%", altura = APP_H }) => {
  if (opacidade <= 0.001) return null;
  const cima = limite ? Math.max(0, limite.y - de.y) : 0;
  const baixo = limite ? Math.max(0, de.y + de.h - (limite.y + limite.h)) : 0;
  const raio = (de.r ?? 0) * s;
  return (
    <div
      style={{
        position: "absolute",
        left: para.x * s,
        top: para.y * s,
        width: de.w * s,
        height: de.h * s,
        borderRadius: raio,
        opacity: opacidade,
        transform: `scale(${escala}) rotate(${giro}deg)`,
        transformOrigin: origem,
        boxShadow: sombra > 0.001 ? `0 ${18 * sombra * s}px ${42 * sombra * s}px rgba(16,16,16,${0.28 * Math.min(1, sombra)})` : undefined,
        clipPath: cima || baixo ? `inset(${cima * s}px 0 ${baixo * s}px 0)` : undefined,
      }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: raio }}>
        <Img
          src={foto(nome)}
          style={{ position: "absolute", left: -de.x * s, top: -de.y * s, width: APP_W * s, height: altura * s }}
        />
      </div>
    </div>
  );
};

/** Fundo lilás com ✱ e faíscas de pontos passando devagar, em duas distâncias. */
export const Fundo: React.FC<{ frame: number; cam: { x: number; y: number; z: number }; cor?: string }> = ({
  frame,
  cam,
  cor = C.lilas,
}) => (
  <AbsoluteFill style={{ background: cor }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {Array.from({ length: 34 }, (_, i) => {
        const perto = i % 3 === 0;
        const fundo = perto ? 0.22 : 0.09;
        const sobe = (frame * (perto ? 1.1 : 0.5) + rnd(`fy${i}`) * 1240) % 1240;
        const x = rnd(`fx${i}`) * 1980 - 30 - (cam.x - 720) * fundo;
        const y = 1160 - sobe - (cam.y - 385) * fundo;
        const pisca = 0.55 + 0.45 * Math.sin(frame / 9 + i);
        if (i % 9 === 0) {
          return (
            <g key={i} opacity={0.5}>
              <Asterisco cx={x} cy={y} largura={perto ? 96 : 52} cor={C.violeta} giro={frame * (i % 2 ? 0.7 : -0.5)} />
            </g>
          );
        }
        const t = perto ? 20 : 12;
        return (
          <g key={i} fill="#FFFFFF" opacity={(perto ? 0.8 : 0.5) * pisca}>
            <rect x={x - t / 2} y={y - t / 7} width={t} height={(t * 2) / 7} />
            <rect x={x - t / 7} y={y - t / 2} width={(t * 2) / 7} height={t} />
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);
