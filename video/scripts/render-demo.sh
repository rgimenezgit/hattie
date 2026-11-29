#!/bin/sh
# Renderiza a demonstração. Uso (dentro de video/):
#   sh scripts/render-demo.sh completo   o vídeo inteiro
#   sh scripts/render-demo.sh partes     cada peça em um arquivo
set -e
mkdir -p out demo/partes

render() {
  npx remotion render src/index.ts "$1" "$2" --codec=h264 --crf=18 >"out/render-$1.log" 2>&1
  echo "pronto: $2"
}

if [ "$1" != "partes" ]; then
  render DemoCompleto demo/hattie-demo-completo.mp4
fi
if [ "$1" != "completo" ]; then
  render DemoAbertura demo/partes/0-abertura.mp4
  render DemoPonte1 demo/partes/1-ponte.mp4
  render DemoCapitulo1 demo/partes/2-capitulo-1.mp4
  render DemoPonte2 demo/partes/3-ponte.mp4
  render DemoCapitulo2 demo/partes/4-capitulo-2.mp4
  render DemoPonte3 demo/partes/5-ponte.mp4
  render DemoCapitulo3 demo/partes/6-capitulo-3.mp4
  render DemoEncerramento demo/partes/7-encerramento.mp4
fi
