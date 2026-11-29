import React from "react";
import { AbsoluteFill, Series, useCurrentFrame } from "remotion";
import { Cortina, tCortina } from "./components/Dither";
import { Guia } from "./Guia";
import { Capa, Mockups } from "./scenes/Abertura";
import { Cores } from "./scenes/Cores";
import { Atributos, Pilares } from "./scenes/Estrategia";
import { Grafismos } from "./scenes/Grafismos";
import { Ilustracoes, LookAndFeel, Mago } from "./scenes/Imagens";
import { AssinaturaCores, Personagem } from "./scenes/Logo";
import { Plimm } from "./scenes/Plimm";
import { Posts } from "./scenes/Posts";
import { Tipografia } from "./scenes/Tipografia";
import { Som, Trilha } from "./Som";
import { DURACOES, IdCena, inicioDe } from "./tempo";
import { C } from "./theme";

const CENAS: Record<IdCena, React.FC> = {
  capa: Capa,
  mockups: Mockups,
  personagem: Personagem,
  assinatura: AssinaturaCores,
  cores: Cores,
  tipografia: Tipografia,
  grafismos: Grafismos,
  plimm: Plimm,
  posts: Posts,
  atributos: Atributos,
  pilares: Pilares,
  look: LookAndFeel,
  mago: Mago,
  ilustracoes: Ilustracoes,
};

/** Transições de pontos: passam por cima do corte entre duas cenas. */
const Cortinas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Cortina t={tCortina(frame, inicioDe("mockups"), 32)} />
      <Cortina t={tCortina(frame, inicioDe("personagem"), 32)} />
    </>
  );
};

export const HattieMarca: React.FC<{ trilha: Trilha; guia?: boolean }> = ({
  trilha,
  guia = false,
}) => (
  <AbsoluteFill style={{ background: C.lima }}>
    <Series>
      {(Object.keys(DURACOES) as IdCena[]).map((id) => {
        const Cena = CENAS[id];
        return (
          <Series.Sequence key={id} name={id} durationInFrames={DURACOES[id]}>
            <Cena />
          </Series.Sequence>
        );
      })}
    </Series>
    <Cortinas />
    <Som trilha={trilha} />
    {guia ? <Guia /> : null}
  </AbsoluteFill>
);
