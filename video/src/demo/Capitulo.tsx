// Um capítulo da demonstração: cartela, telas e fecho. Sai a 60 quadros por
// segundo; a linha do tempo é contada em quadros de 30, por isso o quadro é
// dividido por 2.
import { Audio } from "@remotion/media";
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ARTE, Asterisco, Tela, Tracos } from "../art/Art";
import { Cortina, tCortina } from "../components/Dither";
import { C, CLASH, POPPINS, p, pop } from "../theme";
import { trilhaCamera } from "./camera";
import { ABERTURA, Linha } from "./linha";
import { Pagina } from "./Pagina";
import { Palco } from "./Palco";
import { Fundo } from "./pecas";

const ENCERRAMENTO = 72;
export const FPS_DEMO = 60;

export type Roteiro = { linha: Linha; fimDasTelas: number };

const Titulo: React.FC<{ frame: number; numero: number; linhas: string[] }> = ({ frame, numero, linhas }) => {
  const selo = pop(frame, 2, 11);
  // o ✱ cresce e engole a cartela antes de a janela chegar
  const engole = p(frame, ABERTURA - 20, 18, (v) => v * v * v);
  const corpo = linhas.length > 1 ? 122 : 150;
  const primeira = linhas.length > 1 ? 590 : 630;
  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <Tela>
        <g opacity={p(frame, 4, 10) * (1 - engole)} transform={`translate(${-engole * 260} 0)`}>
          <text
            x={150 - (1 - p(frame, 4, 16)) * 80}
            y={primeira - corpo - 10}
            fontFamily={POPPINS}
            fontSize={44}
            fontWeight={500}
            fill={C.preto}
          >
            capítulo {numero}
          </text>
        </g>
        {linhas.map((texto, i) => {
          const y = primeira + i * corpo * 1.02;
          return (
            <g key={texto} opacity={1 - engole}>
              <clipPath id={`titulo-cap-${i}`}>
                <rect x={0} y={y - corpo} width={1920} height={corpo * 1.3} />
              </clipPath>
              <g clipPath={`url(#titulo-cap-${i})`}>
                <text
                  x={142 - engole * 260}
                  y={y + (1 - p(frame, 7 + i * 5, 18)) * 220}
                  fontFamily={CLASH}
                  fontSize={corpo}
                  fontWeight={600}
                  fill={C.preto}
                >
                  {texto}
                </text>
              </g>
            </g>
          );
        })}
        <Asterisco
          cx={1600 - engole * 640}
          cy={540}
          largura={520 * selo + engole * 7200}
          cor={C.violeta}
          giro={-90 * (1 - selo) + frame * 0.7 + engole * 120}
        />
      </Tela>
      <AbsoluteFill style={{ background: C.lilas, opacity: p(frame, ABERTURA - 6, 6, (v) => v) }} />
    </AbsoluteFill>
  );
};

const Fecho: React.FC<{ frame: number }> = ({ frame }) => {
  const t = pop(frame, 6, 12);
  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <Tela>
        <g
          transform={`translate(960 540) scale(${(0.9 + frame * 0.0007) * t}) translate(-960 -895)`}
          opacity={Math.min(1, t * 2)}
        >
          <Tracos lista={ARTE.s8} cor={C.logo} />
        </g>
      </Tela>
    </AbsoluteFill>
  );
};

export const criaCapitulo = (numero: number, titulo: string[], roteiro: Roteiro) => {
  const { linha, fimDasTelas } = roteiro;
  const total = fimDasTelas + ENCERRAMENTO;
  const inicioPagina = linha.pagina.inicio;
  const temPagina = Number.isFinite(inicioPagina);

  /** A trilha fica baixa sob a voz e sobe um pouco na abertura e no fim. */
  const volumeTrilha = (quadro: number) => {
    const frame = quadro / 2;
    const base = interpolate(
      frame,
      [0, 10, ABERTURA - 8, ABERTURA + 6, fimDasTelas - 10, fimDasTelas + 10],
      [0, 0.34, 0.34, 0.09, 0.09, 0.3],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return base * interpolate(frame, [total - 30, total - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  };

  const efeitos = [
    { f: ABERTURA - 18, arquivo: "passagem", volume: 0.3 },
    ...(temPagina ? [{ f: inicioPagina - 12, arquivo: "cortina", volume: 0.3 }] : []),
    { f: fimDasTelas - 12, arquivo: "cortina", volume: 0.3 },
    ...linha.sons,
  ];

  const Capitulo: React.FC<{ narracao?: boolean; trilha?: boolean; fecho?: boolean }> = ({ narracao = true, trilha = true, fecho = true }) => {
    const frame = useCurrentFrame() / 2;
    const camera = useMemo(() => trilhaCamera(linha.chaves, fimDasTelas), []);
    const entrada = pop(frame, ABERTURA - 4, 19);
    const nasTelas = frame >= ABERTURA - 4 && frame < Math.min(inicioPagina, fimDasTelas);

    return (
      <AbsoluteFill style={{ background: C.lilas }}>
        {frame < ABERTURA ? <Titulo frame={frame} numero={numero} linhas={titulo} /> : null}
        {nasTelas ? (
          <AbsoluteFill>
            {frame >= ABERTURA ? <Fundo frame={frame} cam={camera(frame)} /> : null}
            <Palco linha={linha} frame={frame} entrada={entrada} camera={camera} />
          </AbsoluteFill>
        ) : null}
        {temPagina && frame >= inicioPagina && frame < fimDasTelas ? <Pagina linha={linha} frame={frame} /> : null}
        {fecho && frame >= fimDasTelas ? <Fecho frame={frame - fimDasTelas} /> : null}
        {temPagina ? <Cortina t={tCortina(frame, inicioPagina, 24)} /> : null}
        {fecho ? <Cortina t={tCortina(frame, fimDasTelas, 30)} /> : null}

        {trilha ? <Audio src={staticFile("audio/trilha-a.mp3")} loop volume={volumeTrilha} /> : null}
        {narracao
          ? linha.falas.map((f) => (
              <Sequence key={f.id} from={Math.round(f.f * 2)} durationInFrames={(f.dur + 6) * 2} name={`fala ${f.id}`}>
                <Audio src={staticFile(`demo/voz/${f.id}.mp3`)} />
              </Sequence>
            ))
          : null}
        {efeitos.filter((s) => fecho || s.f < fimDasTelas - 20).map((s, i) => (
          <Sequence key={i} from={Math.max(0, Math.round(s.f * 2))} durationInFrames={100} name={s.arquivo}>
            <Audio src={staticFile(`audio/sfx/${s.arquivo}.wav`)} volume={s.volume} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  };

  const falas = linha.falas.map((f) => ({ de: Math.round(f.f * 2), ate: Math.round((f.f + f.dur) * 2) }));
  // no vídeo completo o capítulo emenda no próximo, sem o logo do fim
  return { Componente: Capitulo, duracao: total * 2, semFecho: fimDasTelas * 2, falas };
};
