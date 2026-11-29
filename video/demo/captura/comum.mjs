// O que os capítulos 2 e 3 usam para fotografar telas, camadas e movimentos.
import { dorme } from "./navegador.mjs";

export const T = (sel, re) => `window.__h.texto(${JSON.stringify(sel)}, ${JSON.stringify(re)})`;
export const TODOS = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})]`;
export const LINK = (fim) =>
  `[...document.querySelectorAll('a')].find((a) => (a.getAttribute('href') || '').endsWith(${JSON.stringify(fim)}) && window.__h.visivel(a))`;

/** Os blocos visíveis de um trecho da página, para entrarem um a um. */
export const BLOCOS = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => {
  const r = e.getBoundingClientRect();
  // os envoltórios da página inteira ficam parados
  return r.width > 20 && r.height > 12 && r.top < innerHeight - 8 && r.bottom > 8 && r.width * r.height < innerWidth * innerHeight * 0.4;
})`;

export function ferramentas(n) {
  const M = n.manifesto;
  M.digitacoes = {};
  M.filmes = {};

  const clica = async (expr, ms = 900) => {
    await n.mostra(expr);
    await n.clica(expr);
    await n.soltaMouse();
    await n.pronto(ms);
  };

  /** Foto parada com a posição dos alvos e, se pedido, as camadas que se movem. */
  async function tela(nome, alvos = {}, camadas = null, respiro = 220) {
    await n.soltaMouse();
    await dorme(respiro);
    const pos = {};
    for (const [chave, expr] of Object.entries(alvos)) pos[chave] = await n.caixa(expr);
    await n.foto(nome, { alvos: pos });
    if (camadas) M.telas[nome].camadas = await n.camadas(nome, camadas);
    console.log("tela", nome, Object.keys(pos).join(" "), camadas ? `camadas:${M.telas[nome].camadas.length}` : "");
  }

  async function digitar(nome, expr, texto) {
    await n.clica(expr);
    M.digitacoes[nome] = await n.digita(nome, texto, 1);
    await n.soltaMouse();
  }

  /** Filma a rolagem suave do trecho que contém `expr` até ele aparecer. */
  async function rolaAte(nome, expr, dur = 1100, bloco = "center") {
    M.filmes[nome] = await n.filma(nome, async () => {
      await dorme(80);
      await n.avalia(`new Promise((ok) => {
        const alvo = ${expr};
        let caixa = alvo.parentElement;
        while (caixa && !(caixa.scrollHeight > caixa.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(caixa).overflowY))) caixa = caixa.parentElement;
        caixa = caixa || document.scrollingElement;
        const de = caixa.scrollTop;
        const r = alvo.getBoundingClientRect();
        const base = caixa === document.scrollingElement ? { top: 0, height: innerHeight } : caixa.getBoundingClientRect();
        let ate = ${JSON.stringify(bloco)} === 'center' ? de + r.top - base.top - (base.height - r.height) / 2 : de + r.top - base.top - 24;
        ate = Math.max(0, Math.min(ate, caixa.scrollHeight - caixa.clientHeight));
        const t0 = performance.now();
        const passo = (t) => {
          const k = Math.min(1, (t - t0) / ${dur});
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          caixa.scrollTop = de + (ate - de) * e;
          if (k < 1) requestAnimationFrame(passo); else setTimeout(ok, 120);
        };
        requestAnimationFrame(passo);
      })`);
    });
    console.log("filme", nome, M.filmes[nome].length);
    await n.pronto(500);
  }

  /** Fecha os avisos que ficam por cima da tela. */
  const fechaAvisos = async () => {
    await n.avalia(`[...document.querySelectorAll('button[aria-label="Fechar aviso"]')].forEach((b) => b.click())`);
    await dorme(600);
  };

  return { clica, tela, digitar, rolaAte, fechaAvisos };
}
