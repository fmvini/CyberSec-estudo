import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../data.js', import.meta.url), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context, { filename: 'data.js' });
const resources = context.window.ROADMAP.resources;
const urls = new Map();
for (const resource of resources) {
  urls.set(resource.url, `${resource.id} · ${resource.name}`);
  if (resource.extraUrl) urls.set(resource.extraUrl, `${resource.id} · curso inicial`);
}

let failures = 0;
for (const [url, label] of urls) {
  let response;
  try {
    response = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(12000) });
    if ([403, 405, 501].includes(response.status)) {
      response = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(12000) });
    }
    console.log(`${response.ok ? 'OK' : 'CHECK'} ${response.status} ${label} — ${url}`);
    if (!response.ok) failures++;
    if (response.body) await response.body.cancel();
  } catch (error) {
    console.log(`ERROR ${label} — ${url} (${error.name}: ${error.message})`);
    failures++;
  }
}
console.log(`\n${urls.size} URLs verificadas; ${failures} com erro/status não OK.`);
if (failures) process.exitCode = 1;
