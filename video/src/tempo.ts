/** Ordem e duração das cenas (em quadros, 30 por segundo), seguindo o storyboard. */
export const DURACOES = {
  capa: 126,
  mockups: 134,
  personagem: 176,
  assinatura: 130,
  cores: 98,
  tipografia: 236,
  grafismos: 174,
  plimm: 148,
  posts: 188,
  atributos: 112,
  pilares: 130,
  look: 100,
  mago: 117,
  ilustracoes: 140,
} as const;

export type IdCena = keyof typeof DURACOES;

export const DURACAO = Object.values(DURACOES).reduce((a, b) => a + b, 0);

/** Quadro em que cada cena começa. */
export const inicioDe = (id: IdCena) => {
  let f = 0;
  for (const [nome, dur] of Object.entries(DURACOES)) {
    if (nome === id) break;
    f += dur;
  }
  return f;
};
