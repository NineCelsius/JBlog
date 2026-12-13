#!/bin/bash
# TixXinBlog 容器内启动脚本（生产模式）
# 启动顺序：PostgreSQL(5433) -> 后端(3457) -> 前端(3456，同源代理 /api/v1)
set -u
PROJECT=/root/workspace/TixXinBlog
FRONT="$PROJECT/src/frontend/web-blog"
BACK="$PROJECT/src/backend/server-main"
PGDATA=/var/lib/postgresql/16/main
SHIM=/usr/local/lib/jysysv/libsysvshim.so
# Android 容器缺少 SysV IPC，PostgreSQL 需要该兼容层
export LD_PRELOAD="$SHIM"

lan_ip() { ip -4 addr show 2>/dev/null | awk '/inet 192\.|inet 10\.|inet 172\./{print $2}' | cut -d/ -f1 | head -1; }
IP="$(lan_ip)"
echo "局域网地址: ${IP:-未获取到}"

start_pg() {
  if pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1; then
    echo "[pg] 已在运行"
    return
  fi
  echo "[pg] 启动中..."
  su postgres -c "LD_PRELOAD=$SHIM /usr/lib/postgresql/16/bin/pg_ctl -D $PGDATA -l /var/log/postgresql/pg.log -w start" >/dev/null 2>&1
  for _ in $(seq 1 30); do
    pg_isready -h 127.0.0.1 -p 5433 >/dev/null 2>&1 && { echo "[pg] 就绪"; return; }
    sleep 1
  done
  echo "[pg] 启动失败，见 /var/log/postgresql/pg.log"
}

start_back() {
  if curl -sf -m 3 -o /dev/null http://127.0.0.1:3457/ready; then
    echo "[api] 已在运行"
    return
  fi
  echo "[api] 启动中..."
  cd "$BACK" || return
  # 未编译时先编译（生产产物目录 dist，tsc -p tsconfig.json）
  [ -f dist/main.js ] || npx tsc -p tsconfig.json >/tmp/api-build.log 2>&1
  setsid nohup node dist/main.js >/tmp/api.log 2>&1 &
  for _ in $(seq 1 60); do
    curl -sf -m 2 -o /dev/null http://127.0.0.1:3457/ready && { echo "[api] 就绪"; return; }
    sleep 1
  done
  echo "[api] 启动失败，见 /tmp/api.log"
}

start_web() {
  if curl -sf -m 3 -o /dev/null http://127.0.0.1:3456/; then
    echo "[web] 已在运行"
    return
  fi
  echo "[web] 启动中..."
  cd "$FRONT" || return
  # 生产产物：所有客户端资源预构建，首屏不会因按需编译超时而停在 loading 层
  NITRO_HOST=0.0.0.0 NITRO_PORT=3456 \
  NUXT_API_BASE_URL=http://127.0.0.1:3457/api/v1 \
  NUXT_PUBLIC_API_BASE_URL=/api/v1 \
  NUXT_AUTH_ALLOW_ANY_ORIGIN=true \
  NUXT_PUBLIC_SITE_URL="http://${IP:-127.0.0.1}:3456" \
  setsid nohup node .output/server/index.mjs >/tmp/web.log 2>&1 &
  for _ in $(seq 1 60); do
    curl -sf -m 2 -o /dev/null http://127.0.0.1:3456/ && { echo "[web] 就绪"; return; }
    sleep 1
  done
  echo "[web] 启动失败，见 /tmp/web.log"
}

start_pg
start_back
start_web

echo "--- 状态 ---"
echo "前端 http://${IP:-127.0.0.1}:3456/"
echo "后端 http://${IP:-127.0.0.1}:3457/ready"
