import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { C, CLASH, img } from "../theme";

export const SOMBRA =
  "0 2px 6px rgba(16,16,16,0.14), 0 14px 34px rgba(16,16,16,0.14)";

/**
 * Card em coordenadas do slide: `x y w h` são os do Figma. Os filhos de `svg`
 * usam as mesmas coordenadas, então texto e formas caem no lugar exato.
 */
export const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  sombra?: boolean;
  dx?: number;
  dy?: number;
  escala?: number;
  giro?: number;
  opacidade?: number;
  origem?: string;
  svg?: React.ReactNode;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  w,
  h,
  r = 24,
  fill = C.card,
  sombra = true,
  dx = 0,
  dy = 0,
  escala = 1,
  giro = 0,
  opacidade = 1,
  origem = "50% 50%",
  svg,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: r,
      background: fill,
      boxShadow: sombra ? SOMBRA : undefined,
      transform: `translate(${dx}px, ${dy}px) rotate(${giro}deg) scale(${escala})`,
      transformOrigin: origem,
      opacity: opacidade,
      overflow: "hidden",
    }}
  >
    {children}
    {svg ? (
      <svg
        width={w}
        height={h}
        viewBox={`${x} ${y} ${w} ${h}`}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        {svg}
      </svg>
    ) : null}
  </div>
);

/**
 * Foto com o mesmo enquadramento do preenchimento no Figma:
 * `crop` = [largura, altura, esquerda, topo] em fração da caixa.
 */
export const Foto: React.FC<{
  nome: string;
  crop?: [number, number, number, number];
  zoom?: number;
  style?: React.CSSProperties;
}> = ({ nome, crop = [1, 1, 0, 0], zoom = 1, style }) => {
  const [w, h, l, t] = crop;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img
          src={img(nome)}
          style={{
            position: "absolute",
            width: `${w * 100}%`,
            height: `${h * 100}%`,
            left: `${l * 100}%`,
            top: `${t * 100}%`,
            maxWidth: "none",
          }}
        />
      </AbsoluteFill>
    </div>
  );
};

/** Rótulo pequeno no topo dos cards. */
export const Rotulo: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
}> = ({ x, y, children }) => (
  <text
    x={x}
    y={y}
    fill={C.texto}
    fontFamily={CLASH}
    fontSize={18}
    fontWeight={700}
    letterSpacing={0.4}
  >
    {children}
  </text>
);
