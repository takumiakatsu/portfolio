import type { ImageMetadata } from 'astro';

export type Group = 'A' | 'D' | 'P' | 'T' | 'E';
export type Axis = 'READ' | 'COMPUTE' | 'MAKE';

export type WorkData = {
  no: string;
  title: string;
  group: Group;
  year: number;
  type: string;
  collab: '個人' | '共同';
  myPart?: string;
  axis: Axis[];
  status: '公開' | '準備中';
  cover?: ImageMetadata;
  /** 作品を表す小さな線画アイコン（任意）。一覧の作品名の横に出す。 */
  icon?: ImageMetadata;
  coverAlt?: string;
  coverCaption?: string;
  coverPosition?: string;
  claim: string;
  tools?: string[];
  video?: string;
};

export type WorkLike = { id: string; data: WorkData };

export const GROUPS = ['A', 'D', 'P', 'T', 'E'] as const satisfies readonly Group[];
export const GROUP_ORDER: readonly Group[] = GROUPS;
export const AXES = ['READ', 'COMPUTE', 'MAKE'] as const satisfies readonly Axis[];

/** グループ順（A→D→P→T→E）、同じグループの中は no 順。元の配列は変えない。 */
export function sortWorks<T extends WorkLike>(works: T[]): T[] {
  return [...works].sort(
    (a, b) =>
      GROUP_ORDER.indexOf(a.data.group) - GROUP_ORDER.indexOf(b.data.group) ||
      a.data.no.localeCompare(b.data.no),
  );
}

/** 作品ページを作るか：公開済みで、初期の作品（E）でないもの。 */
export function hasPage(w: WorkLike): boolean {
  return w.data.status === '公開' && w.data.group !== 'E';
}

/** ページを持つ作品だけを並べたときの前後。 */
export function pagerNeighbors<T extends WorkLike>(works: T[], id: string): { prev?: T; next?: T } {
  const list = sortWorks(works).filter(hasPage);
  const i = list.findIndex((w) => w.id === id);
  if (i < 0) return {};
  return { prev: list[i - 1], next: list[i + 1] };
}

export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

export function workPath(id: string, base?: string): string {
  return withBase(`works/${id}/`, base);
}

/** 初期の作品（E）は、一覧ページの中のその作品の位置へ。 */
export function earlyPath(id: string, base?: string): string {
  return withBase(`early/#${id}`, base);
}

/** 目次のリンク先：作品ページ、公開済みの初期の作品は一覧ページ、どちらでもなければなし。 */
export function indexHref(w: WorkLike, base?: string): string | undefined {
  if (hasPage(w)) return workPath(w.id, base);
  if (w.data.status === '公開' && w.data.group === 'E') return earlyPath(w.id, base);
  return undefined;
}

export function isValidSlug(s: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
}
