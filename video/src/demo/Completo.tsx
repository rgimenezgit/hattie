// O vídeo inteiro: abertura, pontes, capítulos e encerramento, com uma trilha
// só que baixa quando o Hattie fala.
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Cortina, tCortina } from "../components/Dither";
import { ABERTURA_HATTIE, CAPITULO_1, CAPITULO_2, CAPITULO_3, ENCERRAMENTO_HATTIE, PONTE_1, PONTE_2, PONTE_3 } from "./capitulos";

const PECAS = [
  { nome: "abertura", peca: ABERTURA_HATTIE, dur: ABERTURA_HATTIE.duracao },
  { nome: "ponte 1", peca: PONTE_1, dur: PONTE_1.duracao },
  { nome: "capítulo 1", peca: CAPITULO_1, dur: CAPITULO_1.semFecho },
  { nome: "ponte 2", peca: PONTE_2, dur: PONTE_2.duracao },
  { nome: "capítulo 2", peca: CAPITULO_2, dur: CAPITULO_2.semFecho },
  { nome: "ponte 3", peca: PONTE_3, dur: PONTE_3.duracao },
  { nome: "capítulo 3", peca: CAPITULO_3, dur: CAPITULO_3.semFecho },
  { nome: "encerramento", peca: ENCERRAMENTO_HATTIE, dur: ENCERRAMENTO_HATTIE.duracao },
];

let soma = 0;
const LINHA = PECAS.map((x) => {
  const de = soma;
  soma += x.dur;
  return { ...x, de };
});
export const DURACAO_COMPLETO = soma;

const FALAS = LINHA.flatMap((x) => x.peca.falas.map((f) => ({ de: x.de + f.de, ate: x.de + f.ate })));

/** Trilha a 0,09 sob a voz e a 0,28 nos respiros, com subidas e descidas suaves. */
const volume = (q: number) => {
  const perto = FALAS.reduce((menor, f) => Math.min(menor, Math.max(0, f.de - q, q - f.ate)), Infinity);
  const k = Math.min(1, Math.max(0, (perto - 8) / 40));
  const base = 0.09 + 0.19 * k;
  return base * Math.min(1, q / 20) * Math.min(1, Math.max(0, (DURACAO_COMPLETO - 2 - q) / 60));
};

export const Completo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {LINHA.map((x) => {
        const Componente = x.peca.Componente as React.FC<{ narracao?: boolean; trilha?: boolean; fecho?: boolean }>;
        return (
          <Sequence key={x.nome} from={x.de} durationInFrames={x.dur} name={x.nome} premountFor={60}>
            <Componente narracao trilha={false} fecho={false} />
          </Sequence>
        );
      })}
      {LINHA.slice(1).map((x) => (
        <React.Fragment key={x.nome}>
          <Cortina t={tCortina(frame / 2, x.de / 2, 22)} />
          <Sequence from={x.de - 24} durationInFrames={90} name="cortina">
            <Audio src={staticFile("audio/sfx/cortina.wav")} volume={0.26} />
          </Sequence>
        </React.Fragment>
      ))}
      <Audio src={staticFile("audio/trilha-a.mp3")} loop volume={volume} />
    </AbsoluteFill>
  );
};
