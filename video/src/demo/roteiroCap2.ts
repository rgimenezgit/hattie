// Capítulo 2, aprovar e chamar um parceiro.
import { C } from "../theme";
import { ABERTURA, Linha } from "./linha";

export function montarCap2() {
  const l = new Linha();
  l.t = ABERTURA;

  /* 2-01 · o cérebro da marca */
  l.tela("c2-cerebro", { entrada: -4 });
  l.cursores.push({ f: 0, dur: 1, x: 1000, y: 640 });
  l.narra("2-01");
  l.camera(886, 260, 1.4, { atraso: 26, mola: 3.5 });
  l.em("Tudo", 6);
  l.camera(886, 380, 1.55, { mola: 3 });
  l.move(940, 470, 26);
  l.em("esperando", 6);
  l.camera(1090, 200, 1.9, { mola: 4.5 });
  l.salta("c2-cerebro", l.camada("c2-cerebro", "Bia,"), 0.7, "pop", 0.2);
  l.em("ok", 14);
  l.foca("c2-cerebro", "revisar", 2.1, { dx: -90, dy: 20 });
  l.clica("c2-cerebro", "revisar", { dur: 20, forca: 1.6, salto: 1.6 });
  l.fimDaFala(2);

  /* 2-02 · o porquê */
  l.tela("c2-briefing", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("2-02");
  l.espera(14);
  l.camera(886, 290, 1.5, { mola: 4.5 });
  l.em("porquê", 26);
  l.foca("c2-briefing", "porque", 2.1, { mola: 5.5, dx: -120, dy: 40 });
  l.clica("c2-briefing", "porque", { dur: 22, forca: 1.4, salto: 1.8 });
  l.tela("c2-porque", { troca: { tipo: "some", dur: 7 }, entrada: 0 });
  l.som("pop", 0.25);
  l.foca("c2-porque", "modal", 1.95, { mola: 6 });
  l.move(920, 520, 24);
  l.fimDaFala(4);

  /* 2-03 · cling */
  l.tela("c2-briefing", { troca: { tipo: "some", dur: 7 } });
  l.camera(720, 450, 1.55, { mola: 7 });
  l.narra("2-03");
  l.clica("c2-briefing", "aprovar", { dur: 16, forca: 1.7, salto: 1.7 });
  l.tela("c2-aprovado");
  l.salta("c2-aprovado", l.alvo("c2-aprovado", "aviso"), 1.3, "cling", 0.5);
  l.faiscas.push({ f: l.t, caixa: l.alvo("c2-briefing", "aprovar"), cor: "#77A00F" });
  l.camera(742, 640, 1.65, { atraso: 6, mola: 5 });
  l.em("guardado", 4);
  // o selo de aprovada no topo e a marca no sumário
  l.camera(1120, 170, 1.75, { mola: 5 });
  l.fimDaFala(8);
  l.camera(480, 260, 1.7, { mola: 6 });
  l.clica("c2-aprovado", "proxima", { dur: 18 });

  /* 2-04 · editar com o Hattie */
  l.tela("c2-objetivos", { troca: l.empurra(), entrada: -3 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("2-04");
  l.espera(8);
  l.foca("c2-objetivos", "editar", 1.8, { mola: 5, dx: 90 });
  l.clica("c2-objetivos", "editar", { dur: 18, forca: 1.3 });
  l.tela("c2-editar", { troca: { tipo: "some", dur: 6 }, entrada: -2, lado: "direita" });
  l.som("passagem", 0.16);
  l.camera(1150, 520, 1.85, { atraso: 4, mola: 6 });
  l.em("Mais", 18);
  l.clica("c2-editar", "curto", { dur: 18, forca: 1.4, salto: 1.6 });
  l.tela("c2-curto");
  l.salta("c2-curto", { x: 1262, y: 602, w: 149, h: 40, r: 20 }, 1, "pop", 0.25);
  l.em("jeito", 0);
  l.camera(1000, 520, 1.45, { mola: 4 });
  l.fimDaFala(4);
  l.tela("c2-objetivos-fim", { troca: { tipo: "some", dur: 8 } });
  l.inteira({ mola: 7, z: 1.1 });
  l.clica("c2-objetivos-fim", "aprovar", { dur: 22, forca: 1.6, salto: 1.7 });
  l.tela("c2-aprovado2");
  l.salta("c2-aprovado2", l.alvo("c2-aprovado2", "aviso"), 1.3, "cling", 0.45);
  l.camera(600, 620, 1.6, { atraso: 2, mola: 5 });
  l.espera(30);

  /* 2-05 · o logo pede um olhar humano */
  l.tela("c2-objetivos-ok");
  l.narra("2-05");
  l.camera(300, 640, 1.85, { mola: 5.5 });
  l.clica("c2-objetivos-ok", "logo", { dur: 18, forca: 1.4 });
  l.tela("c2-logo", { troca: l.empurra(), entrada: -3 });
  l.camera(886, 300, 1.35, { mola: 5 });
  l.em("humano", 14);
  const rolagem = l.filme("c2-rola-logo", 1.15, { tipo: "corte" });
  l.camera(720, 430, 1.15, { mola: 6 });
  l.som("passagem", 0.14);
  l.espera(rolagem);
  l.tela("c2-logo-fim");
  l.em("parceiro", 6);
  l.foca("c2-logo-fim", "parceiro", 2.1, { mola: 6, dx: -40, dy: -50 });
  l.clica("c2-logo-fim", "parceiro", { dur: 18, forca: 2, salto: 1.8 });
  l.tela("c2-parceiros", { troca: l.mergulho("c2-logo-fim", "parceiro", C.rosa, 22), entrada: 0 });
  l.inteira({ mola: 10, z: 1.04 });
  l.em("já", 4);
  l.camera(886, 300, 1.65, { mola: 5 });
  l.salta("c2-parceiros", l.alvo("c2-parceiros", "pedido"), 0.6, "pop", 0.2);
  l.move(1180, 300, 22);
  l.fimDaFala(6);

  /* 2-06 · quem combina, trabalho, preço e prazo */
  l.narra("2-06");
  l.camera(720, 450, 1.15, { mola: 6 });
  const desce = l.filme("c2-rola-indicados", 1.1, { tipo: "corte" });
  l.som("passagem", 0.14);
  l.espera(desce);
  l.tela("c2-indicados");
  l.camera(886, 410, 1.4, { mola: 5 });
  ["BL", "Quinta", "AL"].forEach((comeco, i) => {
    const caixa = l.camada("c2-indicados", comeco);
    l.saltos.push({ f: l.t + i * 5, tela: "c2-indicados", caixa: { ...caixa, r: 24 }, altura: 0.8 });
    l.sons.push({ f: l.t + i * 5, arquivo: "pop", volume: 0.16 });
  });
  l.em("Ela", 22);
  l.foca("c2-indicados", "card", 1.75, { mola: 5.5, dx: 40, dy: 40 });
  l.clica("c2-indicados", "caio", { dur: 20, forca: 1.5 });
  l.tela("c2-perfil", { troca: l.empurra(), entrada: -3 });
  l.camera(886, 300, 1.25, { mola: 5 });
  l.em("preço", 10);
  l.foca("c2-perfil", "preco", 1.6, { mola: 5.5 });
  l.saltos.push({ f: l.t + 4, tela: "c2-perfil", caixa: l.alvo("c2-perfil", "preco"), altura: 0.6 });
  l.move(640, 560, 20);
  l.em("prazo", 6);
  l.camera(1160, 530, 1.9, { mola: 5.5 });
  l.move(1300, 520, 16);
  l.fimDaFala(4);

  /* 2-07 · o pedido e a proposta */
  l.clica("c2-perfil", "contratar", { dur: 18, forca: 1.7 });
  l.tela("c2-pedido", { troca: { tipo: "some", dur: 7 }, entrada: 0 });
  l.som("pop", 0.25);
  l.camera(720, 420, 1.45, { mola: 6 });
  l.espera(12);
  l.clica("c2-pedido", "servico", { dur: 14, forca: 1.2, salto: 1.7 });
  l.tela("c2-pedido-servico");
  l.camera(720, 500, 1.85, { mola: 5.5 });
  l.clica("c2-pedido-servico", "mensagem", { dur: 12, salto: 0 });
  l.digita("c2-msg", 44);
  l.tela("c2-pedido-escrito");
  l.camera(800, 640, 1.7, { mola: 6 });
  l.clica("c2-pedido-escrito", "enviar", { dur: 16, plimm: true, forca: 1.9, salto: 1.6 });
  l.tela("c2-enviado", { troca: l.mergulho("c2-pedido-escrito", "enviar", C.lima, 22) });
  l.som("passagem", 0.16);
  l.inteira({ mola: 10 });
  l.espera(14);
  l.narra("2-07");
  l.camera(940, 330, 1.45, { mola: 5 });
  l.em("conversa", 4);
  l.tela("c2-proposta", { entrada: 0 });
  l.som("pop", 0.35);
  l.camera(880, 520, 1.85, { mola: 5.5 });
  l.em("Bia", 4);
  l.em("aprova", 10);
  l.clica("c2-proposta", "aceitar", { dur: 18, forca: 2, salto: 1.7 });
  l.tela("c2-aprovada");
  l.faiscas.push({ f: l.t, caixa: l.alvo("c2-proposta", "aceitar"), cor: "#77A00F" });
  l.salta("c2-aprovada", l.alvo("c2-aprovada", "proposta"), 0.9, "cling", 0.5);
  l.camera(860, 520, 1.5, { atraso: 4, mola: 4 });
  l.fimDaFala(10);

  /* 2-08 · o quadro */
  l.tela("c2-aprovada-limpa", { troca: { tipo: "some", dur: 8 } });
  l.foca("c2-aprovada-limpa", "quadro", 1.9, { mola: 6, dx: 150, dy: 60 });
  l.clica("c2-aprovada-limpa", "quadro", { dur: 18 });
  l.tela("c2-quadro", { troca: l.empurra(), entrada: -2 });
  l.inteira({ mola: 9, z: 1.04 });
  l.narra("2-08");
  l.espera(24);
  l.camera(886, 330, 1.45, { mola: 3.5 });
  l.em("quadro", 0);
  const card = l.camada("c2-quadro", "Logo completo");
  l.camera(card.x + card.w / 2 + 40, card.y + card.h / 2 + 40, 2, { mola: 4.5 });
  l.salta("c2-quadro", { ...card, r: 20 }, 1.4, "pop", 0.25);
  l.move(card.x + card.w - 20, card.y + card.h + 20, 18);
  l.em("entrega", 8);
  l.inteira({ mola: 3.5 });
  l.fimDaFala(22);

  return { linha: l, fimDasTelas: l.t };
}
