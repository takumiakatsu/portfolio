import type { WorkData } from './works';

/** schema だけでは書けない決まり。問題があれば日本語の文を返す（空なら OK）。 */
export function workRuleIssues(d: WorkData): string[] {
  const issues: string[] = [];
  if (d.collab === '共同' && !d.myPart?.trim()) issues.push('共同作品は myPart が必須');
  if (d.status === '公開' && !d.cover) issues.push('公開作品は cover が必須');
  if (!/^[ADPTE]-\d{2}$/.test(d.no)) issues.push('no は X-00 の形');
  else if (d.no[0] !== d.group) issues.push('no の頭文字が group と違う');
  return issues;
}
