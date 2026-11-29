import { Audio } from "@remotion/media";
import React from "react";
import { interpolate, Sequence, staticFile } from "remotion";
import { DURACAO, IdCena, inicioDe } from "./tempo";

export type Trilha = "a" | "b" | null;

/** Onde cada trilha começa a tocar, para as batidas caírem nos momentos fortes. */
const CORTE_TRILHA = { a: 8, b: 27 };
/** A trilha a vem mais alta de fábrica. */
const VOLUME_TRILHA = { a: 0.43, b: 0.5 };

type Efeito =
  | "cortina"
  | "obturador"
  | "pop"
  | "passagem"
  | "passagem-grave"
  | "tcharam"
  | "cling"
  | "tique"
  | "tecla"
  | "clique"
  | "plimm"
  | "faiscas";

/** Volume padrão de cada efeito. Poucos em destaque, o resto discreto. */
const VOLUME: Record<Efeito, number> = {
  cortina: 0.45,
  obturador: 0.3,
  pop: 0.22,
  passagem: 0.25,
  "passagem-grave": 0.28,
  tcharam: 0.8,
  cling: 0.45,
  tique: 0.16,
  tecla: 0.35,
  clique: 0.6,
  plimm: 0.95,
  faiscas: 0.55,
};

/**
 * Quadros entre o começo do arquivo e o corpo do som. O efeito começa esse
 * tanto antes, para o corpo cair no momento da imagem.
 */
const ADIANTO: Partial<Record<Efeito, number>> = {
  cortina: 6,
  passagem: 2,
  "passagem-grave": 5,
  faiscas: 8,
  obturador: 1,
};

type Marca = [IdCena, number, Efeito, number?];

const serie = (cena: IdCena, quadros: number[], efeito: Efeito, volume?: number): Marca[] =>
  quadros.map((q) => [cena, q, efeito, volume]);

/**
 * Mapa de efeitos: cena, quadro do momento dentro da cena, som e volume.
 * O momento é o auge do movimento (passagens) ou a chegada (toques).
 */
const MARCAS: Marca[] = [
  // capa e mockups
  ["mockups", 0, "cortina"],
  ...serie("mockups", [50, 74, 98], "obturador"),
  // personagem e logo
  ["personagem", 0, "cortina"],
  ["personagem", 9, "pop"],
  ["personagem", 40, "passagem"],
  ["personagem", 44, "pop", 0.18],
  ["personagem", 82, "tique"],
  ["personagem", 108, "passagem", 0.18],
  ["personagem", 141, "passagem"],
  ...serie("personagem", [150, 153, 155, 158, 160], "tique", 0.2),
  ["personagem", 163, "tcharam"],
  // assinatura
  ["assinatura", 19, "passagem"],
  ["assinatura", 38, "pop"],
  ["assinatura", 72, "passagem"],
  ["assinatura", 99, "passagem"],
  ["assinatura", 113, "passagem-grave", 0.22],
  // cores
  ...serie("cores", [9, 12, 15, 18, 21, 24, 27], "pop", 0.16),
  ["cores", 86, "passagem-grave"],
  // tipografia
  ["tipografia", 22, "passagem-grave", 0.32],
  ["tipografia", 71, "passagem"],
  ["tipografia", 99, "passagem", 0.18],
  ...serie("tipografia", [109, 112, 115, 118, 121], "tique"),
  ...serie("tipografia", [158, 161, 164, 167, 170], "tique", 0.12),
  ["tipografia", 185, "passagem", 0.2],
  ["tipografia", 199, "pop"],
  ["tipografia", 208, "pop", 0.18],
  // grafismos
  ["grafismos", 10, "passagem"],
  ["grafismos", 22, "pop"],
  ["grafismos", 58, "passagem"],
  ...serie("grafismos", Array.from({ length: 18 }, (_, i) => 68 + i * 4), "tique", 0.12),
  ["grafismos", 141, "pop", 0.3],
  ["grafismos", 170, "passagem"],
  // plimm: o ponto alto
  ["plimm", 9, "pop"],
  ...serie("plimm", [32, 36, 40, 44, 48], "tecla"),
  ["plimm", 67, "passagem"],
  ["plimm", 100, "clique"],
  ["plimm", 101, "plimm"],
  ["plimm", 120, "faiscas"],
  // posts
  ...serie("posts", [9, 61, 123], "pop"),
  ...serie("posts", [63, 125], "passagem"),
  ["posts", 183, "passagem"],
  // atributos: um cling por palavra
  ["atributos", 18, "passagem-grave", 0.2],
  ...serie("atributos", [36, 43, 50], "cling"),
  ["atributos", 105, "passagem", 0.18],
  // pilares
  ["pilares", 9, "passagem-grave", 0.2],
  ...serie("pilares", [26, 31, 36, 41], "pop", 0.16),
  ["pilares", 115, "passagem-grave"],
  // look and feel e mago
  ...serie("look", [10, 14, 18, 22, 26, 30], "pop", 0.15),
  ["look", 93, "passagem"],
  ["mago", 8, "passagem"],
  ...serie("mago", [19, 24, 29, 34], "obturador", 0.2),
  ["mago", 103, "passagem-grave"],
  // ilustrações
  ...serie("ilustracoes", [11, 16, 21, 26, 31, 36, 41], "pop", 0.15),
  ["ilustracoes", 46, "cling", 0.4],
];

/** Efeitos com o quadro em que começam a tocar no vídeo inteiro. */
export const EFEITOS_NO_TEMPO = MARCAS.map(([cena, momento, efeito, volume]) => ({
  cena,
  efeito,
  volume: volume ?? VOLUME[efeito],
  momento: inicioDe(cena) + momento,
  de: Math.max(0, inicioDe(cena) + momento - (ADIANTO[efeito] ?? 0)),
}));

/** A trilha abre espaço nos momentos de destaque. */
const DESTAQUES = [
  { em: inicioDe("personagem") + 163, dura: 45, ate: 0.55 },
  { em: inicioDe("plimm") + 99, dura: 45, ate: 0.4 },
];

const volumeTrilha = (frame: number, base: number) => {
  const entrada = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const saida = interpolate(frame, [DURACAO - 40, DURACAO - 2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const recuo = DESTAQUES.reduce(
    (v, d) =>
      v *
      interpolate(frame, [d.em - 8, d.em, d.em + d.dura - 15, d.em + d.dura], [1, d.ate, d.ate, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    1,
  );
  return base * entrada * saida * recuo;
};

export const Som: React.FC<{ trilha: Trilha }> = ({ trilha }) => {
  if (!trilha) return null;
  return (
    <>
      <Audio
        src={staticFile(`audio/trilha-${trilha}.mp3`)}
        trimBefore={CORTE_TRILHA[trilha]}
        volume={(f) => volumeTrilha(f, VOLUME_TRILHA[trilha])}
      />
      {EFEITOS_NO_TEMPO.map((e, i) => (
        <Sequence key={i} from={e.de} durationInFrames={60} name={e.efeito}>
          <Audio src={staticFile(`audio/sfx/${e.efeito}.wav`)} volume={e.volume} />
        </Sequence>
      ))}
    </>
  );
};
