import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Foto } from "../components/Card";
import { C, E, mix, p } from "../theme";

/** 1. Capa: o vídeo do mago com o gradiente de pontos. */
export const Capa: React.FC = () => {
  const frame = useCurrentFrame();
  const z = mix(1, 1.045, p(frame, 0, 140, E.suave));
  return (
    <AbsoluteFill style={{ background: C.lima }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        <OffthreadVideo src={staticFile("video/capa.mp4")} muted />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TELAS = [
  { nome: "mockup-inicio.jpg", de: 0, dur: 50, foco: "50% 42%" },
  { nome: "mockup-criando.jpg", de: 50, dur: 24, foco: "35% 40%" },
  { nome: "mockup-conta.jpg", de: 74, dur: 24, foco: "60% 40%" },
  { nome: "mockup-parceiros.jpg", de: 98, dur: 36, foco: "50% 45%" },
];

const Mockup: React.FC<{ nome: string; foco: string; dur: number }> = ({
  nome,
  foco,
  dur,
}) => {
  const frame = useCurrentFrame();
  // entrada com um soco de escala, depois uma aproximação lenta
  const z = mix(1.09, 1, p(frame, 0, 12)) + 0.035 * p(frame, 0, dur, E.suave);
  return (
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: foco }}>
      <Foto nome={nome} />
    </AbsoluteFill>
  );
};

/** 2. Mockups piscando: um corte por vez, no ritmo. */
export const Mockups: React.FC = () => (
  <AbsoluteFill style={{ background: C.violeta }}>
    {TELAS.map((t) => (
      <Sequence key={t.nome} from={t.de} durationInFrames={t.dur}>
        <Mockup nome={t.nome} foco={t.foco} dur={t.dur} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
