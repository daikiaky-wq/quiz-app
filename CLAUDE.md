# quiz-app

一般常識クイズアプリ。HTML/CSS/JavaScriptのみで構成されたブラウザ動作のフロントエンドアプリ。

## 技術スタック

- **HTML5** — セマンティックマークアップ
- **CSS3** — スタイリング（外部フレームワークなし）
- **Vanilla JavaScript** — ロジック（フレームワーク・ビルドツールなし）

## プロジェクト構成

```
quiz-app/
├── index.html        # エントリーポイント
├── css/
│   └── style.css     # スタイル
├── js/
│   └── main.js       # アプリロジック
└── data/
    └── questions.js  # クイズ問題データ
```

## 開発ガイドライン

- ビルドツール・バンドラー不使用。ブラウザで直接 `index.html` を開いて動作確認する
- ES モジュール (`type="module"`) を使う場合はローカルサーバーが必要（`python -m http.server` 等）
- 外部ライブラリ・CDN依存を追加しない
- レスポンシブデザイン対応（モバイルファースト）

## コーディング規約

- インデント: スペース2つ
- 変数宣言: `const` / `let` のみ（`var` 禁止）
- DOM操作: `querySelector` / `querySelectorAll` を使用
- イベント: `addEventListener` を使用（インラインハンドラー禁止）
- CSS クラス名: ケバブケース（例: `quiz-card`, `btn-next`）
- JS 変数名・関数名: キャメルケース（例: `currentQuestion`, `showNextQuestion`）

## 動作確認

```bash
# ローカルサーバー起動（ES Modules 使用時）
python -m http.server 8080
# または
npx serve .
```

その後ブラウザで `http://localhost:8080` を開く。
