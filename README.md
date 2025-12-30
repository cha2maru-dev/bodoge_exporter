# Bodoge Collection Exporter (ボドゲーマ コレクション エクスポート)

[English](#english) | [日本語](#japanese)

---

<a name="english"></a>
## English

A Chrome extension to export your board game collection from [Bodogamer (ボドゲーマ)](https://bodoge.hoobby.net/) to a CSV file.

### Features
- **Comprehensive Data Extraction**: Extracts titles (JP/EN), ratings, player counts, play time, target age, and publish year.
- **CSV Export**: Downloads a CSV file compatible with Excel (UTF-8 with BOM).
- **Multi-language Support**: Supports both English and Japanese UI.
- **Supported Pages**: 
  - My Board Games page (`/users/.../boardgames`)
  - Friend's Board Games page (`/friends/.../boardgames`)

### How to Install (from source)
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Run `npm run build` to build the extension.
4. Open Chrome and navigate to `chrome://extensions/`.
5. Enable "Developer mode" in the top right.
6. Click "Load unpacked" and select the `dist` directory in this project.

### Usage
1. Open your collection or a friend's collection list on Bodogamer.
2. Click the extension icon.
3. Click "Export Collection to CSV".
4. Wait for the extraction to finish. The CSV will be downloaded automatically.

---

<a name="japanese"></a>
## 日本語

[ボドゲーマ](https://bodoge.hoobby.net/)のボードゲームリストをCSVファイルとしてエクスポートするChrome拡張機能です。

### 主な機能
- **詳細なデータ抽出**: タイトル（日/英）、評価、プレイ人数、プレイ時間、対象年齢、出版年を抽出します。
- **CSVエクスポート**: Excelでそのまま開けるCSV形式（BOM付きUTF-8）でダウンロードします。
- **多言語対応**: 日本語と英語のインターフェースに対応しています。
- **対応ページ**: 
  - マイボードゲーム ページ (`/users/.../boardgames`)
  - フレンドのボードゲーム ページ (`/friends/.../boardgames`)

### インストール方法（ソースコードから）
1. このリポジトリをクローンします。
2. `npm install` を実行して依存関係をインストールします。
3. `npm run build` を実行してビルドします。
4. Chromeで `chrome://extensions/` を開きます。
5. 右上の「デベロッパー モード」をオンにします。
6. 「パッケージ化されていない拡張機能を読み込む」をクリックし、プロジェクト内の `dist` ディレクトリを選択します。

### 使い方
1. ボドゲーマで自分の、またはフレンドのボードゲームリストを表示します。
2. 拡張機能のアイコンをクリックします。
3. 「コレクションをCSV出力」ボタンをクリックします。
4. 抽出が終わるまで待機すると、自動的にCSVがダウンロードされます。

---

## Development

### Tech Stack
- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [CRXJS Vite Plugin](https://crxjs.dev/vite-plugin)

### Commands
- `npm run dev`: Start development server with HMR.
- `npm run build`: Build the extension for production.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## ライセンス
このプロジェクトは MIT ライセンスの下で公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。
