import { expect, test } from 'vitest';
import { loadPage } from './helpers';

const doc = loadPage('');

test('一本の線と3つの軸', () => {
  const h1 = doc.querySelector('.statement h1')!.text;
  for (const s of ['場所を読み', '計算', '自分の手でつくる']) expect(h1).toContain(s);
  const axis = doc.querySelectorAll('.axis > div').map((d) => d.text);
  expect(axis).toHaveLength(3);
  ['READ', 'COMPUTE', 'MAKE'].forEach((k, i) => expect(axis[i]).toContain(k));
});

test('目次：no 順、準備中はリンクなし', () => {
  const rows = doc.querySelectorAll('table.index tbody tr');
  expect(rows.map((r) => r.querySelector('td.no')!.text.trim())).toEqual(['A-01', 'A-02', 'A-03', 'D-01', 'D-02', 'D-03', 'D-04', 'D-05', 'D-06', 'D-07', 'D-08', 'P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07', 'T-01', 'T-02', 'E-01', 'E-02', 'E-03', 'E-04', 'E-05']);
  expect(rows.at(-1)!.querySelector('a')?.getAttribute('href')).toBe('/portfolio/early/#yochien');
  expect(rows[0].classList.contains('soon')).toBe(true);
  expect(rows[0].querySelector('a')).toBeNull();
  expect(rows[0].text).toContain('準備中');
  expect(rows[1].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/nando/');
});

test('カード：準備中は wide の div、公開 A は half のリンク', () => {
  const cards = doc.querySelectorAll('.cards > .card');
  expect(cards).toHaveLength(20);
  expect(cards[0].tagName).toBe('DIV');
  expect(cards[0].classList.contains('wide') && cards[0].classList.contains('soon')).toBe(true);
  expect(cards[3].tagName).toBe('A');
  expect(cards[3].classList.contains('small')).toBe(true);
  for (const c of cards.slice(1, 3)) {
    expect(c.tagName).toBe('A');
    expect(c.classList.contains('half')).toBe(true);
  }
});

test('作品数の表示', () => expect(doc.querySelector('#works')!.parentNode.text).toContain('DRAWING LIST — 25 WORKS'));

test('初期の作品：トップから一覧ページへ', () =>
  expect(doc.querySelector('p.more a')?.getAttribute('href')).toBe('/portfolio/early/'));

test('初期の作品の一覧：5作品を no 順に並べ、目次のリンク先 id をもつ', () => {
  const early = loadPage('early/');
  expect(early.querySelector('h1')?.text.trim()).toBe('初期の作品');
  const cards = early.querySelectorAll('.cards.early > .card');
  expect(cards.map((c) => c.getAttribute('id'))).toEqual(['pavilion', 'light', 'kasanaru', 'nobiru', 'yochien']);
  expect(cards.map((c) => c.querySelector('.no')!.text)).toEqual(['E-01', 'E-02', 'E-03', 'E-04', 'E-05']);
  for (const img of early.querySelectorAll('img:not(.icon)')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});
