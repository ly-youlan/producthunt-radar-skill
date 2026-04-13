/**
 * CDP Screenshot Tool - 通过 Chrome DevTools Protocol 精确截图 HTML 页面
 * 
 * 使用方式:
 *   node cdp-screenshot.js <html-path> <output-path> [width] [scale]
 * 
 * 依赖: ws (npm install ws)
 * 
 * 注意: 需要先通过 browser 工具启动 host 浏览器（profile=openclaw），
 *       脚本会自动连接 CDP 端口。
 */

const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

// ===== 配置 =====
const TARGET_WIDTH = parseInt(process.argv[4] || '600');
const SCALE = parseInt(process.argv[5] || '2');
const WAIT_FOR_LOAD = 3000; // 等待 Tailwind CDN + 字体加载
const CDP_PORT_RANGE_START = 28800;
const CDP_PORT_RANGE_END = 28810;

async function findCdpPort() {
  for (let port = CDP_PORT_RANGE_START; port <= CDP_PORT_RANGE_END; port++) {
    try {
      const resp = await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(2000) });
      const pages = await resp.json();
      if (pages.length > 0) {
        const page = pages.find(p => p.type === 'page');
        if (page) return port;
      }
    } catch (e) { /* port not available */ }
  }
  throw new Error(`No CDP page found on ports ${CDP_PORT_RANGE_START}-${CDP_PORT_RANGE_END}`);
}

async function main() {
  if (process.argv.length < 3) {
    console.error('Usage: node cdp-screenshot.js <html-path> <output-path> [width] [scale]');
    process.exit(1);
  }

  const htmlPath = path.resolve(process.argv[2]);
  const outputPath = path.resolve(process.argv[3]);
  
  if (!fs.existsSync(htmlPath)) {
    console.error(`HTML file not found: ${htmlPath}`);
    process.exit(1);
  }

  // 生成带时间戳的文件名
  const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const ext = path.extname(outputPath);
  const base = path.basename(outputPath, ext);
  const dir = path.dirname(outputPath);
  const timestampedPath = path.join(dir, `${base}_${ts}${ext}`);

  console.log(`HTML: ${htmlPath}`);
  console.log(`Output: ${timestampedPath}`);
  console.log(`Viewport width: ${TARGET_WIDTH}, Scale: ${SCALE}`);

  const port = await findCdpPort();
  console.log(`CDP port: ${port}`);

  const pages = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json());
  const page = pages.find(p => p.type === 'page');
  if (!page) { console.error('No page found'); process.exit(1); }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 1;

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const msgId = id++;
      const timeout = setTimeout(() => {
        ws.off('message', handler);
        reject(new Error(`Timeout: ${method}`));
      }, 30000);
      const handler = (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id === msgId) {
          clearTimeout(timeout);
          ws.off('message', handler);
          if (msg.error) reject(new Error(JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  ws.on('open', async () => {
    try {
      await send('Page.enable');

      // Step 1: 设置视口宽度，高度设大一些让内容自然撑开
      await send('Emulation.setDeviceMetricsOverride', {
        width: TARGET_WIDTH,
        height: 3000,
        deviceScaleFactor: 1,
        mobile: false
      });

      // Step 2: 打开 HTML
      const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
      await send('Page.navigate', { url: fileUrl });
      console.log(`Navigated to: ${fileUrl}`);

      // Step 3: 等待内容完全渲染（Tailwind + 字体加载）
      await new Promise(resolve => setTimeout(resolve, WAIT_FOR_LOAD));

      // Step 4: 测量内容真实高度（宽度固定为 TARGET_WIDTH）
      const evalResult = await send('Runtime.evaluate', {
        expression: `JSON.stringify({
          // poster-card 宽度固定，body.offsetWidth 就是实际内容宽度
          bodyW: document.body.offsetWidth,
          // poster-card 内容高度（含滚动）
          card: (() => {
            const el = document.querySelector('.poster-card');
            if (!el) return null;
            const r = el.getBoundingClientRect();
            const s = el.scrollHeight;
            return { height: Math.max(r.height, s), scrollH: s };
          })()
        })`,
        returnByValue: true
      });
      const dims = JSON.parse(evalResult.result.value);
      const clipW = dims.bodyW || TARGET_WIDTH;
      const clipH = (dims.card ? dims.card.height : 1400) + 40; // 加 40px 留底部边距
      console.log(`Content: ${clipW}x${clipH} (bodyW=${dims.bodyW}, cardH=${JSON.stringify(dims.card)})`);

      // Step 5: 截图
      const screenshot = await send('Page.captureScreenshot', {
        format: 'png',
        clip: { x: 0, y: 0, width: clipW, height: clipH, scale: SCALE }
      });

      const buffer = Buffer.from(screenshot.data, 'base64');
      fs.writeFileSync(timestampedPath, buffer);
      console.log(`\nDone! ${timestampedPath}`);
      console.log(`Size: ${clipW * SCALE}x${clipH * SCALE} (${(buffer.length / 1024).toFixed(0)} KB)`);

      await send('Emulation.clearDeviceMetricsOverride');
      ws.close();
      process.exit(0);
    } catch (err) {
      console.error('Error:', err.message);
      process.exit(1);
    }
  });
}

main();
