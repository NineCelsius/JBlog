#!/bin/bash
# 对比压缩前后：同一 URL 在带/不带 Accept-Encoding 时的传输字节
BASE="${1:-http://127.0.0.1:3456}"
PATHS=("/" "/archive" "/search" "/about" "/atom.xml" "/articles/javascript-execution-model" "/api/v1/posts?page=1&pageSize=10")

printf "%-42s %10s %10s %10s %8s\n" "PATH" "plain" "gzip" "br" "ratio"
for p in "${PATHS[@]}"; do
  plain=$(curl -s -o /dev/null -w "%{size_download}" --max-time 30 "$BASE$p")
  gz=$(curl -s -o /dev/null -w "%{size_download}" -H "Accept-Encoding: gzip" --max-time 30 "$BASE$p")
  br=$(curl -s -o /dev/null -w "%{size_download}" -H "Accept-Encoding: br" --max-time 30 "$BASE$p")
  if [ "$plain" -gt 0 ] 2>/dev/null; then
    ratio=$(awk -v a="$plain" -v b="$br" 'BEGIN{printf "%.1f%%", b*100/a}')
  else
    ratio="-"
  fi
  printf "%-42s %10s %10s %10s %8s\n" "$p" "$plain" "$gz" "$br" "$ratio"
done

echo
echo "=== 响应头抽查 ==="
for p in "/" "/api/v1/posts?page=1&pageSize=10"; do
  echo "--- $p ---"
  curl -s -o /dev/null -D - -H "Accept-Encoding: br, gzip" --max-time 30 "$BASE$p" |
    grep -iE "^content-encoding|^vary|^content-length|^content-type" | tr -d '\r'
done
