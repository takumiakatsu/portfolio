import { readdirSync } from 'node:fs';
import { expect, test } from 'vitest';
import { isValidSlug } from '../../src/lib/works';

test('フォルダ名の決まり', () => {
  expect(isValidSlug('nando')).toBe(true);
  expect(isValidSlug('ナンド')).toBe(false);
  expect(isValidSlug('Nando')).toBe(false);
  expect(isValidSlug('a_b')).toBe(false);
  expect(isValidSlug('-a')).toBe(false);
});
test('実フォルダが全部決まりどおり', () => {
  for (const d of readdirSync('src/content/works')) expect(isValidSlug(d), d).toBe(true);
});
