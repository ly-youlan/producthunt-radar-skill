# ProductHunt Radar 配置

> 填入你的产品信息，即可生成专属竞品动态报告。

---

## 产品配置

你可以配置 **1 个或多个产品**，每个产品会生成一篇独立报告。

```yaml
products:
  - name: "产品名称"
    category: "video-editing"      # 见下方分类参考
    description: "一句话描述产品定位，帮助判断竞品相关性"
    ph_keywords:                  # 关联的行业关键词（用于匹配 RSS 产品）
      - "screen recorder"
      - "video editor"
      - "demo tool"
      - "tutorial maker"
    scan_categories:              # 重点关注的 PH 分类
      - video
      - artificial-intelligence
    scan_depth: "normal"         # normal（最近7天）/ deep（最近30天）
```

### 产品分类参考

| 值 | 说明 |
|---|---|
| `video-editing` | 视频编辑/录制/剪辑 |
| `format-converter` | 格式转换/压缩/编码 |
| `image-editing` | 图片处理/消除/修复 |
| `audio` | 音频处理/TTS/ASR |
| `subtitle` | 字幕/配音/翻译 |
| `other` | 其他 |

---

## 关键词指南

关键词越精准，匹配越准确。建议覆盖：

- **核心功能词**：产品解决什么问题（screen recorder、video converter...）
- **用户场景词**：用户怎么描述这类需求（tutorial、demo、presentation...）
- **竞品参照词**：同赛道的产品是怎么命名的

**示例（视频录制工具）：**
```yaml
ph_keywords:
  - screen recorder
  - screen capture
  - video recorder
  - demo maker
  - tutorial tool
  - presentation recording
  - loom
  - video messaging
```

**示例（格式转换工具）：**
```yaml
ph_keywords:
  - video converter
  - format converter
  - video compressor
  - transcoding
  - video codec
  - mov to mp4
```

---

## 报告保存位置

每篇报告保存到：
```
~/.qclaw/workspace/ph-radar/YYYY-MM-DD_[产品slug]/
├── report.md          # 文字报告
├── poster.html        # 海报 HTML
└── poster.png         # 海报图片
```

---

## 配置示例（多产品）

```yaml
products:
  - name: "DemoMaker"
    category: "video-editing"
    description: "教学/解说视频录制剪辑工具"
    ph_keywords:
      - screen recorder
      - video editor
      - tutorial maker
      - demo tool
    scan_categories:
      - video
      - artificial-intelligence
    scan_depth: "normal"

  - name: "FormatPro"
    category: "format-converter"
    description: "全能格式转换与压缩工具"
    ph_keywords:
      - video converter
      - format converter
      - video compressor
      - transcoding
    scan_categories:
      - video
    scan_depth: "normal"
```
