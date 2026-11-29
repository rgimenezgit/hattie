// O que aparece dentro da janela: cada tela, como ela entra e como se mexe.
import React from "react";
import { C, E, mix, p } from "../theme";
import { APP_H, APP_W, Camada, Imagem, TELAS, Troca } from "./linha";
import { Foto, Recorte } from "./pecas";

/** A foto parada em que uma imagem termina (é o que sai na próxima troca). */
const fim = (img: Imagem) => {
  if (img.tipo === "digita") return img.quadros[img.quadros.length - 1];
  if (img.tipo === "filme") return img.quadros[img.quadros.length - 1].nome;
  return img.nome;
};

const dentro = (a: Camada, b: Camada) => a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.w <= b.x + b.w + 1 && a.y + a.h <= b.y + b.h + 1;

/** Em ordem de leitura, sem o que já vai junto dentro de um bloco maior. */
const emOrdem = (camadas: Camada[]) =>
  camadas
    .filter((c, i) => !camadas.some((o, j) => j !== i && dentro(c, o) && (!dentro(o, c) || j < i)))
    .sort((a, b) => a.y - b.y || a.x - b.x);

/** Elementos da tela entrando um depois do outro. */
const Entrando: React.FC<{ nome: string; s: number; t: number; lado: "baixo" | "direita" }> = ({ nome, s, t, lado }) => {
  const camadas = emOrdem(TELAS[nome].camadas ?? []);
  if (!camadas.length) return <Foto nome={nome} s={s} />;
  const passo = Math.min(2.2, 18 / camadas.length);
  if (t > camadas.length * passo + 22) return <Foto nome={nome} s={s} />;
  return (
    <>
      <Foto nome={`${nome}-placa`} s={s} />
      {camadas.map((c, i) => {
        const k = p(t, i * passo, 20, E.out);
        const salto = p(t, i * passo, 20, E.back);
        const dx = lado === "direita" ? (1 - k) * 130 : 0;
        const dy = lado === "baixo" ? (1 - k) * 70 : (1 - k) * 18;
        return (
          <Recorte
            key={i}
            nome={nome}
            s={s}
            de={c}
            para={{ x: c.x + dx, y: c.y + dy }}
            escala={mix(0.9, 1, salto)}
            opacidade={p(t, i * passo, 6, (v) => v)}
            sombra={(1 - k) * 0.8}
          />
        );
      })}
    </>
  );
};

/** Os k-ésimos elementos de mesmo texto se correspondem entre duas telas. */
const chaveDe = (lista: Camada[]) => {
  const vistos = new Map<string, number>();
  return lista.map((c) => {
    const n = vistos.get(c.id) ?? 0;
    vistos.set(c.id, n + 1);
    return `${c.id}#${n}`;
  });
};

/** A conversa rola como uma só peça; o que é novo salta para dentro. */
const Conversa: React.FC<{ nome: string; de?: string; s: number; t: number }> = ({ nome, de, s, t }) => {
  const agora = TELAS[nome].camadas ?? [];
  const antes = de ? (TELAS[de].camadas ?? []) : [];
  const log = TELAS[nome].alvos?.log ?? { x: 0, y: 0, w: APP_W, h: APP_H };
  if (t > 46) return <Foto nome={nome} s={s} />;
  const kAgora = chaveDe(agora);
  const kAntes = chaveDe(antes);
  const coluna = (c: Camada) => c.h > 600;
  const ficha = (c: Camada) => c.h === 32 && (c.r ?? 0) === 16;
  const visivel = (c: Camada) => Math.max(0, Math.min(c.y + c.h, log.y + log.h) - Math.max(c.y, log.y)) / c.h;
  let novos = 0;
  const rolagem = p(t, 0, 16, E.suave);
  // quanto a conversa subiu: o que é novo sobe junto e não cai em cima do resto
  let subiu = 0;
  agora.some((c, i) => {
    const j = kAntes.indexOf(kAgora[i]);
    if (j < 0 || coluna(c) || ficha(c)) return false;
    subiu = Math.max(0, antes[j].y - c.y);
    return true;
  });

  return (
    <>
      <Foto nome={`${nome}-placa`} s={s} />
      {antes.map((c, i) => {
        // o que sai: sugestões já usadas
        if (kAgora.includes(kAntes[i]) || coluna(c)) return null;
        return (
          <Recorte key={`sai${i}`} nome={de!} s={s} de={c} limite={log} opacidade={1 - p(t, 0, 7)} escala={1 - 0.12 * p(t, 0, 7)} />
        );
      })}
      {agora.map((c, i) => {
        if (coluna(c)) {
          const k = p(t, 2, 22);
          const esquerda = c.x < APP_W / 2;
          return <Recorte key={i} nome={nome} s={s} de={c} para={{ x: c.x + (esquerda ? -1 : 1) * (1 - k) * 280, y: c.y }} opacidade={k} />;
        }
        const j = kAntes.indexOf(kAgora[i]);
        if (j >= 0) {
          const v = antes[j];
          const usaAgora = visivel(c) >= visivel(v);
          const origem = usaAgora ? c : v;
          const x = mix(v.x, c.x, rolagem);
          const y = mix(v.y, c.y, rolagem);
          // `limite` vale na foto de origem; na tela, o corte é o da área da conversa
          const fora = Math.max(0, log.y - y);
          if (fora >= c.h) return null;
          const corte = usaAgora ? Math.max(log.y, c.y + fora) : Math.max(log.y, v.y + fora);
          return (
            <Recorte
              key={i}
              nome={usaAgora ? nome : de!}
              s={s}
              de={origem}
              para={{ x, y }}
              limite={{ x: 0, y: corte, w: APP_W, h: log.y + log.h - log.y }}
            />
          );
        }
        const atraso = (de ? 6 : 8) + novos++ * (ficha(c) ? 2.4 : 6);
        const k = p(t, atraso, 18, E.back);
        const minha = c.x + c.w > 1000 && !ficha(c);
        return (
          <Recorte
            key={i}
            nome={nome}
            s={s}
            de={c}
            para={{ x: c.x, y: c.y + (1 - p(t, atraso, 16)) * 34 + subiu * (1 - rolagem) }}
            limite={log}
            escala={mix(0.78, 1, k)}
            origem={minha ? "100% 100%" : "0% 100%"}
            opacidade={p(t, atraso, 7, (v) => v)}
          />
        );
      })}
    </>
  );
};

/** Os pontos do plano que mudaram de estado ganham um anel violeta. */
export const PlanoMudou: React.FC<{ nome: string; de?: string; s: number; t: number }> = ({ nome, de, s, t }) => {
  if (!de || t > 30) return null;
  const agora = TELAS[nome].plano ?? [];
  const antes = TELAS[de].plano ?? [];
  let n = 0;
  return (
    <>
      {agora.map((c, i) => {
        if (antes[i]?.id === c.id) return null;
        const atraso = 8 + n++ * 3;
        const k = p(t, atraso, 20);
        if (k <= 0 || k >= 1) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (c.x - 3 - 6 * k) * s,
              top: (c.y - 3 - 3 * k) * s,
              width: (c.w + 6 + 12 * k) * s,
              height: (c.h + 6 + 6 * k) * s,
              borderRadius: 18 * s,
              border: `${3 * s}px solid ${C.violeta}`,
              opacity: 1 - k * k,
            }}
          />
        );
      })}
    </>
  );
};

const Conteudo: React.FC<{ img: Imagem; frame: number; s: number }> = ({ img, frame, s }) => {
  const t = Math.max(0, frame - img.f);
  if (img.tipo === "digita") {
    const k = Math.min(img.quadros.length - 1, Math.floor((t / img.dur) * img.quadros.length));
    return <Foto nome={img.quadros[k]} s={s} />;
  }
  if (img.tipo === "filme") {
    const seg = (t / 30) * img.ritmo;
    let atual = img.quadros[0].nome;
    for (const q of img.quadros) {
      if (q.t > seg) break;
      atual = q.nome;
    }
    return <Foto nome={atual} s={s} />;
  }
  const espera = img.troca.tipo === "mergulho" ? img.troca.dur * 0.45 : 0;
  if (img.tipo === "chat") {
    return (
      <>
        <Conversa nome={img.nome} de={img.de} s={s} t={t - espera} />
        <PlanoMudou nome={img.nome} de={img.de} s={s} t={t} />
      </>
    );
  }
  if (img.entrada === undefined) return <Foto nome={img.nome} s={s} />;
  return (
    <Entrando
      nome={img.nome}
      s={s}
      t={t - espera - img.entrada}
      lado={img.lado ?? (img.troca.tipo === "empurra" ? "direita" : "baixo")}
    />
  );
};

const Mergulho: React.FC<{ troca: Extract<Troca, { tipo: "mergulho" }>; t: number; s: number }> = ({ troca, t, s }) => {
  const { origem, cor, dur } = troca;
  const cx = origem.x + origem.w / 2;
  const cy = origem.y + origem.h / 2;
  const longe = Math.hypot(Math.max(cx, APP_W - cx), Math.max(cy, APP_H - cy));
  const abre = p(t, 0, dur * 0.48, E.camera);
  const some = p(t, dur * 0.52, dur * 0.48, E.suave);
  if (some >= 1) return null;
  // um buraco se abre do mesmo ponto e revela a tela nova
  const furo = some * longe * 1.08;
  const r = mix(origem.h / 2, longe * 1.05, abre);
  return (
    <svg width={APP_W * s} height={APP_H * s} viewBox={`0 0 ${APP_W} ${APP_H}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <mask id="furo">
          <rect width={APP_W} height={APP_H} fill="white" />
          <circle cx={cx} cy={cy} r={furo} fill="black" />
        </mask>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={cor} mask="url(#furo)" />
    </svg>
  );
};

export const Telas: React.FC<{ imagens: Imagem[]; frame: number; s: number }> = ({ imagens, frame, s }) => {
  let i = 0;
  while (i + 1 < imagens.length && imagens[i + 1].f <= frame) i++;
  const atual = imagens[i];
  // a troca em andamento pode ter começado antes da imagem atual (digitação logo em seguida)
  let j = i;
  while (j > 0 && imagens[j].troca.tipo === "corte" && frame - imagens[j].f < 30) j--;
  const dona = imagens[j];
  const troca = dona.troca;
  const t = frame - dona.f;
  const andando = troca.tipo !== "corte" && j > 0 && t < troca.dur;
  const anterior = andando ? fim(imagens[j - 1]) : "";
  const novo = <Conteudo img={atual} frame={frame} s={s} />;

  if (!andando) return novo;
  if (troca.tipo === "some") {
    return (
      <>
        <Foto nome={anterior} s={s} />
        <div style={{ position: "absolute", inset: 0, opacity: p(t, 0, troca.dur, (v) => v) }}>{novo}</div>
      </>
    );
  }
  if (troca.tipo === "empurra") {
    // as duas telas andam juntas, como páginas lado a lado
    const k = p(t, 0, troca.dur, E.camera);
    return (
      <>
        <Foto nome={anterior} s={s} estilo={{ transform: `translateX(${-k * 100}%)` }} />
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - k) * 100}%)` }}>{novo}</div>
      </>
    );
  }
  if (troca.tipo === "sobe") {
    const k = p(t, 0, troca.dur, E.camera);
    return (
      <>
        <Foto nome={anterior} s={s} estilo={{ transform: `scale(${1 - 0.08 * k})`, opacity: 1 - 0.6 * k }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${(1 - k) * 100}%)`,
            boxShadow: "0 -30px 60px rgba(16,16,16,0.18)",
          }}
        >
          {novo}
        </div>
      </>
    );
  }
  return (
    <>
      {t < troca.dur * 0.5 ? <Foto nome={anterior} s={s} /> : novo}
      <Mergulho troca={troca} t={t} s={s} />
    </>
  );
};
