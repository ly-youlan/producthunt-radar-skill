# ProductHunt Radar

> 为产品经理定期扫描 ProductHunt 上的竞品动态，自动生成精炼摘要 + 海报图片。

## 特性

- **多产品分报**：每个产品独立生成一篇报告，信息更聚焦
- **可配置**：填入你的产品信息即可使用，无需修改代码
- **智能去重**：基于历史报告去重，避免重复信息
- **可视化输出**：文字报告 + 海报图片，便于分享

## 快速开始

### 1. 安装

\\\ash
# macOS / Linux
git clone https://github.com/ly-youlan/producthunt-radar-skill.git
cp -r producthunt-radar-skill/ph-radar ~/.qclaw/skills/

# Windows
git clone https://github.com/ly-youlan/producthunt-radar-skill.git
xcopy /E /I producthunt-radar-skill\ph-radar %USERPROFILE%\.qclaw\skills\ph-radar
\\\

### 2. 配置

复制配置模板并填入你的产品信息：

\\\ash
cp ph-radar/CONFIG.example.md ph-radar/CONFIG.md
\\\

编辑 CONFIG.md，填入：

`yaml
products:
  - name: "你的产品名"
    category: "video-editing"
    description: "一句话描述产品定位"
    ph_keywords:
      - "screen recorder"
      - "video editor"
    scan_categories:
      - video
      - artificial-intelligence
`

### 3. 使用

在 OpenClaw 中直接说：

- "PH 雷达" / "扫一下 PH"
- "看看最近 [产品名] 相关的工具"
- "调研 AI 视频产品"

## 文件结构

\\\
ph-radar/
├── SKILL.md                    # Skill 主文件
├── CONFIG.example.md           # 配置模板
├── references/
│   ├── rss-feeds.md           # RSS 数据源
│   └── search-strategy.md     # 搜索策略
└── scripts/
    └── cdp-screenshot.js      # CDP 截图脚本
\\\

## 依赖

- OpenClaw 运行环境
- Node.js + ws 模块

\\\ash
npm install ws
\\\

## License

MIT
