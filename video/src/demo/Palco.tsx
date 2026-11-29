// A janela do navegador em 3D: câmera, cursor, cliques e o que voa por cima.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Asterisco } from "../art/Art";
import { Explosao } from "../components/Faiscas";
import { C, CLASH, E, POPPINS, mix, p } from "../theme";
import { comVida, Estado, soco } from "./camera";
import { APP_H, APP_W, BARRA, Caixa, Cursor, K, Linha, Peca, Voo } from "./linha";
import { Recorte } from "./pecas";
import { Telas } from "./Telas";

const cursorEm = (cursores: Cursor[], frame: number) => {
  let pos = { x: cursores[0].x, y: cursores[0].y };
  const ordem = [...cursores].sort((a, b) => a.f - b.f);
  for (let i = 0; i < ordem.length; i++) {
    const c = ordem[i];
    if (c.f > frame) break;
    const ate = Math.min(frame, ordem[i + 1]?.f ?? frame);
    // sai rápido e chega pousando
    const t = p(ate, c.f, c.dur, E.cursor);
    const dx = c.x - pos.x;
    const dy = c.y - pos.y;
    const arco = Math.sin(Math.PI * t) * Math.min(60, Math.hypot(dx, dy) * 0.12);
    const lado = dx >= 0 ? -1 : 1;
    pos = {
      x: mix(pos.x, c.x, t) + (t < 1 ? lado * arco * 0.35 * Math.sign(dy || 1) : 0),
      y: mix(pos.y, c.y, t) - (t < 1 ? arco : 0),
    };
  }
  return pos;
};

/** Botão ou card que salta da tela no instante do clique. */
const Saltos: React.FC<{ linha: Linha; frame: number; s: number }> = ({ linha, frame, s }) => (
  <>
    {linha.saltos.map((salto, i) => {
      const t = frame - salto.f;
      // com `ate`, o pedaço continua na tela depois do salto
      if (t < 0 || (salto.ate === undefined ? t > 20 : frame > salto.ate)) return null;
      // quando a tela muda, o pedaço antigo sai junto com ela
      if (salto.ate === undefined && linha.imagens.some((m) => m.f > salto.f && m.f <= frame)) return null;
      const sobe = p(t, 0, 6, E.out) * (1 - p(t, 7, 13, E.suave));
      const pequeno = salto.caixa.w < 260;
      return (
        <Recorte
          key={i}
          nome={salto.tela}
          s={s}
          de={salto.caixa}
          escala={1 + salto.altura * (pequeno ? 0.11 : 0.045) * sobe}
          sombra={salto.altura * sobe}
        />
      );
    })}
  </>
);

const Cliques: React.FC<{ linha: Linha; frame: number; s: number }> = ({ linha, frame, s }) => (
  <svg width={APP_W * s} height={APP_H * s} viewBox={`0 0 ${APP_W} ${APP_H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {linha.cliques.map((c, i) => {
      const t = frame - c.f;
      if (t < 0 || t > 20) return null;
      const disco = p(t, 0, 11);
      const anel = p(t, 1, 19);
      return (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={mix(4, 30, disco)} fill={C.violeta} opacity={0.34 * (1 - p(t, 2, 11, (v) => v))} />
          <circle cx={c.x} cy={c.y} r={mix(8, 56, anel)} fill="none" stroke={C.violeta} strokeWidth={mix(6, 0.5, anel)} opacity={0.9 * (1 - anel)} />
          {[0, 1, 2, 3, 4, 5].map((n) => {
            const a = (n / 6) * Math.PI * 2 + 0.3;
            const de = mix(16, 44, p(t, 1, 12));
            const ate = mix(24, 56, p(t, 0, 9));
            return t < 12 ? (
              <line
                key={n}
                x1={c.x + Math.cos(a) * de}
                y1={c.y + Math.sin(a) * de}
                x2={c.x + Math.cos(a) * ate}
                y2={c.y + Math.sin(a) * ate}
                stroke={C.violeta}
                strokeWidth={3.5}
                strokeLinecap="round"
                opacity={1 - p(t, 6, 6, (v) => v)}
              />
            ) : null;
          })}
        </g>
      );
    })}
    {linha.faiscas.map((f, i) => {
      const t = frame - f.f;
      if (t < 0 || t > 24) return null;
      const e = 0.36;
      return (
        <g key={`f${i}`} transform={`scale(${e})`}>
          <Explosao
            frame={t}
            cor={f.cor}
            alcance={140}
            caixa={{ x: f.caixa.x / e, y: f.caixa.y / e, w: f.caixa.w / e, h: f.caixa.h / e }}
          />
        </g>
      );
    })}
  </svg>
);

const Seta: React.FC<{ x: number; y: number; tamanho: number; aperto: number }> = ({ x, y, tamanho, aperto }) => (
  <svg
    width={tamanho}
    height={tamanho * 1.25}
    viewBox="-6 -6 100 135"
    style={{
      position: "absolute",
      left: x - tamanho * 0.06,
      top: y - tamanho * 0.06,
      transform: `scale(${1 - 0.22 * aperto})`,
      transformOrigin: "6% 6%",
      filter: "drop-shadow(0 6px 8px rgba(16,16,16,0.32))",
      overflow: "visible",
    }}
  >
    <path d="M0 0L0 104L27 80L45 121L64 113L46 73L82 71Z" fill="#101010" stroke="#FFFFFF" strokeWidth={9} strokeLinejoin="round" />
  </svg>
);

/** O arquivo chega grande, como uma foto solta, e encolhe até o anexo. */
const Voos: React.FC<{ voos: Voo[]; frame: number; s: number }> = ({ voos, frame, s }) => (
  <>
    {voos.map((v, i) => {
      const t = frame - v.f;
      if (t < 0 || t > v.dur + 3) return null;
      const entra = p(t, 0, 14, E.back);
      const pousa = p(t, v.dur * 0.48, v.dur * 0.52, E.camera);
      const w = mix(v.de.w, v.ate.w, pousa);
      const h = mix(v.de.w * 1.12, v.ate.h, pousa);
      const x = mix(v.de.x, v.ate.x + v.ate.w / 2, pousa);
      const y = mix(v.de.y - (1 - entra) * 220, v.ate.y + v.ate.h / 2, pousa) - Math.sin(Math.PI * pousa) * 60;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: (x - w / 2) * s,
            top: (y - h / 2) * s,
            width: w * s,
            height: h * s,
            padding: mix(9, 0, pousa) * s,
            borderRadius: mix(16, 6, pousa) * s,
            background: "#FFFFFF",
            boxShadow: `0 ${20 * s}px ${44 * s}px rgba(16,16,16,${0.3 * (1 - pousa)})`,
            transform: `rotate(${v.de.giro * (1 - pousa) + (1 - entra) * 24}deg) scale(${mix(0.4, 1, entra)})`,
            opacity: p(t, 0, 5) * (1 - p(t, v.dur - 2, 5)),
            overflow: "hidden",
          }}
        >
          {v.arquivo.endsWith(".pdf") ? (
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 10 * s,
                background: C.lilas,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: CLASH,
                fontWeight: 600,
                fontSize: w * s * 0.28,
                color: C.preto,
              }}
            >
              pdf
            </div>
          ) : (
            <Img
              src={staticFile(`demo/anexos/${v.arquivo}`)}
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: mix(10, 6, pousa) * s }}
            />
          )}
        </div>
      );
    })}
  </>
);

/** Amostras que saem da tela e viram peças grandes, uma por palavra. */
const Pecas: React.FC<{ pecas: Peca[]; frame: number; naTela: (c: Caixa) => Caixa }> = ({ pecas, frame, naTela }) => {
  if (!pecas.length) return null;
  const comeco = Math.min(...pecas.map((x) => x.f));
  const fimDasPecas = Math.max(...pecas.map((x) => x.ate));
  if (frame < comeco || frame > fimDasPecas + 4) return null;
  const veu = p(frame, comeco, 14) * (1 - p(frame, fimDasPecas - 14, 16));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: C.violeta, opacity: 0.86 * veu }} />
      {pecas.map((peca, i) => {
        const t = frame - peca.f;
        if (t < 0) return null;
        const sai = p(frame, peca.ate - 26 + i * 2, 20, E.camera);
        const vai = p(t, 0, 22, E.camera);
        const origem = naTela(peca.origem ?? peca.caixa);
        const volta = peca.origem ? sai : 0;
        const w = 470;
        const h = 400;
        const x = 960 + (peca.lugar - 1) * 540;
        const destino = { x: x - w / 2, y: 290 + (peca.lugar === 1 ? -34 : 26) };
        const largura = mix(mix(origem.w, w, vai), origem.w * 0.4, volta);
        const altura = mix(mix(origem.h, h, vai), origem.h * 0.4, volta);
        const s = (largura - 28 * vai) / peca.caixa.w;
        const flutua = Math.sin((frame + i * 20) / 18) * 7 * vai;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, perspective: 1800 }}>
            <div
              style={{
                position: "absolute",
                left: mix(mix(origem.x, destino.x, vai), origem.x + origem.w / 2, volta),
                top: mix(mix(origem.y, destino.y, vai) + flutua - (peca.origem ? 0 : sai * 900), origem.y, volta),
                opacity: 1 - p(volta, 0.7, 0.3, (v) => v),
                width: largura,
                height: altura,
                borderRadius: 34,
                background: "#FFFFFF",
                boxShadow: "0 40px 90px rgba(16,16,16,0.4)",
                transform: `rotateY(${(1 - vai) * -40 + (peca.lugar - 1) * -9 * vai}deg) rotateZ(${(peca.lugar - 1) * 3.5 * vai}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "relative", width: peca.caixa.w * s, height: peca.caixa.h * s }}>
                <Recorte nome={peca.tela} s={s} de={peca.caixa} para={{ x: 0, y: 0 }} />
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: x - 260,
                width: 520,
                top: 770 + (peca.lugar === 1 ? -34 : 26) + (1 - p(t, 8, 16, E.back)) * 50,
                textAlign: "center",
                fontFamily: CLASH,
                fontWeight: 600,
                fontSize: 84,
                color: C.lima,
                opacity: p(t, 8, 10) * (1 - sai),
              }}
            >
              {peca.rotulo}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Palco: React.FC<{
  linha: Linha;
  frame: number;
  entrada: number;
  camera: (f: number) => Estado;
}> = ({ linha, frame, entrada, camera }) => {
  const cam = comVida(camera(frame), linha.cliques, frame);
  const s = K * cam.z;
  const esquerda = 960 - cam.x * s;
  const topo = 540 - cam.y * s;
  const barra = BARRA * s;

  const cursor = cursorEm(linha.cursores, frame);
  const clique = linha.cliques.find((c) => frame >= c.f - 3 && frame < c.f + 10);
  const aperto = clique ? p(frame, clique.f - 3, 3) * (1 - p(frame, clique.f + 2, 7)) : 0;
  const impacto = linha.cliques.reduce((a, c) => a + soco(frame - c.f) * c.forca, 0);

  // a janela gira de leve na direção do movimento
  const giroY = ((cam.x - 720) / 720) * -4.5 - cam.vx * 0.006 + Math.sin(frame / 50) * 0.8;
  const giroX = ((cam.y - 385) / 385) * 2.6 + cam.vy * 0.006 + Math.cos(frame / 63) * 0.5;
  const chega = Math.min(1, entrada);

  const naTela = (c: Caixa) => ({ x: esquerda + c.x * s, y: topo + c.y * s, w: c.w * s, h: c.h * s });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ perspective: 2600 }}>
        <AbsoluteFill
          style={{
            transformOrigin: "960px 540px",
            transform: `translateY(${(1 - chega) * 980}px) rotateX(${giroX + (1 - chega) * 34}deg) rotateY(${giroY - (1 - chega) * 14}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: esquerda,
              top: topo - barra,
              width: APP_W * s,
              height: barra + APP_H * s,
              borderRadius: 19 * s,
              overflow: "hidden",
              background: "#FFFFFF",
              boxShadow: `0 ${30 + impacto * 6}px 90px rgba(16,16,16,0.3), 0 8px 24px rgba(16,16,16,0.18)`,
            }}
          >
            <div style={{ height: barra, display: "flex", alignItems: "center", gap: 9 * s, padding: `0 ${17 * s}px` }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 11 * s, height: 11 * s, borderRadius: 99, background: C.cinza }} />
              ))}
              <div
                style={{
                  margin: "0 auto",
                  transform: `translateX(${-24 * s}px)`,
                  background: C.branco,
                  borderRadius: 999,
                  padding: `${3.5 * s}px ${100 * s}px`,
                  fontFamily: POPPINS,
                  fontSize: 14 * s,
                  color: C.grafite,
                  display: "flex",
                  alignItems: "center",
                  gap: 7 * s,
                }}
              >
                <svg width={12 * s} height={12 * s} viewBox="0 0 709 660">
                  <Asterisco cx={354.5} cy={330} largura={709} cor={C.preto} />
                </svg>
                hattie
              </div>
            </div>
            <div style={{ position: "relative", width: APP_W * s, height: APP_H * s, overflow: "hidden", background: C.branco }}>
              <Telas imagens={linha.imagens} frame={frame} s={s} />
              <Saltos linha={linha} frame={frame} s={s} />
              <Cliques linha={linha} frame={frame} s={s} />
            </div>
          </div>
          <div style={{ position: "absolute", left: esquerda, top: topo, width: 0, height: 0 }}>
            <Voos voos={linha.voos} frame={frame} s={s} />
            <Seta x={cursor.x * s} y={cursor.y * s} tamanho={34 * Math.pow(cam.z, 0.45)} aperto={aperto} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <Pecas pecas={linha.pecas} frame={frame} naTela={naTela} />
    </AbsoluteFill>
  );
};
