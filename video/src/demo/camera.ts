// A câmera segue os alvos como uma mola sem rebote: a velocidade nunca salta,
// mesmo quando um movimento começa antes de o outro terminar.
import { random } from "remotion";
import { Chave, Clique, CAMERA_INTEIRA } from "./linha";

export type Estado = { x: number; y: number; z: number; vx: number; vy: number };

const PASSO = 1 / 240; // segundos
const AMOSTRAS = 2; // amostras por quadro de 30 (o vídeo sai a 60)

export const trilhaCamera = (chaves: Chave[], total: number) => {
  const ordem = [...chaves].sort((a, b) => a.f - b.f);
  const tabela: Estado[] = [];
  // alvo suavizado e mola: o arranque também fica macio
  const alvo = { x: CAMERA_INTEIRA.x, y: CAMERA_INTEIRA.y, z: Math.log(CAMERA_INTEIRA.z) };
  const pos = { ...alvo };
  const vel = { x: 0, y: 0, z: 0 };
  let i = 0;
  let tempo = 0;
  for (let n = 0; n <= total * AMOSTRAS + 2; n++) {
    const ate = n / (30 * AMOSTRAS);
    while (tempo < ate) {
      while (i + 1 < ordem.length && ordem[i + 1].f / 30 <= tempo) i++;
      const c = ordem[i];
      const w = c.mola;
      const destino = { x: c.x, y: c.y, z: Math.log(c.z) };
      const k = 1 - Math.exp(-PASSO * w * 2);
      for (const eixo of ["x", "y", "z"] as const) {
        alvo[eixo] += (destino[eixo] - alvo[eixo]) * k;
        vel[eixo] += (w * w * (alvo[eixo] - pos[eixo]) - 2 * w * vel[eixo]) * PASSO;
        pos[eixo] += vel[eixo] * PASSO;
      }
      tempo += PASSO;
    }
    tabela.push({ x: pos.x, y: pos.y, z: Math.exp(pos.z), vx: vel.x, vy: vel.y });
  }
  return (f: number): Estado => tabela[Math.max(0, Math.min(tabela.length - 1, Math.round(f * AMOSTRAS)))];
};

/** Impulso de um clique: sobe em um instante e volta devagar. */
export const soco = (quadros: number) => {
  if (quadros <= 0) return 0;
  const u = quadros / 4.5;
  return u * Math.exp(1 - u);
};

/** Soma à câmera o soco dos cliques e um flutuar discreto, para nada parar de vez. */
export const comVida = (cam: Estado, cliques: Clique[], f: number) => {
  let { x, y, z } = cam;
  for (const c of cliques) {
    const s = soco(f - c.f) * c.forca;
    if (s < 0.002) continue;
    z *= 1 + 0.06 * s;
    x += (c.x - x) * 0.1 * s;
    y += (c.y - y) * 0.1 * s;
  }
  const t = f / 30;
  const fase = random("camera") * 6;
  z *= 1 + 0.008 * Math.sin(t * 0.9 + fase);
  x += 3.5 * Math.sin(t * 0.63 + fase);
  y += 2.5 * Math.sin(t * 0.81);
  return { ...cam, x, y, z };
};
