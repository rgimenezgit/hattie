import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, random, spring, staticFile } from "remotion";

/** Paleta oficial (marca/04-visual/design-system/1-cor.md). */
export const C = {
  lima: "#E6F344",
  lilas: "#B19DFC",
  violeta: "#7F3AEF",
  rosa: "#FF8AE5",
  azul: "#8AD3FA",
  branco: "#F5F5F5",
  cinza: "#D3D3D3",
  grafite: "#333333",
  preto: "#101010",
  /** Preto dos arquivos de logo (10-logo.md). */
  logo: "#000000",
  card: "#FFFFFF",
  texto: "#4A4A4A",
  menu: "#A3A3A3",
  conector: "#D9D9D9",
} as const;

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const CLASH = "Clash Display Hattie";
export const POPPINS = "Poppins Hattie";

loadFont({
  family: CLASH,
  url: staticFile("fonts/ClashDisplay-Variable.ttf"),
  weight: "200 700",
});
for (const [arquivo, peso] of [
  ["Regular", "400"],
  ["Medium", "500"],
  ["SemiBold", "600"],
  ["Bold", "700"],
] as const) {
  loadFont({
    family: POPPINS,
    url: staticFile(`fonts/Poppins-${arquivo}.ttf`),
    weight: peso,
  });
}

/** Curvas de movimento. */
export const E = {
  /** Chegada: sai rápido e assenta. */
  out: Easing.bezier(0.16, 1, 0.3, 1),
  /** Saída: acelera para fora. */
  in: Easing.bezier(0.7, 0, 0.84, 0),
  /** Câmera e trocas grandes: arranque e freio marcados. */
  camera: Easing.bezier(0.76, 0, 0.24, 1),
  suave: Easing.bezier(0.45, 0, 0.55, 1),
  /** Ponteiro: sai rápido e pousa devagar. */
  cursor: Easing.bezier(0.33, 0, 0.12, 1),
  /** Passa um pouco do ponto e volta. */
  back: Easing.bezier(0.34, 1.45, 0.64, 1),
};

/** Progresso de 0 a 1 a partir do quadro `inicio`, durante `dur` quadros. */
export const p = (
  frame: number,
  inicio: number,
  dur: number,
  easing: (t: number) => number = E.out,
) =>
  interpolate(frame, [inicio, inicio + dur], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Mola com um pouco de rebote, para cards e glifos. */
export const pop = (frame: number, inicio: number, damping = 14) =>
  spring({
    frame: frame - inicio,
    fps: FPS,
    config: { damping, stiffness: 160, mass: 0.8 },
  });

export const rnd = (chave: string | number) => random(`hattie-${chave}`);

export const img = (nome: string) => staticFile(`img/${nome}`);
