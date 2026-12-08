// scripts/build-site.mjs 的类型（测试里会导入）
export interface Doc {
  meta: Record<string, string>;
  body: string;
  source: string;
}
export const SITE_URL: string;
export const GROUPS: [string, string[]][];
export const GUIDES: [string, string][];
export const PAGES: [string, string, string][];
export const SHOWCASE: [string, string, string];
export function readDoc(file: string): Doc;
export function designSection(title: string): string;
export function loadComponents(): Map<string, Doc>;
export function buildLlms(
  docs: Map<string, Doc>,
  order: string[],
  links: { base: string; design: string },
): { index: string; full: string };
export function build(): { pages: number; components: number };
