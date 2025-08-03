# Mermaid 图表示例

本页面展示了如何在 VitePress 中使用 Mermaid 图表。

## 流程图

```mermaid
graph TD
    A[开始] --> B[初始化系统]
    B --> C{条件检查}
    C -->|通过| D[执行主要逻辑]
    C -->|失败| E[错误处理]
    D --> F[结束]
    E --> F
```

## 序列图

```mermaid
sequenceDiagram
    participant 用户
    participant 系统
    participant 数据库
    
    用户->>系统: 登录请求
    系统->>数据库: 验证用户信息
    数据库-->>系统: 返回验证结果
    系统-->>用户: 登录成功/失败
```

## 类图

```mermaid
classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal: +int age
    Animal: +String gender
    Animal: +isMammal()
    
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    
    class Fish{
        -int sizeInFeet
        -canEat()
    }
```

## 饼图

```mermaid
pie
    title 项目技术栈分布
    "Vue" : 42.86
    "JavaScript" : 28.57
    "CSS" : 14.29
    "HTML" : 14.29
```

## 甘特图

```mermaid
gantt
    title 项目开发计划
    dateFormat  YYYY-MM-DD
    section 设计
    需求分析      :done, des1, 2024-01-06,2024-01-10
    原型设计      :active, des2, 2024-01-09, 3d
    UI设计        : des3, after des2, 5d
    section 开发
    前端开发      :2024-01-15, 10d
    后端开发      :2024-01-17, 8d
```

## 脑图示例

```markmap
# 前端面试准备
## HTML
- 语义化标签
- SEO 优化
- Canvas 和 SVG
## CSS
- Flex 布局
- Grid 布局
- 动画和过渡
## JavaScript
- 闭包
- 事件循环
- 原型链
- 异步编程
## 框架
### Vue
- 生命周期
- 组件通信
- Vuex
### React
- Hooks
- 生命周期
- Context API
```

现在你可以在你的博客中使用 Mermaid 图表和 Markmap 脑图了！只需要在代码块中使用 `mermaid` 或 `markmap` 语言标识即可。