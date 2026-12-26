# 管理者向け仕様書

## インストール方法

あらかじめ[Node.js](https://nodejs.org/)とGitをインストールしておく．ターミナルで次の順に実行する．

1. プログラムをダウンロードする．

```bash
git clone https://github.com/tyuntyunmaaaaaaaaaaaaru/webpro_06.git
```

2. ダウンロードしたフォルダに移動する．

```bash
cd webpro_06
```

3. 必要なパッケージ（ExpressとEJS）をインストールする．

```bash
npm install
```

## 起動方法

`webpro_06`の中の`report`フォルダに移動してから起動する．

```bash
cd report
```

```bash
node app9.js
```

`Example app listening on port 8080!`と表示されたら起動は成功である．Webブラウザで http://localhost:8080/ を開くと，ホームが表示される．

## 起動できない場合

表示される内容 | 原因 | 対処
-|-|-
`Cannot find module 'express'` | パッケージがインストールされていない | `webpro_06`フォルダで`npm install`を実行する
ホームを開くと`Cannot GET /`と出る | `webpro_06`の直下にある古い`app9.js`を起動している | サーバを終了し，`cd report`を実行してから起動し直す
`EADDRINUSE` | 8080番ポートがすでに使われている | 先に起動しているサーバを終了してから起動する
画面に`Failed to lookup view`と出る | `report`フォルダの外から起動している | サーバを終了し，`report`フォルダの中で起動し直す
`command not found: node` | Node.jsがインストールされていない | Node.jsをインストールする

## 終了方法

サーバを起動したターミナルで，`Ctrl`キーを押しながら`C`キーを押す．終了すると，追加，編集，削除した内容は失われ，次に起動したときは最初のデータに戻る．

## 分かっている不具合

- サーバを終了すると，変更した内容が消える．
- `/music/99`のように存在しない番号を開くと，エラー画面（500）が表示される．
- 削除を押すと，確認なしですぐに削除される．
- ジャンルを削除しても，そのジャンルのアーティストのデータは残る．アーティストと曲，ゲームとボスも同じである．
- IDの重複を確認していない．同じIDを登録すると，両方の詳細画面に同じアーティストやボスが表示される．
- 追加画面で入力できない項目は，詳細画面で空欄になる．

## ソースコード

GitHub：https://github.com/tyuntyunmaaaaaaaaaaaaru/webpro_06
