# 開発者用仕様書（仮）：音楽ジャンルシステム

## 概要

音楽ジャンル（hardbass，Jumpstyle など）と，そのジャンルのアーティスト，アーティストの代表曲を表示する Web アプリケーションである．
ジャンルとアーティストについては，REST API により一覧・詳細表示，追加，削除，編集・更新ができる．

- プログラム：`app9.js`（先頭に `"use strict";` を記述）
- 使用技術：Node.js，Express，EJS
- 起動ポート：8080
- データは DB を使わず，プログラム内の変数（配列 `genre`，`artist`，`song`）に記録する．そのため，サーバを再起動すると追加・変更した内容は元に戻る．

## ファイル構成

ファイル | 役割
-|-
`app9.js` | サーバ本体（ルーティングとデータ）
`views/music.ejs` | 音楽ジャンル一覧
`views/music_detail.ejs` | 音楽ジャンル詳細（ジャンルのアーティスト一覧を含む）
`views/music_edit.ejs` | 音楽ジャンルの編集フォーム
`views/music_detail_edit.ejs` | アーティストの編集フォーム
`views/artist_detail.ejs` | アーティスト詳細（代表曲一覧を含む）
`public/music_new.html` | 音楽ジャンルの新規登録フォーム
`public/music_detail_new.html` | アーティストの新規登録フォーム

## HTTPメソッドとリソース名一覧

### 音楽ジャンル

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | GET | `/music` | `music.ejs`
新規登録（フォーム） | GET | `/music/create` | `/public/music_new.html` へリダイレクト
新規登録（処理） | POST | `/music` | `genre` に追加して `music.ejs` を表示
詳細表示 | GET | `/music/:number` | `music_detail.ejs`
編集（フォーム） | GET | `/music/edit/:number` | `music_edit.ejs`
更新（処理） | POST | `/music/update/:number` | 更新して `/music` へリダイレクト
削除（処理） | GET | `/music/delete/:number` | 削除して `/music` へリダイレクト

### アーティスト

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | － | （`/music/:number` の中に表示） | `music_detail.ejs`
新規登録（フォーム） | GET | `/artist/create` | `/public/music_detail_new.html` へリダイレクト
新規登録（処理） | POST | `/artist` | `artist` に追加して `/music` へリダイレクト
詳細表示 | GET | `/artist/:number` | `artist_detail.ejs`
編集（フォーム） | GET | `/artist/edit/:number` | `music_detail_edit.ejs`
更新（処理） | POST | `/artist/update/:number` | 更新して `/music` へリダイレクト
削除（処理） | GET | `/artist/delete/:number` | 削除して `/music` へリダイレクト

`:number` は配列の添字（0から始まる番号）であり，データの `id` とは異なる．

## ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> ジャンル一覧
    ジャンル一覧 --> ジャンル一覧: 検索
    ジャンル一覧 --> ジャンル詳細: ジャンル名からリンク
    ジャンル一覧 --> ジャンル追加画面: 追加リンク
    ジャンル追加画面 --> ジャンル登録
    ジャンル登録 --> ジャンル一覧
    ジャンル一覧 --> ジャンル編集画面: 編集リンク
    ジャンル詳細 --> ジャンル編集画面: 編集リンク
    ジャンル編集画面 --> ジャンル更新
    ジャンル更新 --> ジャンル一覧
    ジャンル一覧 --> ジャンル削除: 削除リンク
    ジャンル詳細 --> ジャンル削除: 削除リンク
    ジャンル削除 --> ジャンル一覧

    ジャンル詳細 --> アーティスト詳細: アーティスト名からリンク
    ジャンル詳細 --> アーティスト追加画面: 追加リンク
    アーティスト追加画面 --> アーティスト登録
    アーティスト登録 --> ジャンル一覧
    ジャンル詳細 --> アーティスト編集画面: 編集リンク
    アーティスト編集画面 --> アーティスト更新
    アーティスト更新 --> ジャンル一覧
    ジャンル詳細 --> アーティスト削除: 削除リンク
    アーティスト削除 --> ジャンル一覧

    アーティスト詳細 --> YouTube: 代表曲からリンク
    ジャンル詳細 --> ジャンル一覧: 一覧に戻る
    アーティスト詳細 --> ジャンル一覧: 一覧に戻る
```

## データ構造

### genre（音楽ジャンル）

項目 | 型 | 内容
-|-|-
`id` | 数値 | ジャンルID
`name` | 文字列 | ジャンル名
`country` | 文字列 | 発祥国
`related` | 文字列 | 関連ジャンル
`artists` | 数値 | アーティスト数
`year` | 数値 | 発祥時期（年代）
`intro` | 文字列 | ジャンルの紹介文

### artist（アーティスト）

項目 | 型 | 内容
-|-|-
`id` | 数値 | アーティストID
`genreId` | 数値 | 所属するジャンルの `id`
`name` | 文字列 | アーティスト名
`intro` | 文字列 | 紹介文
`region` | 文字列 | 活動地域
`song` | 文字列 | 代表曲

### song（代表曲）

項目 | 型 | 内容
-|-|-
`id` | 数値 | 曲ID
`artistId` | 数値 | アーティストの `id`
`title` | 文字列 | 曲名
`url` | 文字列 | YouTube の検索結果ページのURL

### データの関係

```mermaid
erDiagram
    genre ||--o{ artist : "id = genreId"
    artist ||--o{ song : "id = artistId"
```

## リソース名ごとの機能の詳細

### GET /music

音楽ジャンルの一覧を表示する．
クエリパラメータ `q` があれば，ジャンル名に `q` を含むものだけを表示する．
クエリパラメータ `sort` が `year` なら発祥時期の古い順，`artists` ならアーティスト数の多い順に並べる（指定なしは ID 順）．
各行にジャンル詳細・編集・削除へのリンクがあり，表の下に追加へのリンクがある．

### GET /music/create

ジャンルの新規登録フォーム `/public/music_new.html` へリダイレクトする．
フォームの入力項目は ID・ジャンル名・発祥国である．

### POST /music

リクエストボディの `id`，`name`，`country` から新しいジャンルを作り，`genre` の末尾に追加する．
追加後は `music.ejs` でジャンル一覧を表示する．

### GET /music/:number

`genre[number]` の詳細を表示する．
あわせて，`genreId` がそのジャンルの `id` と一致するアーティストを一覧で表示する．

### GET /music/edit/:number

`genre[number]` の現在の値を入れた編集フォーム（`music_edit.ejs`）を表示する．

### POST /music/update/:number

リクエストボディの `id`，`name`，`country` で `genre[number]` を書き換え，`/music` へリダイレクトする．

### GET /music/delete/:number

`genre[number]` を配列から削除し，`/music` へリダイレクトする．

### GET /artist/create

アーティストの新規登録フォーム `/public/music_detail_new.html` へリダイレクトする．
フォームの入力項目は ID・ジャンルID・アーティスト名・活動地域・代表曲である．

### POST /artist

リクエストボディの `id`，`genreId`，`name`，`region`，`song` から新しいアーティストを作り，`artist` の末尾に追加して `/music` へリダイレクトする．
`genreId` に入力したジャンルの詳細ページに表示される．

### GET /artist/:number

`artist[number]` の紹介文と，`artistId` が一致する代表曲の一覧を表示する．
曲名は YouTube の検索結果ページへのリンクになっている．

### GET /artist/edit/:number

`artist[number]` の現在の値を入れた編集フォーム（`music_detail_edit.ejs`）を表示する．

### POST /artist/update/:number

リクエストボディの `id`，`name`，`region`，`song` で `artist[number]` を書き換え，`/music` へリダイレクトする．

### GET /artist/delete/:number

`artist[number]` を配列から削除し，`/music` へリダイレクトする．

## 授業で説明していない技術

- ダークモード：CSS変数と `prefers-color-scheme` を使い，チェックボックスで切り替える．見やすさのために採用した．参考：<https://www.webcreatorbox.com/blog/dark-mode>
- 検索ボックスのデザイン：CSS のみで Google 風の見た目にした．利便性のために採用した．参考：<https://pote-chil.com/css-stock/ja/search-form>

## 既知の問題

- `POST /music` の後の一覧は `number` を付けずに表示するため，その画面のリンクが正しく動かない．もう一度 `/music` を開くと正しく表示される．
- 削除時に確認画面がなく，存在しない番号のチェックも行っていない．
- 新規登録の ID は手入力のため，重複する ID を登録できてしまう．
