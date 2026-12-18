---
name: gsc-seo
description: サクメシの Search Console データを取得・分析して対策を立てるときの手順（npm run seo:fetch / seo:report、GSC 画面操作、インデックス登録リクエスト、GSC データの比較）。検索順位・CTR・未インデックス・登録リクエストの話になったら読む。
---

# Search Console を見て対策を立てる

`docs/seo-workflow.md` が手順の正本。`.claude/agents/seo-analyst.md`（SEO担当エージェント）も
そこを読みに来るだけにしてある。

- `npm run seo:fetch` で Search Console から取得し、`npm run seo:report` で
  「あと一歩のクエリ」「クリックされていないページ」「未インデックス」などを一覧にする
- 認証情報が無くても、GSC の画面からエクスポートした CSV を `.gsc/csv/` に置けば
  `seo:report` だけで動く
- **`.gsc/` は git 管理外**。認証情報も取得データもコミットしない
- `scripts/` の3ファイル（`gsc-fetch.mjs` / `seo-report.mjs` / `seo-config.mjs`）は
  サイトに依存せず、姉妹サービス（サクサプ・サクトレ）と同一。サクメシ固有の設定は
  **`seo.config.mjs`** の1枚だけ。記事を足したらそこの `keywords` にも足す
- レポートが「タイトルを直せ」と言うのは `src/app/column/<slug>/page.tsx` の
  `columnMetadata()` のほう（検索結果に出るのはこちら）
- GSC の画面操作は Chrome拡張で、プロパティ一覧 → URL検査バーから入る（検査URLを直接開くと失敗する）
- インデックス登録リクエストで「割り当て超過」が出たら再試行せず、残りURLをメモリに「インデックス登録待ち」として記録して次へ進む
- GSC データを比較するときは、メモリ内の GSC チェックファイルを日付順に並べて最新を基準にする（MEMORY.md の索引だけに頼らない）
