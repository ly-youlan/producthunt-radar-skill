# ProductHunt Radar

为产品经理定期扫描 ProductHunt 上的竞品动态，自动生成精炼摘要 + 海报图片。

---

## 🔧 首次使用：配置你的产品

编辑同目录下的 `CONFIG.md`，填入你的产品信息：

```yaml
products:
  - name: "你的产品名"
    category: "video-editing"        # video-editing | format-converter | image-editing | audio | subtitle | other
    description: "一句话描述产品定位"
    ph_keywords:                     # 扫描时关联的行业关键词
      - "screen recorder"
      - "video editor"
      - "tutorial maker"
    scan_categories:                 # 重点关注的 ProductHunt 分类
      - video
      - artificial-intelligence
```

多个产品 → 生成多篇独立报告，每篇聚焦一个产品线。

---

## 使用方式

在 OpenClaw 中直接说：

- "PH 雷达" / "扫一下 PH"
- "看看最近 [产品名] 相关的工具"
- "生成海报"
- "调研视频工具" / "调研 AI 视频产品"

---

## 工作流程

### Step 1：读取配置

从 `CONFIG.md` 读取用户的产品列表、关键词、关注分类。

### Step 2：抓取 RSS 数据

并行请求 ProductHunt 分类 RSS：

```
https://www.producthunt.com/feed?category=video
https://www.producthunt.com/feed?category=audio
https://www.producthunt.com/feed?category=artificial-intelligence
https://www.producthunt.com/feed?category=design-tools
```

使用 `web_fetch` 工具获取 Atom XML，解析 `<entry>` 元素。

### Step 3：按产品线分组筛选

每个产品单独筛选：

1. 用该产品的 `ph_keywords` 匹配产品名/描述
2. 用 `scan_categories` 过滤分类
3. 与历史报告去重（已知产品无版本变化则跳过）

### Step 4：生成产品专属报告

每个产品生成一篇独立报告，结构如下：

```
## 🔍 [产品名] 专项报告 · {日期}

### 💡 关键发现
（与该产品线最相关的 1-2 条洞察）

### 🆕 新品发现
（最相关的 3-5 个，每个：）
- **产品名** | [链接]
  解决什么问题 | 差异化点
  对 [产品名] 的参考价值

### 🔄 同类动态
（其他相关但非核心的产品，一句话带过）

### 💡 PM 建议
（从本次扫描提炼的 2-3 条可执行建议）
```

### Step 5：保存 & 生成海报

每个产品独立保存：
- `ph-radar/YYYY-MM-DD_[product-slug]/report.md`
- `ph-radar/YYYY-MM-DD_[product-slug]/poster.html` + `poster.png`

---

## 海报设计规范

- 风格：简约科技风，玻璃质感 + 圆角 + 渐变
- 配色：蓝紫→橙色渐变背景（`linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f97316 100%)`）
- 宽度：600px 容器，560px 卡片
- **必须使用 CDP 截图**（`scripts/cdp-screenshot.js`），禁止 Chrome 命令行截图

---

## 文件结构

```
ph-radar/
├── SKILL.md
├── CONFIG.md                      ← 用户填自己的产品配置（勿上传 Git）
├── CONFIG.example.md              ← 配置模板（可上传）
├── references/
│   ├── rss-feeds.md              ← 数据源说明
│   └── search-strategy.md        ← 搜索策略
└── scripts/
    └── cdp-screenshot.js         ← CDP 截图脚本
```

---

## 去重规则

| 情况 | 处理 |
|------|------|
| 首次出现的新品 | 详细分析 |
| 已知产品有版本更新 | 标注版本变化 |
| 已知产品无变化 | 跳过（不重复出现） |
| 大厂例行更新 | 一句话带过，不单独列 |

---

## 注意事项

- 每个产品独立生成报告，信息更聚焦
- 如只配置了 1 个产品，则只生成 1 篇
- 没有匹配的新品时，直接说明"本期无重大动态"
- 海报白边问题：必须用 CDP 方式截图
