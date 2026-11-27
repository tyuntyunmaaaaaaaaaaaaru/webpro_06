# app9.js ページ遷移図

```mermaid
flowchart LR
  H["ホーム<br>ジャンル一覧<br>/music"]

  G0["hardbass<br>/music/0"]
  G1["Russian Doomer Music<br>/music/1"]
  G2["Jumpstyle<br>/music/2"]
  G3["Breakcore<br>/music/3"]

  A0["XS Project<br>/artist/0"]
  A1["Hardbass School<br>/artist/1"]
  A2["DJ Blyatman<br>/artist/2"]
  A3["Ploho<br>/artist/3"]
  A4["Kino<br>/artist/4"]
  A5["Grazhdanskaya Oborona<br>/artist/5"]
  A6["DJ Gollum<br>/artist/6"]
  A7["Jeckyll & Hyde<br>/artist/7"]
  A8["DJ Marcky<br>/artist/8"]
  A9["usedcvnt<br>/artist/9"]
  A10["Venetian Snares<br>/artist/10"]
  A11["Sewerslvt<br>/artist/11"]

  H --> G0 & G1 & G2 & G3

  G0 --> A0 & A1 & A2
  G1 --> A3 & A4 & A5
  G2 --> A6 & A7 & A8
  G3 --> A9 & A10 & A11
```
