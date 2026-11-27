# AGENTS.md — 本仓库的工作约定

本仓库 fork 自 [ganeshrvel/openmtp](https://github.com/ganeshrvel/openmtp)（MIT）。
目标：**保留 Go MTP 内核，用 Tauri 2 重写外壳**，做一个 macOS 上的安卓文件传输 App。

## 硬规范（不可协商）

1. **不安装 Xcode**（全量 Xcode 10GB+）。需要公证时用 CLT 自带的 `xcrun notarytool`；若不可用，降级为 ad-hoc 签名 + 首次右键打开。
2. **任何 >100MB 的下载必须先申请许可**（brew / cargo / npm / SDK / 模型权重），执行前先报体积。
3. **产品侧**：手机端不装任何 App、不用 root、**不需要开 USB 调试**（走 MTP）。只做 macOS。
4. **不引入内核扩展**（kext / macFUSE）。这不是安全问题，是产品体验问题：Apple Silicon 上装 kext 要让用户进恢复模式降安全性。
5. 中文界面，只显示手机端文件面板（不做本机双栏）。

## 技术决策（已定，不要重新讨论）

- 外壳：**Tauri 2 + React + TypeScript + Tailwind**；Rust 侧只做进程管理、IPC 转发、拖出文件。
- 内核接入：Go 改成常驻 sidecar **`kalamd`**，stdin/stdout 走 NDJSON，**弃用 koffi FFI**。
- 允许改内核：加取消、去假锁、进度事件化、下载续传；**不动 MTP 编解码与 4GB 哨兵逻辑**。
- 决策记录：`docs/adr/`；协议：`docs/protocol.md`。

## 构建

```bash
scripts/build-kernel.sh          # 构建 arm64 dylib 到 build/mac/bin/arm64/
scripts/build-kernel.sh --check   # 只校验依赖与 cgo 能否编译
```

## 本机环境坑（macOS 26.4 / Apple Silicon，2026-11 实测）

| 坑 | 现象 | 处理 |
|---|---|---|
| brew 装不了包 | `Operation not permitted @ apply2files /opt/homebrew/var/homebrew/locks`（与沙箱无关） | 直接下官方 tarball 解压，或用 mise |
| GitHub 极慢 | `git clone` 仅 20–30KB/s；`raw.githubusercontent.com` 直接 SSL 失败（curl exit 35） | 必须 `git -c http.version=HTTP/1.1 clone`；**不要**用 `--filter=blob:none`（会挂住）；取文件走 GitHub API 或 codeload |
| 无 pkg-config | cgo 报 `exec: "pkg-config": executable file not found` | 用仓库自带 `scripts/pkg-config-libusb` 替身（`PKG_CONFIG=...`），并强制静态链接 libusb |
| 静态链接失效 | 产物 `otool -L` 仍指向 `/opt/homebrew/opt/libusb/...` | Go 构建缓存不会因 `PKG_CONFIG` 变化失效，必须 `go build -a`（脚本已带） |
| Go 装不上 | mise 报 `Got HTML instead of text from ...go1.27.4.darwin-arm64.tar.gz.sha256` | 从 `golang.google.cn/dl/` 取官方 sha256 与 tarball，解压到 `~/.local/share/mise/installs/go/1.27.4` |

## 代码风格

- 与上游既有提交保持一致；Go 侧 `gofmt`，TS 侧 prettier。
- 内核里禁止任何 `fmt.Print`/`println` 写 stdout——stdout 是协议通道，日志走 stderr。
