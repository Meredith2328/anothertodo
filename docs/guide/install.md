# 安装

## 独立可执行文件（推荐）

从 [GitHub Releases](https://github.com/Meredith2328/anothertodo/releases) 下载对应平台的单文件程序，无需安装 Node.js：

- **macOS (Apple Silicon)**：下载 `AnotherTodo-macos-arm64.dmg`，拖入「应用程序」即可双击运行（首次打开右键 →「打开」）。
- **Windows**：下载 `atd-windows.exe`，双击直接进入 TUI。
- **Linux**：下载二进制文件并 `chmod +x` 后运行。

## 从源码安装

需要 **Node.js 22+**：

```bash
git clone https://github.com/Meredith2328/anothertodo.git && cd anothertodo
npm ci
npm run build
npm link
```

## 验证与数据目录

```bash
atd --help
atd config path
```

首次运行会自动创建 `~/.atd/`（Windows 为 `%USERPROFILE%\.atd\`），所有数据均为纯文本：

| 文件 | 作用 |
|---|---|
| `tasks.jsonl` | 任务数据（唯一事实源） |
| `undo.jsonl` | 撤销与操作历史 |
| `archive.jsonl` | 已归档任务 |
| `config.toml` | 配置文件 |
| `hooks/` | 自定义提醒脚本 |

## 后台提醒（可选）

```bash
atd watch --install     # 安装开机自启（launchd / schtasks / systemd）
atd watch --uninstall   # 取消自启
```
