// Monta a linha do tempo de um capítulo: telas, câmera, cursor, efeitos e sons.
// Os tempos são contados em quadros de 30 por segundo; o vídeo sai a 60, então
// o desenho recebe quadros fracionados e o movimento fica contínuo.
import manifesto from "./cap1.json";
import manifesto2 from "./cap2.json";
import manifesto3 from "./cap3.json";
import tempos from "./tempos.json";

export const FPS = 30;
export const APP_W = manifesto.largura;
export const APP_H = manifesto.altura;
/** Barra do navegador, em pixels do app. */
export const BARRA = 41;
/** Quadro (de 30) em que a cartela do capítulo dá lugar às telas. */
export const ABERTURA = 60;

export type Caixa = { x: number; y: number; w: number; h: number; r?: number };
export type Camada = Caixa & { id: string };
type Filme = { nome: string; t: number }[];
type DadosTela = { alvos?: Record<string, Caixa>; camadas?: Camada[]; plano?: Camada[] };

// os nomes das telas são únicos (c2-…, c3-…), então os três capítulos dividem a mesma lista
const MANIFESTOS = [manifesto, manifesto2, manifesto3] as unknown as {
  telas: Record<string, DadosTela>;
  digitacoes: Record<string, string[]>;
  filmes: Record<string, Filme>;
}[];
export const TELAS: Record<string, DadosTela> = Object.assign({}, ...MANIFESTOS.map((m) => m.telas));
const DIGITACOES: Record<string, string[]> = Object.assign({}, ...MANIFESTOS.map((m) => m.digitacoes));
const FILMES: Record<string, Filme> = Object.assign({}, ...MANIFESTOS.map((m) => m.filmes));
const FALAS = tempos as unknown as Record<string, { duracao: number; palavras: [string, number, number][] }>;

/** Como uma tela entra no lugar da anterior. */
export type Troca =
  | { tipo: "corte" }
  | { tipo: "some"; dur: number }
  | { tipo: "empurra"; dur: number }
  | { tipo: "sobe"; dur: number }
  | { tipo: "mergulho"; dur: number; origem: Caixa; cor: string };

export type Imagem = { f: number; troca: Troca } & (
  | { tipo: "tela"; nome: string; entrada?: number; lado?: "direita" }
  | { tipo: "chat"; nome: string; de?: string }
  | { tipo: "digita"; dur: number; quadros: string[] }
  | { tipo: "filme"; quadros: Filme; ritmo: number }
);

export type Chave = { f: number; x: number; y: number; z: number; mola: number };
export type Cursor = { f: number; dur: number; x: number; y: number };
export type Clique = { f: number; x: number; y: number; forca: number };
/** Um pedaço da tela que salta: botão apertado ou card escolhido. */
export type Salto = { f: number; tela: string; caixa: Caixa; altura: number; ate?: number };
export type Faisca = { f: number; caixa: Caixa; cor: string };
export type Som = { f: number; arquivo: string; volume: number };
export type Fala = { f: number; id: string; dur: number };
/** Arquivo que voa até virar o anexo. */
export type Voo = { f: number; dur: number; arquivo: string; ate: Caixa; de: { x: number; y: number; w: number; giro: number } };
/** Amostra que sai da tela e vira uma peça grande (cores, letras, logo). */
export type Peca = {
  f: number;
  ate: number;
  tela: string;
  caixa: Caixa;
  rotulo: string;
  lugar: number;
  /** De onde a peça sai, na tela atual. Com isso ela também volta para lá. */
  origem?: Caixa;
};

export const CAMERA_INTEIRA = { x: APP_W / 2, y: (APP_H - BARRA) / 2, z: 1 };
export const K = 7 / 6; // 1440 px do app viram 1680 px no quadro

export class Linha {
  t = 0;
  imagens: Imagem[] = [];
  chaves: Chave[] = [{ f: 0, ...CAMERA_INTEIRA, mola: 6 }];
  cursores: Cursor[] = [];
  cliques: Clique[] = [];
  saltos: Salto[] = [];
  faiscas: Faisca[] = [];
  voos: Voo[] = [];
  pecas: Peca[] = [];
  sons: Som[] = [];
  falas: Fala[] = [];
  /** Quando a página da marca começa a deitar em 3D. */
  pagina = { inicio: Infinity, deita: Infinity, fim: Infinity };
  private inicioFala = 0;
  private fala = "";
  private telaAtual = "";
  private chatAnterior: string | undefined;

  alvo(tela: string, chave: string): Caixa {
    const c = TELAS[tela]?.alvos?.[chave];
    if (!c) throw new Error(`alvo ${tela}.${chave} não existe`);
    return c;
  }
  centro(tela: string, chave: string) {
    const c = this.alvo(tela, chave);
    return { x: c.x + c.w / 2, y: c.y + c.h / 2 };
  }

  /* ---------- narração ---------- */
  narra(id: string) {
    this.fala = id;
    this.inicioFala = this.t;
    this.falas.push({ f: this.t, id, dur: Math.ceil(FALAS[id].duracao * FPS) });
  }
  palavra(comeco: string) {
    const p = FALAS[this.fala].palavras.find((x) => x[0].toLowerCase().startsWith(comeco.toLowerCase()));
    if (!p) throw new Error(`palavra "${comeco}" não está em ${this.fala}`);
    return this.inicioFala + Math.round(p[1] * FPS);
  }
  /** Anda até a palavra (nunca volta no tempo). */
  em(comeco: string, antes = 0) {
    this.t = Math.max(this.t, this.palavra(comeco) - antes);
  }
  fimDaFala(respiro = 9) {
    this.t = Math.max(this.t, this.inicioFala + Math.ceil(FALAS[this.fala].duracao * FPS) + respiro);
  }
  espera(n: number) {
    this.t += n;
  }

  /* ---------- telas ---------- */
  tela(nome: string, opcoes: { troca?: Troca; entrada?: number; lado?: "direita" } = {}) {
    this.telaAtual = nome;
    this.imagens.push({ f: this.t, troca: opcoes.troca ?? { tipo: "corte" }, tipo: "tela", nome, entrada: opcoes.entrada, lado: opcoes.lado });
  }
  chat(nome: string, troca: Troca = { tipo: "corte" }) {
    this.telaAtual = nome;
    this.imagens.push({ f: this.t, troca, tipo: "chat", nome, de: this.chatAnterior });
    this.chatAnterior = nome;
  }
  digita(chave: string, dur: number) {
    const quadros = DIGITACOES[chave];
    this.imagens.push({ f: this.t, troca: { tipo: "corte" }, tipo: "digita", dur, quadros });
    for (let i = 0; i < dur - 1; i += 3) this.sons.push({ f: this.t + i, arquivo: "tecla", volume: 0.13 });
    this.t += dur;
  }
  filme(chave: string, ritmo: number, troca: Troca) {
    const quadros = FILMES[chave];
    this.imagens.push({ f: this.t, troca, tipo: "filme", quadros, ritmo });
    return Math.ceil((quadros[quadros.length - 1].t / ritmo) * FPS);
  }
  /** Troca que mergulha na cor de um botão. */
  mergulho(tela: string, chave: string, cor: string, dur = 22): Troca {
    this.sons.push({ f: this.t, arquivo: "passagem", volume: 0.24 });
    return { tipo: "mergulho", dur, origem: this.alvo(tela, chave), cor };
  }
  empurra(dur = 16): Troca {
    this.sons.push({ f: this.t, arquivo: "passagem", volume: 0.14 });
    return { tipo: "empurra", dur };
  }

  /* ---------- câmera ---------- */
  camera(x: number, y: number, z: number, opcoes: { atraso?: number; mola?: number } = {}) {
    // o alvo já nasce dentro da janela, para a câmera não precisar frear depois
    const meiaL = 960 / (K * z);
    const meiaA = 540 / (K * z);
    const folga = 46;
    const cx = meiaL >= APP_W / 2 ? APP_W / 2 : Math.min(APP_W - meiaL + folga, Math.max(meiaL - folga, x));
    const cy =
      meiaA >= (APP_H + BARRA) / 2
        ? CAMERA_INTEIRA.y
        : Math.min(APP_H - meiaA + folga, Math.max(-BARRA + meiaA - folga, y));
    this.chaves.push({ f: this.t + (opcoes.atraso ?? 0), x: cx, y: cy, z, mola: opcoes.mola ?? 7.5 });
  }
  foca(tela: string, chave: string, z: number, opcoes: { atraso?: number; mola?: number; dx?: number; dy?: number } = {}) {
    const c = this.centro(tela, chave);
    this.camera(c.x + (opcoes.dx ?? 0), c.y + (opcoes.dy ?? 0), z, opcoes);
  }
  inteira(opcoes: { atraso?: number; mola?: number; z?: number } = {}) {
    this.camera(CAMERA_INTEIRA.x, CAMERA_INTEIRA.y, opcoes.z ?? 1, opcoes);
  }

  /* ---------- cursor e cliques ---------- */
  move(x: number, y: number, dur = 16) {
    this.cursores.push({ f: this.t, dur, x, y });
    this.t += dur;
  }
  /** Leva o cursor ao alvo e clica: a câmera dá um soco e o botão salta. */
  clica(
    tela: string,
    chave: string,
    opcoes: { dur?: number; plimm?: boolean; forca?: number; salto?: number; som?: boolean } = {},
  ) {
    const caixa = this.alvo(tela, chave);
    const { x, y } = this.centro(tela, chave);
    const cx = x + Math.min(28, caixa.w * 0.14);
    const cy = y + Math.min(9, caixa.h * 0.16);
    this.move(cx, cy, opcoes.dur ?? 16);
    this.cliques.push({ f: this.t, x: cx, y: cy, forca: opcoes.forca ?? 1 });
    const salto = opcoes.salto ?? (caixa.h > 90 ? 0 : 1);
    if (salto > 0) this.saltos.push({ f: this.t, tela, caixa, altura: salto });
    if (opcoes.som !== false) this.sons.push({ f: this.t, arquivo: "clique", volume: 0.45 });
    if (opcoes.plimm) {
      this.faiscas.push({ f: this.t + 1, caixa, cor: "#77A00F" });
      this.sons.push({ f: this.t + 1, arquivo: "plimm", volume: 0.4 });
    }
    this.t += 5;
  }
  /** O card escolhido levanta da tela, já com a marca de seleção. */
  seleciona(tela: string, chave: string) {
    this.tela(tela);
    this.saltos.push({ f: this.t, tela, caixa: this.alvo(tela, chave), altura: 1.6 });
    this.sons.push({ f: this.t, arquivo: "pop", volume: 0.2 });
  }

  /** A caixa de um elemento separado em camada, pelo começo do texto. */
  camada(tela: string, comeco: string): Caixa {
    const c = TELAS[tela]?.camadas?.find((x) => x.id.startsWith(comeco));
    if (!c) throw new Error(`camada "${comeco}" não existe em ${tela}`);
    return c;
  }
  /** Um pedaço da tela salta (aviso que chega, balão novo, card que muda). */
  salta(tela: string, caixa: Caixa, altura = 1.2, som?: string, volume = 0.3) {
    this.saltos.push({ f: this.t, tela, caixa, altura });
    if (som) this.sons.push({ f: this.t, arquivo: som, volume });
  }
  som(arquivo: string, volume: number, atraso = 0) {
    this.sons.push({ f: this.t + atraso, arquivo, volume });
  }
  get atual() {
    return this.telaAtual;
  }
}
