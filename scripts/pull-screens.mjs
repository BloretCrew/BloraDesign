// 把 GitHub Actions「更新截图基准」最近一次成功运行的截图拉回 tests/__screens__/linux/
// 用法：pnpm screens:pull [运行编号]（不写编号就取最近一次成功的）
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const gh = (...args) =>
  execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
const id =
  process.argv[2] ??
  gh(
    'run',
    'list',
    '--workflow',
    'screens.yml',
    '--status',
    'success',
    '--limit',
    '1',
    '--json',
    'databaseId',
    '-q',
    '.[0].databaseId',
  ).trim();
if (!id) {
  console.error('没有找到成功运行过的「更新截图基准」');
  process.exit(1);
}
const dir = 'tests/__screens__/linux';
// 先下载到临时目录，成功了再替换：下载中途断开时不会把现有的基准删掉
const tmp = mkdtempSync(join(tmpdir(), 'bd-screens-'));
let tries = 0;
for (;;) {
  try {
    gh('run', 'download', id, '--name', 'screens-linux', '--dir', tmp);
    break;
  } catch (e) {
    if (++tries >= 3) throw e;
    console.error(`下载失败，重试（${tries}/3）`);
  }
}
// 和现有基准在测试的容差以内（threshold 0.02、不超过 60 个像素，见 tests/visual/screens.spec.ts）的保留旧文件：
// 同一页面重截一次，PNG 的字节会因为极小的抖动而不同，换掉只会让提交里多出没有意义的改动
const same = (a, b) => {
  const x = PNG.sync.read(readFileSync(a));
  const y = PNG.sync.read(readFileSync(b));
  if (x.width !== y.width || x.height !== y.height) return false;
  return pixelmatch(x.data, y.data, null, x.width, x.height, { threshold: 0.02 }) <= 60;
};
mkdirSync(dir, { recursive: true });
const fresh = new Set(readdirSync(tmp));
let changed = 0;
for (const f of fresh) {
  const old = join(dir, f);
  if (existsSync(old) && same(old, join(tmp, f))) continue;
  cpSync(join(tmp, f), old);
  changed++;
}
// 不再截的页面：基准一起删掉
for (const f of readdirSync(dir)) {
  if (fresh.has(f)) continue;
  rmSync(join(dir, f));
  changed++;
}
rmSync(tmp, { recursive: true, force: true });
console.log(`已从运行 ${id} 拉回 ${dir}：${changed} 张有变化，检查差异后提交`);
