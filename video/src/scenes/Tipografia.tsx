import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Asterisco, Tela } from "../art/Art";
import { C, CLASH, E, POPPINS, mix, p, pop } from "../theme";

/** Eixo único: todas as linhas e os cards se centram aqui. */
const EIXO = 960;

const Palavra: React.FC<{
  y: number;
  tamanho: number;
  peso?: number;
  children: string;
}> = ({ y, tamanho, peso = 700, children }) => (
  <text
    x={EIXO}
    y={y}
    textAnchor="middle"
    fontSize={tamanho}
    fontFamily={CLASH}
    fontWeight={peso}
    fill={C.lima}
  >
    {children}
  </text>
);

// slide 13: linhas de base das seis espessuras
const PESOS = [
  { peso: 700, y: 188.8 },
  { peso: 600, y: 352.8 },
  { peso: 500, y: 516.8 },
  { peso: 400, y: 680.9 },
  { peso: 300, y: 844.9 },
  { peso: 200, y: 1008.8 },
];

// larguras medidas na Clash Display a 240 px
const LARG_c = { 600: 144.7, 700: 147.6 };
const LARG_C = 184.8;
const LARG_RESTO = 1408.1; // "lash display"

/**
 * O "c" cresce até virar "C". A espessura cai de 700 para 600 enquanto a letra
 * aumenta, então o traço fica igual do começo ao fim e a troca não aparece.
 * O resto da palavra abre espaço, sempre centrado no mesmo eixo.
 */
const Maiuscula: React.FC<{ y: number; t: number }> = ({ y, t }) => {
  const largura = mix(LARG_c[700], LARG_C, t);
  const x = EIXO - (largura + LARG_RESTO) / 2;
  const peso = mix(700, 600, t);
  const natural = mix(LARG_c[600], LARG_c[700], (peso - 600) / 100);
  return (
    <g fontSize={240} fontFamily={CLASH} fill={C.lima}>
      <text
        fontWeight={peso}
        transform={`translate(${x} ${y}) scale(${largura / natural} ${mix(1, 1.316, t)})`}
      >
        c
      </text>
      <text x={x + largura} y={y} fontWeight={700}>
        lash display
      </text>
    </g>
  );
};

const BASE_CENTRO = 629.4;
const BASE_CARD = 389.8;

/** Os dois cards de família tipográfica (slide 23). */
export const CardsTipo: React.FC<{
  forma?: number;
  sobe?: number;
  rotulo?: number;
  selo?: number;
  titulo?: boolean;
}> = ({ forma = 1, sobe = 1, rotulo = 1, selo = 1, titulo = false }) => (
  <Tela>
    <rect
      x={mix(-40, 60, forma)}
      y={mix(-40, 60, forma)}
      width={mix(2000, 1800, forma)}
      height={mix(1160, 442, forma)}
      rx={mix(0, 33, forma)}
      fill={C.violeta}
    />
    <g transform={`translate(0 ${(1 - sobe) * 640})`}>
      <rect x={60} y={584} width={1800} height={442} rx={33} fill={C.lilas} />
      <text x={164} y={671.3} fontSize={40} fontFamily={CLASH} fontWeight={700} fill={C.violeta}>
        Texto
      </text>
      <text x={174.1} y={916.6} fontSize={200} fontFamily={POPPINS} fill={C.violeta}>
        Poppins
      </text>
      <Asterisco cx={1782} cy={650} largura={77} cor={C.violeta} giro={(1 - sobe) * -180} />
    </g>
    <g opacity={rotulo}>
      <text x={164} y={147.3} fontSize={40} fontFamily={CLASH} fontWeight={700} fill={C.lima}>
        Display
      </text>
      <Asterisco cx={1782} cy={126} largura={77 * selo} cor={C.lima} giro={(1 - selo) * -120} />
    </g>
    {titulo ? (
      <Palavra y={BASE_CARD} tamanho={240}>
        Clash display
      </Palavra>
    ) : null}
  </Tela>
);

/** 6. Clash Display gigante passa, recua, sobe, abre os pesos e vira card. */
export const Tipografia: React.FC = () => {
  const frame = useCurrentFrame();

  // a) passa gigante (slides 10 e 11) e recua até o centro (slide 12)
  const GIG = 4.257;
  const passa = p(frame, 0, 60, Easing.bezier(0.25, 0.4, 0.55, 1));
  const recua = p(frame, 58, 28, E.camera);
  // já entra com as primeiras letras no quadro
  const panX = mix(1330, -5922, passa);
  const panY = -1838.5;
  const s = GIG * Math.pow(1 / GIG, recua);
  const k = (s - 1) / (GIG - 1); // 1 = gigante, 0 = no lugar
  const tx = panX * k;
  const ty = panY * k;

  // b) sobe para o topo  c) abre para baixo
  const topo = p(frame, 90, 18, E.camera);
  const leque = p(frame, 108, 24, E.out);

  // d) recolhe um peso por vez, de baixo para cima: cada linha sobe um pouco
  // na direção da original e se dissolve, sem cortar letras
  const RECOLHE = 154;
  const recolhe = (i: number) => p(frame, RECOLHE + (5 - i) * 3, 8, E.suave);
  // o título "recebe" os pesos de volta
  const pulso = 1 + 0.035 * Math.sin(Math.PI * p(frame, 166, 12, (v) => v));

  // e) desce para o lugar do card, o "c" cresce e sobe o card da Poppins
  const vira = p(frame, 174, 20, E.camera);
  const cresce = p(frame, 192, 15, E.back);
  const sobe = p(frame, 198, 20, E.back);

  const y = mix(mix(BASE_CENTRO, PESOS[0].y, topo), BASE_CARD, vira);
  const tam = mix(267.8, 240, topo);

  return (
    <AbsoluteFill style={{ background: frame >= 174 ? C.lima : C.violeta }}>
      {frame >= 174 ? (
        <CardsTipo
          forma={vira}
          sobe={sobe}
          rotulo={p(frame, 186, 12)}
          selo={pop(frame, 188, 11)}
        />
      ) : null}
      <Tela style={{ overflow: "hidden" }}>
        {leque > 0
          ? PESOS.slice(1).map((l, n) => {
              const i = n + 1;
              const t = recolhe(i);
              if (t >= 1) return null;
              const linha = mix(PESOS[0].y, l.y, leque);
              return (
                <g key={l.peso} opacity={1 - t}>
                  <Palavra y={linha - t * 90} tamanho={240} peso={l.peso}>
                    clash display
                  </Palavra>
                </g>
              );
            })
          : null}
        <g
          transform={`translate(${tx} ${ty}) scale(${s}) translate(${EIXO} ${y - 60}) scale(${pulso}) translate(${-EIXO} ${60 - y})`}
        >
          {frame < 192 ? (
            <Palavra y={y} tamanho={tam}>
              clash display
            </Palavra>
          ) : frame < 207 ? (
            <Maiuscula y={y} t={cresce} />
          ) : (
            <Palavra y={y} tamanho={tam}>
              Clash display
            </Palavra>
          )}
        </g>
      </Tela>
    </AbsoluteFill>
  );
};
