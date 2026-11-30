import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';

// このリポジトリは公開される。顔が写った写真や非公開のメモは、どのコミットにも入れない。
const FORBIDDEN = [/^docs\//, /yatai-\d{4}/, /y-1017/, /y-pxl/, /y-midori/, /y-make06(17|19)/, /設計\.md$/, /実装計画\.md$/];

function git(cmd: string): string[] {
  return execSync(`git -c core.quotepath=false ${cmd}`, { encoding: 'utf8' }).split('\n').filter(Boolean);
}

// git の外（展開しただけのコピーなど）では確かめようがないので飛ばす
describe.skipIf(!existsSync('.git'))('公開リポジトリ', () => {
test('いまのファイルに公開しないものがない', () => {
  for (const f of git('ls-files')) for (const re of FORBIDDEN) expect(re.test(f), f).toBe(false);
});

test('履歴のどのコミットにも公開しないものがない', () => {
  for (const f of git('log --all --name-only --pretty=format:')) for (const re of FORBIDDEN) expect(re.test(f), f).toBe(false);
});

test('ビルド結果の検査テストがリポジトリに入っている', () => {
  const files = git('ls-files tests/dist');
  expect(files).toContain('tests/dist/common.test.ts');
  expect(files).toContain('tests/dist/works.test.ts');
});
});
