// Capítulo 1, criar a marca: o que a Bia faz em cada fala do Hattie.
import { C } from "../theme";
import { ABERTURA, Linha, TELAS } from "./linha";

export function montarCap1() {
  const l = new Linha();
  l.t = ABERTURA;

  /* 1-01 · criar conta */
  l.tela("conta", { entrada: -4 });
  l.cursores.push({ f: 0, dur: 1, x: 1040, y: 640 });
  l.narra("1-01");
  l.foca("conta", "email", 1.85, { atraso: 26, mola: 5 });
  l.em("Nome", 22);
  l.clica("conta", "nome", { dur: 18 });
  l.digita("conta-nome", 9);
  l.em("e-mail", 15);
  l.clica("conta", "email", { dur: 11 });
  l.digita("conta-email", 23);
  l.foca("conta", "senha", 2.05, { mola: 5 });
  l.em("senha", 8);
  l.clica("conta", "senha", { dur: 9 });
  l.digita("conta-senha", 13);
  l.tela("conta-cheia");
  l.em("dentro", 18);
  l.foca("conta-cheia", "criar", 2.15);
  l.clica("conta-cheia", "criar", { dur: 18, forca: 1.6 });
  l.espera(2);

  /* 1-02 · a ideia */
  l.tela("comecar", { troca: l.mergulho("conta-cheia", "criar", C.lilas), entrada: 0 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("1-02");
  l.em("ideia", 4);
  l.camera(650, 440, 1.85, { mola: 4.5 });
  l.espera(6);
  l.clica("comecar", "campo", { dur: 18, salto: 0 });
  l.camera(800, 450, 1.95, { atraso: 34, mola: 2.2 });
  l.digita("briefing", 84);
  l.tela("briefing-cheio");
  l.fimDaFala(4);

  /* 1-03 · anexos e link */
  l.narra("1-03");
  l.camera(720, 450, 1.5, { mola: 6 });
  l.clica("briefing-cheio", "anexar", { dur: 18, salto: 1.4 });
  const chips = TELAS.anexos.camadas!;
  l.em("fotos", 10);
  l.tela("anexos-placa");
  const voos = [
    { arquivo: "oleo-de-pequi.jpg", f: l.t, de: { x: 430, y: 300, w: 170, giro: -11 } },
    { arquivo: "colheita-pequi.jpg", f: l.t + 8, de: { x: 720, y: 250, w: 190, giro: 6 } },
    { arquivo: "catalogo-raiz-natural.pdf", f: l.palavra("documentos") - 6, de: { x: 1015, y: 305, w: 165, giro: 12 } },
  ];
  const pousaTudo = voos[2].f + 34;
  voos.forEach((v, i) => {
    l.voos.push({ ...v, dur: 32, ate: chips[i] });
    l.sons.push({ f: v.f, arquivo: "passagem", volume: 0.12 });
    l.sons.push({ f: v.f + 30, arquivo: "pop", volume: 0.3 });
    // o chip fica na tela desde que o arquivo pousa
    l.saltos.push({ f: v.f + 31, tela: "anexos", caixa: chips[i], altura: 1.2, ate: pousaTudo + 1 });
  });
  l.move(620, 600, 22);
  l.t = Math.max(l.t, pousaTudo);
  l.tela("anexos");
  l.em("links", 4);
  l.camera(640, 445, 2.05, { atraso: -6 });
  l.digita("link", 27);
  l.tela("pronto-para-enviar");
  l.em("Quanto", 0);
  l.camera(760, 465, 1.6, { mola: 4 });
  l.em("feitiço", 34);
  l.foca("pronto-para-enviar", "plimm", 2.1, { mola: 6 });
  l.clica("pronto-para-enviar", "plimm", { dur: 30, plimm: true, forca: 1.9, salto: 1.5 });
  l.fimDaFala(4);

  /* 1-04 · a conversa */
  l.chat("chat-1", l.mergulho("pronto-para-enviar", "plimm", C.lima, 26));
  l.inteira({ mola: 10 });
  l.narra("1-04");
  l.em("pergunto", 0);
  l.camera(754, 350, 1.55, { atraso: 10, mola: 4.5 });
  l.move(980, 520, 26);
  l.em("plano", 12);
  l.camera(1210, 330, 1.95, { mola: 6 });
  l.move(1215, 290, 22);
  l.em("mostra", 0);
  l.move(1215, 455, 20);
  l.camera(760, 620, 1.75, { mola: 6 });
  l.espera(6);
  l.clica("chat-1", "campo", { dur: 18, salto: 0 });
  l.digita("resposta", 46);
  l.tela("chat-1-escrito");
  l.espera(4);
  l.chat("chat-2");
  l.som("pop", 0.25, 6);
  l.camera(754, 500, 1.6, { mola: 5 });
  l.espera(26);
  l.foca("chat-2", "sugestao", 1.9, { dx: 120 });
  l.clica("chat-2", "sugestao", { dur: 16 });
  l.chat("chat-3");
  l.som("pop", 0.25, 6);
  l.camera(754, 500, 1.6, { mola: 5 });
  l.fimDaFala(6);

  /* 1-05 · pular */
  l.narra("1-05");
  l.camera(660, 580, 1.85, { atraso: 6 });
  l.em("Pode", 12);
  l.clica("chat-3", "pular", { dur: 18, forca: 1.3 });
  l.chat("chat-4");
  l.som("pop", 0.25, 6);
  l.espera(18);
  l.clica("chat-4", "pular", { dur: 9, forca: 1.3 });
  l.chat("chat-5");
  l.som("pop", 0.25, 6);
  l.camera(1210, 350, 1.9, { atraso: 6, mola: 5.5 });
  l.fimDaFala(8);

  /* 1-06 · criar minha marca */
  l.narra("1-06");
  l.foca("chat-5", "criar", 2.15, { mola: 4.5, dx: -60, dy: -20 });
  l.em("mandar", 10);
  l.clica("chat-5", "criar", { dur: 22, forca: 2, salto: 1.6 });
  l.fimDaFala(0);

  /* 1-07 · o Hattie criando (filme da própria tela) */
  const filmeCriando = l.filme("criando", 1.12, l.mergulho("chat-5", "criar", C.violeta, 26));
  l.inteira({ mola: 10 });
  l.narra("1-07");
  l.move(1290, 720, 24);
  l.camera(720, 330, 1.35, { atraso: 0, mola: 2 });
  l.em("pesquiso", 14);
  l.camera(720, 455, 1.75, { mola: 1.8 });
  l.em("monto", 6);
  l.camera(720, 480, 1.95, { mola: 2 });
  l.t = Math.max(l.t, ABERTURA, l.palavra("estratégia") + 22, l.falas[l.falas.length - 1].f + filmeCriando - 10);
  l.fimDaFala(0);

  /* 1-08 · diferenciais e personalidade */
  l.tela("diferenciais-0", { troca: { tipo: "sobe", dur: 18 }, entrada: 10 });
  l.som("passagem", 0.16);
  l.inteira({ mola: 8, z: 1.03 });
  l.narra("1-08");
  l.espera(30);
  const cards = (passo: string, seguir: [number, number][]) => {
    ([0, 1, 2] as const).forEach((i) => {
      l.camera(seguir[i][0], seguir[i][1], 1.6, { mola: 5 });
      l.clica(`${passo}-${i}`, `card${i}`, { dur: i ? 11 : 16 });
      l.seleciona(`${passo}-${i + 1}`, `card${i}`);
      l.espera(4);
    });
  };
  cards("diferenciais", [[520, 380], [700, 380], [920, 450]]);
  l.espera(4);
  l.tela("diferenciais-fim");
  l.foca("diferenciais-fim", "continuar", 2, { dx: -80, dy: -40 });
  l.clica("diferenciais-fim", "continuar", { dur: 15 });
  l.em("jeito", 10);
  l.tela("personalidade-0", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9, z: 1.06 });
  l.espera(22);
  cards("personalidade", [[480, 400], [720, 400], [940, 400]]);
  l.espera(4);
  l.tela("personalidade-fim");
  l.foca("personalidade-fim", "continuar", 2, { dx: -80, dy: -40 });
  l.clica("personalidade-fim", "continuar", { dur: 18 });
  l.fimDaFala(0);

  /* 1-09 · nome */
  l.tela("nome-0", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9 });
  l.narra("1-09");
  l.foca("nome-0", "aposta", 1.55, { atraso: 18, mola: 5, dx: 60 });
  l.move(330, 420, 30);
  l.em("aposta", 10);
  l.saltos.push({ f: l.t + 8, tela: "nome-0", caixa: l.alvo("nome-0", "aposta"), altura: 0.9 });
  l.em("motivo", 6);
  l.camera(500, 610, 1.85, { mola: 5 });
  l.move(430, 650, 16);
  l.fimDaFala(0);
  l.tela("nome-fim");
  l.foca("nome-fim", "continuar", 1.9, { dx: -80, dy: -40, atraso: 0 });
  l.clica("nome-fim", "continuar", { dur: 18 });

  /* 1-10 · cores, letras e logo saem da tela como peças */
  l.tela("cores-0", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9 });
  l.espera(14);
  l.narra("1-10");
  const fimPecas = l.palavra("escolheu") + 20;
  (
    [
      ["cores-0", "Cores", "cores"],
      ["tipografia-0", "letras", "letras"],
      ["logo-0", "logo", "logo"],
    ] as const
  ).forEach(([tela, palavra, rotulo], lugar) => {
    const f = l.palavra(palavra) - 4;
    l.t = Math.max(l.t, f);
    if (lugar) l.tela(tela);
    l.pecas.push({ f, ate: fimPecas, tela, caixa: { ...l.alvo(tela, "amostra"), r: 14 }, rotulo, lugar });
    l.sons.push({ f, arquivo: "passagem", volume: 0.18 });
    l.sons.push({ f: f + 14, arquivo: "pop", volume: 0.25 });
  });
  l.t = fimPecas - 20;
  l.tela("logo-fim");
  l.foca("logo-fim", "continuar", 2, { dx: -110, dy: -50, atraso: 4, mola: 6 });
  l.cursores.push({ f: l.t - 6, dur: 1, x: 900, y: 620 });
  l.t = fimPecas - 4;
  l.clica("logo-fim", "continuar", { dur: 22, plimm: true, forca: 2, salto: 1.6 });
  l.fimDaFala(0);
  l.espera(6);

  /* 1-11 · olha como ficou */
  const inicio = l.t + 12;
  l.t = inicio;
  l.narra("1-11");
  l.som("faiscas", 0.35);
  l.pagina = { inicio, deita: l.palavra("ideia") - 8, fim: l.palavra("cara") + 66 };
  l.som("passagem", 0.2, l.pagina.deita - inicio);
  l.t = l.pagina.fim;

  return { linha: l, fimDasTelas: l.t };
}
