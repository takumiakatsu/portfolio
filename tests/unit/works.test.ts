import { expect, test } from 'vitest';
import { hasPage, listed, indexHref, pagerNeighbors, sortWorks, withBase, workPath } from '../../src/lib/works';
import { w } from './helpers';

test('グループ順→no 順', () =>
  expect(sortWorks([w('D-01'), w('A-03'), w('E-01'), w('A-01')]).map((x) => x.data.no)).toEqual(['A-01', 'A-03', 'D-01', 'E-01']));
test('並べ替えは元の配列を変えない', () => { const l = [w('D-01'), w('A-01')]; sortWorks(l); expect(l[0].data.no).toBe('D-01'); });
test('準備中と E はページなし', () => {
  expect(hasPage(w('A-01', '準備中'))).toBe(false);
  expect(hasPage(w('E-01', '公開', 'E'))).toBe(true);
  expect(hasPage(w('A-02', '公開'))).toBe(true);
});
test('前後は準備中を飛ばす', () => {
  const l = [w('A-01', '準備中'), w('A-02', '公開'), w('A-03', '公開')];
  expect(pagerNeighbors(l, 'a-02').prev).toBeUndefined();
  expect(pagerNeighbors(l, 'a-02').next?.data.no).toBe('A-03');
  expect(pagerNeighbors(l, 'a-03').prev?.data.no).toBe('A-02');
  expect(pagerNeighbors(l, 'a-03').next).toBeUndefined();
});
test('base の結合', () => {
  expect(withBase('works/nando/', '/portfolio')).toBe('/portfolio/works/nando/');
  expect(withBase('/works/nando/', '/portfolio/')).toBe('/portfolio/works/nando/');
  expect(withBase('', '/portfolio')).toBe('/portfolio/');
  expect(withBase('#works', '/portfolio')).toBe('/portfolio/#works');
});
test('workPath', () => expect(workPath('nando', '/portfolio')).toBe('/portfolio/works/nando/'));
test('目次のリンク先：作品ページ（E も）、準備中はなし', () => {
  expect(indexHref(w('A-02', '公開'), '/portfolio')).toBe('/portfolio/works/a-02/');
  expect(indexHref(w('E-01', '公開', 'E'), '/portfolio')).toBe('/portfolio/works/e-01/');
  expect(indexHref(w('E-01', '準備中', 'E'), '/portfolio')).toBeUndefined();
  expect(indexHref(w('A-01', '準備中'), '/portfolio')).toBeUndefined();
});

test('hidden の作品は、ページも目次のリンクも持たない', () => {
  const h = { ...w('A-02', '公開'), data: { ...w('A-02', '公開').data, hidden: true } };
  expect(listed(h)).toBe(false);
  expect(hasPage(h)).toBe(false);
});
