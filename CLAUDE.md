# サクメシ — CLAUDE.md

## Commands

```bash
npm test         # Vitest 実行（栄養計算ロジックのユニットテスト）
npm run seo:fetch   # Search Console から検索パフォーマンスを取得（.gsc/latest.json）
npm run seo:report  # 取得結果から「次にどこを直すか」の一覧を Markdown で出す
```

テストは Vitest で `src/lib/` のロジックのみ（UI・API route 自体のテストは無い）。コラムを足したら `columns.test.ts`（slug重複・`related` の参照切れ・カテゴリ漏れ）が通るか確認する。

## 環境変数

| 変数名 | 用途 |
|---|---|
| `ANTHROPIC_API_KEY` | Claude API（必須・サーバーサイドのみ） |
| `NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID` | 楽天アフィリエイトID（任意） |
| `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` | Amazon アソシエイトタグ（任意） |
| `UPSTASH_REDIS_REST_URL` | レート制限用 Upstash Redis の REST URL（任意・未設定ならメモリ方式） |
| `UPSTASH_REDIS_REST_TOKEN` | 同上のトークン（任意） |
| `NEXT_PUBLIC_CONTACT_FORM_URL` | お問い合わせページの Google フォーム URL（任意・未設定なら準備中表示） |
| `GSC_SERVICE_ACCOUNT_JSON` | Search Console API 用サービスアカウントの鍵 JSON（または その base64。任意・`npm run seo:fetch` のみが使う） |
| `GSC_SITE_URL` | Search Console の対象プロパティ（任意・既定は `seo.config.mjs` の `https://sakumeshi.app/`） |

## アーキテクチャ

### 技術スタック

- **Vercel Web Analytics**（`@vercel/analytics`）：ルート `layout.tsx` の `<Analytics />` でページビューと流入元（note・Google など）を計測。Vercel ダッシュボードで Analytics を有効にしないと記録されない。Hobby プランのためカスタムイベントは使えない（クリック計測は Amazon の置き場所別トラッキングIDで代用）。開発環境ではデバッグ表示のみで送信しない

### ユーザーフロー

```
/ (LP) → /form (10ステップ) → API /generate (ストリーミング) → /result (食事プラン表示)
```

フォーム回答と生成結果は `sessionStorage` と `localStorage` の両方に保存する（`mealPlan`、`userAnswers` キー）。`/result` は sessionStorage/localStorage から読み込み、なければ `/form` にリダイレクト。

### API Routes

レート制限（`src/lib/rate-limit.ts`）は `checkRateLimit(ip, { max, windowSec, prefix })` でエンドポイント別バケットを分ける（`prefix` が違えばカウント独立）。IP 取得は同モジュールの `getClientIp(req)` を使う。Upstash 未設定時はメモリ方式にフォールバックするため、本番で確実に効かせるには `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` の設定が必要。

### データフロー の重要な設計

- **栄養計算はサーバーサイドで行う**：`src/lib/nutrition.ts` の `calcNutrition()` でハリス・ベネディクト方程式（男女別）を使い BMR→TDEE→目標カロリー→PFC を計算（`/api/generate` から呼び出す）。この値をプロンプトに埋め込み、Claude には JSON 出力のみ求める。同モジュールの `assessPace()` は目標体重・期間が現実的かを判定し、フォーム（期間ステップ）で無理なペースを警告する。これらは `nutrition.test.ts` でテスト済み。
- **ストリーミング JSON パース**：`/form/page.tsx` では Claude のストリームを蓄積してから `{` ～ `}` で切り出してパース。パース失敗時はスタックトレースでブラケットを補完する修復ロジックがある。
- **`UserAnswers` 型の数値フィールド注意**：`StepForm` では `age`/`height`/`currentWeight`/`targetWeight` を文字列として扱うため、送信直前に `Number()` 変換している（`/form/page.tsx` の `handleNext`）。API 側でも `src/lib/validate.ts` の `validateAnswers` で型チェックする。型定義は `src/lib/types.ts` の `UserAnswers` に一本化（各 API・コンポーネントはここを import）。
- **アレルギー・苦手食材**：`UserAnswers.dislikes`（string 配列、`"none"` のみで「特になし」）。`FORM_STEPS` の `dislikes` ステップ（multiselect）で入力し、`/api/generate`・`/api/regenerate-meal` のプロンプトで除外指示に変換する。

### コンポーネント構成

- **`StepForm`**：`src/lib/constants.ts` の `FORM_STEPS` 配列が質問定義のシングルソース。質問を追加・変更するにはここを編集する。

### コラム

記事を編集する前に `git status` とファイルの更新時刻を確認する。別セッションが編集中らしければ並行して編集せず報告する。

コラムの仕組み・図解・E-E-A-T（著者・出典・免責）のルールは `src/app/column/CLAUDE.md`（コラムのファイルを触ると読み込まれる）。

### SEO（robots / sitemap / canonical）

`src/app/robots.ts` が `/robots.txt` を生成する。sitemap の場所と `Host` を宣言し、`/api/` と `/result` を Disallow している。

`src/app/sitemap.ts` の `lastModified` は**ビルド時刻ではなく実際の更新日**を入れる。`new Date()` を直接使うとデプロイのたび全ページが更新扱いになり Google が日付を信用しなくなるため、静的ページは同ファイル冒頭の `LAST_MODIFIED` 定数を手で更新する。コラム個別ページは `COLUMNS` の `updated ?? date`、`/column` 一覧はその最新値を自動で使う。

#### canonical / OGP

ページの `metadata` は `src/lib/metadata.ts` のヘルパーで組み立てる。**手書きしない**。

- 通常ページ：`pageMetadata({ path, title, description })`
- コラム記事：`columnMetadata(slug, { title, description })`（`COLUMNS` の公開日・更新日と `AUTHOR` を OGP の article として付ける）

canonical（`metadataBase` からのルート相対パス）と `openGraph` / `twitter` をここでまとめて生成するので、両者がずれない。**新しいページを追加したら必ずどちらかを使う**。

ヘルパーを使う理由：Next.js は `openGraph` を layout とページで**マージしない**。ページ側で書かないとルート `layout.tsx` の OGP をそのまま継承するため、書き忘れると全ページがトップページのタイトル・説明・URL でシェアされる（実際に全コラムがこの状態だった）。canonical だけ書いても OGP は直らない。

`/form`・`/result` はページ本体が client component で `metadata` を export できないため、`src/app/form/layout.tsx` / `src/app/result/layout.tsx` で宣言している。この2つは意図的にトップページの OGP を継承する（`/result` はユーザー個別の生成結果なので `robots: { index: false }` も付与、sitemap にも未掲載）。

#### パンくずリスト

`src/components/Breadcrumbs.tsx` が見えるパンくずと `BreadcrumbList` の JSON-LD を同時に出す（Google は表示内容と構造化データの一致を求めるため、必ず同じ配列から作る）。コラム記事は `ColumnShell` が自動で出すので新規記事側の作業は不要。`ColumnShell` を使わない旧記事4本（boost-metabolism / diet-snacks / lowcarb-vs-lowfat / pfc-calculation）は個別に置いている。

#### Search Console を見て対策を立てる

手順は `gsc-seo` スキル（正本は `docs/seo-workflow.md`）。**`.gsc/` は git 管理外**。認証情報も取得データもコミットしない。

### スタイリング

Tailwind CSS v4。カラーは `src/styles/globals.css` の CSS 変数で管理し、`text-[var(--primary)]` のように参照する。

### アフィリエイト

仕組み（楽天/Amazon リンク・置き場所別トラッキングID・応援アイテム・コラム末尾の枠・宅食 ASP）は `affiliate` スキルを読む。必ず守ること：

- 広告枠には必ず「PR」「広告」表記を付ける（ステマ規制）
- `AMAZON_PLACEMENT_TAGS` に Amazon 管理画面で未作成の ID を入れない（報酬が付かない）
- 健康ジャンルは広告過多が AdSense 審査に響くので、コラム末尾の商品は記事と関係の深いものを1記事2つまで
