---
name: ph-radar
description: |
  ProductHunt 产品动态雷达。为出海音视频工具 PM 定期扫描 ProductHunt 上的相关新品动态，
  自动生成精炼摘要 + 海报图片，帮助产品经理洞察市场趋势、发现竞品创意、支撑需求调研决策。
  
  触发场景：
  - 用户问"最近 PH 有什么新工具"、"PH 热榜"、"帮我看看最近有哪些视频/音频工具"
  - 用户要求"调研 XXX 领域的产品"
  - 用户说"生成海报"、"导出图片"（自动触发完整流程）
  - 用户要求定期推送（通过 cron 定时任务触发）
  - 任何涉及 ProductHunt、竞品调研、竞品分析、市场动态、产品动态的查询
---

# PH Radar 2.0 — ProductHunt 竞品动态扫描

## 概述

从 ProductHunt 抓取与音视频工具相关的新产品，生成服务 PM 决策的精简洞察报告 + 可视化海报。

**输出形式**：每次扫描同时输出**文字报告 + 海报图片**
- 文字报告：包含可点击的产品链接，便于直接跳转查看
- 海报图片：用于微信/朋友圈分享，支持快速浏览

**定位**：不是信息罗列，而是**需求调研 + 创意发现**的辅助工具。

**数据源**：
- **主力**：ProductHunt 官方 RSS/Atom feed（`/feed?category=xxx`），实时、可靠
- **辅助**：历史报告比对，实现去重 + 版本追踪

---

## 用户产品线（分析上下文）

扫描时用以下视角评估每款产品：

| 产品线 | 核心能力 | PH 关注重点 |
|--------|---------|------------|
| **UniConverter** | 格式转换 + AI 工具（增强/去水印/压缩） | 同类转换器、画质增强、去水印方案 |
| **DemoCreate** | 教学/解说视频录制剪辑 | 录制工具、剪辑创新、创作体验趋势 |
| **Ani Eraser** | 图片 object removal / 擦除 | 图像消除/修复 AI、交互创新 |

---

## 工作流程

### Step 1：确定扫描范围

| 意图 | 扫描策略 |
|------|---------|
| "最近"、"本周"、"这周" | RSS 最近 7 天 |
| "这月"、"本月" | RSS 最近 30 天 |
| 定时任务（每周推送） | RSS 最近 7 天 |

### Step 2：读取历史报告（去重）

在 `~/.qclaw/workspace/ph-radar/` 目录下读取最近 2-3 份报告，建立已知产品列表。

**已知产品池**包括：
- 产品名（用于精确匹配）
- 首次出现日期
- 最新版本信息（如有）

### Step 3：抓取 RSS 数据

并行请求用户关注的分类 RSS：

```
https://www.producthunt.com/feed?category=video
https://www.producthunt.com/feed?category=audio
https://www.producthunt.com/feed?category=music
https://www.producthunt.com/feed?category=artificial-intelligence
https://www.producthunt.com/feed?category=design-tools
```

使用 `web_fetch` 工具获取 Atom XML，解析 `<entry>` 元素。

### Step 4：去重与版本判断

对每款产品执行四段判断：

| 判断结果 | 标记 | 处理方式 |
|---------|------|---------|
| 已知产品、大厂常规更新 | `🔄 例行更新` | 合并到"本周趋势"一句话带过，**不单独列出** |
| 已知产品、有实质版本变化 | `🆙 v2/v3 更新` | 标注版本号，对比与上次的差异点 |
| 上周已提过（无版本更新） | `🔁 已知` | **完全省略**，不重复出现在报告中 |
| 全新产品首次出现 | `🆕 新品` | 进入精选列表，详细分析 |

**大厂产品判断规则**：
- Google / Meta / Microsoft / Apple / Adobe / ByteDance 等知名企业的产品
- 归为"例行更新"，合并到趋势段落一句话提及，不单独占条目
- 除非该产品是首次在用户关注赛道出现，或有重大功能突破

### Step 5：筛选与分类

按用户产品线相关性筛选：

**保留进入报告的产品类型：**
- 格式转换 / 压缩 / 编码（→ UniConverter 相关）
- 视频录制 / 剪辑 / 教学工具 / Demo 制作（→ DemoCreate 相关）
- 图像消除 / 去水印 / 背景移除 / 修复（→ Ani Eraser 相关）
- 字幕 / 配音 / 翻译（跨产品线参考）
- TTS / ASR / 音频处理（参考 UniConverter 音频功能方向）

**过滤掉的产品类型：**
- CRM、销售、HR、项目管理、日历
- VPN、金融、区块链、游戏（与音视频工具无关）

### Step 6：生成精简版输出

**默认输出精简版**，结构如下：

```
🌙 PH 雷达 · {YYYY-MM-DD} · 出海音视频工具专项

━━━ 💡 本周关键发现 ━━━
（最多 2 条，每条 1 句话讲清为什么重要 + 与用户的产品线关联）

━━━ 🆕 重点新品 ━━━
（筛选最相关的 3-5 个，每个：）
- **产品名** | [链接]
  🎯 解决什么问题 | 值得注意的创意点
  📌 对用户的参考价值（高/中/低）/ 关联产品线

━━━ 🔄 大厂动态速览 ━━━
（本周 Google/Meta/字节等大厂相关产品的简要说明，不单独列条目）

━━━ 🎬 DemoCreate 专项 ━━━
（专门从录制/剪辑/教学视频工具视角筛选，与用户 DemoCreate 产品线直接相关）

━━━ 📊 分类速览 ━━━
（其他分类一行带过，标注"无重大新动态"或简要说明）

━━━ 💎 随手记灵感 ━━━
（3-5 条从本次扫描提炼的创意点或思考，非产品列表）
```

### Step 7：保存报告

保存到：`~/.qclaw/workspace/ph-radar/YYYY-MM-DD.md`

文件名格式固定，每次覆盖历史版本追踪数据（`previous_products` 在文件顶部 frontmatter 记录本次报告包含的所有产品名，供下次报告做去重参照）。

### Step 8：生成可视化海报

**每次扫描必须生成海报图片**，与文字报告一起输出。

#### 8.1 渲染 HTML

将本次扫描结果渲染为 `~/.qclaw/workspace/ph-radar-poster.html`，模板结构：

```html
<!-- 固定结构，内容每次动态生成 -->
<div class="poster-wrap">
  <div class="glass-card">
    <!-- 头部：标题 + 日期 -->
    <!-- 关键发现：1-2 条核心洞察 -->
    <!-- 重点新品：3-5 款，每款含：定位、差异化、PM 参考价值 -->
    <!-- DemoCreate 专项：与用户产品线直接相关的产品分析 -->
    <!-- 灵感标签：6 条可执行的方向判断 -->
    <!-- 底部：署名 -->
  </div>
</div>
```

**设计规范**：
- 风格：简约亮色科技风，玻璃质感 + 圆角 + 渐变阴影
- 配色：蓝紫→橙色渐变背景（`linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f97316 100%)`）
- 技术栈：Tailwind CSS CDN + 内联样式
- **视口宽度**：560px 卡片 + 20px 左右 padding = 600px 容器
- 卡片最大宽度：560px

**⚠️ 白边修复关键 CSS（必须包含）**：
```html
<style>
  html, body { margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f97316 100%); }
  .poster-wrap { padding: 0; } /* 关键：消除白边 */
</style>
```

**内容填充规则**：
- 重点新品：每款必须包含三部分——(1) 一句话定位解决什么问题；(2) 凭什么不一样的差异化点；(3) 对用户的具体参考价值（关联产品线 + 可执行建议）
- DemoCreate 专项：如果没有直接相关新品，改为"本周信号汇总"（提炼 3-4 条交互趋势）
- 灵感标签：每条必须是可落地的方向判断，不是空泛概念

#### 8.2 截图导出图片

**⚠️ 重要：必须使用 cdp-screenshot.js 脚本，禁止使用 Chrome `--screenshot` 命令行（会产生白边）**

**文件命名规范**：
- HTML：`ph-radar-poster_YYYY-MM-DD_HH-mm.html`
- 图片：`screenshot_YYYY-MM-DDTHH-mm-ss.png`
- 文字报告：`report_YYYY-MM-DD_HH-mm.md`
- 全部保存到 `~/.qclaw/workspace/ph-radar/YYYY-MM-DD_assets/` 文件夹
- **禁止覆盖**：每次生成新文件，带时间戳，历史版本全部保留

**截图步骤**：
1. 创建当日文件夹（如不存在）：
   ```
   New-Item -ItemType Directory -Path "C:\Users\<用户>\.qclaw\workspace\ph-radar\YYYY-MM-DD_assets" -Force
   ```
2. 启动浏览器：
   ```
   browser start target=host
   ```
3. 执行 CDP 截图：
   ```
   node scripts/cdp-screenshot.js "<html-path>" "<output-path>" 600 2
   ```
   - 依赖 `ws` 模块（npm install ws）
   - 脚本会自动在文件名中加上时间戳
   - 等待约 3 秒完成
4. 关闭浏览器：
   ```
   browser stop target=host
   ```

**输出目录**：`~/.qclaw/workspace/ph-radar/YYYY-MM-DD_assets/`

#### 8.3 输出给用户

在当前会话中**同时输出**：
1. 文字报告（包含可点击的产品链接）
2. 海报图片文件路径

用户可以直接打开图片查看视觉版，也可以点击文字中的链接深入了解具体产品。

#### 8.4 清理（如不再需要浏览器）
```
browser stop target=host
```

---

## 定时任务配置

用户可随时说"把推送时间改成每周三"来调整。

使用 `qclaw-openclaw` skill 创建 cron：
- **频率**：每周指定日期 09:00（北京时间）
- **payload.kind**：`agentTurn`
- **sessionTarget**：`isolated`
- **触发消息**：见下方

### 定时任务触发词

```
直接输出以下提醒内容，禁止调用message工具：
今天早上，为你整理了本周 ProductHunt 音视频工具动态。
请执行 ph-radar skill，扫描最近7天数据，生成文字报告 + 海报图片，
扫描完成后在当前会话中直接回复结果（文字报告 + 图片文件路径）。
```

---

## 文件结构

```
ph-radar/
├── SKILL.md
├── scripts/
│   └── cdp-screenshot.js    ← CDP 截图脚本（依赖 ws 模块）
├── references/
│   ├── rss-feeds.md          ← RSS 数据源配置
│   └── product-taxonomy.md   ← 产品分类标签体系 + 去重规则
├── YYYY-MM-DD.md             ← 每次报告存档（纯文字版）
└── YYYY-MM-DD_assets/        ← 每次生成的海报资源包
    ├── ph-radar-poster_YYYY-MM-DD_HH-mm.html   ← 海报 HTML 源码
    ├── screenshot_YYYY-MM-DDTHH-mm-ss.png       ← 海报图片
    └── report_YYYY-MM-DD_HH-mm.md              ← 文字报告存档
```

## 注意事项

- **输出形式**：每次扫描同时输出**文字报告 + 海报图片**
- **RSS 无热度数据**：ProductHunt RSS 不含 upvote 数，不强求热度指标
- **大厂产品不过度解读**：知名企业的产品更新频繁，归为"例行更新"即可
- **宁缺毋滥**：没有真正值得关注的新品时，直接说"本周无重大新动态"，不要硬凑
- **海报白边**：禁止使用 Chrome `--screenshot` 命令行，必须用 CDP 方式（见 Step 8.2）