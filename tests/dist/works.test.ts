import { expect, test } from 'vitest';
import { loadPage, pageExists } from './helpers';

test('公開作品のページがある', () => {
  expect(pageExists('works/nando/')).toBe(true);
  expect(pageExists('works/yatai/')).toBe(true);
  expect(pageExists('works/wajima/')).toBe(true);
});

test('ナンド：見出しと担当', () => {
  const doc = loadPage('works/nando/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ナンドの連鎖');
  expect(doc.querySelector('td.mine')?.text.trim()).toBe('Grasshopper・模型図面・矩計図・3Dプリント');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('A-02');
});

test('修士設計：A-01 の個人作品で、計画の数字と地図の出典を出す', () => {
  const doc = loadPage('works/wajima/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('活動から導かれる建築');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('A-01');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('198');
  expect(doc.text).toContain('国土地理院');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('屋台：数字の帯と3つの工夫、製作費は出さない', () => {
  const doc = loadPage('works/yatai/');
  expect(doc.querySelector('.numbers')).not.toBeNull();
  expect(doc.querySelectorAll('.tips > div').length).toBe(3);
  expect(doc.querySelector('td.mine')?.text.trim()).toBe('設計・制作');
  expect(doc.text).not.toMatch(/\d{1,3}(,\d{3})+円/); // 製作費は設計書9章で未決なので出さない
});

test('作品ページの画像はすべて alt を持つ', () => {
  for (const p of ['works/nando/', 'works/yatai/'])
    for (const img of loadPage(p).querySelectorAll('img')) expect(img.getAttribute('alt')?.trim(), p).toBeTruthy();
});

test('屋台：期間の表記と、資料にない言い方をしない', () => {
  const t = loadPage('works/yatai/').text;
  expect(t).toContain('ほかに構想2週間・設計1か月');
  expect(t).not.toContain('越える');
});

test('品川浦：個人作品として載り、担当欄は出ない', () => {
  const doc = loadPage('works/shinagawa/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('品川浦コモンズ');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-01');
  expect(doc.querySelector('td.mine')).toBeNull();
});

test('図書館：D-03 の個人作品で、卒業設計の次に来る', () => {
  const doc = loadPage('works/library/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('Step up library');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-03');
  expect(doc.querySelector('td.mine')).toBeNull();
});

test('コミュニティセンター：D-04 の個人作品で、図書館の次に来る', () => {
  const doc = loadPage('works/community/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('積層農園');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-04');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('オフィスビル：D-05 の個人作品で、コミュニティセンターの次に来る', () => {
  const doc = loadPage('works/office/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('眺望');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-05');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('卒業設計：D-02 の個人作品で、品川浦と図書館のあいだに来る', () => {
  const doc = loadPage('works/diploma/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('メイド・イン・アイカワ');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-02');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('集合住宅：D-06 の個人作品で、オフィスビルの次に来る', () => {
  const doc = loadPage('works/housing/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('表と裏');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-06');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('谷中の集合住宅：D-07 の個人作品で、建築概要の数字を出し、集合住宅（製図Ⅰ）の次に来る', () => {
  const doc = loadPage('works/yanaka/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('参道につどう');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-07');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('3176');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('ディスプレイウォール：P-01 の共同作品で、担当を書き、軒下の家の次に来る', () => {
  const doc = loadPage('works/displaywall/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ディスプレイウォール');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-01');
  expect(doc.querySelector('td.mine')?.text).toContain('設計・施工管理');
  expect(doc.querySelector('.numbers')?.text).toContain('225');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('SDR：P-02 の共同作品で、担当を書き、ディスプレイウォールの次に来る', () => {
  const doc = loadPage('works/sdr/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('SDレビュー2024の模型');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-02');
  expect(doc.querySelector('td.mine')?.text).toContain('展開図');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('オフィス BT：P-05 の共同作品で、担当と建築概要を出し、SDレビューの模型の次に来る', () => {
  const doc = loadPage('works/office-bt/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('スキップフロア');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-05');
  expect(doc.querySelector('td.mine')?.text).toContain('模型製作');
  expect(doc.querySelector('.numbers')?.text).toContain('606.7');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('軒下の家：D-08 の個人作品で、建築概要を出し、参道につどうの次に来る', () => {
  const doc = loadPage('works/nokishita/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('軒下の家');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-08');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('138');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('ころりんぐりん：P-06 の個人作品で、寸法を出し、スキップフロアの次に来る', () => {
  const doc = loadPage('works/bench/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ころりんぐりん');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-06');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('890');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('研究室の棚：P-07 の個人作品で、寸法を出し、ころりんぐりんの次に来る', () => {
  const doc = loadPage('works/lab-shelf/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('研究室の棚');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-07');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('600');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
});

test('初期の作品（E-01〜E-05）：作品ページがあり、写真には alt と図番号がある', () => {
  const pages = { pavilion: ['col lab void', 'E-01'], light: ['光と時の流れ', 'E-02'], kasanaru: ['重なる家', 'E-03'], nobiru: ['伸びる傾斜', 'E-04'], yochien: ['幼稚園', 'E-05'] } as const;
  for (const [slug, [title, no]] of Object.entries(pages)) {
    const doc = loadPage(`works/${slug}/`);
    expect(doc.querySelector('h1')?.text.trim()).toBe(title);
    expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toBe(no);
    expect(doc.querySelector('td.mine')).toBeNull();
    expect(doc.querySelectorAll('figure').length).toBeGreaterThan(2);
    for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  }
});

test('前後リンクは、目次と同じ時系列の並び（新しい順）でつながる', () => {
  const order = ['wajima', 'yatai', 'aavs', 'nando', 'hikaku', 'nokishita', 'lab-shelf', 'displaywall', 'bench', 'diploma', 'terrain', 'shinagawa', 'shinagawa1', 'fake-fala', 'sdr', 'office-bt', 'library', 'yanaka', 'community', 'office', 'dr-cover', 'yochien', 'housing', 'nobiru', 'kasanaru', 'light', 'pavilion'].filter((id) => pageExists(`works/${id}/`));
  const links = (id: string) => loadPage(`works/${id}/`).querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  order.forEach((id, i) => {
    if (i > 0) expect(links(id)).toContain(`/portfolio/works/${order[i - 1]}/`);
    if (i < order.length - 1) expect(links(id)).toContain(`/portfolio/works/${order[i + 1]}/`);
  });
  expect(links(order.at(-1)!)).toContain('/portfolio/#works');
});
