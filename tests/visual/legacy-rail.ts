/**
 * 和参考页比对时用：把框架的侧栏临时改回参考页的尺寸。
 * 第 ⑤ 阶段侧栏有意缩小了一号（导航项 44 → 40、图标 19 → 18、宽 208 → 204、收起 64 → 60、圆角 32 → 30，
 * DESIGN.md · Shapes · 侧栏是胶囊形）。侧栏自己的尺寸由 tests/runtime/shell.spec.ts 检查，
 * 这里还原以后，页面其余部分仍然逐像素和参考页比对。
 */
// 只还原竖排侧栏；≤900 的横向导航条尺寸没变
export const LEGACY_RAIL = `
  @media (min-width: 901px) {
    .bd-app { --bd-rail-width: 208px; --bd-rail-collapsed: 64px; }
    .bd-rail { --bd-rail-icon: 19px; --bd-radius-rail: 32px; }
    .bd-rail > [data-part='brand'] { font-size: 15.5px; }
    .bd-rail [data-part='logo'] { width: 44px; height: 44px; }
    .bd-rail :is(a, button):not([data-part]), .bd-rail [data-part='collapse'] { height: 44px; }
  }
`;
