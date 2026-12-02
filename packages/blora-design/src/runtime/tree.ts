/**
 * 目录树 bd-tree：点击节点选中（aria-selected，选中底连续滑动）；点文件夹展开 / 收起（高度过渡）；
 * 键盘：上下移动、右展开 / 进入、左收起 / 回到上级、Enter / 空格选中。
 * 键盘焦点落在 role="treeitem" 上（读屏软件读出层级、展开状态），焦点框画在这一行的 data-part="node" 上。
 */
import { define } from './core';
import { glide } from './glide';
import { reducedMotion } from './motion';

const NODE = '[data-part="node"]';
const ITEM = '[role="treeitem"]';

/** 看得见的节点（收起的文件夹里的不算），按显示顺序 */
function visibleItems(tree: HTMLElement): HTMLElement[] {
  return [...tree.querySelectorAll<HTMLElement>(ITEM)].filter(
    (i) => i.querySelector<HTMLElement>(`:scope > ${NODE}`)?.offsetParent != null,
  );
}

function toggle(item: HTMLElement, open?: boolean): void {
  const group = item.querySelector<HTMLElement>(':scope > [role="group"]');
  const expanded = item.getAttribute('aria-expanded') === 'true';
  const next = open ?? !expanded;
  if (next === expanded) return;
  if (!group || reducedMotion()) {
    item.setAttribute('aria-expanded', String(next));
    return;
  }
  group.getAnimations().forEach((a) => a.cancel());
  if (next) {
    item.setAttribute('aria-expanded', 'true');
    const h = group.scrollHeight;
    group.animate(
      [
        { height: '0px', opacity: 0, overflow: 'hidden' },
        { height: `${h}px`, opacity: 1, overflow: 'hidden' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  } else {
    const h = group.getBoundingClientRect().height;
    const anim = group.animate(
      [
        { height: `${h}px`, opacity: 1, overflow: 'hidden' },
        { height: '0px', opacity: 0, overflow: 'hidden' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
    anim.addEventListener('finish', () => item.setAttribute('aria-expanded', 'false'));
  }
}

export function registerTree(): void {
  define('.bd-tree', (tree) => {
    const offGlide = glide(tree, {
      items: NODE,
      active: `[aria-selected="true"] > ${NODE}`,
      // 目录树的选中样式写在父级 treeitem 上，副本做不到逐项选中；文件夹点击是展开，不适合拖拽
      mask: false,
      drag: false,
    });

    const select = (item: HTMLElement): void => {
      if (item.getAttribute('aria-selected') === 'true') return;
      const proceed = tree.dispatchEvent(
        new CustomEvent('bd-change', { bubbles: true, cancelable: true, detail: { item } }),
      );
      if (!proceed || tree.hasAttribute('data-bd-controlled')) return;
      tree
        .querySelectorAll('[role="treeitem"][aria-selected="true"]')
        .forEach((el) => el.setAttribute('aria-selected', 'false'));
      item.setAttribute('aria-selected', 'true');
    };

    const syncFocus = (): void => {
      const items = [...tree.querySelectorAll<HTMLElement>(ITEM)];
      const active = tree.querySelector<HTMLElement>(`${ITEM}[aria-selected="true"]`) ?? items[0];
      for (const i of items) i.tabIndex = i === active ? 0 : -1;
      tree
        .querySelectorAll<HTMLElement>(`${NODE}[tabindex]`)
        .forEach((n) => n.removeAttribute('tabindex'));
    };
    syncFocus();

    const onClick = (e: MouseEvent): void => {
      const node = (e.target as Element | null)?.closest<HTMLElement>(NODE);
      const item = node?.parentElement;
      if (!node || !item || !tree.contains(node)) return;
      if (item.hasAttribute('aria-expanded')) toggle(item);
      else select(item);
      syncFocus();
    };

    const onKey = (e: KeyboardEvent): void => {
      const item = e.target instanceof HTMLElement && e.target.matches(ITEM) ? e.target : null;
      if (!item || !tree.contains(item)) return;
      const nodes = visibleItems(tree);
      const i = nodes.indexOf(item);
      const focus = (n: HTMLElement | undefined): void => {
        if (!n) return;
        for (const x of tree.querySelectorAll<HTMLElement>(ITEM)) x.tabIndex = -1;
        n.tabIndex = 0;
        n.focus();
      };
      const isFolder = item.hasAttribute('aria-expanded');
      const open = item.getAttribute('aria-expanded') === 'true';
      switch (e.key) {
        case 'ArrowDown':
          focus(nodes[i + 1]);
          break;
        case 'ArrowUp':
          focus(nodes[i - 1]);
          break;
        case 'ArrowRight':
          if (isFolder && !open) toggle(item, true);
          else if (isFolder) focus(nodes[i + 1]);
          break;
        case 'ArrowLeft':
          if (isFolder && open) toggle(item, false);
          else focus(item.parentElement?.closest<HTMLElement>(ITEM) ?? undefined);
          break;
        case 'Enter':
        case ' ':
          if (isFolder) toggle(item);
          else select(item);
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    tree.addEventListener('click', onClick);
    tree.addEventListener('keydown', onKey);
    return () => {
      offGlide();
      tree.removeEventListener('click', onClick);
      tree.removeEventListener('keydown', onKey);
    };
  });
}
