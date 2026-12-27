# 開発者向け仕様書：音楽ジャンルシステム

## 概要

音楽ジャンルの一覧を表示し，詳細の表示，追加，編集，削除，検索を行うことができるシステムである．詳細画面には，そのジャンルのアーティストも表示する．Node.js，Express，EJSを使い，プログラムは`app9.js`にまとめている．すべてのシステムの入口になり，最初に起動されるホームも，この仕様書で説明する．

## データ構造

データはプログラム中の変数に保存する．サーバを再起動すると最初のデータに戻る．追加画面から登録したデータの項目は，文字列として保存される．

### 音楽ジャンル（配列`genre`）

項目 | 型 | 内容
-|-|-
id | 数値 | ジャンルのID．アーティストの`genreId`と対応する
name | 文字列 | ジャンル名
country | 文字列 | 発祥国
related | 文字列 | 関連ジャンル
artists | 数値 | アーティスト数（画面には表示しない）
year | 数値 | 発祥時期（年代）
intro | 文字列 | ジャンルの説明（画面には表示しない）

追加画面で入力できるのは`id`，`name`，`country`だけである．追加したジャンルの詳細画面では，残りの項目が空欄になる．

### ホームのサイト（配列`site`）

項目 | 型 | 内容
-|-|-
id | 数値 | サイトのID
name | 文字列 | サイト名
detail | 文字列 | サイトの説明
url | 文字列 | 移動先（例：`/music`）

## ページ遷移図

```mermaid
stateDiagram-v2
    state "ホーム" as home
    state "ジャンル一覧" as list
    state "ジャンル詳細" as detail
    state "アーティスト詳細" as artist
    [*] --> home
    home --> list
    list --> detail : ジャンル名
    list --> list : 検索
    detail --> artist : アーティスト名
    detail --> list : 戻る
    list --> home : 戻る
    detail --> home : 戻る
    state "ジャンルの追加" as m_new
    state "ジャンルの編集" as m_edit
    state "ジャンルの削除処理" as m_del
    list --> m_new : 追加
    list --> m_edit : 編集
    list --> m_del : 削除
    detail --> m_edit : 編集
    detail --> m_del : 削除
    m_new --> list : 送信・戻る
    m_edit --> list : 送信・戻る
    m_del --> list
```

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示・移動先
-|-|-|-
ジャンルの一覧表示 | GET | `/music` | `music.ejs`
ジャンルの詳細表示 | GET | `/music/:number` | `music_detail.ejs`
ジャンルの追加画面 | GET | `/music/create` | `music_new.html`へ移動
ジャンルの追加処理 | POST | `/music` | `/music`へ移動
ジャンルの編集画面 | GET | `/music/edit/:number` | `music_edit.ejs`
ジャンルの更新処理 | POST | `/music/update/:number` | `/music`へ移動
ジャンルの削除処理 | GET | `/music/delete/:number` | `/music`へ移動
ホームの表示 | GET | `/` | `home.ejs`
サイトの追加画面 | GET | `/site/create` | `home_new.html`へ移動
サイトの追加処理 | POST | `/site` | `/`へ移動
サイトの編集画面 | GET | `/site/edit/:number` | `home_edit.ejs`
サイトの更新処理 | POST | `/site/update/:number` | `/`へ移動
サイトの削除処理 | GET | `/site/delete/:number` | `/`へ移動

`:number`はデータのIDではなく，配列の何番目かを表す0から始まる番号である．

## リソース名ごとの機能の詳細

### 一覧表示と検索（`GET /music`）

`genre`の全データを`music.ejs`に渡し，表で表示する．検索ボックスに入力した文字は`q`として`/music?q=文字`の形で送られ，ジャンル名に`q`を含むものだけを表示する．大文字と小文字は区別する．

### 詳細表示（`GET /music/:number`）

`genre`の`number`番目のデータを表示する．あわせて，`artist`の中から`genreId`がジャンルの`id`と同じものを選んで表示する．

### ジャンル

#### ジャンルの追加

`/music/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`name`，`country`を1件のデータにして配列`genre`の最後に`push`で加え，`/music`へ移動する．追加画面の項目はすべて入力が必須である．

#### ジャンルの編集

編集画面には現在の値が入った状態で表示する．送信すると，`genre`の`number`番目の`id`，`name`，`country`を書き換え，`/music`へ移動する．

#### ジャンルの削除

`genre`の`number`番目のデータを`splice`で1件取り除き，`/music`へ移動する．確認画面は表示しない．

### ホーム

`site`のデータを表で表示し，サイト名から各システムへ移動する．

#### サイトの追加

`/site/create`は追加用のHTMLへ移動する．フォームを送信すると，受け取った`id`，`name`，`detail`，`url`を1件のデータにして配列`site`の最後に`push`で加え，`/`へ移動する．追加画面の項目はすべて入力が必須である．

#### サイトの編集

編集画面には現在の値が入った状態で表示する．送信すると，`site`の`number`番目の`id`，`name`，`detail`（`url`は編集できない）を書き換え，`/`へ移動する．

#### サイトの削除

`site`の`number`番目のデータを`splice`で1件取り除き，`/`へ移動する．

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
