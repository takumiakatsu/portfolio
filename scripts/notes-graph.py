"""Obsidian の日ごとの記録と概念ノートのつながりを、About の動く図のデータにする。

使い方: python scripts/notes-graph.py <vault のフォルダ>
公開リポジトリに入るので、ノートの中身・日・ファイル名は書き出さない（年月と、概念ノートとのつながりだけ）。
作品のノートは、サイトに載せている作品だけ名前を出す。
"""
import glob, json, os, re, sys

vault = sys.argv[1]
HIDE = {'Tunny', 'Karamba3D'}  # 名前を出さず、点だけにする
SHOW = {'AA Visiting School': 'AA Visiting School', '修士設計 輪島': '修士設計'}
link = re.compile(r'\[\[([^\]|#]+)')


def read(p):
    with open(p, encoding='utf-8', errors='replace') as f:
        return f.read()


kinds = {}
for p in glob.glob(os.path.join(glob.escape(vault), 'Notes', '*.md')):
    m = re.search(r'^category:\s*(plugin|project|topic)\s*$', read(p), re.M)
    if m:
        kinds[os.path.basename(p)[:-3]] = m[1]

days = []
for p in glob.glob(os.path.join(glob.escape(vault), 'Daily', '**', '*.md'), recursive=True):
    d = os.path.basename(p)[:-3]
    if re.fullmatch(r'\d{4}-\d\d-\d\d', d):
        to = {x.split('/')[-1].strip() for x in link.findall(read(p))} & set(kinds)
        if to:
            days.append((d, sorted(to)))
days.sort()

order = []
for _, to in days:
    order += [x for x in to if x not in order]
out = {
    'notes': [{'kind': kinds[n], 'name': SHOW.get(n, '') if kinds[n] == 'project' else '' if n in HIDE else n.replace('_', ' ')} for n in order],
    'days': [{'month': d[:7].replace('-', '.'), 'to': [order.index(x) for x in to]} for d, to in days],
}
dst = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'notes-graph.json')
with open(dst, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    f.write('\n')
print(len(out['notes']), 'notes', len(out['days']), 'days', sum(len(d['to']) for d in out['days']), 'links')
