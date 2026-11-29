import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, expect, test } from 'vitest';
import Compare from '../../src/components/mdx/Compare.astro';
import Figure from '../../src/components/mdx/Figure.astro';
import InOut from '../../src/components/mdx/InOut.astro';
import Numbers from '../../src/components/mdx/Numbers.astro';
import Tips from '../../src/components/mdx/Tips.astro';
import Video from '../../src/components/mdx/Video.astro';

let c: AstroContainer;
beforeAll(async () => { c = await AstroContainer.create(); });

const img = { src: '/x.jpg', width: 10, height: 10, format: 'jpg' };

test('Figure：FIG 番号・alt・キャプション', async () => {
  const html = await c.renderToString(Figure, { props: { src: img, alt: '白い模型', caption: '模型', fig: 3 } });
  expect(html).toContain('class="figure"');
  expect(html).toContain('FIG. 03');
  expect(html).toContain('alt="白い模型"');
  expect(html).toContain('模型');
});

test('InOut：入力の間に + と出力の前に ↓', async () => {
  const html = await c.renderToString(InOut, { slots: { inputs: '<i>A</i><i>B</i>', default: '<b>OUT</b>' } });
  expect(html).toContain('class="flow"');
  expect(html).toContain('<b>OUT</b>');
  expect(html).toContain('↓');
});

test('Numbers：値と単位とラベル', async () => {
  const html = await c.renderToString(Numbers, { props: { items: [{ value: '103', unit: '本', label: 'FRAMES' }] } });
  expect(html).toContain('class="numbers"');
  expect(html).toMatch(/103<small[^>]*>本<\/small>/);
  expect(html).toContain('FRAMES');
});

test('Compare：既定のラベル', async () => {
  const html = await c.renderToString(Compare, { props: { before: '前', after: '後' } });
  expect(html).toContain('class="compare"');
  expect(html).toContain('最初の案');
  expect(html).toContain('実現した案');
});

test('Tips：01 から番号', async () => {
  const items = ['a', 'b', 'c'].map((t) => ({ title: t, text: t }));
  const html = await c.renderToString(Tips, { props: { items } });
  for (const n of ['01', '02', '03']) expect(html).toContain(`>${n}<`);
});

test('Video：youtu.be と watch?v= の両方を埋め込みに', async () => {
  for (const url of ['https://youtu.be/abc123', 'https://www.youtube.com/watch?v=abc123']) {
    const html = await c.renderToString(Video, { props: { url, title: '動画' } });
    expect(html).toContain('https://www.youtube-nocookie.com/embed/abc123');
    expect(html).toContain('loading="lazy"');
  }
});

test('Video：url なしなら何も出さない', async () => {
  const html = await c.renderToString(Video, { props: { title: '動画' } });
  expect(html.trim()).toBe('');
});
