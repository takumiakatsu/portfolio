import { expect, test } from 'vitest';
import { loadPage, pageExists } from './helpers';

const doc = loadPage('');

test('トップは作品だけ：説明文と3つの軸は ABOUT へ', () => {
  expect(doc.querySelector('h1')!.text).toContain('Works');
  expect(doc.querySelector('.statement')).toBeNull();
  expect(doc.querySelector('.axis')).toBeNull();
  const about = loadPage('about/');
  const axis = about.querySelectorAll('.axis > div').map((d) => d.text);
  expect(axis).toHaveLength(3);
  ['READ', 'COMPUTE', 'MAKE'].forEach((k, i) => expect(axis[i]).toContain(k));
  expect(about.text).toContain('場所を読み、計算で形にし、自分の手でつくる');
});

test('目次（ダイアログ）：no 順、準備中はリンクなし', () => {
  const rows = doc.querySelectorAll('table.index tbody tr');
  expect(rows.map((r) => r.getAttribute('data-no'))).toEqual(['A-01', 'A-02', 'A-03', 'D-01', 'D-02', 'D-03', 'D-04', 'D-05', 'D-06', 'D-07', 'D-08', 'P-01', 'P-02', 'P-05', 'P-06', 'P-07', 'P-08', 'P-09', 'T-03', 'E-01', 'E-02', 'E-03', 'E-04', 'E-05', 'E-06']);
  expect(rows.at(-1)!.querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/dr-cover/');
  expect(rows[0].classList.contains('soon')).toBe(true);
  expect(rows[0].querySelector('a')).toBeNull();
  expect(rows[0].text).toContain('準備中');
  expect(rows[1].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/nando/');
});

test('カード：すべて同じ大きさ（small）。準備中は div、公開はリンク', () => {
  const cards = doc.querySelectorAll('.cards > .card');
  expect(cards).toHaveLength(25);
  for (const c of cards) expect(c.classList.contains('small')).toBe(true);
  expect(cards[0].tagName).toBe('DIV');
  expect(cards[0].classList.contains('soon')).toBe(true);
  expect(cards[1].tagName).toBe('A');
  expect(cards[2].tagName).toBe('A');
});

test('bottom の作品（屋台・ディスプレイウォール・研究室の棚）は、カードの最後に並ぶ', () => {
  const nos = doc.querySelectorAll('.cards > .card').map((c) => c.getAttribute('data-no'));
  expect(nos.slice(-3)).toEqual(['A-03', 'P-01', 'P-07']);
  expect(nos.filter((n) => ['A-03', 'P-01', 'P-07'].includes(n!))).toHaveLength(3);
  // 目次は、番号順のまま
  const rows = doc.querySelectorAll('table.index tbody tr').map((r) => r.getAttribute('data-no'));
  expect(rows.indexOf('A-03')).toBe(2);
});

test('目次ボタンと、25作品の目次', () => {
  expect(doc.querySelector('button.toc-open')?.text.trim()).toBe('目次');
  expect(doc.querySelector('dialog#toc')!.text).toContain('DRAWING LIST — 25 WORKS');
});

test('初期の作品：トップのカードに並び、それぞれ作品ページへ', () => {
  const early = doc.querySelectorAll('.cards > .card').filter((c) => c.getAttribute('data-no')!.startsWith('E-'));
  expect(early.map((c) => c.getAttribute('id'))).toEqual(['pavilion', 'light', 'kasanaru', 'nobiru', 'yochien', 'dr-cover']);
  expect(early.map((c) => c.getAttribute('data-no'))).toEqual(['E-01', 'E-02', 'E-03', 'E-04', 'E-05', 'E-06']);
  for (const c of early) {
    expect(c.tagName).toBe('A');
    expect(c.getAttribute('href')).toBe(`/portfolio/works/${c.getAttribute('id')}/`);
    expect(c.querySelector('img')?.getAttribute('alt')?.trim()).toBeTruthy();
  }
  expect(pageExists('early/')).toBe(false);
});

test('隠した作品（P-03・P-04・T-01・T-02）は、どこにも出ない', () => {
  for (const s of ['gah', 'susono', 'shell', 'tools']) expect(pageExists(`works/${s}/`)).toBe(false);
  for (const n of ['P-03', 'P-04']) expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain(n);
  expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain('T-01');
  expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain('T-02');
});
