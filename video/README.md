# Vídeo de apresentação da marca Hattie

Animação em [Remotion](https://www.remotion.dev) do storyboard em `../marca/apresentaçao e video de marca/`. 1920x1080, 30 quadros por segundo, com trilha e efeitos gerados por IA no fal.ai (ElevenLabs Sound Effects V3 e Music v2.5).

## Comandos (dentro da pasta `video/`)

Instalar:

```bash
npm i
```

Abrir o Studio, para assistir e ajustar ao vivo:

```bash
npm run dev
```

Gerar o MP4 (composições `HattieMarca` = trilha 1, a escolhida; `HattieMarcaGuia` = mesma, com o nome de cada som na tela; `HattieMarcaTrilhaA` = trilha 2; `HattieMarcaSemSom`):

```bash
npx remotion render src/index.ts HattieMarca out/hattie-com-som-trilha-1.mp4 --crf=17
```

Reprocessar os efeitos depois de trocar um arquivo em `audio-original/`:

```bash
node scripts/preparar-audio.mjs
```

## Onde mexer

| O que | Arquivo |
|---|---|
| Ordem e duração das cenas | `src/tempo.ts` |
| Momentos, volumes e trilha | `src/Som.tsx` |
| Áudios | `public/audio/` (prontos) e `audio-original/` (como saíram do fal) |
| Cores, fontes e curvas de movimento | `src/theme.ts` |
| Cada cena | `src/scenes/` |
| Transição de pontos e faíscas | `src/components/` |
| Fotos, mockups e posts | `public/img/` (trocar o arquivo, manter o nome) |
| Vídeo da capa | `public/video/capa.mp4` |
| Vetores tirados dos slides | `src/art/paths.json` |

## Vídeo de demonstração da plataforma

O vídeo completo está em `demo/hattie-demo-completo.mp4`, e cada peça, que também funciona sozinha, em `demo/partes/`. Tudo em 1080p e 60 quadros por segundo. Roteiro em `demo/roteiro.md`.

| Composição | O que é |
|---|---|
| `DemoAbertura`, `DemoPonte1`, `DemoPonte2`, `DemoPonte3`, `DemoEncerramento` | O Hattie falando com a câmera |
| `DemoCapitulo1`, `DemoCapitulo2`, `DemoCapitulo3` | Criar a marca, aprovar e chamar um parceiro, o dia a dia |
| `DemoCompleto` | Tudo emendado, com uma trilha só |

Renderizar (dentro de `video/`):

```bash
sh scripts/render-demo.sh completo
```

```bash
sh scripts/render-demo.sh partes
```

Capturar de novo as telas, com o protótipo rodando na porta 3100 (dentro de `demo/captura/`, um comando por capítulo: `cap1.mjs`, `cap2.mjs`, `cap3.mjs`):

```bash
node cap1.mjs
```

Depois de capturar, copie `public/demo/capN/manifesto.json` para `src/demo/capN.json`. No capítulo 2, a proposta do parceiro é acrescentada só dentro do navegador da captura, porque o protótipo responde apenas "mando a proposta amanhã".

| O que | Arquivo |
|---|---|
| O que a Bia faz em cada fala | `src/demo/roteiroCap1.ts`, `roteiroCap2.ts`, `roteiroCap3.ts` |
| Palavras e cartões sobre o Hattie | `src/demo/Hattie.tsx` |
| Ordem das peças e trilha do vídeo completo | `src/demo/Completo.tsx` |
| Tempos, alvos e ações disponíveis (clicar, digitar, trocar de tela) | `src/demo/linha.ts` |
| Movimento da câmera e impacto dos cliques | `src/demo/camera.ts` |
| Entrada dos elementos, conversa e transições | `src/demo/Telas.tsx` |
| Janela em 3D, cursor, arquivos voando e peças que saem da tela | `src/demo/Palco.tsx` |
| Cartela e fecho dos capítulos | `src/demo/Capitulo.tsx` |
| Narração e tempos das palavras | `public/demo/voz/`, `src/demo/tempos.json` |

Nas capturas, cada elemento que se move é guardado à parte: a foto da tela, uma "placa" sem os elementos e a posição de cada um.

## Licença

O Remotion é gratuito para pessoas e equipes de até 3. Empresas maiores precisam de [licença](https://www.remotion.dev/docs/license/pricing).
