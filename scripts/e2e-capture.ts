/**
 * End-to-end capture test: drives the real page in headless Chrome over CDP,
 * fills the hero email form, submits it, and verifies the success state.
 *
 * Usage: bun run scripts/e2e-capture.ts [email]
 */
const email = process.argv[2] ?? `test-${Date.now()}@example.com`;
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
  const page = targets.find((t) => t.type === "page");
  if (!page) throw new Error("no page target");

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));

  let id = 0;
  const send = (method: string, params?: any) => rpc(ws, ++id, method, params);

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: "http://localhost:4000/" });
  await sleep(3500);

  // Fill the hero form and submit it.
  const result = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `
      (async () => {
        const form = document.querySelector('#capture-hero form');
        if (!form) return { ok: false, reason: 'no hero form' };
        const input = form.querySelector('input[type=email]');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(email)});
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 300));
        form.querySelector('button[type=submit]').click();
        await new Promise(r => setTimeout(r, 2500));
        const box = document.querySelector('#capture-hero');
        return {
          ok: true,
          text: box ? box.innerText : '',
          hasSuccess: !!document.querySelector('.capture-success'),
        };
      })()
    `,
  });

  const value = result?.result?.value;
  console.log(JSON.stringify({ email, value, raw: result }, null, 2));

  // Pricing tier modal test.
  const tierResult = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `
      (async () => {
        const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Reserve my monitoring spot'));
        if (!btn) return { ok: false, reason: 'no tier button' };
        btn.click();
        await new Promise(r => setTimeout(r, 600));
        const modal = document.querySelector('.modal');
        if (!modal) return { ok: false, reason: 'no modal' };
        const input = modal.querySelector('input[type=email]');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(email.replace("@example.com", "+tier@example.com"))});
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 300));
        modal.querySelector('button[type=submit]').click();
        await new Promise(r => setTimeout(r, 2500));
        const m2 = document.querySelector('.modal');
        return { ok: true, hasSuccess: !!(m2 && m2.querySelector('.capture-success')), text: m2 ? m2.innerText.slice(0,200) : '' };
      })()
    `,
  });
  console.log(JSON.stringify(tierResult?.result?.value, null, 2));

  ws.close();
}

main().catch((e) => {
  console.error("E2E FAILED:", e.message);
  process.exit(1);
});

export {};
