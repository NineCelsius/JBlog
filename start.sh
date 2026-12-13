#!/bin/bash
# TixXinBlog 一键启停脚本
# 用法: bash start.sh [start|stop|status|restart]
set -u
export PATH=/usr/local/node26/bin:$PATH

ROOT=/root/workspace/TixXinBlog
API_DIR=$ROOT/src/backend/server-main
WEB_DIR=$ROOT/src/frontend/web-blog
mkdir -p "$API_DIR/logs" "$WEB_DIR/logs"

api_pid() { pgrep -f "^node dist/main.js" | head -1; }
web_pid() { pgrep -f "^node .output/server/index.mjs" | head -1; }

wait_http() { # url 期望码 次数
  for _ in $(seq 1 "${3:-30}"); do
    [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 2 "$1")" = "$2" ] && return 0
    sleep 1
  done
  return 1
}

start() {
  # PostgreSQL 未跑则拉起
  pg_isready -h 127.0.0.1 -p 5432 >/dev/null 2>&1 || \
    (service postgresql start >/dev/null 2>&1 || pg_ctlcluster 16 main start >/dev/null 2>&1)

  if [ -n "$(api_pid)" ]; then
    echo "API 已在运行 (pid $(api_pid))"
  else
    ( cd "$API_DIR" && setsid nohup node dist/main.js > logs/api.log 2>&1 & )
    wait_http http://127.0.0.1:3457/ready 200 40 && echo "API 已启动: http://127.0.0.1:3457" || echo "API 启动失败，见 $API_DIR/logs/api.log"
  fi

  if [ -n "$(web_pid)" ]; then
    echo "Web 已在运行 (pid $(web_pid))"
  else
    ( cd "$WEB_DIR" && NUXT_PORT=3456 PORT=3456 NUXT_API_BASE_URL=http://127.0.0.1:3457/api/v1 \
      NUXT_PUBLIC_API_BASE_URL=/api/v1 NUXT_PUBLIC_SITE_URL=http://localhost:3456 \
      setsid nohup node .output/server/index.mjs > logs/web.log 2>&1 & )
    wait_http http://127.0.0.1:3456/ 200 40 && echo "Web 已启动: http://127.0.0.1:3456" || echo "Web 启动失败，见 $WEB_DIR/logs/web.log"
  fi
}

stop() {
  p=$(api_pid); [ -n "$p" ] && kill "$p" && echo "已停止 API (pid $p)"
  p=$(web_pid); [ -n "$p" ] && kill "$p" && echo "已停止 Web (pid $p)"
  sleep 1
}

status() {
  a=$(api_pid); w=$(web_pid)
  echo "API  : ${a:-未运行}"
  echo "Web  : ${w:-未运行}"
  echo -n "API  /health : "; curl -s -o /dev/null -w '%{http_code}\n' --max-time 3 http://127.0.0.1:3457/health
  echo -n "Web  /       : "; curl -s -o /dev/null -w '%{http_code}\n' --max-time 3 http://127.0.0.1:3456/
}

case "${1:-start}" in
  start) start ;;
  stop) stop ;;
  restart) stop; start ;;
  status) status ;;
  *) echo "用法: bash start.sh [start|stop|status|restart]"; exit 1 ;;
esac
