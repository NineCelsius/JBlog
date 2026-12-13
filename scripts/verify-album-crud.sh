#!/usr/bin/env bash
# @file verify-album-crud.sh
# @description 相册端到端实测：登录 → 创建 → 加照片 → 公开读取 → 修改 → 删除 → 确认清理
set -u

API="${API:-http://127.0.0.1:3457/api/v1}"
ORIGIN="${ORIGIN:-http://127.0.0.1:3456}"
USER_NAME="${USER_NAME:-admin}"
PASS_WORD="${PASS_WORD:-admin123}"

pass=0; fail=0
ok()  { echo "PASS  $1"; pass=$((pass+1)); }
bad() { echo "FAIL  $1"; fail=$((fail+1)); }

jqr() { python3 -c "import sys,json;d=json.load(sys.stdin)
p='$1'.split('.')
for k in p:
    d = d[int(k)] if k.isdigit() else d[k]
print(d)" 2>/dev/null; }

uuid() { cat /proc/sys/kernel/random/uuid; }

echo "=== 1. 登录 ==="
LOGIN=$(curl -s -m 10 -X POST "$API/auth/login" \
  -H 'Content-Type: application/json' -H "Origin: $ORIGIN" \
  -d "{\"username\":\"$USER_NAME\",\"password\":\"$PASS_WORD\"}")
TOKEN=$(printf '%s' "$LOGIN" | jqr data.accessToken)
if [ -n "$TOKEN" ]; then ok "登录取到 accessToken"; else bad "登录失败：$(printf '%s' "$LOGIN" | head -c 200)"; echo; echo "结果: pass=$pass fail=$fail"; exit 1; fi

AUTH=(-H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -H "Origin: $ORIGIN")
TITLE="E2E相册-$(date +%H%M%S)"

echo "=== 2. 创建相册（草稿）==="
CREATE=$(curl -s -m 10 -X POST "$API/admin/albums" "${AUTH[@]}" \
  -d "{\"requestId\":\"$(uuid)\",\"title\":\"$TITLE\",\"description\":\"端到端验证\",\"status\":\"draft\"}")
ALBUM_ID=$(printf '%s' "$CREATE" | jqr data.id)
REV=$(printf '%s' "$CREATE" | jqr data.revision)
if [ -n "$ALBUM_ID" ]; then ok "创建相册 id=$ALBUM_ID revision=$REV"; else bad "创建失败：$(printf '%s' "$CREATE" | head -c 300)"; echo "结果: pass=$pass fail=$fail"; exit 1; fi

echo "=== 3. 追加照片（外部地址）==="
NEWP=$(curl -s -m 10 -X POST "$API/admin/albums/$ALBUM_ID/photos/new" "${AUTH[@]}" \
  -d "{\"requestId\":\"$(uuid)\",\"externalUrl\":\"https://picsum.photos/seed/e2e/1200/800\",\"caption\":\"E2E 照片\",\"takenOn\":\"2026-01-02\",\"location\":\"容器内\",\"device\":\"验证脚本\"}")
PHOTO_ID=$(printf '%s' "$NEWP" | jqr data.id)
if [ -n "$PHOTO_ID" ]; then ok "追加照片 id=$PHOTO_ID"; else bad "追加照片失败：$(printf '%s' "$NEWP" | head -c 300)"; fi

DETAIL=$(curl -s -m 10 "$API/admin/albums/$ALBUM_ID" "${AUTH[@]}")
CNT=$(printf '%s' "$DETAIL" | jqr data.photoCount)
[ "$CNT" = "1" ] && ok "后台详情 photoCount=1" || bad "后台详情 photoCount 期望 1，实际 $CNT"

echo "=== 3b. 批量追加照片（一次请求多张）==="
BATCH_BODY="{\"requestId\":\"$(uuid)\",\"photos\":[{\"externalUrl\":\"https://picsum.photos/seed/b1/1200/800\",\"caption\":\"批量1\",\"sortOrder\":10},{\"externalUrl\":\"https://picsum.photos/seed/b2/1200/800\",\"caption\":\"批量2\",\"sortOrder\":11},{\"externalUrl\":\"https://picsum.photos/seed/b3/1200/800\",\"caption\":\"批量3\",\"sortOrder\":12}]}"
BATCH=$(curl -s -m 10 -X POST "$API/admin/albums/$ALBUM_ID/photos" "${AUTH[@]}" -d "$BATCH_BODY")
BATCH_N=$(printf '%s' "$BATCH" | python3 -c "import sys,json;d=json.load(sys.stdin);print(d['data']['photoCount'])" 2>/dev/null)
[ "$BATCH_N" = "4" ] && ok "批量追加后返回详情 photoCount=4" || bad "批量追加 photoCount 期望 4，实际 ${BATCH_N:-解析失败}：$(printf '%s' "$BATCH" | head -c 300)"
BATCH_ORDER=$(printf '%s' "$BATCH" | python3 -c "import sys,json;d=json.load(sys.stdin);print(','.join(str(x['sortOrder']) for x in d['data']['photos']))" 2>/dev/null)
[ "$BATCH_ORDER" = "12,11,10,0" ] && ok "详情照片按 sortOrder DESC 返回（$BATCH_ORDER）" || bad "详情照片排序不符，实际 $BATCH_ORDER"
BATCH_CAP=$(printf '%s' "$BATCH" | python3 -c "import sys,json;d=json.load(sys.stdin);print(d['data']['photos'][0]['caption'])" 2>/dev/null)
[ "$BATCH_CAP" = "批量3" ] && ok "sortOrder 最大者排首位（$BATCH_CAP）" || bad "首位照片期望 批量3，实际 $BATCH_CAP"

BATCH_COUNT=$(curl -s -m 10 "$API/admin/albums/$ALBUM_ID" "${AUTH[@]}" | jqr data.photoCount)
[ "$BATCH_COUNT" = "4" ] && ok "批量追加后 photoCount=4" || bad "批量追加后 photoCount 期望 4，实际 $BATCH_COUNT"

echo "=== 3c. 批量追加的边界用例 ==="
BATCH_EMPTY=$(curl -s -m 10 -X POST "$API/admin/albums/$ALBUM_ID/photos" "${AUTH[@]}" \
  -d "{\"requestId\":\"$(uuid)\",\"photos\":[]}")
printf '%s' "$BATCH_EMPTY" | grep -q '"code":0' && bad "空数组批量追加未被拒绝" || ok "空数组批量追加被拒绝（$(printf '%s' "$BATCH_EMPTY" | jqr message)）"

BATCH_BOTH=$(curl -s -m 10 -X POST "$API/admin/albums/$ALBUM_ID/photos" "${AUTH[@]}" \
  -d "{\"requestId\":\"$(uuid)\",\"photos\":[{\"mediaId\":\"x\",\"externalUrl\":\"https://picsum.photos/seed/dup/8/8\"}]}")
printf '%s' "$BATCH_BOTH" | grep -q '"code":0' && bad "mediaId+externalUrl 同传未被拒绝" || ok "mediaId+externalUrl 同传被拒绝"

echo "=== 4. 公开读取（草稿应不可见）==="
PUB_EMPTY=$(curl -s -m 10 "$API/albums?page=1&pageSize=48" -H "Origin: $ORIGIN")
HAS_DRAFT=$(printf '%s' "$PUB_EMPTY" | grep -c "$TITLE")
[ "$HAS_DRAFT" = "0" ] && ok "草稿不对外可见" || bad "草稿出现在公开列表"

echo "=== 5. 发布并公开读取 ==="
PUB=$(curl -s -m 10 -X PATCH "$API/admin/albums/$ALBUM_ID" "${AUTH[@]}" \
  -d "{\"revision\":$REV,\"status\":\"published\"}")
REV=$(printf '%s' "$PUB" | jqr data.revision)
PUB_STATUS=$(printf '%s' "$PUB" | jqr data.status)
[ "$PUB_STATUS" = "published" ] && ok "发布成功 revision=$REV" || bad "发布失败：$(printf '%s' "$PUB" | head -c 300)"

PUB_LIST=$(curl -s -m 10 "$API/albums?page=1&pageSize=48" -H "Origin: $ORIGIN")
echo "$PUB_LIST" | grep -q "$TITLE" && ok "已发布相册出现在公开列表" || bad "公开列表找不到已发布相册"

PUB_DETAIL=$(curl -s -m 10 "$API/albums/$ALBUM_ID" -H "Origin: $ORIGIN")
PUB_TITLE=$(printf '%s' "$PUB_DETAIL" | jqr data.title)
PUB_PHOTOS=$(printf '%s' "$PUB_DETAIL" | python3 -c "import sys,json;d=json.load(sys.stdin);caps=[p['caption'] for p in d['data']['photos']];print('E2E 照片' if 'E2E 照片' in caps else '|'.join(caps))" 2>/dev/null)
[ "$PUB_TITLE" = "$TITLE" ] && ok "公开详情标题正确" || bad "公开详情标题不符：$PUB_TITLE"
[ "$PUB_PHOTOS" = "E2E 照片" ] && ok "公开详情含照片（caption=$PUB_PHOTOS）" || bad "公开详情照片缺失：$PUB_PHOTOS"

echo "=== 6. 修改相册标题 ==="
UPD=$(curl -s -m 10 -X PATCH "$API/admin/albums/$ALBUM_ID" "${AUTH[@]}" \
  -d "{\"revision\":$REV,\"title\":\"$TITLE-改名\"}")
REV=$(printf '%s' "$UPD" | jqr data.revision)
NEW_TITLE=$(printf '%s' "$UPD" | jqr data.title)
[ "$NEW_TITLE" = "$TITLE-改名" ] && ok "标题修改生效 revision=$REV" || bad "标题修改失败：$(printf '%s' "$UPD" | head -c 300)"

echo "=== 7. 陈旧 revision 应被拒绝 ==="
STALE=$(curl -s -m 10 -X PATCH "$API/admin/albums/$ALBUM_ID" "${AUTH[@]}" \
  -d '{"revision":0,"title":"陈旧写入"}')
printf '%s' "$STALE" | grep -q '"code":0' && bad "陈旧 revision 未被拒绝" || ok "陈旧 revision 被拒绝（$(printf '%s' "$STALE" | jqr message)）"

echo "=== 8. 删除相册 ==="
DEL=$(curl -s -m 10 -X DELETE "$API/admin/albums/$ALBUM_ID?revision=$REV" "${AUTH[@]}")
printf '%s' "$DEL" | grep -q '"code":0' && ok "删除成功" || bad "删除失败：$(printf '%s' "$DEL" | head -c 300)"

GONE=$(curl -s -m 10 "$API/albums/$ALBUM_ID" -H "Origin: $ORIGIN")
printf '%s' "$GONE" | grep -q '"code":0' && bad "删除后公开详情仍可读" || ok "删除后公开详情不可读"

echo
echo "结果: pass=$pass fail=$fail"
[ "$fail" = "0" ] || exit 1
