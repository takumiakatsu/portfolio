import { expect, test } from 'vitest';
import { allHtmlFiles, loadPage, pageExists } from './helpers';

test('公開作品のページがあり、準備中はない', () => {
  expect(pageExists('works/nando/')).toBe(true);
  expect(pageExists('works/yatai/')).toBe(true);
  expect(pageExists('works/wajima/')).toBe(false);
});

test('ナンド：見出しと担当', () => {
  const doc = loadPage('works/nando/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ナンドの連鎖');
  expect(doc.querySelector('td.mine')?.text.trim()).toBe('Grasshopper・模型図面・矩計図・3Dプリント');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('A-02');
});

test('ナンドの前後リンクは屋台へ', () => {
  const links = loadPage('works/nando/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/yatai/');
});

test('準備中の作品へのリンクはどこにもない', () => {
  for (const f of allHtmlFiles()) {
    const hrefs = loadPage(f).querySelectorAll('a[href]').map((a) => a.getAttribute('href') ?? '');
    expect(hrefs.some((h) => h.includes('works/wajima')), f).toBe(false);
  }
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

test('屋台の次は品川浦', () => {
  const links = loadPage('works/yatai/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/shinagawa/');
});

test('図書館：D-03 の個人作品で、卒業設計の次に来る', () => {
  const doc = loadPage('works/library/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('Step up library');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-03');
  expect(doc.querySelector('td.mine')).toBeNull();
  const links = loadPage('works/library/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/diploma/');
});

test('コミュニティセンター：D-04 の個人作品で、図書館の次に来る', () => {
  const doc = loadPage('works/community/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('積層農園');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-04');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/library/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/community/');
});

test('オフィスビル：D-05 の個人作品で、コミュニティセンターの次に来る', () => {
  const doc = loadPage('works/office/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('眺望');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-05');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/community/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/office/');
});

test('卒業設計：D-02 の個人作品で、品川浦と図書館のあいだに来る', () => {
  const doc = loadPage('works/diploma/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('メイド・イン・アイカワ');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-02');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = doc.querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/shinagawa/');
  expect(links).toContain('/portfolio/works/library/');
});

test('集合住宅：D-06 の個人作品で、オフィスビルの次に来る', () => {
  const doc = loadPage('works/housing/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('表と裏');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-06');
  expect(doc.querySelector('td.mine')).toBeNull();
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/office/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/housing/');
});

test('谷中の集合住宅：D-07 の個人作品で、建築概要の数字を出し、集合住宅（製図Ⅰ）の次に来る', () => {
  const doc = loadPage('works/yanaka/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('参道につどう');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-07');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('3176');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/housing/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/yanaka/');
});

test('ディスプレイウォール：P-01 の共同作品で、担当を書き、軒下の家の次に来る', () => {
  const doc = loadPage('works/displaywall/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ディスプレイウォール');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-01');
  expect(doc.querySelector('td.mine')?.text).toContain('設計・施工管理');
  expect(doc.querySelector('.numbers')?.text).toContain('225');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/nokishita/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/displaywall/');
});

test('SDR：P-02 の共同作品で、担当を書き、ディスプレイウォールの次に来る', () => {
  const doc = loadPage('works/sdr/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('SDレビュー2024の模型');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-02');
  expect(doc.querySelector('td.mine')?.text).toContain('展開図');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/displaywall/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/sdr/');
});

test('オフィス BT：P-05 の共同作品で、担当と建築概要を出し、SDレビューの模型の次に来る', () => {
  const doc = loadPage('works/office-bt/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('スキップフロア');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-05');
  expect(doc.querySelector('td.mine')?.text).toContain('模型製作');
  expect(doc.querySelector('.numbers')?.text).toContain('606.7');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/sdr/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/office-bt/');
});

test('軒下の家：D-08 の個人作品で、建築概要を出し、参道につどうの次に来る', () => {
  const doc = loadPage('works/nokishita/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('軒下の家');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('D-08');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('138');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/yanaka/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/nokishita/');
});

test('ころりんぐりん：P-06 の個人作品で、寸法を出し、スキップフロアの次に来る', () => {
  const doc = loadPage('works/bench/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('ころりんぐりん');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-06');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('890');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/office-bt/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/bench/');
});

test('研究室の棚：P-07 の個人作品で、寸法を出し、ころりんぐりんの次に来る', () => {
  const doc = loadPage('works/lab-shelf/');
  expect(doc.querySelector('h1')?.text.trim()).toBe('研究室の棚');
  expect(doc.querySelector('.work-head')?.getAttribute('data-no')).toContain('P-07');
  expect(doc.querySelector('td.mine')).toBeNull();
  expect(doc.querySelector('.numbers')?.text).toContain('600');
  for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim()).toBeTruthy();
  const links = loadPage('works/bench/').querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links).toContain('/portfolio/works/lab-shelf/');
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

test('初期の作品の前後リンクがつながり、最後の E-06 の次は一覧', () => {
  const links = (slug: string) => loadPage(`works/${slug}/`).querySelectorAll('.pager a').map((a) => a.getAttribute('href'));
  expect(links('pavilion')).toContain('/portfolio/works/light/');
  expect(links('light')).toContain('/portfolio/works/kasanaru/');
  expect(links('yochien')).toContain('/portfolio/works/dr-cover/');
  expect(links('dr-cover')).toContain('/portfolio/#works');
});
