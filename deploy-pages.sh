#!/bin/sh
set -eu
cd "$(dirname "$0")"

# Lấy các tệp công khai từ nhánh đã đẩy, không đưa cấu hình hay dữ liệu cục bộ lên trang.
git fetch origin main
commit=$(git rev-parse FETCH_HEAD)
output=$(mktemp -d)
trap 'rm -rf "$output"' EXIT
git archive --format=tar -o "$output/site.tar" "$commit" index.html style.css card.js assets
mkdir "$output/site"
tar -xf "$output/site.tar" -C "$output/site"

cd "$output"
npx --yes wrangler@4.172.0 pages deploy site \
  --project-name loi-chuc-vu-quy --branch main --commit-hash "$commit" \
  --profile thiep-vu-quy
