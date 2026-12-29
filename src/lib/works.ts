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
  hidden?: boolean;
  /** 同じ制作年の中での並び順（小さいほど先）。 */
  order?: number;
  cover?: ImageMetadata;
  thumbnail?: ImageMetadata;
  thumbnailAlt?: string;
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

/** 制作年の昇順、同年は order 順。order がないものは最後へ、グループ順（A→D→P→T→E）→ no 順。元の配列は変えない。 */
export function sortWorks<T extends WorkLike>(works: T[]): T[] {
  return [...works].sort(
    (a, b) =>
      a.data.year - b.data.year ||
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      GROUP_ORDER.indexOf(a.data.group) - GROUP_ORDER.indexOf(b.data.group) ||
      a.data.no.localeCompare(b.data.no),
  );
}

/** サイトに出す作品か（hidden: true は、どこにも出さない）。 */
export function listed(w: WorkLike): boolean {
  return !w.data.hidden;
}

/** 作品ページを作るか：サイトに出す公開済みの作品すべて（初期の作品も含む）。 */
export function hasPage(w: WorkLike): boolean {
  return listed(w) && w.data.status === '公開';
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

/** 目次のリンク先：作品ページ。ページがなければなし。 */
export function indexHref(w: WorkLike, base?: string): string | undefined {
  return hasPage(w) ? workPath(w.id, base) : undefined;
}

export function isValidSlug(s: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
}
