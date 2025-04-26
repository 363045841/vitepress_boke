import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const postsDir = path.resolve(__dirname, 'docs/posts')
const vitepressDir = path.resolve(__dirname, './.vitepress')
const sidebarFile = path.join(vitepressDir, 'sidebar.ts')

// 确保 .vitepress 文件夹存在
if (!fs.existsSync(vitepressDir)) {
  fs.mkdirSync(vitepressDir, { recursive: true })
}

// 递归生成 sidebar 配置
function walkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  // 排序：文件夹在前，文件在后，并按名称排序
  entries.sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1
    if (!a.isDirectory() && b.isDirectory()) return 1
    return a.name.localeCompare(b.name, 'zh-CN')
  })

  const items = entries
    .filter(
      (entry) =>
        entry.isDirectory() || (entry.name.endsWith('.md') && entry.name !== 'README.md')
    )
    .map((entry) => {
      const fullPath = path.join(dir, entry.name)
      const relativePath = path.relative(postsDir, fullPath)
      const linkPath = '/' + path
        .join('docs/posts', relativePath)
        .replace(/\\/g, '/')
        .replace(/\.md$/, '')

      if (entry.isDirectory()) {
        return {
          text: entry.name,
          collapsed: true,
          items: walkDir(fullPath),
        }
      } else {
        return {
          text: entry.name.replace(/\.md$/, ''),
          link: linkPath,
        }
      }
    })

  return items
}

const sidebar = [
  {
    text: '博客文章',
    collapsed: false,
    items: walkDir(postsDir),
  },
]

// 生成 TypeScript 格式文件
const content =
  `import type { DefaultTheme } from 'vitepress'\n\n` +
  `const sidebar: DefaultTheme.Sidebar = ${JSON.stringify(sidebar, null, 2)}\n\n` +
  `export default sidebar\n`

fs.writeFileSync(sidebarFile, content)
console.log('✅ sidebar.ts 生成成功！')
