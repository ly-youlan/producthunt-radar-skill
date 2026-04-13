# PH Radar - ProductHunt 产品动态雷达

> 为出海音视频工具 PM 定期扫描 ProductHunt 上的相关新品动态，自动生成精炼摘要 + 海报图片。

## 功能特性

- **自动扫描**：从 ProductHunt RSS 抓取视频、音频、AI、设计等分类的新品动态
- **智能去重**：基于历史报告去重，区分新品、版本更新、例行更新
- **精准筛选**：按用户产品线（UniConverter / DemoCreate / Ani Eraser）筛选相关产品
- **可视化输出**：同时生成文字报告 + 海报图片，便于分享和存档

## 安装

将整个 `ph-radar` 文件夹复制到 OpenClaw skills 目录：

```bash
# macOS / Linux
cp -r ph-radar ~/.qclaw/skills/

# Windows
xcopy /E /I ph-radar %USERPROFILE%\.qclaw\skills\ph-radar
```

## 使用方式

在 OpenClaw 中直接说：

- "最近 PH 有什么新工具？"
- "帮我看看最近有哪些视频/音频工具"
- "生成海报"、"导出图片"
- "调研 XXX 领域的产品"

## 文件结构

```
ph-radar/
├── SKILL.md                    # Skill 主文件
├── scripts/
│   └── cdp-screenshot.js       # CDP 截图脚本
└── references/
    ├── rss-feeds.md            # RSS 数据源配置
    ├── product-taxonomy.md     # 产品分类标签体系
    ├── search-strategy.md      # 搜索策略
    └── output-template.md      # 输出模板
```

## 依赖

- OpenClaw 运行环境
- Node.js + `ws` 模块（用于 CDP 截图）

```bash
npm install ws
```

## 定时推送

可通过 OpenClaw cron 功能设置每周定时推送：

- "每周一早上 9 点推送 PH 动态"
- "把推送时间改成每周三"

## 输出示例

每次扫描同时输出：
1. **文字报告**：包含可点击的产品链接，便于深入了解
2. **海报图片**：简约科技风设计，适合微信/朋友圈分享

---

Made with 🌙 by 银月
