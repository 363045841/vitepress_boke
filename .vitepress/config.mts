import { defineConfig } from "vitepress";
import sidebar from "./sidebar";

export default defineConfig({
  title: "363045841的博客",
  lang: "zh-CN",
  outDir: "./dist",
  base: "/boke/",
  markdown: {
    math: true,
  },

  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Examples", link: "/markdown-examples" },
    ],
    sidebar: sidebar,
    socialLinks: [
      { icon: "github", link: "https://github.com/vuejs/vitepress" },
    ],
    outline: {
      level: [3, 4], // 生成哪些级别的标题（比如 H2 和 H3）
      label: "文章s目录", // 目录区域的标题
    },
  },
});
