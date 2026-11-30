// 无头 Chrome：校验脚本（validate.mjs --browser）和示例测试台（demo-harness.mjs）共用。
// 启动浏览器、连上调试端口、开一个标签页，返回给标签页发命令的工具和页面上冒出来的错误。
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * s(method, params) 给标签页发一条调试协议命令；ev(表达式) 在页面里求值并取回结果；
 * logs 收集页面抛出的异常和 console.error；close() 关掉浏览器并删掉临时用户目录。
 */
export async function openChrome() {
  const chromePath = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((p) => existsSync(p));
  if (!chromePath) throw new Error('没找到 Chrome / Chromium');
  const profile = mkdtempSync(join(tmpdir(), 'kb-'));
  const chrome = spawn(
    chromePath,
    ['--headless=new', '--hide-scrollbars', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'],
    { stdio: 'ignore' },
  );
  const close = async () => {
    chrome.kill();
    await sleep(300);
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {}
  };
  try {
    for (let i = 0; i < 100 && !existsSync(join(profile, 'DevToolsActivePort')); i++) await sleep(100);
    await sleep(200);
    const [port, path] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').trim().split('\n');
    const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
    await new Promise((r) => (ws.onopen = r));
    let seq = 0;
    const pend = new Map(),
      logs = [];
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id) {
        pend.get(m.id)?.(m);
        pend.delete(m.id);
      } else if (m.method === 'Runtime.exceptionThrown')
        logs.push(
          '异常 ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0],
        );
      else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error')
        logs.push(
          'console.error ' +
            m.params.args
              .map((a) => a.value ?? a.description)
              .join(' ')
              .slice(0, 200),
        );
    };
    const send = (method, params = {}, sessionId) =>
      new Promise((r) => {
        const id = ++seq;
        pend.set(id, r);
        ws.send(JSON.stringify({ id, method, params, sessionId }));
      });
    const {
      result: { targetId },
    } = await send('Target.createTarget', { url: 'about:blank' });
    const {
      result: { sessionId },
    } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId);
    await s('Runtime.enable');
    await s('Page.enable');
    const ev = async (expression) =>
      (await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result?.value;
    return { s, ev, logs, close };
  } catch (e) {
    await close();
    throw e;
  }
}
