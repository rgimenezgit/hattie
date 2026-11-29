// Capítulo 2: aprovar ponto por ponto e chamar um parceiro. Precisa do
// protótipo na porta 3100. Rodar dentro de video/demo/captura: node cap2.mjs
import path from "node:path";
import { abrir, dorme } from "./navegador.mjs";
import { BLOCOS, ferramentas, LINK, T, TODOS } from "./comum.mjs";

const BASE = "http://localhost:3100/marca/raiz-natural";
const n = await abrir(path.resolve("../../public/demo/cap2"));
const { clica, tela, digitar, rolaAte, fechaAvisos } = ferramentas(n);

/*
 * No protótipo, o parceiro só responde "mando a proposta amanhã". Só dentro do
 * navegador da captura, essa resposta chega com o cartão de proposta do próprio
 * app. Os arquivos do app ficam como estão.
 */
const PROPOSTA = `proposta:{titulo:"Logo completo",valor:2400,prazo:"12 dias",inclui:["Três caminhos com traço feito à mão","Versões para rótulo e redes","Duas rodadas de ajuste"],status:"aberta"},`;
await n.envia("Fetch.enable", { patterns: [{ urlPattern: "*/_next/static/*.js", requestStage: "Response" }] });
n.ouve("Fetch.requestPaused", async (p) => {
  try {
    const r = await n.envia("Fetch.getResponseBody", { requestId: p.requestId });
    let corpo = Buffer.from(r.body, r.base64Encoded ? "base64" : "utf8").toString("utf8");
    if (corpo.includes("Recebi seu pedido")) {
      const antes = corpo;
      corpo = corpo.replace(/texto:(?=[`"']Oi! Recebi seu pedido)/, `${PROPOSTA}texto:`);
      console.log(corpo === antes ? "AVISO: proposta não inserida" : "proposta inserida");
      // o card do quadro passa a mostrar o mesmo valor e prazo da proposta
      corpo = corpo.replace(/etapa:([`"'])pedido\1,prazo:/, `valor:2400,etapa:$1pedido$1,prazo:`).replace(/([`"'])A combinar\1/g, "$1Entrega em 12 dias$1");
    }
    await n.envia("Fetch.fulfillRequest", {
      requestId: p.requestId,
      responseCode: p.responseStatusCode ?? 200,
      responseHeaders: (p.responseHeaders ?? []).filter((h) => !/content-(encoding|length)/i.test(h.name)),
      body: Buffer.from(corpo, "utf8").toString("base64"),
    });
  } catch {
    await n.envia("Fetch.continueRequest", { requestId: p.requestId }).catch(() => {});
  }
});

/* ---------- o cérebro da marca ---------- */
await n.ir(`${BASE}/cerebro`);
await n.pronto(1500);
const REVISAR = T("a", "^Revisar uma por uma$");
await tela("c2-cerebro", { revisar: REVISAR }, BLOCOS("main article, main .bg-lima-suave.rounded-3xl"));

/* ---------- o porquê e o primeiro ok ---------- */
await clica(REVISAR, 1200);
const APROVAR = T("main button", "^Aprovar$");
const PORQUE = T("main button", "^Por que o Hattie");
await tela("c2-briefing", { porque: PORQUE, aprovar: APROVAR }, BLOCOS("main section[aria-label], main .flex-wrap.items-center.gap-2 > *"));
await clica(PORQUE, 900);
const MODAL = `[...document.querySelectorAll('[role=dialog]')].find(window.__h.visivel)`;
await tela("c2-porque", { modal: MODAL }, `[${MODAL}]`);
await n.envia("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await n.envia("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await dorme(700);
await n.avalia("document.activeElement?.blur()");
await n.clica(APROVAR);
await n.pronto(700);
const AVISO = `document.querySelector('button[aria-label="Fechar aviso"]').closest('li, [role=status], div[data-slot], div')`;
const PROXIMA = T("main a", "^Objetivos");
await tela("c2-aprovado", { proxima: PROXIMA, aviso: AVISO });
await fechaAvisos();

/* ---------- editar com o Hattie ---------- */
await clica(PROXIMA, 1200);
await fechaAvisos();
const EDITAR = T("main button", "^Editar com o Hattie$");
await tela("c2-objetivos", { editar: EDITAR, aprovar: APROVAR }, BLOCOS("main section[aria-label], main .flex-wrap.items-center.gap-2 > *"));
await clica(EDITAR, 900);
const CURTO = T("button", "^Deixa mais curto$");
const PAINEL = `[...document.querySelectorAll('[role=log]')].find(window.__h.visivel).parentElement.parentElement`;
await tela("c2-editar", { curto: CURTO, painel: PAINEL, editar: EDITAR }, `[${PAINEL}]`);
// a foto sai antes da resposta de teste do protótipo aparecer
await n.clica(CURTO);
await n.soltaMouse();
await dorme(150);
await n.foto("c2-curto", { alvos: { painel: await n.caixa(PAINEL) } });
console.log("tela c2-curto");
await dorme(1200);
await clica(`[...document.querySelectorAll('button')].find((b) => /^Fechar/.test(b.getAttribute('aria-label') || '') && window.__h.visivel(b) && b.getBoundingClientRect().x > 900 && b.getBoundingClientRect().y < 120)`, 900);
await tela("c2-objetivos-fim", { aprovar: APROVAR });
await n.clica(APROVAR);
await n.pronto(700);
await tela("c2-aprovado2", { aviso: AVISO, logo: LINK("/cerebro/logo") });
await fechaAvisos();

/* ---------- o logo pede um olhar humano ---------- */
await n.mostra(LINK("/cerebro/logo"));
await tela("c2-objetivos-ok", { logo: LINK("/cerebro/logo") });
await clica(LINK("/cerebro/logo"), 1500);
await tela("c2-logo", {}, BLOCOS("main section, main header, main figure, main section > div"));
const PARCEIRO = T("main button", "Contratar um parceiro");
await rolaAte("c2-rola-logo", PARCEIRO, 1400);
await tela("c2-logo-fim", { parceiro: PARCEIRO });
await clica(PARCEIRO, 2200);
const ENCONTRAR = T("button[type=submit]", "encontrar");
const PEDIDO = `[...document.querySelectorAll('textarea')].find(window.__h.visivel)`;
await tela("c2-parceiros", { pedido: PEDIDO, encontrar: ENCONTRAR }, BLOCOS("main form, main article"));

/* ---------- quem combina ---------- */
const CAIO = LINK("/parceiros/perfil/caio-menezes");
await rolaAte("c2-rola-indicados", `${CAIO}.closest('article') || ${CAIO}`, 1100);
await tela("c2-indicados", { caio: CAIO, card: `${CAIO}.closest('article') || ${CAIO}` }, BLOCOS("main article"));
await clica(CAIO, 1800);
const CONTRATAR = T("main button", "^Contratar Caio$");
const PRECO = `${CONTRATAR}.closest('section, .rounded-3xl')`;
await tela("c2-perfil", { contratar: CONTRATAR, preco: PRECO }, BLOCOS("main section, main .rounded-3xl"));
await clica(CONTRATAR, 1500);
const SERVICO = T("[role=dialog] button", "^Logo completo$");
const ENVIAR = `[...document.querySelectorAll('[role=dialog] button[type=submit]')].find(window.__h.visivel)`;
const MENSAGEM = `[...document.querySelectorAll('[role=dialog] textarea')].find(window.__h.visivel)`;
await tela("c2-pedido", { servico: SERVICO, mensagem: MENSAGEM, enviar: ENVIAR, modal: MODAL }, `[${MODAL}]`);
await n.clica(SERVICO);
await tela("c2-pedido-servico", { mensagem: MENSAGEM });
await digitar("c2-msg", MENSAGEM, "Quero o logo com um traço mais de feito à mão, para os rótulos do óleo de pequi.");
await tela("c2-pedido-escrito", { enviar: ENVIAR });

/* ---------- a proposta ---------- */
await n.clica(ENVIAR);
await n.soltaMouse();
await n.pronto(1100);
await fechaAvisos();
const MENSAGENS = `[...document.querySelectorAll('[role=log] > *, [role=log] > div > *')].filter((e, _, todos) => window.__h.visivel(e) && !todos.some((o) => o !== e && e.contains(o)))`;
await tela("c2-enviado", {});
const ACEITAR = T("button", "^Aprovar proposta$");
await n.espera(ACEITAR, 15000);
await n.pronto(900);
await fechaAvisos();
await tela("c2-proposta", { aceitar: ACEITAR, proposta: `${ACEITAR}.closest('article')` }, `[${ACEITAR}.closest('article').parentElement.parentElement]`);
await n.clica(ACEITAR);
await n.pronto(800);
await tela("c2-aprovada", { quadro: LINK("/parceiros/quadro"), proposta: `[...document.querySelectorAll('article[aria-label^="Proposta"]')].find(window.__h.visivel)` });
await fechaAvisos();
await tela("c2-aprovada-limpa", { quadro: LINK("/parceiros/quadro") });

/* ---------- o quadro ---------- */
await clica(LINK("/parceiros/quadro"), 2000);
await fechaAvisos();
await tela("c2-quadro", {}, BLOCOS("main article, main h2, main h3"));

n.fecha();
