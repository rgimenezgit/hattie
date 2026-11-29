// Capítulo 3: o dia a dia. Precisa do protótipo na porta 3100.
// Rodar dentro de video/demo/captura: node cap3.mjs
import path from "node:path";
import { abrir, dorme } from "./navegador.mjs";
import { BLOCOS, ferramentas, LINK, T } from "./comum.mjs";

const BASE = "http://localhost:3100/marca/raiz-natural";
const n = await abrir(path.resolve("../../public/demo/cap3"));
const M = n.manifesto;
const { clica, tela, digitar, fechaAvisos } = ferramentas(n);
const AREA = (txt) => `document.querySelector('textarea') && [...document.querySelectorAll('textarea')].find((t) => window.__h.visivel(t) && (t.getAttribute('placeholder') || '').includes(${JSON.stringify(txt)}))`;
const RAIL = (fim) => `[...document.querySelectorAll('a')].find((a) => (a.getAttribute('href') || '').endsWith(${JSON.stringify(fim)}) && window.__h.visivel(a) && a.getBoundingClientRect().x < 60)`;

/* ---------- início ---------- */
await n.ir(BASE);
await n.pronto(2200);
const PEDIDO = AREA("criar hoje");
const PLIMM = `[...document.querySelectorAll('button[type=submit]')].find((b) => window.__h.visivel(b) && /plimm/.test(b.innerText))`;
const INICIO = BLOCOS("main section > div:first-child, main section a.rounded-full, main section form, main section ul > li");
await tela("c3-inicio", { campo: PEDIDO, plimm: PLIMM }, INICIO);
await digitar("c3-pedido", PEDIDO, "Um post para avisar que o óleo de pequi voltou.");
await tela("c3-inicio-escrito", { plimm: PLIMM, projetos: RAIL("/projetos") });

/* ---------- projetos ---------- */
await clica(RAIL("/projetos"), 1600);
const PEQUI = `[...document.querySelectorAll('main a')].find((a) => /pequi/i.test(a.innerText) && window.__h.visivel(a))`;
await tela("c3-projetos", { pequi: `${PEQUI}.closest('li, article') || ${PEQUI}` }, BLOCOS("main li, main article, main header, main h2"));
await clica(PEQUI, 2400);
const PEDIR = T("button", "^Pedir ao Hattie$");
await tela("c3-projeto", { pedir: PEDIR });
await clica(PEDIR, 1200);
const CONVERSA = AREA("Peça");
const PAINEL = `(${CONVERSA}).closest('aside, section')`;
await tela("c3-pedir", { campo: CONVERSA, painel: PAINEL }, `[${PAINEL}]`);
await digitar("c3-peca", CONVERSA, "Um post para o lançamento, com o frasco sobre folhas do cerrado.");
await tela("c3-pedir-escrito", { plimm: PLIMM });
M.filmes["c3-gerando"] = await n.filma("c3-gerando", async () => {
  await n.enter();
  await dorme(5200);
});
console.log("filme gerando", M.filmes["c3-gerando"].length);
await n.pronto(900);
const PECA = `[...document.querySelectorAll('main div')].filter((e) => { const r = e.getBoundingClientRect(); return /colhido/.test(e.innerText) && r.width > 180 && r.width < 460 && r.height > 260; }).pop()`;
await tela("c3-gerado", { peca: PECA, biblioteca: RAIL("/biblioteca") });

/* ---------- biblioteca ---------- */
await clica(RAIL("/biblioteca"), 2000);
await fechaAvisos();
const BUSCA = `[...document.querySelectorAll('main input')].find(window.__h.visivel)`;
await tela("c3-biblioteca", { busca: BUSCA }, BLOCOS("main ul > li"));
await digitar("c3-busca", BUSCA, "fotos do pequi");
await n.pronto(1200);
await tela("c3-achado", { marketing: RAIL("/marketing") }, BLOCOS("main ul > li"));

/* ---------- calendário ---------- */
await clica(RAIL("/marketing"), 1800);
await clica(LINK("/marketing/calendario"), 1800);
const POST = (re) => T("main button", re);
const P1 = POST("^A colheita na cooperativa");
const P2 = POST("^Kits de Natal chegaram");
await tela("c3-calendario", { post1: P1, post2: P2 }, BLOCOS("main button.text-left, main [data-status], main ul button"));
await clica(P1, 1800);
const APROVAR = `[...document.querySelectorAll('button')].find((e) => window.__h.visivel(e) && e.innerText.trim() === 'Aprovar')`;
const DIALOGO = `[...document.querySelectorAll('[role=dialog]')].find(window.__h.visivel)`;
await tela("c3-post", { aprovar: APROVAR, painel: DIALOGO }, `[${DIALOGO}]`);
await n.clica(APROVAR);
await n.pronto(900);
const AVISO = `document.querySelector('button[aria-label="Fechar aviso"]').closest('li, [role=status], div[data-slot], div')`;
await tela("c3-post-aprovado", { aviso: AVISO });
await fechaAvisos();
await clica(`[...document.querySelectorAll('[role=dialog] button[aria-label="Fechar"]')].find(window.__h.visivel)`, 1200);
await tela("c3-calendario-2", { post2: P2 });
await clica(P2, 1800);
const OUTRA = T("button", "^Outra versão$");
const LEGENDA = `[...document.querySelectorAll('textarea')].find((t) => window.__h.visivel(t) && /Legenda/.test(t.getAttribute('aria-label') || ''))`;
const EXCLUIR = T("[role=dialog] button", "^Excluir$");
await tela("c3-post2", { outra: OUTRA, legenda: LEGENDA, excluir: EXCLUIR, painel: DIALOGO }, `[${DIALOGO}]`);
await n.clica(OUTRA);
await n.pronto(2600);
await fechaAvisos();
await tela("c3-post2-nova", { legenda: LEGENDA, excluir: EXCLUIR, painel: DIALOGO });
await clica(`[...document.querySelectorAll('[role=dialog] button[aria-label="Fechar"]')].find(window.__h.visivel)`, 1200);
await fechaAvisos();

/* ---------- de volta ao início ---------- */
await tela("c3-calendario-fim", { inicio: RAIL("/raiz-natural") });
await clica(RAIL("/raiz-natural"), 2200);
await tela("c3-inicio-fim", {}, INICIO);

n.fecha();
