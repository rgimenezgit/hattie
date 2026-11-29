// As peças da demonstração, cada uma com sua duração.
import { criaCapitulo } from "./Capitulo";
import { criaFala } from "./Hattie";
import { montarCap1 } from "./roteiroCap1";
import { montarCap2 } from "./roteiroCap2";
import { montarCap3 } from "./roteiroCap3";

export const CAPITULO_1 = criaCapitulo(1, ["criar a marca"], montarCap1());
export const CAPITULO_2 = criaCapitulo(2, ["aprovar e chamar", "um parceiro"], montarCap2());
export const CAPITULO_3 = criaCapitulo(3, ["o dia a dia"], montarCap3());

export const ABERTURA_HATTIE = criaFala(["A1", "A2", "A3", "A4", "A5"]);
export const PONTE_1 = criaFala(["P1"]);
export const PONTE_2 = criaFala(["P2"]);
export const PONTE_3 = criaFala(["P3"]);
export const ENCERRAMENTO_HATTIE = criaFala(["F1"], 84);
