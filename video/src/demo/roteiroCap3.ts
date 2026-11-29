// Capítulo 3, o dia a dia.
import { C } from "../theme";
import { ABERTURA, Linha } from "./linha";

/** O card novo no quadro do projeto, medido na captura. */
const PECA = { x: 553, y: 199, w: 338, h: 423, r: 14 };

export function montarCap3() {
  const l = new Linha();
  l.t = ABERTURA;

  /* 3-01 · o que vamos criar hoje? */
  l.tela("c3-inicio", { entrada: -4 });
  l.cursores.push({ f: 0, dur: 1, x: 1100, y: 600 });
  l.narra("3-01");
  l.camera(720, 190, 1.55, { atraso: 18, mola: 3.5 });
  l.em("vamos", 8);
  l.camera(720, 250, 1.8, { mola: 4 });
  l.move(700, 240, 22);
  l.fimDaFala(4);

  /* 3-02 · ela pede, o Hattie já sabe */
  l.narra("3-02");
  l.clica("c3-inicio", "campo", { dur: 10, salto: 0 });
  l.camera(700, 250, 1.95, { mola: 3 });
  l.digita("c3-pedido", 40);
  l.tela("c3-inicio-escrito");
  const caixaPedido = l.alvo("c3-inicio", "campo");
  const fimPecas = l.palavra("marca") + 22;
  l.inteira({ atraso: 6, mola: 6, z: 1.05 });
  (
    [
      ["cores-0", { ...l.alvo("cores-0", "amostra"), r: 14 }, "cor", "cor"],
      ["tipografia-0", { ...l.alvo("tipografia-0", "amostra"), r: 14 }, "letra", "letra"],
      ["pronta", { x: 578, y: 476, w: 284, h: 44, r: 10 }, "voz", "voz"],
    ] as const
  ).forEach(([tela, caixa, palavra, rotulo], lugar) => {
    const f = l.palavra(palavra) - 6;
    l.pecas.push({ f, ate: fimPecas, tela, caixa, rotulo, lugar, origem: { ...caixaPedido, x: caixaPedido.x + 140 * lugar, w: 300 } });
    l.sons.push({ f, arquivo: "passagem", volume: 0.16 });
    l.sons.push({ f: f + 14, arquivo: "pop", volume: 0.25 });
  });
  l.t = fimPecas - 2;
  l.foca("c3-inicio-escrito", "plimm", 1.9, { mola: 6, dx: -100 });
  l.clica("c3-inicio-escrito", "plimm", { dur: 16, plimm: true, forca: 1.9, salto: 1.6 });
  l.espera(20);

  /* 3-03 · cada lançamento vira um projeto */
  l.camera(260, 380, 1.55, { mola: 5 });
  l.clica("c3-inicio-escrito", "projetos", { dur: 18 });
  l.tela("c3-projetos", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("3-03");
  l.espera(10);
  l.camera(420, 350, 1.6, { mola: 5 });
  l.em("projeto", 18);
  l.clica("c3-projetos", "pequi", { dur: 18, forca: 1.4, salto: 1 });
  l.tela("c3-projeto", { troca: { tipo: "sobe", dur: 16 } });
  l.som("passagem", 0.16);
  l.camera(520, 450, 1.55, { mola: 4 });
  l.em("peças", 6);
  l.camera(900, 520, 1.6, { mola: 3 });
  l.move(860, 560, 24);
  l.em("arquivos", 6);
  l.camera(300, 300, 1.7, { mola: 4 });
  l.move(230, 170, 20);
  l.fimDaFala(6);

  /* 3-04 · pedir ao Hattie */
  l.camera(330, 640, 1.8, { mola: 6 });
  l.clica("c3-projeto", "pedir", { dur: 16, forca: 1.5 });
  l.tela("c3-pedir", { troca: { tipo: "some", dur: 6 }, entrada: -2, lado: "direita" });
  l.som("passagem", 0.14);
  l.camera(1150, 620, 1.85, { atraso: 2, mola: 6 });
  l.espera(8);
  l.clica("c3-pedir", "campo", { dur: 14, salto: 0 });
  l.digita("c3-peca", 34);
  l.tela("c3-pedir-escrito");
  l.clica("c3-pedir-escrito", "plimm", { dur: 12, plimm: true, forca: 1.8, salto: 1.6 });
  const gerando = l.filme("c3-gerando", 2, { tipo: "some", dur: 5 });
  l.som("passagem", 0.14);
  l.camera(780, 420, 1.35, { atraso: 6, mola: 4 });
  l.move(980, 640, 26);
  l.t += gerando - 26;
  l.tela("c3-gerado", { troca: { tipo: "some", dur: 5 } });
  l.narra("3-04");
  l.camera(722, 420, 1.7, { mola: 6 });
  l.salta("c3-gerado", PECA, 1.5, "faiscas", 0.35);
  l.faiscas.push({ f: l.t + 1, caixa: PECA, cor: "#77A00F" });
  l.sons.push({ f: l.t, arquivo: "plimm", volume: 0.4 });
  l.em("cara", 6);
  l.camera(722, 400, 1.9, { mola: 2.5 });
  l.move(910, 640, 22);
  l.fimDaFala(8);

  /* 3-05 · biblioteca */
  l.camera(330, 420, 1.5, { mola: 6 });
  l.clica("c3-gerado", "biblioteca", { dur: 18 });
  l.tela("c3-biblioteca", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("3-05");
  l.camera(780, 300, 1.4, { atraso: 10, mola: 4 });
  l.em("documentos", 8);
  l.foca("c3-biblioteca", "busca", 1.9, { mola: 6, dy: 90 });
  l.clica("c3-biblioteca", "busca", { dur: 14, salto: 0 });
  l.digita("c3-busca", 18);
  l.tela("c3-achado", { entrada: 0 });
  l.som("pop", 0.3);
  l.camera(700, 300, 1.45, { mola: 5 });
  l.em("mão", 8);
  l.camera(1040, 350, 1.6, { mola: 3 });
  l.move(1000, 420, 22);
  l.fimDaFala(6);

  /* 3-06 · calendário */
  l.camera(330, 460, 1.5, { mola: 6 });
  l.clica("c3-achado", "marketing", { dur: 18 });
  l.tela("c3-calendario", { troca: l.mergulho("c3-achado", "marketing", C.azul, 22), entrada: 0 });
  l.inteira({ mola: 10, z: 1.03 });
  l.espera(12);
  l.narra("3-06");
  l.em("monto", 6);
  l.camera(900, 520, 1.45, { mola: 4.5 });
  l.em("explico", 22);
  l.clica("c3-calendario", "post1", { dur: 18, forca: 1.5, salto: 1.8 });
  l.tela("c3-post", { troca: { tipo: "some", dur: 6 }, entrada: -2, lado: "direita" });
  l.som("passagem", 0.14);
  l.camera(1180, 540, 1.75, { mola: 6 });
  l.move(1000, 600, 24);
  l.em("aprova", 16);
  l.clica("c3-post", "aprovar", { dur: 16, forca: 1.8, salto: 1.7 });
  l.tela("c3-post-aprovado");
  l.salta("c3-post-aprovado", l.alvo("c3-post-aprovado", "aviso"), 1.2, "cling", 0.45);
  l.camera(860, 620, 1.5, { atraso: 3, mola: 6 });
  l.espera(26);
  l.tela("c3-calendario-2", { troca: { tipo: "some", dur: 7 } });
  l.camera(1100, 560, 1.7, { mola: 7 });
  l.clica("c3-calendario-2", "post2", { dur: 14, forca: 1.4, salto: 1.8 });
  l.tela("c3-post2", { troca: { tipo: "some", dur: 6 }, entrada: -2, lado: "direita" });
  l.som("passagem", 0.12);
  l.camera(1180, 580, 1.8, { mola: 6 });
  l.espera(8);
  l.clica("c3-post2", "outra", { dur: 16, forca: 1.5, salto: 1.7 });
  l.tela("c3-post2-nova", { troca: { tipo: "some", dur: 6 } });
  l.salta("c3-post2-nova", { ...l.alvo("c3-post2-nova", "legenda"), r: 14 }, 0.8, "pop", 0.3);
  l.espera(16);
  const excluir = l.centro("c3-post2-nova", "excluir");
  l.camera(1240, 680, 1.9, { mola: 6 });
  l.move(excluir.x + 18, excluir.y + 6, 18);
  l.fimDaFala(8);

  /* 3-07 · de volta ao início */
  l.tela("c3-calendario-fim", { troca: { tipo: "some", dur: 8 } });
  l.camera(240, 160, 1.6, { mola: 7 });
  l.clica("c3-calendario-fim", "inicio", { dur: 20 });
  l.tela("c3-inicio-fim", { troca: l.mergulho("c3-calendario-fim", "inicio", C.lima, 22), entrada: 0 });
  l.camera(720, 260, 1.5, { mola: 10 });
  l.espera(10);
  l.narra("3-07");
  l.move(1260, 700, 26);
  l.inteira({ mola: 2.2 });
  l.em("cresce", 8);
  l.inteira({ mola: 1.6, z: 0.78 });
  l.fimDaFala(40);

  return { linha: l, fimDasTelas: l.t };
}
