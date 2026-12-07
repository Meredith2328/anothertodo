import { defineConfig } from "vitepress";

// base 必须是 /<repo>/（GitHub Pages 项目站）。本地 preview 也用同一 base，
// 避免本地/线上资源路径不一致。
export default defineConfig({
  lang: "zh-CN",
  title: "anothertodo",
  description: "本地优先的命令行待办：一行输入、全屏 TUI、提醒、Git 同步",
  base: "/anothertodo/",
  srcExclude: [],
  head: [
    ["meta", { name: "theme-color", content: "#14161f" }],
    ["link", { rel: "icon", href: "/anothertodo/icon.svg", type: "image/svg+xml" }],
  ],

  themeConfig: {
    logo: "/icon.svg",
    siteTitle: "anothertodo",
    nav: [
      { text: "快速上手", link: "/guide/quickstart" },
      { text: "TUI", link: "/guide/tui" },
      { text: "CLI", link: "/guide/cli" },
      { text: "API", link: "/api/README" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "开始",
          items: [
            { text: "简介", link: "/guide/intro" },
            { text: "安装", link: "/guide/install" },
            { text: "快速上手", link: "/guide/quickstart" },
          ],
        },
        {
          text: "使用",
          items: [
            { text: "一行输入", link: "/guide/input" },
            { text: "TUI 界面", link: "/guide/tui" },
            { text: "CLI 命令", link: "/guide/cli" },
            { text: "查询语法", link: "/guide/query" },
            { text: "提醒", link: "/guide/reminders" },
            { text: "排序与优先级", link: "/guide/priority" },
            { text: "Git 多端同步", link: "/guide/sync" },
            { text: "配置", link: "/guide/config" },
            { text: "数据存储", link: "/guide/storage" },
          ],
        },
        {
          text: "参考",
          items: [
            { text: "API 参考", link: "/api/README" },
            { text: "开发与构建", link: "/guide/development" },
            { text: "实测记录", link: "/guide/verification" },
          ],
        },
      ],
    },
    footer: {
      message: "anothertodo (atd)",
    },
    search: { provider: "local" },
    socialLinks: [
      { icon: "github", link: "https://github.com/Meredith2328/anothertodo" },
    ],
    docFooter: { prev: "上一页", next: "下一页" },
    outline: { label: "目录", level: [2, 3] },
    lastUpdated: { text: "更新于" },
    returnToTopLabel: "返回顶部",
    sidebarMenuLabel: "菜单",
    darkModeSwitchLabel: "主题",
    lightModeSwitchTitle: "浅色模式",
    darkModeSwitchTitle: "深色模式",
  },

  markdown: {
    lineNumbers: false,
  },
});
