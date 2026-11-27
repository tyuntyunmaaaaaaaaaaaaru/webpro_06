# app9.js システム構成図

音楽ジャンル・アーティスト・代表曲を表示する Express + EJS のWebアプリケーション（ポート 8080）．

## 1. システム全体の構成

```mermaid
flowchart LR
  B[Webブラウザ]

  subgraph S[Webサーバ app9.js（Express / port 8080）]
    R1["GET /music"]
    R2["GET /music/:number"]
    R3["GET /artist/:number"]
    ST["/public（静的ファイル）"]
    subgraph D[データ（配列）]
      G[(genre)]
      A[(artist)]
      SO[(song)]
    end
    subgraph V[テンプレート views/]
      V1[music.ejs]
      V2[music_detail.ejs]
      V3[artist_detail.ejs]
    end
  end

  Y[YouTube 検索結果]

  B -- リクエスト --> R1 & R2 & R3
  R1 -- 検索・並べ替え --> G
  R1 --> V1
  R2 --> G & A
  R2 --> V2
  R3 --> A & SO
  R3 --> V3
  V1 & V2 & V3 -- HTML --> B
  B -- 曲リンク --> Y
```

## 2. 画面遷移図

```mermaid
stateDiagram-v2
  [*] --> ジャンル一覧
  ジャンル一覧: ジャンル一覧 /music（music.ejs）
  ジャンル詳細: ジャンル詳細 /music/:number（music_detail.ejs）
  アーティスト紹介: アーティスト紹介 /artist/:number（artist_detail.ejs）
  YouTube: YouTube 検索結果（外部サイト）

  ジャンル一覧 --> ジャンル一覧: キーワード検索 ?q=
  ジャンル一覧 --> ジャンル詳細: ジャンル名をクリック
  ジャンル詳細 --> アーティスト紹介: アーティスト名をクリック
  ジャンル詳細 --> ジャンル一覧: 一覧に戻る / 検索
  アーティスト紹介 --> YouTube: 代表曲をクリック
  アーティスト紹介 --> ジャンル一覧: 一覧に戻る / 検索
```

※ 全ページに「ダークモード」切替チェックボックス（クライアント側JavaScript）がある．

## 3. データ構造（ER図）

```mermaid
erDiagram
  genre ||--o{ artist : "id = genreId"
  artist ||--o{ song : "id = artistId"

  genre {
    int id
    string name "ジャンル名"
    string country "発祥国"
    string related "関連ジャンル"
    int artists "アーティスト数"
    int year "発祥時期"
  }
  artist {
    int id
    int genreId "所属ジャンル"
    string name "アーティスト名"
    string intro "紹介文"
    string region "活動地域"
    string song "代表曲"
  }
  song {
    int id
    int artistId "アーティスト"
    string title "曲名"
    string url "YouTube検索URL"
  }
```

| 配列 | 件数 |
|---|---|
| genre | 4（hardbass, Russian Doomer Music, Jumpstyle, Breakcore） |
| artist | 12（各ジャンル3組） |
| song | 24（各アーティスト2曲） |

## 4. ルーティング一覧

| メソッド | パス | パラメータ | 処理 | テンプレート |
|---|---|---|---|---|
| GET | `/music` | `q`（検索語），`sort`（`id` / `year` / `artists`） | genre を名前で部分一致検索し，年代順またはアーティスト数順に並べ替える | music.ejs |
| GET | `/music/:number` | `number`（genre配列の添字） | ジャンルの詳細と，`genreId` が一致するアーティストを取得 | music_detail.ejs |
| GET | `/artist/:number` | `number`（artist配列の添字） | アーティストの紹介と，`artistId` が一致する曲を取得 | artist_detail.ejs |
| GET | `/public/*` | － | 静的ファイルを返す | － |

## 5. シーケンス図

```mermaid
sequenceDiagram
  autonumber
  actor U as ユーザ
  participant B as Webブラウザ
  participant S as Webサーバ(app9.js)
  participant D as データ(genre/artist/song)
  participant Y as YouTube

  U ->> B: /music を開く
  B ->> S: GET /music?q=検索語
  S ->> D: genre を検索・並べ替え
  D -->> S: ジャンル一覧
  S -->> B: music.ejs（HTML）

  U ->> B: ジャンル名をクリック
  B ->> S: GET /music/:number
  S ->> D: genre[number] と該当 artist
  D -->> S: ジャンル詳細・アーティスト一覧
  S -->> B: music_detail.ejs（HTML）

  U ->> B: アーティスト名をクリック
  B ->> S: GET /artist/:number
  S ->> D: artist[number] と該当 song
  D -->> S: アーティスト紹介・曲一覧
  S -->> B: artist_detail.ejs（HTML）

  U ->> B: 代表曲をクリック
  B ->> Y: YouTube 検索ページへ移動
```
