/**
 * 测试里检查动画、过渡用的工具。
 *
 * 不在操作之后再用 getAnimations() 数「正在播放的动画」：框架的过渡只有 300ms 左右，播完就不在列表里了，
 * 负载高时（WebKit、并行跑满）一次点击加一次查询的往返就可能更久，测试会偶发读到 0。
 * 改成在运行时调用 Element.animate() 的那一刻记下来，事后再取；要看过渡之后的样子，先等它播完。
 */
import type { Locator, Page } from '@playwright/test';

interface Started {
  el: Element;
  anim: Animation;
}
type Recorder = { __bdStarted?: Started[] };

export interface StartedAnimation {
  /** 第一帧和最后一帧里这个属性的值 */
  from: string;
  to: string;
  /** 取出时的播放状态：running / finished 是真的播了，idle 是被取消了 */
  state: AnimationPlayState;
}

/** 从现在起记下这个页面里的每一次 Element.animate()。换页之后要重新调用 */
export async function recordAnimations(page: Page): Promise<void> {
  await page.evaluate(() => {
    const w = window as unknown as Recorder;
    if (w.__bdStarted) return;
    const started: Started[] = (w.__bdStarted = []);
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, ...args: Parameters<Element['animate']>) {
      const anim = animate.apply(this, args);
      started.push({ el: this, anim });
      return anim;
    };
  });
}

/** 取出上次取过之后，target 匹配的元素上开始的、动了 property 的动画 */
export function takeAnimations(target: Locator, property: string): Promise<StartedAnimation[]> {
  return target.evaluateAll((matched, prop) => {
    const els: Element[] = matched;
    const all = (window as unknown as Recorder).__bdStarted;
    if (!all) throw new Error('先调用 recordAnimations(page)');
    const mine = all.filter((s) => els.includes(s.el));
    // 原地删掉取走的：包装过的 animate() 一直往同一个数组里记
    all.splice(0, all.length, ...all.filter((s) => !els.includes(s.el)));
    return mine.flatMap(({ anim }) => {
      const kf = (anim.effect as KeyframeEffect | null)?.getKeyframes() ?? [];
      if (!kf.some((k) => prop in k)) return [];
      const value = (k: ComputedKeyframe | undefined): string => String(k?.[prop]);
      return [{ from: value(kf[0]), to: value(kf[kf.length - 1]), state: anim.playState }];
    });
  }, property);
}

/** 等元素上的动画和过渡全部播完（中途被新过渡替换的，一直等到最后一个） */
export async function settled(target: Locator): Promise<void> {
  await target.evaluate(async (el) => {
    const playing = (): Animation[] => el.getAnimations().filter((a) => a.playState !== 'finished');
    for (let list = playing(); list.length; list = playing())
      await Promise.allSettled(list.map((a) => a.finished));
  });
}
