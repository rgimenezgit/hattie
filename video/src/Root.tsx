import React from "react";
import { Composition } from "remotion";
import { FPS_DEMO } from "./demo/Capitulo";
import {
  ABERTURA_HATTIE,
  CAPITULO_1,
  CAPITULO_2,
  CAPITULO_3,
  ENCERRAMENTO_HATTIE,
  PONTE_1,
  PONTE_2,
  PONTE_3,
} from "./demo/capitulos";
import { Completo, DURACAO_COMPLETO } from "./demo/Completo";
import { DURACAO } from "./tempo";
import { FPS, H, W } from "./theme";
import { HattieMarca } from "./Video";

const VERSOES = [
  { id: "HattieMarca", trilha: "b", guia: false },
  { id: "HattieMarcaGuia", trilha: "b", guia: true },
  { id: "HattieMarcaTrilhaA", trilha: "a", guia: false },
  { id: "HattieMarcaSemSom", trilha: null, guia: false },
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    {VERSOES.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={HattieMarca}
        defaultProps={{ trilha: v.trilha, guia: v.guia }}
        durationInFrames={DURACAO}
        fps={FPS}
        width={W}
        height={H}
      />
    ))}
    {(
      [
        ["DemoCapitulo1", CAPITULO_1],
        ["DemoCapitulo2", CAPITULO_2],
        ["DemoCapitulo3", CAPITULO_3],
        ["DemoAbertura", ABERTURA_HATTIE],
        ["DemoPonte1", PONTE_1],
        ["DemoPonte2", PONTE_2],
        ["DemoPonte3", PONTE_3],
        ["DemoEncerramento", ENCERRAMENTO_HATTIE],
      ] as const
    ).map(([id, capitulo]) => (
      <Composition
        key={id}
        id={id}
        component={capitulo.Componente}
        defaultProps={{ narracao: true, trilha: true }}
        durationInFrames={capitulo.duracao}
        fps={FPS_DEMO}
        width={W}
        height={H}
      />
    ))}
    <Composition id="DemoCompleto" component={Completo} durationInFrames={DURACAO_COMPLETO} fps={FPS_DEMO} width={W} height={H} />
  </>
);
