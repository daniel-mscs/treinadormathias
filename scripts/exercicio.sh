#!/usr/bin/env bash
# Transforma um vídeo de exercício (Flow/Veo, 8 s) no "GIF" do site do personal:
# quadrado, sem som, em loop perfeito (corta no quadro que mais combina com o
# primeiro) e leve (~300 KB). Sai em public/ex/<chave>.mp4 + .webp (capa).
#
# Uso:  bash scripts/exercicio.sh video.mp4 agachamento [deslocamento_x]
#   chave = nome do movimento em src/paginas/movimentos.js
#   deslocamento_x = -1..1 pra mover o recorte quadrado (0 = centro)
#   vídeo em pé (9:16): DY=0.3 bash scripts/exercicio.sh ... (0 = topo, 1 = fundo)
#
# Se o vídeo não fecha um loop limpo (câmera andando, várias repetições
# diferentes), use o modo vai e volta com o trecho da subida:
#   VAIVEM="3.0 5.2" bash scripts/exercicio.sh video.mp4 terra
set -euo pipefail
video="$1"
chave="$2"
dx="${3:-0}"
dest=public/ex
mkdir -p "$dest"
# recorte quadrado: no vídeo deitado anda no x (dx), no vídeo em pé anda no y
# (DY=0 topo, 0.5 meio, 1 fundo)
read -r w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$video" | tr ',' ' ')
lado=$(( w < h ? w : h ))
x=$(python3 -c "print(int(($w - $lado) / 2 * (1 + $dx)))")
y=$(python3 -c "print(int(($h - $lado) * ${DY:-0.5}))")
recorte="crop=$lado:$lado:$x:$y"
if [ -n "${VAIVEM:-}" ]; then
  read -r ini fim <<<"$VAIVEM"
  dur=$(python3 -c "print(round($fim - $ini, 3))")
  ffmpeg -v error -y -ss "$ini" -t "$dur" -i "$video" -an \
    -filter_complex "[0:v]$recorte,scale=540:540,fps=24,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0" \
    -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart "$dest/$chave.mp4"
  dur="${dur} x2 (vai e volta)"
else
  read -r ini fim < <(python3 -I "$(dirname "$0")/loop.py" "$video" 3)
  dur=$(python3 -c "print(round($fim - $ini, 3))")
  ffmpeg -v error -y -ss "$ini" -t "$dur" -i "$video" -an \
    -vf "$recorte,scale=540:540,fps=24" -c:v libx264 -crf 28 -preset slow \
    -pix_fmt yuv420p -movflags +faststart "$dest/$chave.mp4"
fi
ffmpeg -v error -y -ss "$ini" -i "$video" -frames:v 1 \
  -vf "$recorte,scale=540:540" -c:v libwebp -quality 70 "$dest/$chave.webp"
echo "Pronto: $dest/$chave.mp4 (loop de ${ini}s a ${fim}s, ${dur}s)"
du -h "$dest/$chave.mp4" "$dest/$chave.webp"
echo "Agora acrescente '$chave' em VIDEOS no src/paginas/movimentos.js"
