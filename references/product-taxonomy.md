# 产品分类标签体系 & 去重规则

## 主人产品线标签

| 标签 | 对应产品 | 关注重点 |
|------|---------|---------|
| `🏢 UniConverter` | UniConverter（格式转换+AI工具） | 格式转换、压缩、编码、画质增强、去水印、AI 修图 |
| `🎬 DemoCreate` | DemoCreate（录制剪辑教学视频） | 录屏、屏幕录制、教学视频、剪辑工具、创作体验、演示工具 |
| `🖼️ Ani Eraser` | Ani Eraser（图片擦除 object removal） | 图像消除、物体移除、背景去除、inpainting、修复擦除 |
| `🔗 跨产品线` | 三款产品均可能参考 | 字幕、配音、翻译、TTS/ASR、多模态 |

## 去重判断流程

### 第一步：识别大厂产品

判断是否来自 Google / Meta / Microsoft / Apple / Adobe / ByteDance / OpenAI / Mistral 等知名企业。

- **是** → 进入"大厂动态"段落，一句话说明本次更新内容，不单独列条目
- **否** → 进入第二步

### 第二步：精确匹配已知产品池

读取最近 2 份历史报告，提取所有产品名进行匹配。

- **匹配到** → 有实质性版本更新？→ 标注 `🆙 v2/v3`，列出版本差异
- **匹配到，无版本变化** → `🔁 已知` → **完全省略**
- **未匹配** → `🆕 新品` → 进入精选分析

### 第三步：新品筛选

新品中，按以下优先级保留进入报告：

1. **DemoCreate 相关**（主人主责产品，高优先级）
2. **UniConverter 相关**（格式转换/AI工具方向）
3. **Ani Eraser 相关**（图像消除方向）
4. **跨产品线参考**（TTS/ASR/字幕等）
5. 与主人产品无直接关联但创意点突出的 → 归入"随手记灵感"

---

## 版本追踪字段

每份报告的 frontmatter 记录本次包含的所有产品：

```yaml
---
previous_products:
  - name: "Google Veo 3.1 Lite"
    first_seen: "2026-03-31"
    last_seen: "2026-04-04"
    version_note: "首发轻量版"
  - name: "MAI-Transcribe-1"
    first_seen: "2026-04-02"
    last_seen: "2026-04-04"
    version_note: "新品首发"
---
```

下次扫描时读取这份记录，实现跨报告去重。
