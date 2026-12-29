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
  ['EXPLORE', 'PRACTICE', 'SHARE'].forEach((k, i) => expect(axis[i]).toContain(k));
  expect(about.querySelectorAll('.philosophy')).toHaveLength(3);
});

test('目次（ダイアログ）：時系列（古い順）、準備中はリンクなし', () => {
  const rows = doc.querySelectorAll('table.index tbody tr');
  expect(rows.map((r) => r.getAttribute('data-no'))).toEqual(['E-01', 'E-02', 'E-03', 'E-04', 'D-06', 'E-05', 'D-05', 'D-04', 'D-07', 'D-03', 'E-06', 'P-02', 'P-08', 'P-05', 'D-09', 'D-01', 'D-02', 'T-04', 'T-03', 'A-02', 'D-08', 'P-06', 'P-07', 'P-01', 'A-01', 'A-03', 'P-09']);
  expect(rows[0].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/pavilion/');
  expect(rows[24].classList.contains('soon')).toBe(true);
  expect(rows[24].querySelector('a')).toBeNull();
  expect(rows[24].text).toContain('準備中');
  expect(rows[25].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/yatai/');
});

test('カード：すべて同じ大きさ（small）。準備中は div、公開はリンク', () => {
  const cards = doc.querySelectorAll('.cards > .card');
  expect(cards).toHaveLength(27);
  expect(doc.querySelector('#terrain .ph img')).not.toBeNull();
  expect(doc.querySelector('#terrain')?.getAttribute('href')).toBe('/portfolio/works/terrain/');
  for (const c of cards) expect(c.classList.contains('small')).toBe(true);
  expect(cards[24].tagName).toBe('DIV');
  expect(cards[24].classList.contains('soon')).toBe(true);
  expect(cards[25].tagName).toBe('A');
  expect(cards[26].tagName).toBe('A');
});

test('カードは、目次と同じ時系列の並び（古い順）', () => {
  const nos = doc.querySelectorAll('.cards > .card').map((c) => c.getAttribute('data-no'));
  const rows = doc.querySelectorAll('table.index tbody tr').map((r) => r.getAttribute('data-no'));
  expect(nos).toEqual(rows);
  expect(nos.slice(0, 3)).toEqual(['E-01', 'E-02', 'E-03']);
});

test('目次ボタンと、27作品の目次', () => {
  expect(doc.querySelector('button.toc-open')?.text.trim()).toBe('目次');
  expect(doc.querySelector('dialog#toc')!.text).toContain('DRAWING LIST — 27 WORKS');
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
