import { expect, test } from 'vitest';
import { workRuleIssues } from '../../src/lib/work-rules';
import type { WorkData } from '../../src/lib/works';

const base: WorkData = { no: 'A-02', title: 't', group: 'A', year: 2025, type: 'x', collab: '個人', axis: ['COMPUTE'], status: '準備中', claim: 'c' };
const img = { src: '/x.jpg', width: 10, height: 10, format: 'jpg' } as WorkData['cover'];

test('共同で担当なしは NG', () => expect(workRuleIssues({ ...base, collab: '共同' })).toContain('共同作品は myPart が必須'));
test('共同で担当が空白だけでも NG', () => expect(workRuleIssues({ ...base, collab: '共同', myPart: '  ' })).toContain('共同作品は myPart が必須'));
test('共同で担当ありは OK', () => expect(workRuleIssues({ ...base, collab: '共同', myPart: 'GH' })).toEqual([]));
test('公開で cover なしは NG', () => expect(workRuleIssues({ ...base, status: '公開' })).toContain('公開作品は cover が必須'));
test('公開で cover ありは OK', () => expect(workRuleIssues({ ...base, status: '公開', cover: img })).toEqual([]));
test('no の頭文字と group の不一致は NG', () => expect(workRuleIssues({ ...base, no: 'D-02' })).toContain('no の頭文字が group と違う'));
test('no の形式違いは NG', () => expect(workRuleIssues({ ...base, no: 'A2' })).toContain('no は X-00 の形'));
