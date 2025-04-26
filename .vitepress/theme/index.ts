// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import 'katex/dist/katex.min.css'  // ✅ 放这里没问题

export default {
  ...DefaultTheme
}
