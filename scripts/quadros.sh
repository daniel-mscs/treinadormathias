#!/usr/bin/env bash
# Modelo das 4 imagens: junta chave-1..N.png (começo -> fim do movimento) num
# "GIF" do app em loop: 1 -> 2 -> ... -> N -> ... -> 2 -> 1, com transição
# suave. Sai em public/ex/<chave>.mp4 + .webp (capa), igual ao exercicio.sh.
#
# Uso:  bash scripts/quadros.sh pasta_com_as_imagens supino [deslocamento_x]
#   as imagens: <pasta>/<chave>-1.png, -2, -3, -4 (png, jpg ou webp)
#   deslocamento_x = -1..1 move o recorte quadrado (0 = centro)
#   imagem em pé: DY=0.3 (0 = topo, 1 = fundo)
#   PARA=0.45 tempo de cada imagem em cada imagem (s) · FUNDE=0.3 duração da transição
set -euo pipefail
pasta="$1"
chave="$2"
dx="${3:-0}"
para="${PARA:-0.45}"
funde="${FUNDE:-0.3}"
dest=public/ex
mkdir -p "$dest"
fotos=()
for i in 1 2 3 4 5 6; do
  for ext in png jpg jpeg webp; do
    [ -f "$pasta/$chave-$i.$ext" ] && fotos+=("$pasta/$chave-$i.$ext") && break
  done
done
n=${#fotos[@]}
[ "$n" -ge 1 ] || { echo "Não achei $chave-1.png (nem jpg/webp) em $pasta"; exit 1; }
# uma imagem só (prancha, esteira): fica parada
[ "$n" -eq 1 ] && fotos+=("${fotos[0]}") && n=2
# ida e volta sem repetir as pontas: 1 2 3 4 3 2
seq=("${fotos[@]}")
for ((i = n - 2; i >= 1; i--)); do seq+=("${fotos[$i]}"); done
read -r w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${fotos[0]}" | tr ',' ' ')
lado=$(( w < h ? w : h ))
x=$(python3 -c "print(int(($w - $lado) / 2 * (1 + $dx)))")
y=$(python3 -c "print(int(($h - $lado) * ${DY:-0.5}))")
cada=$(python3 -c "print($para + $funde)")
ent=()
fil=""
for i in "${!seq[@]}"; do
  ent+=(-loop 1 -t "$cada" -i "${seq[$i]}")
  fil+="[$i:v]scale=$w:$h,crop=$lado:$lado:$x:$y,scale=540:540,fps=24,format=yuv420p,setsar=1[v$i];"
done
# a última transição volta pra primeira imagem (loop sem pulo)
m=${#seq[@]}
ent+=(-loop 1 -t "$cada" -i "${seq[0]}")
fil+="[$m:v]scale=$w:$h,crop=$lado:$lado:$x:$y,scale=540:540,fps=24,format=yuv420p,setsar=1[v$m];"
ant="v0"
for ((i = 1; i <= m; i++)); do
  off=$(python3 -c "print(round($i * $para, 3))")
  fil+="[$ant][v$i]xfade=transition=fade:duration=$funde:offset=$off[x$i];"
  ant="x$i"
done
total=$(python3 -c "print(round($m * $para + $funde, 3))")
ffmpeg -v error -y "${ent[@]}" -filter_complex "${fil%;}" -map "[$ant]" -t "$total" -an \
  -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart "$dest/$chave.mp4"
ffmpeg -v error -y -i "${fotos[0]}" -vf "crop=$lado:$lado:$x:$y,scale=540:540" -c:v libwebp -quality 70 "$dest/$chave.webp"
echo "Pronto: $dest/$chave.mp4 ($n imagens, ${total}s em loop)"
du -h "$dest/$chave.mp4" "$dest/$chave.webp"
echo "Se for exercício novo, acrescente '$chave' em VIDEOS no src/app/movimentos.js"
