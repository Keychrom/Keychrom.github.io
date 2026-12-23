# KNOTIA Official Site

KNOTIA の公式サイト（`https://keychrom.github.io`）です。SvelteKit 2 / Svelte 5 / TypeScript で構築した完全静的サイトで、GitHub Pages にデプロイします。

## 技術構成

- **SvelteKit** + **Svelte 5**（runes）+ **TypeScript**
- **@sveltejs/adapter-static** による完全プリレンダー
- 依存なしのカスタム CSS（デザイントークン、ダーク / ライトテーマ）
- アニメーション：CSS keyframes、Svelte transitions、IntersectionObserver によるスクロールリビール、SVG オービット、インタラクティブなクロスポストデモ
- 日本語 / 英語の切り替え（`localStorage` に保存）
- テーマ切り替え（`localStorage` に保存、`prefers-color-scheme` 対応）
- `prefers-reduced-motion` 対応

## ページ

| パス | 内容 |
| --- | --- |
| `/` | ホーム（ヒーロー、機能、デモ、アーキテクチャ、原則、プロトコル、更新履歴） |
| `/features/` | 機能一覧 |
| `/protocols/` | プロトコル別ケイパビリティと詳細 |
| `/self-host/` | セルフホスト手順・環境変数・運用チェックリスト |
| `/updates/` | リリースノート（検索・タイムライン） |
| `/docs/` | API / SDK / 仕様書へのリンクとアーキテクチャ |
| `/about/` | 理念・マニフェスト・沿革・ライセンス |

## 開発

```bash
npm install
npm run dev        # http://127.0.0.1:4321
npm run check      # svelte-check（0 errors / 0 warnings）
npm run build      # build/ に静的サイトを出力
npm run preview    # 本番ビルドを http://127.0.0.1:4321 で確認
```

> KNOTIA 本体の開発サーバーは `127.0.0.1:8787` を使うため、このサイトは `4321` で起動します。

## リリースノートの同期

`src/lib/data/releases.json` は KNOTIA 本体の `server/release/releases/*.json` から生成しています。

```bash
npm run sync:releases
# または別パスを指定
node scripts/sync-releases.mjs ../KNOTIA/server/release/releases
```

## GitHub Pages へのデプロイ

このリポジトリは `Keychrom/Keychrom.github.io`（GitHub Pages のユーザーサイト）として公開する想定です。

1. GitHub に `Keychrom/Keychrom.github.io` リポジトリを作成（public）
2. `main` ブランチへ push
3. リポジトリの **Settings → Pages → Build and deployment** で **Source: GitHub Actions** を選択
4. `.github/workflows/deploy.yml` が `npm ci` → `npm run check` → `npm run build` を実行し、`build/` を Pages にデプロイ

`static/.nojekyll` を含むため、`_app` ディレクトリもそのまま配信されます。ルート配信（`https://keychrom.github.io/`）のため `BASE_PATH` は未設定で動作します。

プロジェクトページ（例: `https://keychrom.github.io/knotia-site/`）として配信する場合のみ、ビルド時に `BASE_PATH=/knotia-site` を指定してください。

## ディレクトリ構成

```
src/
├── app.css                     # デザイントークン、ベーススタイル、共通アニメーション
├── app.html                    # テーマ / 言語の初期適用スクリプト
├── lib/
│   ├── actions.ts              # reveal / spotlight attachments
│   ├── i18n.svelte.ts          # 言語状態（ja / en）
│   ├── theme.svelte.ts         # テーマ状態（dark / light）
│   ├── components/             # Header, Footer, ProtocolOrbit, CrosspostDemo など
│   └── data/                   # protocols.ts / releases.ts / releases.json
└── routes/                     # 各ページ（+layout, +page, +error）
static/                         # ロゴ、アイコン、robots.txt、sitemap.xml、.nojekyll
scripts/sync-releases.mjs       # リリース JSON 同期スクリプト
.github/workflows/deploy.yml    # GitHub Pages デプロイ
```

## ライセンス

KNOTIA 本体と同じく AGPL-3.0 です。
