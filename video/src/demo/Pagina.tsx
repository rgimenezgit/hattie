// A página "olha como ficou" como uma folha comprida que deita em 3D e corre,
// com as peças da marca levantando dela.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import manifesto from "./cap1.json";
import { C, E, mix, p } from "../theme";
import { APP_H, APP_W, Camada, K, Linha, TELAS } from "./linha";
import { Fundo, foto, Recorte } from "./pecas";

const ALTO = manifesto.alturaPronta;

export const Pagina: React.FC<{ linha: Linha; frame: number }> = ({ linha, frame }) => {
  const { inicio, deita, fim } = linha.pagina;
  const t = frame - inicio;
  const camadas = (TELAS.pronta.camadas ?? []) as Camada[];
  // primeiro de frente, com zoom no logo; depois deita e corre a página
  const k = p(frame, deita, 40, E.camera);
  const corre = p(frame, deita, fim - deita, E.suave);
  const perto = p(frame, inicio + 18, 50, E.suave);
  const z = mix(mix(1, 1.28, perto), 0.86, k);
  const s = K * z;
  const topo = mix(mix(0, 30, perto), ALTO - APP_H * 0.9, corre);
  const flutua = Math.sin(frame / 22) * 1.2;

  // os blocos grandes (logo, fotos, aplicações) entram e depois ficam soltos da folha
  const blocos = camadas.filter((c) => !(c.h > 700));

  return (
    <AbsoluteFill>
      <Fundo frame={frame} cam={{ x: 720, y: 385 + topo * 0.4, z }} />
      <AbsoluteFill style={{ perspective: 2400 }}>
        <div
          style={{
            position: "absolute",
            left: 960 - (APP_W * s) / 2,
            top: 540 - (APP_H * s) / 2,
            width: APP_W * s,
            height: APP_H * s,
            transformStyle: "preserve-3d",
            transform: `translateX(${110 * k}px) rotateX(${mix(0, 24, k)}deg) rotateY(${mix(0, -17, k) + flutua * k}deg) rotateZ(${5 * k}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -topo * s,
              width: APP_W * s,
              height: ALTO * s,
              borderRadius: 22,
              transformStyle: "preserve-3d",
              boxShadow: "0 40px 110px rgba(16,16,16,0.3)",
              background: C.branco,
            }}
          >
            <Img
              src={foto("pronta-inteira")}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 22 }}
            />
            {blocos.map((c, i) => {
              const vez = c.y + c.h * 0.3 - topo;
              // levanta quando o bloco chega ao meio da janela
              // só as peças grandes levantam; texto solto ficaria duplicado
              const alto = c.h < 200 ? 0 : k * Math.max(0, 1 - Math.abs(vez - APP_H * 0.42) / (APP_H * 0.55));
              const chega = p(t, 4 + Math.min(i, 5) * 4, 20, E.back);
              if (alto <= 0.01 && chega >= 1) return null;
              return (
                <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateZ(${alto * 90}px)`, transformStyle: "preserve-3d" }}>
                  {chega < 1 || alto > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: c.x * s,
                        top: c.y * s,
                        width: c.w * s,
                        height: c.h * s,
                        background: C.branco,
                      }}
                    />
                  ) : null}
                  <Recorte
                    nome="pronta-inteira"
                    altura={ALTO}
                    s={s}
                    de={c}
                    para={{ x: c.x, y: c.y + (1 - Math.min(1, chega)) * 60 }}
                    escala={mix(0.86, 1, chega) + alto * 0.025}
                    opacidade={p(t, 4 + Math.min(i, 5) * 4, 9, (v) => v)}
                    sombra={alto * 1.4}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
