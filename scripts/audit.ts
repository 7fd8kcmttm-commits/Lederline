/**
 * Audits the running page for design-spec compliance:
 * heading line counts, section band rhythm, token usage, overflow.
 */
const PORT = 9222;

async function cdpTargets(): Promise<any[]> {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
  return res.json();
}

function rpc(ws: WebSocket, id: number, method: string, params: any = {}) {
  return new Promise<any>((resolve, reject) => {
    const onMessage = (ev: MessageEvent) => {
      const msg = JSON.parse(ev.data as string);
      if (msg.id === id) {
        ws.removeEventListener("message", onMessage);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    };
    ws.addEventListener("message", onMessage);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const targets = await cdpTargets();
  const page = targets.find((t) => t.type === "page")!;
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const send = (method: string, params?: any) => rpc(ws, ++id, method, params);

  await send("Page.enable");
  await send("Runtime.enable");

  for (const width of [1280, 375]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 500,
    });
    await send("Page.navigate", { url: "http://localhost:4000/" });
    await sleep(3000);

    const res = await send("Runtime.evaluate", {
      returnByValue: true,
      awaitPromise: true,
      expression: `
        (() => {
          const lineCount = (el) => {
            const lh = parseFloat(getComputedStyle(el).lineHeight) || 1;
            return Math.round(el.getBoundingClientRect().height / lh);
          };
          const headings = [...document.querySelectorAll('h1,h2')].map(h => ({
            text: h.textContent.trim().slice(0, 40),
            fontSize: getComputedStyle(h).fontSize,
            family: getComputedStyle(h).fontFamily.split(',')[0],
            lines: lineCount(h),
            lastWord: h.textContent.trim().split(/\\s+/).pop(),
          }));
          const sections = [...document.querySelectorAll('main > section')].map(s => ({
            id: s.id,
            bg: getComputedStyle(s).backgroundColor,
          }));
          const overflow = [...document.querySelectorAll('body *')]
            .filter(e => e.getBoundingClientRect().right > window.innerWidth + 1)
            .map(e => e.tagName + '.' + (e.className || '').toString().slice(0,40));
          const monoCount = [...document.querySelectorAll('.mono, .report-value, .tier-price')]
            .filter(e => !getComputedStyle(e).fontFamily.includes('Plex'))
            .length;
          return { width: window.innerWidth, headings, sections, overflow: [...new Set(overflow)].slice(0,10), monoCount };
        })()
      `,
    });
    console.log(JSON.stringify(res.result.value, null, 1));
  }
  ws.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

export {};
