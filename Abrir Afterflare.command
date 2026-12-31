#!/bin/zsh
# Abre la versión del proyecto de esta carpeta y escucha solo en el Mac.
set -eu
cd -- "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
host=127.0.0.1
port=5183
url="http://$host:$port/"
if /usr/bin/curl --noproxy '*' -sf --max-time 2 "$url" | /usr/bin/grep -Fq '<title>Afterflare — Simulador de pirotecnia</title>'; then
  exec /usr/bin/open "$url"
fi

if command -v node >/dev/null && [[ -f node_modules/vite/bin/vite.js ]]; then
  if [[ -d "/Applications/Google Chrome.app" ]]; then
    export BROWSER="Google Chrome"
  fi
  print "Afterflare · $url"
  print "Deja esta ventana abierta mientras juegas. Pulsa Control + C para detener el servidor."
  if [[ -f dist/index.html ]]; then
    exec node node_modules/vite/bin/vite.js preview --host "$host" --port "$port" --open
  else
    exec node node_modules/vite/bin/vite.js --host "$host" --port "$port" --open
  fi
fi
if [[ -f dist/Afterflare.html ]]; then
  exec /usr/bin/open "$PWD/dist/Afterflare.html"
fi
print "Faltan las dependencias y el archivo autónomo. Ejecuta npm ci en la carpeta del proyecto."
exit 1
