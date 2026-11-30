# 赤津 拓実 — Webポートフォリオ

Astro で作った静的サイト。GitHub Pages（`/portfolio/`）で公開する。設計書・実装計画・最初の試作は、公開しない資料なのでこのリポジトリの外（OneDrive）に置いている。

このリポジトリは公開される。顔が写った写真、公開前の資料、個人的なメモは入れない（`tests/unit/public-repo.test.ts` が履歴まで確かめる）。リポジトリ名を `portfolio` 以外にするときは、`astro.config.mjs` の `base` も同じ名前にする。

## 使い方

```
npm install
npm run dev          # http://localhost:4321/portfolio/ で確認
npm test             # 作品データの決まりと部品のテスト
npm run test:dist    # ビルドして、できたページを検査（noindex・リンク切れ・準備中の扱い）
```

`main` に push すると GitHub Actions がテストとビルドをして公開する。

## 作品を足す手順

1. `src/content/works/<フォルダ名>/` を作る。フォルダ名がそのまま URL（`/portfolio/works/<フォルダ名>/`）になる。
   - 英小文字・数字・ハイフンだけ（例 `shinagawa`、`diploma`）。日本語や大文字にするとテストが落ちる。
2. 写真を同じフォルダに入れる。表示用に縮めてから（長辺 2400px くらいまで）。元データは OneDrive に置いたまま。
   - 顔、特に子どもの顔がはっきり写った写真は入れない（了承が取れるまで）。
   - 公開前の資料（修士設計の途中など）は入れない。このリポジトリは公開されている。下書きは `drafts/`（git に入らない）か OneDrive に置く。
3. `index.mdx` を書く。頭の項目：

   ```yaml
   ---
   no: D-01            # グループの頭文字 + 2桁。並び順はこれで決まる
   title: 品川浦コモンズ
   group: D            # A 核 / D 設計 / P 実践 / T 道具と研究 / E 初期
   year: 2024
   type: 建築設計製図Ⅴ
   collab: 個人        # 個人 / 共同
   myPart: ...         # 共同のときは必須（ないとビルドが止まる）
   axis: [READ]        # READ / COMPUTE / MAKE、複数可
   status: 公開        # 準備中 にすると、目次とカードに出てリンクもページもなし
   cover: ./01.jpg     # 公開なら必須
   coverAlt: 写真の説明（読み上げ用）
   coverCaption: メイン写真のキャプション
   claim: 主張の1文。
   tools: [Rhino, Grasshopper]   # 任意
   video: https://youtu.be/...   # 任意
   ---
   ```

4. 本文は素の Markdown でもよい。見せ方を変えたいときは部品を使う：

   ```mdx
   import Block from '../../../components/mdx/Block.astro';
   import Figure from '../../../components/mdx/Figure.astro';
   import photo from './02.jpg';

   <Block n={1} title="配置">
     本文。
     <Figure src={photo} alt="配置図" caption="配置図" fig={2} />
   </Block>
   ```

   | 部品 | 使いどころ |
   | --- | --- |
   | `Block n title` | 番号付きの節 |
   | `Figure src alt caption fig` | キャプションと FIG. 番号付きの図 |
   | `InOut` | 入力（`<Fragment slot="inputs">` に図を並べる）→ 出力 |
   | `Numbers items` | 数字の帯（`{ value, unit, label }`） |
   | `Compare before after` | 最初の案 → 実現した案 |
   | `Tips items` | 工夫のカード（`{ title, text }`） |
   | `Video url title` | YouTube の埋め込み（url がなければ何も出ない） |

   使用例は `src/content/works/nando/` と `src/content/works/yatai/`。

5. `npm test && npm run test:dist` が通ったら commit して push。

## 検索に載せるとき

`src/site.ts` の `noindex` を `false` にする（設計書9章の確認事項が片づいてから）。
