// 把 GitHub Actions「更新截图基准」最近一次成功运行的截图拉回 tests/__screens__/linux/
// 用法：pnpm screens:pull [运行编号]（不写编号就取最近一次成功的）
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';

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
rmSync(dir, { recursive: true, force: true });
gh('run', 'download', id, '--name', 'screens-linux', '--dir', dir);
console.log(`已从运行 ${id} 拉回 ${dir}，检查差异后提交`);
