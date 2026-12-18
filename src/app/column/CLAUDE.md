# コラム（src/app/column/）

`src/app/column/` 配下に静的ページとして実装。`src/lib/columns.ts` の `COLUMNS` 配列がコラム一覧のシングルソース。新しいコラムを追加するには `COLUMNS` にエントリを追加してから `src/app/column/<slug>/page.tsx` を作成する。

- 各エントリは `related`（記事末尾に表示する関連コラムの slug 配列）が必須。`getRelatedColumns(slug)` が解決し、未解決時は最新3件にフォールバックする。日付降順ソートは `columnsByDateDesc()`（トップの新着・NEW バッジが使う）。
- 各エントリは `category`（`basics` / `meals` / `eating-out` / `habits` / `trouble`）も必須。`/column` 一覧は `columnsByCategory()` でテーマ別に表示し、見出し・説明文・並び順は `COLUMN_CATEGORIES` で定義する。カテゴリを増やすときは型 `ColumnCategory` と `COLUMN_CATEGORIES` の両方に足す。
- `updated` は任意。記事を大幅に改稿したときだけ入れる。バイライン（`公開 … / 更新 …`）・JSON-LD の `dateModified`・sitemap の `lastModified` がこれを見る。
- 記事の共通レイアウト（戻るリンク・ヘッダー・目次・CTA・関連コラム・note誘導・JSON-LD）は `src/components/column/ColumnShell.tsx` と `ColumnFooter.tsx`。新規記事は `ColumnShell` で本文だけ書く。
- **図解**：記事を新規作成・加筆したら、図にしたほうが速く伝わる箇所（仕組み・因果、流れ・手順、数値の比較・推移、計算の分解、2軸の位置づけ）に `diagram-master` エージェントで図を入れる。1記事0〜2枚、カードや文章で足りている所には入れない。
  - 実装は `src/components/column/ColumnFigure.tsx`（`caption` / `alt` / 任意の `note`）でインライン SVG を包む。画像ファイルは使わない。`viewBox` 幅640前後・文字16以上でスマホでも読めるサイズに。色はサイトのグリーン系＋強調オレンジ #F57C00 まで。
  - 図の数値・事実は本文に書いてあるものだけ。数値のない概念図は `note` に「イメージ図」と書く。
- `ColumnHeader.tsx` が H1 と著者バイラインを描画する。`ColumnShell` は自動で使うが、`ColumnShell` を使わない旧記事は個別に `<ColumnHeader slug h1 />` を置いている（H1 が `COLUMNS.title` と異なるため `h1` を渡す）。

## E-E-A-T（健康＝YMYL 向け・AdSense 対策）

匿名・無出典は AdSense の「有用性の低いコンテンツ」判定に直結するため、以下は全記事で必ず出す。`ColumnFooter` が自動でレンダリングするので、新規記事側の作業は不要。

- **著者**：`src/lib/author.ts` の `AUTHOR` がシングルソース。バイライン・記事末尾の著者ボックス・`/about#author`・JSON-LD の `author`（`@type: Person`、`sameAs` に note）が全部ここを参照する。
- **出典**：`src/lib/sources.ts` の `SOURCES`（厚労省の公的資料のみ）と `COLUMN_SOURCE_KEYS`（slug → 出典キー）。`getSources(slug)` が解決し、未定義の slug は `DEFAULT_SOURCE_KEYS` にフォールバック。**新しいコラムを足したら `COLUMN_SOURCE_KEYS` にも追加する**。個人ブログ・アフィリエイトサイトは出典に入れない。
  - e-ヘルスネットは2025年4月に **`kennet.mhlw.go.jp`（健康づくりサポートネット）** へ統合され、旧 `www.e-healthnet.mhlw.go.jp` は**名前解決すらできない**。旧URLをそのまま貼らないこと。パスの対応は `/information/<cat>/<file>.html` → `/information/information/<cat>/<file>.html`。
  - 出典を追加・変更したら、必ず全URLの死活を確認する：
    ```bash
    sed -n 's/.*url: "\(https[^"]*\)".*/\1/p' src/lib/sources.ts | sort -u | while read -r u; do echo "$(curl -s -o /dev/null -w "%{http_code}" -L --max-time 20 "$u")  $u"; done
    ```
  - 記事中に出典由来の数値を書くときは、必ず出典ページの現物と突き合わせる（例：食物繊維の目標量は男性20g／女性18g、成人平均18.1g）。古い版の数字が流通しているので記憶で書かない。
- **医療免責**：`MEDICAL_DISCLAIMER`（記事用）/ `MEDICAL_DISCLAIMER_SITE`（`/about` 用）。
