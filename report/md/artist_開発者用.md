# 開発者向け仕様書：アーティストシステム

## 概要

音楽ジャンルごとのアーティストと，その代表曲を管理するシステムである．アーティストと曲のそれぞれについて，追加，編集，削除ができる．

## データ構造

データはプログラム中の変数に保存する．サーバを再起動すると最初のデータに戻る．追加画面から登録したデータの項目は，文字列として保存される．

### アーティスト（配列`artist`）

項目 | 型 | 内容
-|-|-
id | 数値 | アーティストのID．曲の`artistId`と対応する
genreId | 数値 | 所属するジャンルのID
name | 文字列 | アーティスト名
intro | 文字列 | アーティストの紹介文
region | 文字列 | 活動地域
song | 文字列 | 代表曲

### 曲（配列`song`）

項目 | 型 | 内容
-|-|-
id | 数値 | 曲のID
artistId | 数値 | アーティストのID
title | 文字列 | 曲名
url | 文字列 | 曲名を押したときの移動先

## ページ遷移図

```mermaid
stateDiagram-v2
    state "ジャンル詳細" as genre
    state "アーティスト詳細（曲一覧）" as detail
    state "ジャンル一覧" as list
    state "外部サイト" as ext
    state "ホーム" as home
    [*] --> genre
    genre --> detail : アーティスト名
    detail --> ext : 代表曲
    detail --> list : 戻る
    detail --> home : 戻る
    state "アーティストの追加" as a_new
    state "アーティストの編集" as a_edit
    state "アーティストの削除処理" as a_del
    genre --> a_new : 追加
    genre --> a_edit : 編集
    genre --> a_del : 削除
    state "曲の追加" as s_new
    state "曲の編集" as s_edit
    state "曲の削除処理" as s_del
    detail --> s_new : 追加
    detail --> s_edit : 編集
    detail --> s_del : 削除
    a_new --> list : 送信・戻る
    a_edit --> list : 送信・戻る
    a_del --> list
    s_new --> list : 送信・戻る
    s_edit --> list : 送信・戻る
    s_del --> list
```

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示・移動先
-|-|-|-
アーティストの詳細表示 | GET | `/artist/:number` | `artist_detail.ejs`
アーティストの追加画面 | GET | `/artist/create` | `music_detail_new.html`へ移動
アーティストの追加処理 | POST | `/artist` | `/music`へ移動
アーティストの編集画面 | GET | `/artist/edit/:number` | `music_detail_edit.ejs`
アーティストの更新処理 | POST | `/artist/update/:number` | `/music`へ移動
アーティストの削除処理 | GET | `/artist/delete/:number` | `/music`へ移動
曲の追加画面 | GET | `/song/create` | `artist_detail_new.html`へ移動
曲の追加処理 | POST | `/song` | `/music`へ移動
曲の編集画面 | GET | `/song/edit/:number` | `artist_detail_edit.ejs`
曲の更新処理 | POST | `/song/update/:number` | `/music`へ移動
曲の削除処理 | GET | `/song/delete/:number` | `/music`へ移動

`:number`はデータのIDではなく，配列の何番目かを表す0から始まる番号である．

### 他のシステムと異なる点

アーティストは必ず何かしらの音楽ジャンルに属するため，一覧は独立したページにせず，ジャンルの詳細画面に表示する．同じように，曲の一覧はアーティストの詳細画面に属するように表示する．追加，編集，削除の後は，ジャンル一覧へ移動する．

## リソース名ごとの機能の詳細

### アーティスト

#### アーティストの詳細表示

`artist`の`number`番目のアーティストを表示する．あわせて，`song`の中から`artistId`がアーティストの`id`と同じ曲を選んで表示する．

#### アーティストの追加

`/artist/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`genreId`，`name`，`region`，`song`を1件のデータにして配列`artist`の最後に`push`で加え，`/music`へ移動する．追加画面の項目はすべて入力が必須である．

#### アーティストの編集

編集画面には現在の値が入った状態で表示する．送信すると，`artist`の`number`番目の`id`，`name`，`region`，`song`を書き換え，`/music`へ移動する．

#### アーティストの削除

`artist`の`number`番目のデータを`splice`で1件取り除き，`/music`へ移動する．確認画面は表示しない．

### 曲

#### 曲の追加

`/song/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`artistId`，`title`，`url`を1件のデータにして配列`song`の最後に`push`で加え，`/music`へ移動する．追加画面の項目はすべて入力が必須である．

#### 曲の編集

編集画面には現在の値が入った状態で表示する．送信すると，`song`の`number`番目の`id`，`title`，`url`を書き換え，`/music`へ移動する．

#### 曲の削除

`song`の`number`番目のデータを`splice`で1件取り除き，`/music`へ移動する．

## 授業で説明していない技術

技術 | 概要 | 採用理由
-|-|-
ダークモード | チェックボックスで画面の配色を明るい色と暗い色に切り替える．最初はOSの設定に合わせる．CSSの変数と`prefers-color-scheme`，JavaScriptの`matchMedia`と`classList`を使う | 暗い場所でもまぶしくなく，利用者が見やすい配色を選べるようにするため
検索ボックスのデザイン | 虫めがねのアイコンが付いた，角の丸い検索欄をCSSで表示する | 検索できる場所だとひと目で分かるようにするため
`includes` | 文字列の中に，指定した文字が含まれるかを調べるJavaScriptの命令 | 名前の一部を入力するだけで検索できるようにするため

使用したコードは以下のサイトを参考にしている．

- ダークモード：[Webサイトをダークモードに対応させよう（Webクリエイターボックス）](https://www.webcreatorbox.com/blog/dark-mode)
- 検索ボックス：[HTML・CSSで作るおしゃれな検索フォームのデザイン7選](https://pote-chil.com/css-stock/ja/search-form)

## ソースコード

GitHub：https://github.com/tyuntyunmaaaaaaaaaaaaru/webpro_06
