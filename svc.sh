#!/bin/bash
# TixXinBlog 服务管理：使用 PID 文件精确控制进程，避免命令行匹配误杀 proot 主进程
set -u
PROJECT=/root/workspace/TixXinBlog
FRONT="$PROJECT/src/frontend/web-blog"
BACK="$PROJECT/src/backend/server-main"
PGDATA=/var/lib/postgresql/16/main
SHIM=/usr/local/lib/jysysv/libsysvshim.so
RUN=/tmp/tixxinblog
mkdir -p "$RUN"

lan_ip() { ip -4 addr show 2>/dev/null | awk '/inet 192\.|inet 10\.|inet 172\./{print $2}' | cut -d/ -f1 | head -1; }

alive() { [ -f "$1" ] && kill -0 "$(cat "$1" 2>/dev/null)" 2>/dev/null; }

do_status() {
  local ip; ip=$(lan_ip)
  printf '%-10s ' "pg"
  pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1 && echo "运行中 (5433)" || echo "已停止"
  printf '%-10s ' "api"
  [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3457/ready)" = "200" ] && echo "运行中 (3457)" || echo "已停止"
  printf '%-10s ' "web"
  [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3456/)" = "200" ] && echo "运行中 (3456)" || echo "已停止"
  echo "地址 http://${ip:-127.0.0.1}:3456/"
}

start_pg() {
  pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1 && { echo "[pg] 已在运行"; return 0; }
  # 清理上次异常退出残留的 pid 与共享内存镜像，否则会报 pre-existing shared memory block
  rm -f "$PGDATA/postmaster.pid"
  rm -f /tmp/.jysysv/shm-001088d8 2>/dev/null
  echo "[pg] 启动中..."
  su postgres -c "LD_PRELOAD=$SHIM /usr/lib/postgresql/16/bin/pg_ctl -D $PGDATA -l /var/log/postgresql/pg.log -w -t 60 start" >/dev/null 2>&1
  for _ in $(seq 1 60); do
    pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1 && { echo "[pg] 就绪"; return 0; }
    sleep 1
  done
  echo "[pg] 启动失败，见 /var/log/postgresql/pg.log"; return 1
}

start_api() {
  [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3457/ready)" = "200" ] && { echo "[api] 已在运行"; return 0; }
  echo "[api] 启动中..."
  cd "$BACK" || return 1
  [ -f dist/main.js ] || npx tsc -p tsconfig.json >/tmp/api-build.log 2>&1
  LD_PRELOAD=$SHIM setsid nohup node dist/main.js </dev/null >/tmp/api.log 2>&1 &
  echo $! > "$RUN/api.pid"
  for _ in $(seq 1 60); do
    [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3457/ready)" = "200" ] && { echo "[api] 就绪"; return 0; }
    sleep 1
  done
  echo "[api] 启动失败，见 /tmp/api.log"; return 1
}

start_web() {
  [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3456/)" = "200" ] && { echo "[web] 已在运行"; return 0; }
  local ip; ip=$(lan_ip)
  echo "[web] 启动中..."
  cd "$FRONT" || return 1
  NITRO_HOST=0.0.0.0 NITRO_PORT=3456 \
  NUXT_API_BASE_URL=http://127.0.0.1:3457/api/v1 \
  NUXT_PUBLIC_API_BASE_URL=/api/v1 \
  NUXT_AUTH_ALLOW_ANY_ORIGIN=true \
  NUXT_PUBLIC_SITE_URL="http://${ip:-127.0.0.1}:3456" \
  setsid nohup node .output/server/index.mjs </dev/null >/tmp/web.log 2>&1 &
  echo $! > "$RUN/web.pid"
  for _ in $(seq 1 60); do
    [ "$(curl -s -m 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:3456/)" = "200" ] && { echo "[web] 就绪"; return 0; }
    sleep 1
  done
  echo "[web] 启动失败，见 /tmp/web.log"; return 1
}

stop_one() {
  local name=$1 pidfile=$2
  if alive "$pidfile"; then
    local pid; pid=$(cat "$pidfile")
    kill -TERM "$pid" 2>/dev/null
    for _ in $(seq 1 15); do kill -0 "$pid" 2>/dev/null || break; sleep 1; done
    kill -0 "$pid" 2>/dev/null && kill -9 "$pid" 2>/dev/null
    echo "[$name] 已停止"
  else
    echo "[$name] 未在运行"
  fi
  rm -f "$pidfile"
}

stop_pg() {
  pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1 || { echo "[pg] 未在运行"; return 0; }
  su postgres -c "LD_PRELOAD=$SHIM /usr/lib/postgresql/16/bin/pg_ctl -D $PGDATA -m fast stop" >/dev/null 2>&1
  echo "[pg] 已停止"
}

case "${1:-start}" in
  start)   start_pg; start_api; start_web; echo "--- 状态 ---"; do_status ;;
  stop)    stop_one web "$RUN/web.pid"; stop_one api "$RUN/api.pid"; stop_pg; echo "--- 状态 ---"; do_status ;;
  restart) stop_one web "$RUN/web.pid"; stop_one api "$RUN/api.pid"; start_api; start_web; echo "--- 状态 ---"; do_status ;;
  status)  do_status ;;
  *) echo "用法: $0 {start|stop|restart|status}" ;;
esac
