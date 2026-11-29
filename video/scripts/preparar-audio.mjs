// Prepara os efeitos gerados por IA: corta o silêncio do começo (para o som cair
// no quadro certo), limita a duração, faz as bordas suaves e iguala o volume.
// Usa o afconvert do macOS. Rodar dentro de video/: node scripts/preparar-audio.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const R = 44100;
const ORIGEM = "audio-original";
const DESTINO = "public/audio/sfx";

/** nome -> duração máxima em segundos, contada a partir do ataque */
const EFEITOS = {
  cortina: 0.85,
  obturador: 0.24,
  pop: 0.16,
  passagem: 0.55,
  "passagem-grave": 1.3,
  tcharam: 1.8,
  cling: 0.75,
  tique: 0.09,
  tecla: 0.12,
  clique: 0.2,
  plimm: 1.45,
  faiscas: 1.4,
};

fs.mkdirSync(DESTINO, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hattie-audio-"));

for (const [nome, maximo] of Object.entries(EFEITOS)) {
  const wav = path.join(tmp, `${nome}.wav`);
  execFileSync("afconvert", ["-f", "WAVE", "-d", `LEI16@${R}`, "-c", "2", `${ORIGEM}/${nome}.mp3`, wav]);
  const b = fs.readFileSync(wav);
  let o = 12;
  while (b.toString("ascii", o, o + 4) !== "data") o += 8 + b.readUInt32LE(o + 4);
  const total = b.readUInt32LE(o + 4) / 4;
  const amostra = (i, c) => b.readInt16LE(o + 8 + i * 4 + c * 2) / 32768;

  let pico = 0;
  for (let i = 0; i < total; i++) pico = Math.max(pico, Math.abs(amostra(i, 0)), Math.abs(amostra(i, 1)));
  let inicio = 0;
  while (inicio < total && Math.max(Math.abs(amostra(inicio, 0)), Math.abs(amostra(inicio, 1))) < pico * 0.12) inicio++;
  inicio = Math.max(0, inicio - Math.round(R * 0.004));

  const n = Math.min(total - inicio, Math.round(maximo * R));
  const ganho = 0.7 / pico; // pico em -3 dB
  const entra = Math.round(R * 0.003);
  const sai = Math.round(Math.min(0.12, maximo * 0.35) * R);

  const saida = Buffer.alloc(44 + n * 4);
  saida.write("RIFF", 0);
  saida.writeUInt32LE(36 + n * 4, 4);
  saida.write("WAVEfmt ", 8);
  saida.writeUInt32LE(16, 16);
  saida.writeUInt16LE(1, 20);
  saida.writeUInt16LE(2, 22);
  saida.writeUInt32LE(R, 24);
  saida.writeUInt32LE(R * 4, 28);
  saida.writeUInt16LE(4, 32);
  saida.writeUInt16LE(16, 34);
  saida.write("data", 36);
  saida.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const borda = Math.min(1, i / entra, (n - i) / sai);
    for (let c = 0; c < 2; c++) {
      const v = amostra(inicio + i, c) * ganho * borda;
      saida.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 4 + c * 2);
    }
  }
  fs.writeFileSync(`${DESTINO}/${nome}.wav`, saida);
  console.log(nome.padEnd(16), `corte ${(inicio / R).toFixed(2)}s`, `dura ${(n / R).toFixed(2)}s`, `ganho ${(20 * Math.log10(ganho)).toFixed(0)} dB`);
}
fs.rmSync(tmp, { recursive: true, force: true });
