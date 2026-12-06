/**
 * 文档（site/）和给 AI 的入口：每个组件都有一页、写法完整，llms.txt 链到每一页。
 * 页面本身能不能通过 blora check 由 pnpm check:site 检查。
 */
import { describe, expect, it } from 'vitest';
import { COMPONENTS } from '../../check/src/html';
import { buildLlms, designSection, GROUPS, loadComponents } from '../../../scripts/build-site.mjs';

const docs = loadComponents();
const components = [...COMPONENTS].map((c) => c.replace(/^bd-/, '')).sort();
// 组件的一种写法单独成页（选择块、选项卡片）：frontmatter 的 code 写出它用的组件和属性
const variants = [...docs].filter(([, d]) => d.meta.code).map(([n]) => n);
const names = [...components, ...variants].sort();
const order = GROUPS.flatMap(([, n]) => n);

describe('文档站', () => {
  it('分组正好覆盖全部组件，不重复', () => {
    expect([...order].sort()).toEqual(names);
    expect(new Set(order).size).toBe(order.length);
  });

  it('每个组件都有一页文档', () => {
    expect([...docs.keys()].sort()).toEqual(names);
  });

  it('单独成页的写法指向已有的组件', () => {
    for (const name of variants) {
      const code = docs.get(name)?.meta.code ?? '';
      expect(components, `${name}: ${code}`).toContain(code.match(/^bd-([a-z-]+)/)?.[1]);
      expect(components, `${name} 不能和组件重名`).not.toContain(name);
    }
  });

  for (const name of names) {
    const doc = docs.get(name);
    if (!doc) continue;
    describe(`bd-${name}`, () => {
      it('有中文名和一句话说明；design 指向 DESIGN.md 里存在的一节', () => {
        expect(doc.meta.title).toBeTruthy();
        expect(doc.meta.summary).toBeTruthy();
        // 写到 HTML 标签时要放进反引号，否则在页头和索引里会被当成真的元素（比如一个能展开的 <details>）
        const bare = (doc.meta.summary ?? '').replace(/`[^`]*`/g, '');
        expect(bare, '反引号外面不能有 <标签>').not.toMatch(/<[a-z!/]/i);
        if (doc.meta.design) expect(() => designSection(doc.meta.design ?? '')).not.toThrow();
      });

      it('有 HTML 示例、写法，以及「这样写 / 不要这样写」对照', () => {
        expect(doc.body).toMatch(/```html/);
        expect(doc.body).toMatch(/^## 写法$/m);
        expect(doc.body).toMatch(/```html do\n/);
        expect(doc.body).toMatch(/```html dont\n/);
        for (const part of (doc.meta.code ?? `bd-${name}`).split(' '))
          expect(doc.body).toContain(part);
      });

      it('实时示例没有用省略号代替的内容，可以直接复制', () => {
        const live = [...doc.body.matchAll(/```html (?:preview|canvas)\n([\s\S]*?)```/g)];
        for (const [, code] of live) expect(code).not.toMatch(/>\s*(…|\.\.\.)\s*</);
      });
    });
  }

  it('llms.txt 链到每个组件的 Markdown；npm 包里用相对路径', () => {
    const { index } = buildLlms(docs, order, { base: './docs/', design: './DESIGN.md' });
    for (const n of order) expect(index).toContain(`(./docs/components/${n}.md)`);
    expect(index).toContain('(./DESIGN.md)');
  });
});
