#!/bin/zsh
# Double-cliquez pour ouvrir VitrineZéro dans votre navigateur.
cd "$(dirname "$0")" || exit 1
PORT=8652
if curl -s -o /dev/null "http://localhost:$PORT/"; then
  open "http://localhost:$PORT/"; exit 0
fi
NODE="$(command -v node || true)"
[ -z "$NODE" ] && [ -x "$HOME/.local/bin/node" ] && NODE="$HOME/.local/bin/node"
( sleep 1; open "http://localhost:$PORT/" ) &
echo "VitrineZéro est ouvert sur http://localhost:$PORT"
echo "Laissez cette fenêtre ouverte pendant l'utilisation. Fermez-la pour arrêter."
if [ -n "$NODE" ]; then
  exec "$NODE" serveur.js
else
  exec /usr/bin/python3 -m http.server "$PORT" --bind 127.0.0.1
fi
