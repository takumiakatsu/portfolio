import type { WorkLike } from '../../src/lib/works';

export function w(no: string, status: '公開' | '準備中' = '公開', group = no[0]): WorkLike {
  return {
    id: no.toLowerCase(),
    data: {
      no, title: no, group: group as WorkLike['data']['group'], year: 2025, type: 'x',
      collab: '個人', axis: ['COMPUTE'], status, claim: 'c',
    },
  };
}
