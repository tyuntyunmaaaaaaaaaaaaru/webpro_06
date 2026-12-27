# 開発者向け仕様書：FromSoftwareゲームシステム

## 概要

フロムソフトウェアのゲームの一覧を表示し，詳細の表示，追加，編集，削除，検索ができるシステムである．詳細画面には，そのゲームに登場するボスを表示し，ボスの追加，編集，削除もできる．

## データ構造

データはプログラム中の変数に保存する．サーバを再起動すると最初のデータに戻る．追加画面から登録したデータの項目は，文字列として保存される．

### ゲーム（配列`game`）

項目 | 型 | 内容
-|-|-
id | 数値 | ゲームのID．ボスの`gameId`と対応する
name | 文字列 | タイトル
country | 文字列 | 対応機種
related | 文字列 | ゲームのジャンル
year | 数値 | 発売年

音楽ジャンルシステムと形をそろえたため，対応機種の項目名は`country`になっている．追加画面で入力できるのは`id`，`name`，`country`だけで，追加したゲームの詳細画面では残りの項目が空欄になる．

### ボス（配列`boss`）

項目 | 型 | 内容
-|-|-
id | 数値 | ボスのID
gameId | 数値 | 登場するゲームのID
name | 文字列 | ボス名
region | 文字列 | 登場エリア
song | 文字列 | 特徴
url | 文字列 | ボス名を押したときの移動先

アーティストと形をそろえたため，特徴の項目名は`song`になっている．

## ページ遷移図

```mermaid
stateDiagram-v2
    state "ホーム" as home
    state "ゲーム一覧" as list
    state "ゲーム詳細（ボス一覧）" as detail
    state "外部サイト" as ext
    [*] --> home
    home --> list
    list --> detail : タイトル
    list --> list : 検索
    detail --> ext : ボス名
    detail --> list : 戻る
    list --> home : 戻る
    detail --> home : 戻る
    state "ゲームの追加" as g_new
    state "ゲームの編集" as g_edit
    state "ゲームの削除処理" as g_del
    list --> g_new : 追加
    list --> g_edit : 編集
    list --> g_del : 削除
    detail --> g_edit : 編集
    detail --> g_del : 削除
    state "ボスの追加" as b_new
    state "ボスの編集" as b_edit
    state "ボスの削除処理" as b_del
    detail --> b_new : 追加
    detail --> b_edit : 編集
    detail --> b_del : 削除
    g_new --> list : 送信・戻る
    g_edit --> list : 送信・戻る
    g_del --> list
    b_new --> list : 送信・戻る
    b_edit --> list : 送信・戻る
    b_del --> list
```

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示・移動先
-|-|-|-
ゲームの一覧表示 | GET | `/FromSoftware` | `FromSoftware.ejs`
ゲームの詳細表示 | GET | `/FromSoftware/:number` | `FromSoftware_detail.ejs`
ゲームの追加画面 | GET | `/FromSoftware/create` | `FromSoftware_new.html`へ移動
ゲームの追加処理 | POST | `/FromSoftware` | `/FromSoftware`へ移動
ゲームの編集画面 | GET | `/FromSoftware/edit/:number` | `FromSoftware_edit.ejs`
ゲームの更新処理 | POST | `/FromSoftware/update/:number` | `/FromSoftware`へ移動
ゲームの削除処理 | GET | `/FromSoftware/delete/:number` | `/FromSoftware`へ移動
ボスの追加画面 | GET | `/boss/create` | `FromSoftware_detail_new.html`へ移動
ボスの追加処理 | POST | `/boss` | `/FromSoftware`へ移動
ボスの編集画面 | GET | `/boss/edit/:number` | `FromSoftware_detail_edit.ejs`
ボスの更新処理 | POST | `/boss/update/:number` | `/FromSoftware`へ移動
ボスの削除処理 | GET | `/boss/delete/:number` | `/FromSoftware`へ移動

`:number`はデータのIDではなく，配列の何番目かを表す0から始まる番号である．

## リソース名ごとの機能の詳細

### 一覧表示と検索

`game`の全データを`FromSoftware.ejs`に渡し，表で表示する．検索ボックスに文字を入力すると，タイトルにその文字を含むゲームだけを表示する．大文字と小文字は区別する．

### 詳細表示

`game`の`number`番目のデータを表示する．あわせて，`boss`の中から`gameId`がゲームの`id`と同じボスを選んで表示する．

### ゲーム

#### ゲームの追加

`/FromSoftware/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`name`，`country`を1件のデータにして配列`game`の最後に`push`で加え，`/FromSoftware`へ移動する．追加画面の項目はすべて入力が必須である．

#### ゲームの編集

編集画面には現在の値が入った状態で表示する．送信すると，`game`の`number`番目の`id`，`name`，`country`を書き換え，`/FromSoftware`へ移動する．

#### ゲームの削除

`game`の`number`番目のデータを`splice`で1件取り除き，`/FromSoftware`へ移動する．確認画面は表示しない．

### ボス

#### ボスの追加

`/boss/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`gameId`，`name`，`region`，`song`，`url`を1件のデータにして配列`boss`の最後に`push`で加え，`/FromSoftware`へ移動する．追加画面の項目はすべて入力が必須である．

#### ボスの編集

編集画面には現在の値が入った状態で表示する．送信すると，`boss`の`number`番目の`id`，`name`，`region`，`song`，`url`を書き換え，`/FromSoftware`へ移動する．

#### ボスの削除

`boss`の`number`番目のデータを`splice`で1件取り除き，`/FromSoftware`へ移動する．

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
