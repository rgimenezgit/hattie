import React from "react";
import dados from "./paths.json";

/** Vetores extraídos dos slides (coordenadas do quadro 1920x1080). */
export type Traco = {
  d: string;
  fill: string;
  group: string;
  id: string | null;
  rule?: string;
};

export const ARTE = dados as unknown as Record<string, Traco[]>;

export const Tracos: React.FC<{
  lista: Traco[];
  cor?: string;
}> = ({ lista, cor }) => (
  <>
    {lista.map((t, i) => (
      <path
        key={i}
        d={t.d}
        fill={cor ?? t.fill}
        fillRule={t.rule as "evenodd" | undefined}
        clipRule={t.rule as "evenodd" | undefined}
      />
    ))}
  </>
);

/** Tela inteira em coordenadas do slide. */
export const Tela: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <svg
    width={1920}
    height={1080}
    viewBox="0 0 1920 1080"
    style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}
  >
    {children}
  </svg>
);

const ASTERISCO =
  "M293.649 426.264L251.957 642.616C250.22 651.633 257.129 660 266.311 660H441.28C450.447 660 457.352 651.66 455.641 642.654L414.527 426.261L595.096 575.441C601.941 581.095 612.204 579.393 616.857 571.832L706.825 425.628C711.719 417.674 708.003 407.234 699.184 404.162L486.261 330L699.184 255.838C708.003 252.766 711.719 242.326 706.825 234.372L616.857 88.1678C612.204 80.6068 601.941 78.9048 595.096 84.5593L414.527 233.739L455.641 17.3465C457.352 8.3404 450.447 0 441.28 0H266.311C257.129 0 250.22 8.3671 251.957 17.3839L293.649 233.736L112.529 84.5913C105.654 78.9296 95.3559 80.6801 90.7374 88.2957L2.12524 234.414C-2.69706 242.365 1.03391 252.739 9.81623 255.798L222.853 330L9.81621 404.202C1.03389 407.261 -2.69705 417.635 2.12525 425.587L90.7374 571.704C95.3559 579.32 105.653 581.07 112.529 575.409L293.649 426.264Z";

/** ✱ oficial (assets/grafismos/hattie-asterisco.svg), posicionado pelo centro. */
export const Asterisco: React.FC<{
  cx: number;
  cy: number;
  largura: number;
  cor: string;
  giro?: number;
}> = ({ cx, cy, largura, cor, giro = 0 }) => {
  const s = largura / 709;
  return (
    <path
      d={ASTERISCO}
      fill={cor}
      transform={`translate(${cx} ${cy}) rotate(${giro}) scale(${s}) translate(-354.5 -330)`}
    />
  );
};

/** Os três pontos do canto dos cards. */
export const Menu: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="#A3A3A3">
    <circle cx={x} cy={y} r={1.6} />
    <circle cx={x} cy={y + 6} r={1.6} />
    <circle cx={x} cy={y + 12} r={1.6} />
  </g>
);
