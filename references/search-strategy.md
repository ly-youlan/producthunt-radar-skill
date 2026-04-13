# ProductHunt 搜索策略

## 数据源

ProductHunt 主站有 Cloudflare 防护（403），直接 web_fetch 不可用。
采用搜索引擎间接获取 PH 热榜数据，来源包括 CSDN、今日头条、腾讯网等搬运博主。

## 搜索查询模板

按时间范围（`from_time` / `to_time`）配合以下关键词组合进行多轮搜索：

### 第一轮：中文热榜搬运（信息密度最高）
```
producthunt 热榜 本周
producthunt 每日热榜
producthunt 最佳产品 周榜
```

### 第二轮：英文 PH 数据
```
producthunt new launches video audio
producthunt top products this week AI video
```

### 第三轮：细分领域精准搜索
```
producthunt video editor tool
producthunt AI video generator
producthunt audio podcast tool
producthunt screen recorder
producthunt image video converter
producthunt demo recording tool
producthunt subtitle caption tool
```

## 时间范围规则

| 场景 | from_time | to_time |
|------|-----------|---------|
| 本周动态 | 7天前 | 当前时间戳 |
| 本月动态 | 30天前 | 当前时间戳 |
| 今日动态 | 1天前 | 当前时间戳 |

计算方式（Node.js）：
```javascript
Math.floor(Date.now() / 1000) - 604800  // 7 days
```

## 筛选规则

从搜索结果中提取与以下分类匹配的产品，**过滤掉不相关产品**（如 CRM、销售工具、日历应用等）。

### 目标领域关键词
- **视频制作**：video editor, video creation, video maker, clip, trim, cut, splice, montage, 视频编辑, 剪辑
- **视频生成/AI**：AI video, text to video, image to video, video generation, avatar, 数字人, AI视频
- **视频压缩/转换**：video converter, video compressor, format converter, video encoding, transcoding, 视频转换, 格式转换
- **音频处理**：audio editor, podcast, voice, speech, transcription, audio enhancer, noise reduction, 音频处理, 播客, 降噪
- **录屏/Demo**：screen recorder, screen capture, demo, screenshot, walkthrough, tutorial, 录屏, 截屏
- **字幕/翻译**：subtitle, caption, translation, dubbing, 字幕, 配音, 翻译
- **图片处理**：image editor, background removal, image resize, batch image, 图片处理, 背景消除
- **设计/创意**：design tool, UI generator, thumbnail, poster, creative, 海报, 缩略图

### 排除关键词
- CRM, sales, marketing automation
- calendar, scheduling, project management
- VPN, cybersecurity, blockchain
- finance, accounting, banking
- HR, recruiting, hiring

## 结果去重

同一个产品可能在多个搜索结果中出现，按产品名去重，保留信息最完整的版本。
