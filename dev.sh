#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_PORT=3000
FRONTEND_PORT=4321
BACK_TAG=$'\e[35m[back ]\e[0m'
FRONT_TAG=$'\e[36m[front]\e[0m'

die() {
  printf '%s\n' "$*" >&2
  exit 1
}

confirm() {
  [[ -t 0 ]] || return 1
  local answer
  read -r -p "$1 [s/N] " answer
  [[ $answer == [sSyY]* ]]
}

port_busy() {
  [[ -n $(ss -ltnH "sport = :$1" 2>/dev/null) ]]
}

wait_port_free() {
  for _ in $(seq 50); do
    port_busy "$1" || return 0
    sleep 0.1
  done
  die "El puerto $1 sigue ocupado."
}

free_port() {
  local port=$1 container pid
  port_busy "$port" || return 0

  if command -v docker >/dev/null 2>&1; then
    container=$(docker ps --filter "publish=$port" --format '{{.Names}}' 2>/dev/null | head -n1)
    if [[ -n $container ]]; then
      confirm "El puerto $port lo usa el contenedor Docker '$container'. ¿Lo paro?" \
        || die "Puerto $port ocupado. Páralo con: docker stop $container"
      docker stop "$container" >/dev/null
      wait_port_free "$port"
      return 0
    fi
  fi

  pid=$(ss -ltnpH "sport = :$port" 2>/dev/null | grep -oE 'pid=[0-9]+' | head -n1 | cut -d= -f2)
  [[ -n $pid ]] || die "El puerto $port está ocupado por un proceso que no puedo ver. Revísalo con: sudo ss -ltnp 'sport = :$port'"

  confirm "El puerto $port lo usa '$(ps -o args= -p "$pid")' (carpeta $(readlink "/proc/$pid/cwd" 2>/dev/null || echo '?')). ¿Lo mato?" \
    || die "Puerto $port ocupado. Páralo con: kill $pid"
  kill "$pid"
  wait_port_free "$port"
}

run() {
  local tag=$1 dir=$2
  shift 2
  (cd "$dir" && exec "$@") 2>&1 | sed -u "s/^/$tag /" &
}

cleanup() {
  trap - INT TERM EXIT
  printf '\nParando backend y frontend...\n'
  pkill -x amanahacademia 2>/dev/null || true
  kill 0 2>/dev/null || true
}

command -v cargo >/dev/null 2>&1 || die "Falta cargo."
command -v pnpm >/dev/null 2>&1 || die "Falta pnpm."

pkill -x amanahacademia 2>/dev/null || true
free_port "$BACKEND_PORT"
free_port "$FRONTEND_PORT"

if [[ ! -d $ROOT/frontend/node_modules ]]; then
  echo "Instalando dependencias del frontend..."
  (cd "$ROOT/frontend" && pnpm install)
fi

if command -v cargo-watch >/dev/null 2>&1; then
  BACKEND_CMD=(cargo watch -q -x run)
else
  echo "cargo-watch no está instalado: el backend no se recargará solo (cargo install cargo-watch)."
  BACKEND_CMD=(cargo run)
fi

trap cleanup INT TERM EXIT

echo "Backend:  http://localhost:$BACKEND_PORT"
echo "Frontend: http://localhost:$FRONTEND_PORT"
echo "Ctrl+C para parar los dos."
echo

run "$BACK_TAG" "$ROOT/backend" env CARGO_TERM_COLOR=always "${BACKEND_CMD[@]}"
run "$FRONT_TAG" "$ROOT/frontend" env -u AGENT -u AI_AGENT -u CLAUDECODE FORCE_COLOR=1 \
  pnpm exec astro dev --port "$FRONTEND_PORT"

wait -n || true
echo "Uno de los dos procesos ha terminado."
