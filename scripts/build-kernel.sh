#!/usr/bin/env bash
# 构建 Go MTP 内核。
# 现阶段产出 c-shared dylib（与上游一致），后续 kalamd 守护进程会替换它。
#
# 用法：
#   scripts/build-kernel.sh              # 构建 arm64 dylib 到 build/mac/bin/arm64/
#   scripts/build-kernel.sh --check      # 只做 go build ./... 语法/依赖校验
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
KERNEL_DIR="$REPO_ROOT/ffi/kalam/native"
OUT_DIR="$REPO_ROOT/build/mac/bin/arm64"

# Go 定位：优先 mise 安装路径，其次 PATH
if [ -x "$HOME/.local/share/mise/installs/go/1.27.4/bin/go" ]; then
  GO_BIN="$HOME/.local/share/mise/installs/go/1.27.4/bin/go"
elif command -v go >/dev/null 2>&1; then
  GO_BIN="$(command -v go)"
else
  echo "错误：找不到 go，请先安装 Go 1.27.x" >&2
  exit 1
fi

# 本机 GitHub / proxy.golang.org 都不稳，走国内代理
export GOPROXY="${GOPROXY:-https://goproxy.cn,direct}"
export PKG_CONFIG="$REPO_ROOT/scripts/pkg-config-libusb"
export CGO_ENABLED=1

cd "$KERNEL_DIR"

if [ "${1:-}" = "--check" ]; then
  "$GO_BIN" build ./...
  echo "OK: 依赖与 cgo 编译通过"
  exit 0
fi

mkdir -p "$OUT_DIR"
# -a 强制重编：Go 的构建缓存不会因为 PKG_CONFIG 指向变了而失效，
# 上一次动态链接的 cgo 结果会被复用，导致产物仍依赖 Homebrew 的 libusb dylib。
"$GO_BIN" build -a -buildmode=c-shared -o "$OUT_DIR/kalam.dylib" .
echo "产出：$OUT_DIR/kalam.dylib"
# 若这里仍出现 /opt/homebrew 的 dylib，说明静态链接没生效，打包会漏依赖
if otool -L "$OUT_DIR/kalam.dylib" | grep -q "/opt/homebrew"; then
  echo "警告：产物仍动态依赖 Homebrew 库：" >&2
  otool -L "$OUT_DIR/kalam.dylib" | grep "/opt/homebrew" >&2
  exit 2
fi
echo "OK: 无 Homebrew 动态依赖"
