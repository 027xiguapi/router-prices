# Relay Token Price Comparison

AI API 中继服务的 Token 价格对比工具，基于 Next.js 16 构建。

An open-source token price comparison tool for AI API relay services built with Next.js 16.

## ✨ 功能特性 Features

- 🔍 多模型价格对比（Claude、GPT、Gemini 等）
- 💰 多维度定价展示（按量付费、月付、最低充值）
- 📊 交互式图表和表格
- 🎯 筛选不稳定服务商
- 🌐 双语支持（中文/English）
- 💾 数据库持久化存储
- 📈 可编辑的价格表格

## 🛠️ 技术栈 Tech Stack

- **框架**: Next.js 16.1.2 + React 19
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **数据库**: LibSQL (@libsql/client)
- **图表**: Chart.js + React-Chartjs-2
- **表格**: Handsontable
- **UI 组件**: Radix UI

## 🚀 快速开始 Getting Started

### 安装依赖 Install Dependencies

```bash
pnpm install
```

### 初始化数据库 Initialize Database

```bash
# 初始化数据库表结构并填充初始数据
pnpm db:init

# 或者单独执行数据填充
pnpm db:seed
```

### 启动开发服务器 Start Development Server

```bash
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本 Build for Production

```bash
pnpm build
pnpm start
```

## 📁 项目结构 Project Structure

```
├── app/
│   ├── globals.css           # 全局样式
│   ├── layout.tsx            # 根布局
│   └── page.tsx              # 首页
├── components/
│   ├── ui/                   # UI 基础组件
│   ├── TokenPriceChart.tsx   # 价格图表
│   ├── PriceTable.tsx        # 价格表格
│   └── LanguageSwitcher.tsx  # 语言切换
├── lib/
│   ├── data.ts               # 静态数据
│   ├── db.ts                 # 数据库连接
│   ├── db-operations.ts      # 数据库操作
│   ├── seed-data.ts          # 数据填充
│   ├── i18n.ts               # 国际化
│   ├── utils.ts              # 工具函数
│   └── locales/              # 语言文件
├── scripts/
│   └── init-db.ts            # 数据库初始化脚本
└── .env.example              # 环境变量示例
```

## 💾 数据库配置 Database Configuration

项目使用 LibSQL 作为数据库，支持本地文件和远程连接。

### 本地开发 Local Development

创建 `.env.local` 文件：

```env
DATABASE_URL=file:local.db
```

### 远程数据库 Remote Database (Turso)

```env
DATABASE_URL=libsql://your-database.turso.io
DATABASE_AUTH_TOKEN=your_auth_token
```

### 数据库表结构 Database Schema

1. **model_prices** - 模型价格表
   - 存储每个模型每百万 token 的费用

2. **packages** - 套餐表
   - 记录服务商的套餐价格和充值信息

3. **model_group_multipliers** - 模型分组倍率表
   - 记录不同模型分组的价格倍率

## 📝 可用脚本 Available Scripts

```bash
pnpm dev        # 启动开发服务器
pnpm build      # 构建生产版本
pnpm start      # 启动生产服务器
pnpm lint       # 代码检查
pnpm db:init    # 初始化数据库
pnpm db:seed    # 填充数据库数据
```

## 🤝 贡献 Contributing

欢迎提交 Issue 和 Pull Request！

## 📄 许可证 License

MIT
