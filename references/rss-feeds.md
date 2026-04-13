# ProductHunt RSS 数据源

## 官方 RSS Feed

ProductHunt 提供官方 Atom RSS feed，无需认证，可直接访问：

### 基础 URL
```
https://www.producthunt.com/feed
```

### 按分类过滤
```
https://www.producthunt.com/feed?category=video
https://www.producthunt.com/feed?category=audio
https://www.producthunt.com/feed?category=music
https://www.producthunt.com/feed?category=artificial-intelligence
https://www.producthunt.com/feed?category=design-tools
```

## 主人关注的分类

| 分类 | RSS URL | 说明 |
|------|---------|------|
| 🎬 视频 | `/feed?category=video` | 视频编辑、生成、压缩 |
| 🎵 音频 | `/feed?category=audio` | 音频处理、转录 |
| 🎶 音乐 | `/feed?category=music` | 音乐制作、采样 |
| 🤖 AI | `/feed?category=artificial-intelligence` | AI 生成工具 |
| 🎨 设计 | `/feed?category=design-tools` | 图片处理、设计工具 |

## 抓取策略

1. **并行抓取**：同时请求 5 个分类的 RSS，提高效率
2. **增量处理**：记录上次抓取的最新 entry id，避免重复处理
3. **解析 Atom XML**：提取 `<entry>` 中的 `<title>`、`<content>`、`<link>`、`<published>`

## RSS Entry 结构

```xml
<entry>
  <id>tag:www.producthunt.com,2005:Post/1114534</id>
  <published>2026-04-02T09:44:30-07:00</published>
  <updated>2026-04-03T08:54:25-07:00</updated>
  <link rel="alternate" type="text/html" href="https://www.producthunt.com/products/xxx"/>
  <title>产品名</title>
  <content type="html">
    &lt;p&gt;一句话描述&lt;/p&gt;
    &lt;p&gt;&lt;a href="..."&gt;Discussion&lt;/a&gt; | &lt;a href="..."&gt;Link&lt;/a&gt;&lt;/p&gt;
  </content>
  <author>
    <name>作者名</name>
  </author>
</entry>
```

## 注意

- RSS 返回的是最近发布的产品，不一定是当天热榜
- 如需热榜数据（按票数排序），仍需搜索引擎方案作为补充
- RSS 数据更实时，但缺少 upvote 等热度指标
