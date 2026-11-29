// Abertura, pontes e encerramento: o Hattie falando com a câmera, com as
// palavras surgindo no espaço livre do quadro conforme ele fala.
import { Audio, Video } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ARTE, Asterisco, Tela, Tracos } from "../art/Art";
import { Explosao } from "../components/Faiscas";
import { C, CLASH, E, POPPINS, p, pop } from "../theme";
import tempos from "./tempos.json";

const FALAS = tempos as unknown as Record<string, { duracao: number; palavras: [string, number, number][] }>;

/** Duração de um clipe, em quadros de 30: a fala e um respiro curto. */
const durDe = (id: string) => Math.ceil((FALAS[id].duracao + 0.18) * 30);
/** Quadro em que uma palavra começa dentro do clipe. */
const quando = (id: string, comeco: string) => {
  // "sua#2" é a segunda vez que a palavra aparece na fala
  const [inicio, vez = "1"] = comeco.split("#");
  const w = FALAS[id].palavras.filter((x) => x[0].toLowerCase().startsWith(inicio.toLowerCase()))[Number(vez) - 1];
  if (!w) throw new Error(`palavra "${comeco}" não está em ${id}`);
  return Math.round(w[1] * 30);
};

type Palavra = { id: string; em: string; texto: string; y: number; x?: number; tamanho: number; cor: string; marca?: boolean };
type Pilula = { id: string; em: string; texto: string; x: number; y: number; fundo: string; cor: string };

const PALAVRAS: Palavra[] = [
  { id: "A1", em: "Bora", texto: "bora tirar", y: 470, tamanho: 106, cor: C.preto },
  { id: "A1", em: "sua#2", texto: "sua marca", y: 590, tamanho: 106, cor: C.preto },
  { id: "A1", em: "chapéu", texto: "do chapéu?", y: 710, tamanho: 106, cor: C.violeta },
  { id: "A2", em: "Hattie", texto: "hattie", y: 520, tamanho: 220, cor: C.preto },
  { id: "A2", em: "mago", texto: "seu mago de marca", y: 630, tamanho: 76, cor: C.violeta },
  { id: "A3", em: "estratégia", texto: "estratégia", y: 260, tamanho: 90, cor: C.preto, marca: true },
  { id: "A3", em: "posicionamento", texto: "posicionamento", y: 385, tamanho: 90, cor: C.preto, marca: true },
  { id: "A3", em: "criatividade", texto: "criatividade", y: 510, tamanho: 90, cor: C.preto, marca: true },
  { id: "A3", em: "tecnologia", texto: "com tecnologia", y: 890, tamanho: 84, cor: C.lima },
  { id: "A5", em: "calendário", texto: "calendário", y: 270, tamanho: 100, cor: C.preto, marca: true },
  { id: "A5", em: "imagens", texto: "imagens", y: 400, tamanho: 100, cor: C.preto, marca: true },
  { id: "A5", em: "textos", texto: "textos", y: 530, tamanho: 100, cor: C.preto, marca: true },
  { id: "A5", em: "respostas", texto: "respostas", y: 660, tamanho: 100, cor: C.preto, marca: true },
  { id: "A5", em: "boas", texto: "boas ideias", y: 810, tamanho: 112, cor: C.violeta, marca: true },
  { id: "P3", em: "dia", texto: "um dia", y: 500, tamanho: 190, cor: C.preto },
  { id: "P3", em: "com", texto: "com a gente", y: 640, tamanho: 104, cor: C.violeta },
  { id: "F1", em: "Bora", texto: "bora?", y: 590, tamanho: 260, cor: C.violeta },
];

const PILULAS: Pilula[] = [
  { id: "A4", em: "parceiro", texto: "um parceiro", x: 120, y: 760, fundo: C.rosa, cor: C.preto },
  { id: "P2", em: "ponto", texto: "ponto por ponto", x: 140, y: 330, fundo: "#FFFFFF", cor: C.preto },
  { id: "P2", em: "aprova", texto: "aprova o que ama", x: 210, y: 480, fundo: C.preto, cor: C.lima },
  { id: "P2", em: "chama", texto: "chama ajuda", x: 150, y: 630, fundo: C.rosa, cor: C.preto },
  { id: "P1", em: "cosméticos", texto: "cosméticos naturais", x: 610, y: 250, fundo: "#FFFFFF", cor: C.preto },
  { id: "P1", em: "Ribeirão", texto: "Ribeirão Preto", x: 680, y: 790, fundo: C.preto, cor: C.lima },
];

/** Palavra que sobe de dentro de uma máscara, com o ✱ girando ao lado. */
const Escrita: React.FC<{ w: Palavra; t: number }> = ({ w, t }) => {
  if (t < 0) return null;
  const sobe = p(t, 0, 14, E.back);
  const x = w.x ?? 130;
  return (
    <>
      {w.marca ? (
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <Asterisco
            cx={x + w.tamanho * 0.22}
            cy={w.y - w.tamanho * 0.3}
            largura={w.tamanho * 0.48 * pop(t, 0, 11)}
            cor={w.cor === C.preto ? C.violeta : w.cor}
            giro={-120 * (1 - p(t, 0, 20)) + t}
          />
        </svg>
      ) : null}
      <div
        style={{
          position: "absolute",
          left: x + (w.marca ? w.tamanho * 0.62 : 0),
          top: w.y - w.tamanho,
          height: w.tamanho * 1.32,
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontFamily: CLASH,
            fontWeight: 600,
            fontSize: w.tamanho,
            lineHeight: 1.2,
            color: w.cor,
            transform: `translateY(${(1 - sobe) * 110}%)`,
          }}
        >
          {w.texto}
        </div>
      </div>
    </>
  );
};

const Pill: React.FC<{ q: Pilula; t: number }> = ({ q, t }) => {
  if (t < 0) return null;
  const k = pop(t, 0, 11);
  return (
    <div
      style={{
        position: "absolute",
        left: q.x,
        top: q.y + (1 - p(t, 0, 14)) * 60 + Math.sin(t / 16) * 6,
        padding: "22px 44px",
        borderRadius: 999,
        background: q.fundo,
        color: q.cor,
        fontFamily: POPPINS,
        fontWeight: 600,
        fontSize: 52,
        whiteSpace: "nowrap",
        transform: `scale(${k}) rotate(${(1 - k) * -12}deg)`,
        boxShadow: "0 18px 44px rgba(16,16,16,0.2)",
      }}
    >
      {q.texto}
    </div>
  );
};

/** O cartão que apresenta a Bia. */
const CartaoBia: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0) return null;
  const k = pop(t, 0, 13);
  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        top: 270 + Math.sin(t / 20) * 8 + (1 - p(t, 0, 18)) * 120,
        width: 440,
        padding: 22,
        borderRadius: 34,
        background: "#FFFFFF",
        transform: `scale(${mixEscala(k)}) rotate(${-5 + (1 - k) * -14}deg)`,
        boxShadow: "0 34px 80px rgba(16,16,16,0.28)",
        opacity: p(t, 0, 6),
      }}
    >
      <Img src={staticFile("demo/anexos/oleo-de-pequi.jpg")} style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 18 }} />
      <div style={{ fontFamily: CLASH, fontWeight: 600, fontSize: 66, color: C.preto, marginTop: 14, lineHeight: 1.1 }}>a Bia</div>
      <div style={{ fontFamily: POPPINS, fontSize: 30, color: C.grafite }}>Raiz Natural</div>
    </div>
  );
};
const mixEscala = (k: number) => 0.7 + 0.3 * k;

/** Um clipe com o corte em zoom, o empurrão lento e o que é escrito sobre ele. */
const Clipe: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame() / 2;
  const dur = durDe(id);
  // cada corte chega um pouco mais perto e assenta
  const corte = interpolate(frame, [0, 12], [1.09, 1.015], { extrapolateRight: "clamp", easing: E.out });
  const zoom = corte + (frame / dur) * 0.03;
  return (
    <AbsoluteFill style={{ background: C.preto }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "64% 42%" }}>
        <Video src={staticFile(`demo/lipsync/${id}.mp4`)} muted objectFit="cover" style={{ width: 1920, height: 1080 }} />
      </AbsoluteFill>
      {id === "P1" ? <CartaoBia t={frame - quando("P1", "Bia")} /> : null}
      {PALAVRAS.filter((w) => w.id === id).map((w) => (
        <Escrita key={w.texto} w={w} t={frame - quando(id, w.em) + 3} />
      ))}
      {PILULAS.filter((q) => q.id === id).map((q) => (
        <Pill key={q.texto} q={q} t={frame - quando(id, q.em) + 3} />
      ))}
      {id === "P1" && frame >= quando("P1", "nasce") ? (
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <Explosao frame={frame - quando("P1", "nasce")} cor="#FFFFFF" alcance={200} caixa={{ x: 140, y: 270, w: 440, h: 540 }} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/** Logo no fim do vídeo, com as faíscas do plimm. */
const Assinatura: React.FC = () => {
  const frame = useCurrentFrame() / 2;
  const t = pop(frame, 4, 12);
  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <Tela>
        <g transform={`translate(960 540) scale(${(0.9 + frame * 0.0006) * t}) translate(-960 -895)`} opacity={Math.min(1, t * 2)}>
          <Tracos lista={ARTE.s8} cor={C.logo} />
        </g>
        {frame >= 8 ? <Explosao frame={frame - 8} cor={C.violeta} alcance={260} caixa={{ x: 560, y: 430, w: 800, h: 220 }} /> : null}
      </Tela>
    </AbsoluteFill>
  );
};

export type Trecho = { id: string; de: number; dur: number };

export const criaFala = (ids: string[], assinatura = 0) => {
  const trechos: Trecho[] = [];
  let t = 0;
  for (const id of ids) {
    trechos.push({ id, de: t, dur: durDe(id) });
    t += durDe(id);
  }
  const total = t + assinatura;
  const sons = trechos.flatMap((tr) => [
    ...PALAVRAS.filter((w) => w.id === tr.id).map((w) => ({ f: tr.de + quando(tr.id, w.em), arquivo: "pop", volume: 0.16 })),
    ...PILULAS.filter((q) => q.id === tr.id).map((q) => ({ f: tr.de + quando(tr.id, q.em), arquivo: "pop", volume: 0.22 })),
    ...(tr.de ? [{ f: tr.de - 2, arquivo: "passagem", volume: 0.14 }] : []),
  ]);
  if (assinatura) sons.push({ f: t + 6, arquivo: "plimm", volume: 0.4 });

  /** Sozinho, o trecho leva a própria trilha; no vídeo completo ela é uma só. */
  const Componente: React.FC<{ narracao?: boolean; trilha?: boolean }> = ({ narracao = true, trilha = true }) => (
    <AbsoluteFill style={{ background: C.preto }}>
      {trechos.map((tr) => (
        <Sequence key={tr.id} from={tr.de * 2} durationInFrames={tr.dur * 2} name={`fala ${tr.id}`} premountFor={60}>
          <Clipe id={tr.id} />
          {narracao ? <Audio src={staticFile(`demo/voz/${tr.id}.mp3`)} /> : null}
        </Sequence>
      ))}
      {assinatura ? (
        <Sequence from={t * 2} name="assinatura">
          <Assinatura />
        </Sequence>
      ) : null}
      {trilha ? (
        <Audio
          src={staticFile("audio/trilha-a.mp3")}
          loop
          volume={(q) =>
            // com o logo no fim, a trilha sobe depois da última fala
            assinatura
              ? interpolate(q / 2, [0, 8, t - 6, t + 10, total - 26, total - 1], [0, 0.09, 0.09, 0.32, 0.32, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : interpolate(q / 2, [0, 8, total - 26, total - 1], [0, 0.09, 0.09, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
          }
        />
      ) : null}
      {sons.map((s, i) => (
        <Sequence key={i} from={Math.max(0, s.f * 2)} durationInFrames={90} name={s.arquivo}>
          <Audio src={staticFile(`audio/sfx/${s.arquivo}.wav`)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );

  const falas = trechos.map((tr) => ({ de: tr.de * 2, ate: (tr.de + Math.ceil(FALAS[tr.id].duracao * 30)) * 2 }));
  return { Componente, duracao: total * 2, falas };
};
