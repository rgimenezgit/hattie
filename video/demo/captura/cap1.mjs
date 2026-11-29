// Capítulo 1: criar a marca. Precisa do protótipo rodando na porta 3100
// (configuração hattie-app-producao). Rodar dentro de video/demo/captura:
//   node cap1.mjs
import path from "node:path";
import { abrir, ALTURA, dorme, LARGURA } from "./navegador.mjs";

const BASE = "http://localhost:3100";
const SAIDA = path.resolve("../../public/demo/cap1");
const ANEXOS = ["oleo-de-pequi.jpg", "colheita-pequi.jpg", "catalogo-raiz-natural.pdf"];

const n = await abrir(SAIDA);
const M = n.manifesto;
M.digitacoes = {};
M.filmes = {};

const T = (sel, re) => `window.__h.texto(${JSON.stringify(sel)}, ${JSON.stringify(re)})`;
const campo = (re) => `window.__h.campo(${JSON.stringify(re)})`;
const TEXTAREA = `[...document.querySelectorAll('textarea')].find(window.__h.visivel)`;

/** Foto parada com a posição dos alvos e, se pedido, as camadas que se movem. */
async function tela(nome, alvos = {}, camadas = null) {
  await n.soltaMouse();
  await dorme(220);
  const pos = {};
  for (const [chave, expr] of Object.entries(alvos)) pos[chave] = await n.caixa(expr);
  await n.foto(nome, { alvos: pos });
  if (camadas) M.telas[nome].camadas = await n.camadas(nome, camadas);
  console.log("tela", nome, Object.keys(pos).join(" "), camadas ? `camadas:${M.telas[nome].camadas.length}` : "");
}
const TODOS = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})]`;

/** Na conversa: balões, sugestões e, na primeira vez, as duas colunas laterais. */
const CONVERSA = `[
  ...[...document.querySelectorAll('[role=log] > div > *')].flatMap((e) =>
    e.getAttribute('role') === 'group' ? [...e.querySelectorAll('button')] : e.tagName === 'DIV' ? [...e.children] : [e]),
]`;
const COLUNAS = TODOS("main aside");
const LOG = `document.querySelector('[role=log]')`;
/** Os pontos do plano, para o vídeo destacar o que mudou. */
async function plano(nome) {
  M.telas[nome].plano = await n.avalia(`[...[...document.querySelectorAll('main aside')].pop().querySelectorAll('li')]
    .map((e) => ({ ...window.__h.caixa(e), id: e.innerText.replace(/\\s+/g, ' ').trim() }))`);
}
async function conversa(nome, alvos, colunas = false) {
  await tela(nome, { ...alvos, log: LOG }, colunas ? `[...${COLUNAS}, ...${CONVERSA}]` : CONVERSA);
  await plano(nome);
}

async function digitar(nome, expr, texto, passo) {
  await n.clica(expr);
  M.digitacoes[nome] = await n.digita(nome, texto, passo);
}

const log = () => n.avalia(`document.querySelector('[role=log]')?.innerText ?? ''`);
/** Espera a resposta do Hattie terminar de aparecer na conversa. */
async function esperaConversa(antes) {
  let ultimo = "";
  let paradas = 0;
  for (let i = 0; i < 80; i++) {
    await dorme(300);
    const agora = await log();
    if (agora !== antes && agora === ultimo) paradas++;
    else paradas = 0;
    ultimo = agora;
    if (paradas >= 4) return;
  }
}

/* ---------- criar conta ---------- */
await n.ir(`${BASE}/criar-conta`);
const BOTAO_CONTA = T("button", "^Criar conta$");
await tela(
  "conta",
  { nome: campo("^Nome"), email: campo("^E-mail"), senha: campo("^Senha"), criar: BOTAO_CONTA },
  TODOS("main > div > a, main > div > div > *, aside"),
);
await digitar("conta-nome", campo("^Nome"), "Bia", 1);
await digitar("conta-email", campo("^E-mail"), "bia@raiznatural.com.br", 1);
await digitar("conta-senha", campo("^Senha"), "pequi2026", 1);
await tela("conta-cheia", { criar: BOTAO_CONTA });
await n.clica(BOTAO_CONTA);

/* ---------- primeiro acesso ---------- */
await n.espera(`location.pathname === '/comecar' && ${TEXTAREA}`);
await n.pronto(900);
const CLIPE = T("button", "^Anexar materiais$");
const PLIMM = T("button[type=submit]", "plimm");
await tela(
  "comecar",
  { campo: TEXTAREA, anexar: CLIPE, plimm: PLIMM, caixa: `${TEXTAREA}.closest('form')` },
  TODOS("main > div:nth-of-type(1) > img, main h1, main h1 + p, main > div:nth-of-type(2), main > div:nth-of-type(3), main > section"),
);
await digitar(
  "briefing",
  TEXTAREA,
  "Faço cosméticos naturais em Ribeirão Preto, com ingredientes do cerrado, e vendo pelo Instagram e WhatsApp.",
  1,
);
await tela("briefing-cheio", { anexar: CLIPE, plimm: PLIMM });
// anexos criados dentro da página: a tela mostra só os nomes
await n.avalia(`(() => {
  const campo = ${TEXTAREA}.closest('form').querySelector('input[type=file]');
  const dt = new DataTransfer();
  for (const nome of ${JSON.stringify(ANEXOS)}) dt.items.add(new File(['x'], nome));
  campo.files = dt.files;
  // Contorno só da captura: o Composer limpa o campo antes de ler os arquivos
  // quando há texto digitado, e os anexos somem (defeito a corrigir no app).
  const arquivos = campo.files;
  Object.defineProperty(campo, 'value', { configurable: true, get: () => '', set: () => {} });
  Object.defineProperty(campo, 'files', { configurable: true, get: () => arquivos });
  campo.dispatchEvent(new Event('change', { bubbles: true }));
})()`);
await n.espera(`${TEXTAREA}.closest('form').querySelector('ul[aria-label="Materiais anexados"]')`);
await tela("anexos", { anexar: CLIPE, plimm: PLIMM }, TODOS('ul[aria-label="Materiais anexados"] li'));
await n.clica(TEXTAREA);
await n.avalia(`(() => { const t = ${TEXTAREA}; t.setSelectionRange(t.value.length, t.value.length); })()`);
M.digitacoes.link = await n.digita("link", " instagram.com/raiznatural", 1);
await tela("pronto-para-enviar", { plimm: PLIMM, caixa: `${TEXTAREA}.closest('form')` });
await n.clica(PLIMM);

/* ---------- conversa ---------- */
await n.espera(`location.pathname.includes('/hattie/criacao') && /Pra começar/.test(document.body.innerText)`);
await n.pronto(1800);
const PULAR = T("button", "^Pular, você decide$");
const CRIAR = T("button", "^Criar minha marca$");
await conversa("chat-1", { campo: TEXTAREA, pular: PULAR, criar: CRIAR }, true);
let antes = await log();
await digitar("resposta", TEXTAREA, "Hidratantes e óleos corporais. O óleo de pequi é o que mais sai.", 1);
await tela("chat-1-escrito", { campo: TEXTAREA });
await n.enter();
await esperaConversa(antes);
const SUGESTAO = T("button", "^Entrar em lojas da região$");
await conversa("chat-2", { sugestao: SUGESTAO, pular: PULAR, criar: CRIAR });
antes = await log();
await n.clica(SUGESTAO);
await esperaConversa(antes);
await conversa("chat-3", { pular: PULAR, criar: CRIAR });
antes = await log();
await n.clica(PULAR);
await esperaConversa(antes);
await conversa("chat-4", { pular: PULAR, criar: CRIAR });
antes = await log();
await n.clica(PULAR);
await esperaConversa(antes);
await conversa("chat-5", { pular: PULAR, criar: CRIAR });

/* ---------- o Hattie criando ---------- */
M.filmes.criando = await n.filma("criando", async () => {
  await n.clica(CRIAR);
  await n.soltaMouse();
  await n.espera(`location.pathname.endsWith('/escolhas')`, 30000);
});
console.log("filme criando", M.filmes.criando.length);
await n.pronto(1500);

/* ---------- escolhas ---------- */
const CONTINUAR = T("button", "^Continuar$");
/** Os primeiros cards ainda não marcados, dando preferência às sugestões do Hattie. */
async function marcaveis(quantos) {
  return n.avalia(`(() => {
    const todos = [...document.querySelectorAll('label')].filter((l) => l.querySelector('input[type=checkbox]') && window.__h.visivel(l));
    const sug = todos.filter((l) => /sugestão/i.test(l.textContent));
    const lista = [...sug, ...todos.filter((l) => !sug.includes(l))].slice(0, ${quantos});
    return lista.map((l) => l.querySelector('input').closest('label') && [...document.querySelectorAll('label')].indexOf(l));
  })()`);
}
const LABEL = (i) => `document.querySelectorAll('label')[${i}]`;

const ESCOLHA = `[...document.querySelectorAll('main > header h1, main > header p, main > form, footer'),
  ...[...document.querySelectorAll('label')].filter((l) => l.querySelector('input[type=checkbox], input[type=radio]'))]`;

async function passoMarcar(prefixo, quantos) {
  const ids = await marcaveis(quantos);
  await tela(`${prefixo}-0`, Object.fromEntries(ids.map((id, k) => [`card${k}`, LABEL(id)])), ESCOLHA);
  for (let k = 0; k < ids.length; k++) {
    await n.clica(LABEL(ids[k]));
    await dorme(350);
    await tela(`${prefixo}-${k + 1}`, Object.fromEntries(ids.map((id, j) => [`card${j}`, LABEL(id)])));
  }
  await n.mostra(CONTINUAR);
  await tela(`${prefixo}-fim`, { continuar: CONTINUAR });
  await n.clica(CONTINUAR);
  await n.pronto(900);
}

await passoMarcar("diferenciais", 3);
await passoMarcar("personalidade", 3);

/** Passos de escolha única: a aposta do Hattie já vem marcada. */
const APOSTA = `[...document.querySelectorAll('label')].find((l) => l.querySelector('input[type=radio]:checked') && window.__h.visivel(l))`;
/** O desenho no alto do card da aposta: cores, letras ou logo. */
const AMOSTRA = `[...(${APOSTA}).querySelectorAll(':scope > *')].find((e) => e.getBoundingClientRect().height > 90)`;
async function passoOpcao(prefixo, botao = CONTINUAR, segue = true) {
  await n.avalia("window.scrollTo(0, 0)");
  await tela(`${prefixo}-0`, { aposta: APOSTA, amostra: AMOSTRA }, ESCOLHA);
  await n.mostra(botao);
  await tela(`${prefixo}-fim`, { continuar: botao });
  if (!segue) return;
  await n.clica(botao);
  await n.pronto(900);
}

await passoOpcao("nome");
await passoOpcao("cores");
await passoOpcao("tipografia");

const MONTAR = T("button", "montar minha marca");
await passoOpcao("logo", MONTAR, false);

/* ---------- olha como ficou ---------- */
M.filmes.montar = await n.filma("montar", async () => {
  await n.clica(MONTAR);
  await n.soltaMouse();
  await n.espera(`location.pathname.endsWith('/pronta')`, 20000);
  await dorme(900);
});
await n.pronto(2000);
// rola a página inteira uma vez para as imagens carregarem
const alto = await n.avalia("document.scrollingElement.scrollHeight");
for (let y = 0; y < alto; y += 500) {
  await n.avalia(`window.scrollTo(0, ${y})`);
  await dorme(200);
}
await n.avalia("window.scrollTo(0, 0)");
await n.pronto(1200);
await tela("pronta");
M.telas.pronta.camadas = await n.avalia(`[...document.querySelectorAll('main > header > *, main > section, main > section figure')]
  .filter(window.__h.visivel).map((e) => ({ ...window.__h.caixa(e), id: e.tagName + ' ' + (e.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 40) }))`);
if (alto > ALTURA + 10) {
  const { data } = await n.envia("Page.captureScreenshot", {
    format: "jpeg",
    quality: 92,
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: LARGURA, height: Math.min(alto, 4200), scale: 1 },
  });
  const fs = await import("node:fs");
  fs.writeFileSync(path.join(SAIDA, "pronta-inteira.jpg"), Buffer.from(data, "base64"));
}
M.alturaPronta = Math.min(alto, 4200);
console.log("altura pronta", alto);

n.fecha();
