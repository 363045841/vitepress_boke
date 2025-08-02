// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import 'katex/dist/katex.min.css'  // ✅ 放这里没问题
import { initComponent } from 'vitepress-plugin-legend/component'
import 'vitepress-plugin-legend/dist/index.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    initComponent(app)
  }
}