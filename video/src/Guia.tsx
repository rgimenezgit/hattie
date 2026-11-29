import React from "react";
import { useCurrentFrame } from "remotion";
import { EFEITOS_NO_TEMPO } from "./Som";
import { CLASH, FPS, POPPINS } from "./theme";

const NOMES: Record<string, string> = {
  cortina: "cortina de pixels",
  obturador: "obturador",
  pop: "pop",
  passagem: "vento curto",
  "passagem-grave": "vento grave",
  tcharam: "tcharam",
  cling: "cling",
  tique: "toque de madeira",
  tecla: "tecla",
  clique: "clique",
  plimm: "plimm",
  faiscas: "faíscas",
};

const tempo = (q: number) => {
  const s = Math.floor(q / FPS);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Faixa de trabalho: mostra o tempo e o nome do som que está tocando. */
export const Guia: React.FC = () => {
  const frame = useCurrentFrame();
  const tocando = [
    ...new Set(
      EFEITOS_NO_TEMPO.filter((e) => frame >= e.momento && frame < e.momento + 21).map(
        (e) => NOMES[e.efeito],
      ),
    ),
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 32,
        bottom: 32,
        display: "flex",
        gap: 12,
        alignItems: "center",
        fontSize: 36,
      }}
    >
      <span style={{ background: "#101010", color: "#F5F5F5", padding: "8px 18px", borderRadius: 999, fontFamily: POPPINS }}>
        {tempo(frame)}
      </span>
      {tocando.map((nome) => (
        <span
          key={nome}
          style={{ background: "#F5F5F5", color: "#101010", border: "3px solid #101010", padding: "6px 18px", borderRadius: 999, fontFamily: CLASH, fontWeight: 600 }}
        >
          {nome}
        </span>
      ))}
    </div>
  );
};
