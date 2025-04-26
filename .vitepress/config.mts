import { defineConfig } from 'vitepress'
import sidebar from './sidebar'


export default defineConfig({
  title: "363045841的博客",
  lang: "zh-CN",
  outDir: './dist',
  base: '/boke/',
  markdown: {
    math: true
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],
    sidebar: sidebar,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
