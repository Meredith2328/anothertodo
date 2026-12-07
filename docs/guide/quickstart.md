# 快速上手

## 命令行

```bash
atd add "明天 14:00-15:00 评审例会 很急 #工作 @13:45"   # 一行解析日期、优先级、标签与提醒
atd project "深入理解计算机系统" "第1章" "第2章"          # 顺序项目待办
atd list                                              # 按逾期 / 今天 / 接下来分组查看
atd done 3fbd                                         # 完成任务（支持 ID 前缀）
atd show 3fbd                                         # 查看任务详情
atd undo                                              # 撤销上一步
```

每条任务都有 8 位十六进制 ID，`done` / `edit` / `rm` / `show` / `snooze` 均支持唯一前缀匹配。

## 全屏 TUI

直接运行 `atd` 进入全屏界面，进入后直接打字即可添加，下方实时显示解析预览：

![anothertodo TUI](/screenshots/tui/main-list.png)

常用操作：

- `j` / `k` 移动选择，`d` 完成，`e` 编辑，`x` 删除，`l` 查看详情
- `3` / `4` / `5` 切换视图（全部 / 近期 / 1小时），`Tab` 按项目筛选
- `:gtd` 进入 GTD 信息流，`D` 打开依赖图，`,` 打开设置，`?` 查看完整快捷键

## 继续阅读

- [一行输入](/guide/input)
- [TUI 界面](/guide/tui)
- [CLI 命令](/guide/cli)
- [Git 多端同步](/guide/sync)
