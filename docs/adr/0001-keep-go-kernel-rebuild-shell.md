# ADR 0001：保留 Go 内核，用 Tauri 2 重写外壳

- 状态：已采纳
- 日期：2026-11-27

## 背景

上游 OpenMTP 是 Electron 18 + React 17（class 组件）+ Redux 4 + MUI v4(JSS) 的工程，Electron 18 已 EOL，`nodeIntegration:true` + `contextIsolation:false` + `@electron/remote` 是 2019 年的安全模型。UI 侧 13.4k 行几乎全部与框架焊死（`FileExplorer.jsx` 单文件 2000+ 行）。

但它的 Go 内核（`ffi/kalam/native`，MIT）是真正值钱的部分：11 个 C ABI 函数封装了完整的 MTP 协议栈，实测在 Go 1.27 上**原样就能编译**，`-buildmode=c-shared` 产出 3.3MB arm64 dylib。

## 决策

1. **保留内核**，但把接入方式从「koffi FFI 加载 dylib」改成「常驻 sidecar 进程 + NDJSON」。
2. **重写外壳**，选 Tauri 2 而不是继续用 Electron。

## 理由

**为什么进程化而不是 FFI**

- 现状是渲染进程里 dlopen dylib（要 `nodeIntegration:true`），传输中 UI 崩溃 = 传输直接断。
- 回调返回的 JSON 是 `C.CString` 分配的，无人释放，每次回调泄漏一份。
- 内核单测无从下手；改成进程后 `echo '{...}' | kalamd` 就能测。

**为什么 Tauri 2 而不是 Electron / SwiftUI**

| | Electron 最新 | Tauri 2 | SwiftUI |
|---|---|---|---|
| 安装包 | ~120MB | ~10MB | ~5MB |
| 空闲内存 | 200–300MB | 60–120MB | 40–80MB |
| UI 开发速度 | 快 | 快（同样是 React） | 慢 |
| 风险 | 内存体积无解 | 需碰 Rust（但只写薄层） | 锁死 macOS，且本来也只做 macOS |

目标机是 16GB / Swap 常年偏高的 MacBook，`轻` 是产品要求的一部分，所以选 Tauri 2。

## 后果

- 需要维护两条构建链：Go（内核）+ Cargo/pnpm（外壳）。
- 内核的 C ABI 保持不变，可继续供其他外壳复用；新增能力（取消、续传、进度事件）通过 KNP 协议暴露，不破坏 ABI。
- 上游的 UI 代码基本作废，只迁移与框架无关的资产（图标、面包屑折叠算法、快捷键表、错误码判定表）。
