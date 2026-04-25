# mahjong-common

mahjong-app と mahjong-backend で共通利用する、リクエスト/レスポンスのスキーマ定義を管理するためのリポジトリです。Zod を使ってスキーマを定義しています。

## 特徴

- 共通のリクエスト/レスポンスをスキーマで一元管理
- Zod による型安全なバリデーション
- TypeScript での開発・テスト

## 開発

### 依存関係のインストール

```
npm install
```

### 型チェック

```
npm run check-type
```

### テスト

```
npm run test
```

### Lint / Format

```
npm run lint
npm run format
```

## 動作環境

- Node.js 24.12.0
