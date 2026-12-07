<p align="center"><strong>anothertodo</strong>（<code>atd</code>）是一个本地优先的命令行待办工具：一行模糊输入添加任务，TUI 管理，系统提醒，Git 多端同步。</p>

<p align="center">
  <img src=".assets/TUI.png" alt="anothertodo TUI" width="85%" />
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="https://meredith2328.github.io/anothertodo/">文档站</a> ·
  <a href="apps/android/README.md">Android 版</a> ·
  <a href="CHANGELOG.md">更新日志</a>
</p>

---

## 快速上手

### 安装

从 [GitHub Releases](https://github.com/Meredith2328/anothertodo/releases) 下载对应平台的独立可执行文件（无需安装 Node.js）：

- **macOS (Apple Silicon)**：下载 `AnotherTodo-macos-arm64.dmg`，拖入「应用程序」即可双击运行（首次打开右键 →「打开」）。
- **Windows**：下载 `atd-windows.exe`，双击直接进入 TUI。
- **Linux**：下载二进制文件并 `chmod +x` 后运行。

<details>
<summary>从源码安装（需要 Node.js 22+）</summary>

```bash
npm ci
npm run build
npm link
```

</details>

### 使用

直接运行 `atd` 打开 TUI，或用命令行一行管理任务：

```bash
atd                                                   # 打开 TUI（支持键鼠、:gtd、D 依赖图、, 设置）
atd add "明天 14:00-15:00 评审例会 很急 #工作 @13:45"   # 一行解析日期、优先级、标签与提醒
atd project "深入理解计算机系统" "第1章" "第2章"          # 顺序项目待办
atd list                                              # 按逾期 / 今天 / 接下来分组查看
atd done 3fbd                                         # 完成任务（支持 ID 前缀）
atd watch --install                                   # 安装后台提醒守护进程
atd sync --setup <你的私有仓库地址>                     # 配置 Git 私有同步
```

所有数据以纯文本 JSONL 保存在 `~/.atd/`，代码开源、数据私有。

## 文档

- [**完整使用文档（VitePress）**](https://meredith2328.github.io/anothertodo/)
- [**项目待办、GTD 与推荐脚本**](./docs/projects-gtd.md)
- [**任务聚焦视图**](./docs/focus-views.md)
- [**一行输入增强语法**](./docs/input-enhancements.md)
- [**Android 客户端与构建**](./apps/android/README.md)
- [**变更记录**](./CHANGELOG.md)
