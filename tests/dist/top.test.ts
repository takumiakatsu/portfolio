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

test('目次（ダイアログ）：時系列（新しい順）で、各作品ページへリンクする', () => {
  const rows = doc.querySelectorAll('table.index tbody tr');
  expect(rows.map((r) => r.getAttribute('data-no'))).toEqual(['A-01', 'A-03', 'P-09', 'A-02', 'T-03', 'D-08', 'P-07', 'P-01', 'D-02', 'T-04', 'D-01', 'D-09', 'P-05', 'D-03', 'D-07', 'D-04', 'D-05', 'E-06', 'E-05', 'D-06', 'E-04', 'E-03', 'E-02', 'E-01']);
  expect(rows.at(-1)!.querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/pavilion/');
  expect(rows[0].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/wajima/');
  for (const r of rows) expect(r.classList.contains('soon')).toBe(false);
  expect(rows[1].querySelector('a')?.getAttribute('href')).toBe('/portfolio/works/yatai/');
});

test('カード：すべて同じ大きさ（small）。どれもリンク', () => {
  const cards = doc.querySelectorAll('.cards > .card');
  expect(cards).toHaveLength(24);
  expect(doc.querySelector('#terrain .ph img')).not.toBeNull();
  expect(doc.querySelector('#terrain')?.getAttribute('href')).toBe('/portfolio/works/terrain/');
  for (const c of cards) expect(c.classList.contains('small')).toBe(true);
  for (const c of cards) expect(c.tagName).toBe('A');
});

test('カードは、目次と同じ時系列の並び（新しい順）', () => {
  const nos = doc.querySelectorAll('.cards > .card').map((c) => c.getAttribute('data-no'));
  const rows = doc.querySelectorAll('table.index tbody tr').map((r) => r.getAttribute('data-no'));
  expect(nos).toEqual(rows);
  expect(nos.slice(0, 3)).toEqual(['A-01', 'A-03', 'P-09']);
});

test('目次ボタンと、24作品の目次', () => {
  expect(doc.querySelector('button.toc-open')?.text.trim()).toBe('目次');
  expect(doc.querySelector('dialog#toc')!.text).toContain('DRAWING LIST — 24 WORKS');
});

test('初期の作品：トップのカードに並び、それぞれ作品ページへ', () => {
  const early = doc.querySelectorAll('.cards > .card').filter((c) => c.getAttribute('data-no')!.startsWith('E-'));
  expect(early.map((c) => c.getAttribute('id'))).toEqual(['dr-cover', 'yochien', 'nobiru', 'kasanaru', 'light', 'pavilion']);
  expect(early.map((c) => c.getAttribute('data-no'))).toEqual(['E-06', 'E-05', 'E-04', 'E-03', 'E-02', 'E-01']);
  for (const c of early) {
    expect(c.tagName).toBe('A');
    expect(c.getAttribute('href')).toBe(`/portfolio/works/${c.getAttribute('id')}/`);
    expect(c.querySelector('img')?.getAttribute('alt')?.trim()).toBeTruthy();
  }
  expect(pageExists('early/')).toBe(false);
});

test('隠した作品（P-02・P-03・P-04・P-06・P-08・T-01・T-02）は、どこにも出ない', () => {
  for (const s of ['gah', 'susono', 'shell', 'tools', 'bench', 'fake-fala', 'sdr']) expect(pageExists(`works/${s}/`)).toBe(false);
  for (const n of ['P-02', 'P-03', 'P-04', 'P-06', 'P-08']) expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain(n);
  expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain('T-01');
  expect(doc.querySelectorAll('[data-no]').map((e) => e.getAttribute('data-no'))).not.toContain('T-02');
});

test('絞り込み：一つの作品が複数の項目に入る（ナンドの連鎖、スキップフロア）', () => {
  const buttons = doc.querySelectorAll('.filters button[data-ids]');
  const labels = (id: string) => buttons.filter((b) => b.getAttribute('data-ids')!.split(' ').includes(id)).map((b) => b.text.trim());
  expect(labels('nando')).toEqual(['設計課題', 'コンペ']);
  expect(labels('office-bt')).toEqual(['プロジェクト', 'コンペ']);
  expect(doc.querySelector('#nando .meta')!.text).toContain('設計課題・コンペ');
  for (const c of doc.querySelectorAll('.cards > .card')) expect(labels(c.getAttribute('id')!).length).toBeGreaterThan(0);
});
