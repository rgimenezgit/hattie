// Controla o Chrome pelo protocolo de depuração (sem dependências) para capturar
// as telas do protótipo em 3600x2025, com a posição de cada elemento usado.
// Os elementos que se movem no vídeo viram camadas: guardamos a caixa de cada um
// e uma segunda foto da tela sem eles (a placa).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const LARGURA = 1440;
export const ALTURA = 810;
export const ESCALA = 2.5;
const ESCALA_FILME = 2;

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const dorme = (ms) => new Promise((r) => setTimeout(r, ms));

export async function abrir(pasta) {
  fs.rmSync(pasta, { recursive: true, force: true });
  fs.mkdirSync(pasta, { recursive: true });
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "hattie-captura-"));
  const porta = 9300 + Math.floor(Math.random() * 500);
  const proc = spawn(CHROME, [
    "--headless=new",
    `--remote-debugging-port=${porta}`,
    `--user-data-dir=${perfil}`,
    "--hide-scrollbars",
    "--no-first-run",
    "--lang=pt-BR",
    `--window-size=${LARGURA},${ALTURA}`,
    "about:blank",
  ], { stdio: "ignore" });

  let alvo;
  for (let i = 0; i < 60 && !alvo; i++) {
    await dorme(200);
    try {
      const lista = await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json();
      alvo = lista.find((t) => t.type === "page");
    } catch {
      // o Chrome ainda está abrindo
    }
  }
  if (!alvo) throw new Error("Chrome não abriu");

  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise((ok, erro) => {
    ws.onopen = ok;
    ws.onerror = erro;
  });
  let seq = 0;
  const pendentes = new Map();
  const ouvintes = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) {
      const p = pendentes.get(d.id);
      pendentes.delete(d.id);
      if (d.error) p.erro(new Error(d.error.message));
      else p.ok(d.result);
    } else ouvintes.get(d.method)?.(d.params);
  };
  const envia = (method, params = {}) =>
    new Promise((ok, erro) => {
      const id = ++seq;
      pendentes.set(id, { ok, erro });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await envia("Page.enable");
  await envia("Runtime.enable");
  await envia("DOM.enable");
  await envia("Emulation.setDeviceMetricsOverride", {
    width: LARGURA,
    height: ALTURA,
    deviceScaleFactor: ESCALA,
    mobile: false,
  });

  const manifesto = { largura: LARGURA, altura: ALTURA, escala: ESCALA, telas: {} };

  const avalia = async (expr) => {
    const r = await envia("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? expr);
    return r.result.value;
  };

  // utilitários que rodam dentro da página
  const PAGINA = `
    window.__h = window.__h || {
      visivel: (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; },
      texto: (sel, re) => [...document.querySelectorAll(sel)].find((e) => new RegExp(re, 'i').test((e.getAttribute('aria-label') || e.textContent || '').trim()) && window.__h.visivel(e)),
      campo: (re) => { const l = [...document.querySelectorAll('label')].find((x) => new RegExp(re, 'i').test(x.textContent.trim())); return l && document.getElementById(l.htmlFor); },
      caixa: (e) => { if (!e) return null; const r = e.getBoundingClientRect(); const raio = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, r.height / 2); return { x: r.x, y: r.y, w: r.width, h: r.height, r: raio }; },
    };`;

  const nav = {
    envia,
    /** Escuta um evento do Chrome. */
    ouve: (metodo, fn) => ouvintes.set(metodo, fn),
    avalia: async (expr) => avalia(PAGINA + "\n" + expr),
    manifesto,
    pasta,

    async ir(url) {
      await envia("Page.navigate", { url });
      await nav.pronto(900);
    },

    /** Espera fontes, imagens e um respiro para as transições terminarem. */
    async pronto(respiro = 500) {
      await dorme(150);
      for (let i = 0; i < 80; i++) {
        const ok = await avalia(
          "document.readyState === 'complete' && [...document.images].every((i) => i.complete)",
        ).catch(() => false);
        if (ok) break;
        await dorme(150);
      }
      await avalia("document.fonts.ready.then(() => true)").catch(() => {});
      await dorme(respiro);
    },

    async espera(expr, ms = 20000) {
      const fim = Date.now() + ms;
      while (Date.now() < fim) {
        if (await nav.avalia(`!!(${expr})`).catch(() => false)) return;
        await dorme(150);
      }
      throw new Error("Tempo esgotado esperando: " + expr);
    },

    /** Posição de um elemento, em pixels CSS. `expr` devolve o elemento. */
    async caixa(expr) {
      const c = await nav.avalia(`window.__h.caixa(${expr})`);
      if (!c) throw new Error("Elemento não encontrado: " + expr);
      return c;
    },

    /** Rola o elemento para dentro da tela, se preciso. */
    async mostra(expr) {
      await nav.avalia(`(${expr})?.scrollIntoView({ block: 'nearest', inline: 'nearest' })`);
      await dorme(250);
    },

    async clica(expr) {
      const c = await nav.caixa(expr);
      const x = c.x + c.w / 2;
      const y = c.y + c.h / 2;
      await envia("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await envia("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
      await envia("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
      return c;
    },

    /** Tira o cursor do caminho, para não deixar estados de hover nas capturas. */
    async soltaMouse() {
      await envia("Input.dispatchMouseEvent", { type: "mouseMoved", x: LARGURA / 2, y: 1 });
    },

    async escreve(texto) {
      await envia("Input.insertText", { text: texto });
    },

    async enter() {
      for (const type of ["keyDown", "keyUp"]) {
        await envia("Input.dispatchKeyEvent", {
          type,
          key: "Enter",
          code: "Enter",
          windowsVirtualKeyCode: 13,
          text: type === "keyDown" ? "\r" : undefined,
        });
      }
    },

    async anexa(seletor, arquivos) {
      const { root } = await envia("DOM.getDocument", { depth: -1 });
      const { nodeId } = await envia("DOM.querySelector", { nodeId: root.nodeId, selector: seletor });
      await envia("DOM.setFileInputFiles", { nodeId, files: arquivos });
    },

    async foto(nome, extra = {}) {
      const { data } = await envia("Page.captureScreenshot", { format: "jpeg", quality: 93 });
      fs.writeFileSync(path.join(pasta, `${nome}.jpg`), Buffer.from(data, "base64"));
      manifesto.telas[nome] = extra;
    },

    /**
     * Separa os elementos de `expr` em camadas: devolve a caixa de cada um e
     * fotografa a tela sem eles.
     */
    async camadas(nome, expr) {
      const lista = await nav.avalia(`(() => {
        window.__camadas = (${expr}).filter((e) => e && window.__h.visivel(e));
        return window.__camadas.map((e) => ({ ...window.__h.caixa(e), id: (e.innerText || e.tagName).replace(/\\s+/g, ' ').trim().slice(0, 48) }));
      })()`);
      await nav.avalia("window.__camadas.forEach((e) => { e.style.transition = 'none'; e.style.visibility = 'hidden'; })");
      await dorme(120);
      const { data } = await envia("Page.captureScreenshot", { format: "jpeg", quality: 93 });
      fs.writeFileSync(path.join(pasta, `${nome}-placa.jpg`), Buffer.from(data, "base64"));
      await nav.avalia("window.__camadas.forEach((e) => { e.style.visibility = ''; e.style.transition = ''; })");
      await dorme(120);
      return lista;
    },

    /** Digita aos poucos, guardando um quadro a cada `passo` letras. */
    async digita(prefixo, texto, passo = 2) {
      const quadros = [];
      for (let i = 0; i < texto.length; i += passo) {
        await nav.escreve(texto.slice(i, i + passo));
        await dorme(40);
        const nome = `${prefixo}-${String(quadros.length).padStart(3, "0")}`;
        await nav.foto(nome);
        quadros.push(nome);
      }
      return quadros;
    },

    /** Filma a tela em tempo real enquanto `durante` roda. */
    async filma(prefixo, durante) {
      const quadros = [];
      let n = 0;
      ouvintes.set("Page.screencastFrame", (p) => {
        const nome = `${prefixo}-${String(n++).padStart(4, "0")}`;
        fs.writeFileSync(path.join(pasta, `${nome}.jpg`), Buffer.from(p.data, "base64"));
        quadros.push({ nome, t: p.metadata.timestamp });
        envia("Page.screencastFrameAck", { sessionId: p.sessionId }).catch(() => {});
      });
      await envia("Page.startScreencast", {
        format: "jpeg",
        quality: 88,
        maxWidth: LARGURA * ESCALA_FILME,
        maxHeight: ALTURA * ESCALA_FILME,
        everyNthFrame: 1,
      });
      await durante();
      await envia("Page.stopScreencast");
      ouvintes.delete("Page.screencastFrame");
      const t0 = quadros[0]?.t ?? 0;
      return quadros.map((q) => ({ nome: q.nome, t: +(q.t - t0).toFixed(3) }));
    },

    fecha() {
      fs.writeFileSync(path.join(pasta, "manifesto.json"), JSON.stringify(manifesto, null, 1));
      ws.close();
      proc.kill();
      // o Chrome ainda pode estar gravando o perfil temporário
      setTimeout(() => {
        try {
          fs.rmSync(perfil, { recursive: true, force: true });
        } catch {
          // o sistema limpa a pasta temporária depois
        }
      }, 800);
    },
  };
  return nav;
}
