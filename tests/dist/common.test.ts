import { describe, expect, test } from 'vitest';
import { allHtmlFiles, BASE, loadPage, resolveInternal } from './helpers';

const pages = allHtmlFiles();

test('ページがある', () => expect(pages.length).toBeGreaterThan(1));

describe.each(pages)('%s', (file) => {
  const doc = loadPage(file);

  test('noindex', () =>
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, nofollow'));

  test('lang=ja と title', () => {
    expect(doc.querySelector('html')?.getAttribute('lang')).toBe('ja');
    expect(doc.querySelector('title')?.text.trim()).not.toBe('');
  });

  test('内部リンク・画像・CSS がすべて解決する', () => {
    const urls = [
      ...doc.querySelectorAll('a[href]').map((e) => e.getAttribute('href')!),
      ...doc.querySelectorAll('img[src]').map((e) => e.getAttribute('src')!),
      ...doc.querySelectorAll('link[href]').map((e) => e.getAttribute('href')!),
      ...doc.querySelectorAll('script[src]').map((e) => e.getAttribute('src')!),
    ].filter((u) => u.startsWith('/'));
    for (const u of urls) {
      expect(u.startsWith(BASE), `base の外: ${u}`).toBe(true);
      expect(resolveInternal(u), `解決できない: ${u}`).not.toBeNull();
    }
  });
});

test('About に名前・所属・連絡先の欄', () => {
  const doc = loadPage('about/');
  expect(doc.text).toContain('赤津 拓実');
  expect(doc.text).toContain('東京工芸大学大学院 建築学専攻');
  expect(doc.querySelector('#contact')).not.toBeNull();
});

test('学籍番号がどのページにも出ない', () => {
  for (const f of pages) expect(loadPage(f).text, f).not.toMatch(/2115002/);
});
