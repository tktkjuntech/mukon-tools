# Mukon Tools

クライアントサイドのみで動作する整形ツール集。**送信しない・保存しない**方針です。

- 外部通信: なし（CSPで `connect-src 'none'`）
- データ保存: なし（LocalStorage/IndexedDB/Cookies 不使用）
- 配布: GitHub Pages（静的ファイルのみ）

## 開発
```bash
npm ci
npm run dev
```

## ビルド
```bash
npm run build
```

## デプロイ
main ブランチに push すると GitHub Actions で自動デプロイされます。
Mukon Tools
