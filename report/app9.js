"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

//ホーム
let site = [
  { id:1, name:"音楽ジャンル", detail:"音楽ジャンルとアーティスト，代表曲を紹介する", url:"/music"},
  { id:2, name:"フロムソフトウェアゲー一覧", detail:"フロムソフトウェアゲー一覧と紹介", url:"/FromSoftware"}
];

//Read
app.get("/", (req, res) => {
  let list = site.map((row, i) => ({number: i, ...row}));
  res.render('home', {data: list});
});

// Create
app.get("/site/create", (req, res) => {
  res.redirect('/public/home_new.html');
});

// Delete
app.get("/site/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  site.splice( req.params.number, 1 );
  res.redirect('/' );
});

// Create
app.post("/site", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const name = req.body.name;
  const detail = req.body.detail;
  const url = req.body.url;
  site.push( { id: id, name: name, detail: detail, url: url } );
  console.log( site );
  res.redirect('/' );
});

// Edit
app.get("/site/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = site[ number ];
  res.render('home_edit', {id: number, data: detail} );
});

// Update
app.post("/site/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  site[req.params.number].id = req.body.id;
  site[req.params.number].name = req.body.name;
  site[req.params.number].detail = req.body.detail;
  console.log( site );
  res.redirect('/' );
});

//音楽ジャンル一覧
let genre = [
  { id:1, name:"hardbass", country:"ロシア", related:"ガバ，ハードスタイル", artists:3, year:2000, intro:"1990年代末〜2000年代にロシアのサンクトペテルブルクで発展した高速なハードダンスミュージック" },
  { id:2, name:"Russian Doomer Music", country:"ロシア", related:"ポストパンク，ウェーブ", artists:3, year:2018 , intro:"ロシア語圏を中心としたポストパンクやシンセウェーブ、ソビエトウェーブなどの音楽群，また正式な名前でなくネットが勝手に読んでいるだけである"},
  { id:3, name:"Jumpstyle", country:"ベルギー", related:"ハードスタイル，テクノ", artists:3, year:2000 , intro:"トランス、ハードコア・テクノ、ガバ（ガバー）などの要素を取り入れており、近年ではハードスタイルの影響を受けた曲調も見られる"},
  { id:4, name:"Breakcore", country:"イギリス", related:"ドラムンベース，ガバ", artists:3, year:1990 , intro:"1990年代半ばから後半にかけて登場した電子音楽（エレクトロニック・ダンス・ミュージック）のスタイル"},
];

//Read
app.get("/music", (req, res) => {
  const q = req.query.q || "";
  const sort = req.query.sort || "id";
  let list = genre.map((row, i) => ({number: i, ...row}));
  if (q !== "") {
    list = list.filter(row => row.name.includes(q));
  }
  if (sort === "year") list.sort((a, b) => a.year - b.year);
  if (sort === "artists") list.sort((a, b) => b.artists - a.artists);
  res.render('music', {data: list, q: q, sort: sort});
});


// Create
app.get("/music/create", (req, res) => {
  res.redirect('/public/music_new.html');
});

// Read
app.get("/music/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = genre[ number ];
  let list = artist.map((row, i) => ({number: i, ...row}));
  list = list.filter(row => row.genreId == detail.id);
  res.render('music_detail', {number: number, data: detail, artists: list});
});

// Delete
app.get("/music/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  genre.splice( req.params.number, 1 );
  res.redirect('/music' );
});

// Create
app.post("/music", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const name = req.body.name;
  const country = req.body.country;
  genre.push( { id: id, name: name, country: country } );
  console.log( genre );
  res.redirect('/music' );
});

// Edit
app.get("/music/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = genre[ number ];
  res.render('music_edit', {id: number, data: detail} );
});

// Update
app.post("/music/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  genre[req.params.number].id = req.body.id;
  genre[req.params.number].name = req.body.name;
  genre[req.params.number].country = req.body.country;
  console.log( genre );
  res.redirect('/music' );
});

//音楽ジャンル詳細
let artist = [
  { id:1, genreId:1, name:"XS Project", intro:"2002年に結成された、サンクトペテルブルクのハードバスのプロデューサーユニット。", region:"サンクトペテルブルク（ロシア）", song:"Bochka, Bass, Kolbasyor" },
  { id:2, genreId:1, name:"Hardbass School", intro:"ロシアのハードバスグループ。2010年の「Nash Gimn」でハードバスを広めた。", region:"ロシア", song:"Nash Gimn" },
  { id:3, genreId:1, name:"DJ Blyatman", intro:"スロバキア出身のDJ・プロデューサー。ハードバスを代表する存在の一人。", region:"スロバキア", song:"Gopnik" },
  { id:4, genreId:2, name:"Ploho", intro:"2013年にノヴォシビルスクで結成された、ポストパンクの3人組バンド。", region:"ノヴォシビルスク（ロシア）", song:"Gorod ustal" },
  { id:5, genreId:2, name:"Kino", intro:"1980年代のソ連を代表するポストパンクバンド。後のロシアのバンドに大きな影響を与えた。", region:"レニングラード（ロシア）", song:"Gruppa krovi" },
  { id:6, genreId:2, name:"Grazhdanskaya Oborona", intro:"シベリアのオムスクで結成された、ロシアのパンクロックバンド。", region:"オムスク（ロシア）", song:"Vsyo idyot po planu" },
  { id:7, genreId:3, name:"DJ Gollum", intro:"ドイツのDJ・プロデューサー。1993年ごろからDJとして活動している。", region:"ドイツ", song:"Fairytale Gone Bad" },
  { id:8, genreId:3, name:"Jeckyll & Hyde", intro:"オランダのジャンプスタイルブームを引っ張ったプロジェクト。2007年に「Freefall」で1位を獲得した。", region:"オランダ", song:"Freefall" },
  { id:9, genreId:3, name:"DJ Marcky", intro:"ベルギーを代表するジャンプスタイルDJの一人。", region:"ベルギー", song:"The Force" },
  { id:10, genreId:4, name:"usedcvnt", intro:"TikTokなどで人気になった、ブレイクコア系のプロデューサー。", region:"不明", song:"Wonderfulcore" },
  { id:11, genreId:4, name:"Venetian Snares", intro:"カナダ出身のプロデューサー。2000年代半ばにブレイクコアを広く知らせた。", region:"カナダ", song:"Hajnal" },
  { id:12, genreId:4, name:"Sewerslvt", intro:"オーストラリア出身とされる、ネット発のドラムンベース・ブレイクコアのプロジェクト。", region:"オーストラリア", song:"Cyberia Lyr1" },
];

// Create
app.get("/artist/create", (req, res) => {
  res.redirect('/public/music_detail_new.html');
});

// Read
app.get("/artist/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = artist[ number ];
  let list = song.map((row, i) => ({number: i, ...row}));
  list = list.filter(row => row.artistId == detail.id);
  res.render('artist_detail', {number: number, data: detail, songs: list});
});

// Delete
app.get("/artist/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const genreId = artist[ req.params.number ].genreId;
  artist.splice( req.params.number, 1 );
  // 削除したアーティストのジャンル詳細に戻る
  const genreNumber = genre.findIndex(row => row.id == genreId);
  res.redirect( genreNumber >= 0 ? '/music/' + genreNumber : '/music' );
});

// Create
app.post("/artist", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const genreId = req.body.genreId;
  const name = req.body.name;
  const region = req.body.region;
  const song = req.body.song;
  artist.push( { id: id, genreId: genreId, name: name, region: region, song: song } );
  console.log( artist );
  // 追加したアーティストのジャンル詳細に戻る
  const genreNumber = genre.findIndex(row => row.id == genreId);
  res.redirect( genreNumber >= 0 ? '/music/' + genreNumber : '/music' );
});

// Edit
app.get("/artist/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = artist[ number ];
  res.render('music_detail_edit', {id: number, data: detail} );
});

// Update
app.post("/artist/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  artist[req.params.number].id = req.body.id;
  artist[req.params.number].name = req.body.name;
  artist[req.params.number].region = req.body.region;
  artist[req.params.number].song = req.body.song;
  console.log( artist );
  res.redirect('/music' );
});

//アーティスト詳細
let song = [
  { id:1, artistId:1, title:"Bochka, Bass, Kolbasyor", url:"https://www.youtube.com/results?search_query=XS+Project+Bochka%2C+Bass%2C+Kolbasyor" },
  { id:2, artistId:1, title:"Russian Army", url:"https://www.youtube.com/results?search_query=XS+Project+Russian+Army" },
  { id:3, artistId:2, title:"Nash Gimn", url:"https://www.youtube.com/results?search_query=Hardbass+School+Nash+Gimn" },
  { id:4, artistId:2, title:"Narkotik Kal", url:"https://www.youtube.com/results?search_query=Hardbass+School+Narkotik+Kal" },
  { id:5, artistId:3, title:"Gopnik", url:"https://www.youtube.com/results?search_query=DJ+Blyatman+Gopnik" },
  { id:6, artistId:3, title:"Cyka Blyat", url:"https://www.youtube.com/results?search_query=DJ+Blyatman+Cyka+Blyat" },
  { id:7, artistId:4, title:"Gorod ustal", url:"https://www.youtube.com/results?search_query=Ploho+Gorod+ustal" },
  { id:8, artistId:4, title:"Magnitofon", url:"https://www.youtube.com/results?search_query=Ploho+Magnitofon" },
  { id:9, artistId:5, title:"Gruppa krovi", url:"https://www.youtube.com/results?search_query=Kino+Gruppa+krovi" },
  { id:10, artistId:5, title:"Zvezda po imeni Solntse", url:"https://www.youtube.com/results?search_query=Kino+Zvezda+po+imeni+Solntse" },
  { id:11, artistId:6, title:"Vsyo idyot po planu", url:"https://www.youtube.com/results?search_query=Grazhdanskaya+Oborona+Vsyo+idyot+po+planu" },
  { id:12, artistId:6, title:"Poganaya molodyozh", url:"https://www.youtube.com/results?search_query=Grazhdanskaya+Oborona+Poganaya+molodyozh" },
  { id:13, artistId:7, title:"Fairytale Gone Bad", url:"https://www.youtube.com/results?search_query=DJ+Gollum+Fairytale+Gone+Bad" },
  { id:14, artistId:7, title:"Only You", url:"https://www.youtube.com/results?search_query=DJ+Gollum+Only+You" },
  { id:15, artistId:8, title:"Freefall", url:"https://www.youtube.com/results?search_query=Jeckyll+%26+Hyde+Freefall" },
  { id:16, artistId:8, title:"Frozen Flame", url:"https://www.youtube.com/results?search_query=Jeckyll+%26+Hyde+Frozen+Flame" },
  { id:17, artistId:9, title:"The Force", url:"https://www.youtube.com/results?search_query=DJ+Marcky+The+Force" },
  { id:18, artistId:9, title:"Vive la France", url:"https://www.youtube.com/results?search_query=DJ+Marcky+Vive+la+France" },
  { id:19, artistId:10, title:"Wonderfulcore", url:"https://www.youtube.com/results?search_query=usedcvnt+Wonderfulcore" },
  { id:20, artistId:10, title:"ultraviolet", url:"https://www.youtube.com/results?search_query=usedcvnt+ultraviolet" },
  { id:21, artistId:11, title:"Hajnal", url:"https://www.youtube.com/results?search_query=Venetian+Snares+Hajnal" },
  { id:22, artistId:11, title:"Szamar Madar", url:"https://www.youtube.com/results?search_query=Venetian+Snares+Szamar+Madar" },
  { id:23, artistId:12, title:"Cyberia Lyr1", url:"https://www.youtube.com/results?search_query=Sewerslvt+Cyberia+Lyr1" },
  { id:24, artistId:12, title:"Newlove", url:"https://www.youtube.com/results?search_query=Sewerslvt+Newlove" },
];

// Create
app.get("/song/create", (req, res) => {
  res.redirect('/public/artist_detail_new.html');
});

// Delete
app.get("/song/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const artistId = song[ req.params.number ].artistId;
  song.splice( req.params.number, 1 );
  // 削除した曲のアーティスト紹介に戻る
  const artistNumber = artist.findIndex(row => row.id == artistId);
  res.redirect( artistNumber >= 0 ? '/artist/' + artistNumber : '/music' );
});

// Create
app.post("/song", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const artistId = req.body.artistId;
  const title = req.body.title;
  const url = req.body.url;
  song.push( { id: id, artistId: artistId, title: title, url: url } );
  console.log( song );
  // 追加した曲のアーティスト紹介に戻る
  const artistNumber = artist.findIndex(row => row.id == artistId);
  res.redirect( artistNumber >= 0 ? '/artist/' + artistNumber : '/music' );
});

// Edit
app.get("/song/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = song[ number ];
  res.render('artist_detail_edit', {id: number, data: detail} );
});

// Update
app.post("/song/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  song[req.params.number].id = req.body.id;
  song[req.params.number].title = req.body.title;
  song[req.params.number].url = req.body.url;
  console.log( song );
  res.redirect('/music' );
});

//FromSoftwareゲーム一覧
let game = [
  { id:1, name:"Demon's Souls", country:"PS3", related:"アクションRPG", year:2009 },
  { id:2, name:"DARK SOULS", country:"PS3，Xbox 360", related:"アクションRPG", year:2011 },
  { id:3, name:"Bloodborne", country:"PS4", related:"アクションRPG", year:2015 },
  { id:4, name:"DARK SOULS III", country:"PS4，Xbox One，PC", related:"アクションRPG", year:2016 },
  { id:5, name:"SEKIRO: SHADOWS DIE TWICE", country:"PS4，Xbox One，PC", related:"アクションアドベンチャー", year:2019 },
  { id:6, name:"ELDEN RING", country:"PS5，PS4，Xbox Series X|S，Xbox One，PC", related:"アクションRPG", year:2022 },
  { id:7, name:"ARMORED CORE for Answer", country:"PS3，Xbox 360", related:"メカアクション", year:2008 },
  { id:8, name:"ARMORED CORE VI FIRES OF RUBICON", country:"PS5，PS4，Xbox Series X|S，Xbox One，PC", related:"メカアクション", year:2023 },
];

//Read
app.get("/FromSoftware", (req, res) => {
  const q = req.query.q || "";
  const sort = req.query.sort || "id";
  let list = game.map((row, i) => ({number: i, ...row}));
  if (q !== "") {
    list = list.filter(row => row.name.includes(q));
  }
  if (sort === "year") list.sort((a, b) => a.year - b.year);
  res.render('FromSoftware', {data: list, q: q, sort: sort});
});

// Create
app.get("/FromSoftware/create", (req, res) => {
  res.redirect('/public/FromSoftware_new.html');
});

// Read
app.get("/FromSoftware/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  let list = boss.map((row, i) => ({number: i, ...row}));
  list = list.filter(row => row.gameId == detail.id);
  res.render('FromSoftware_detail', {number: number, data: detail, bosses: list});
});

// Delete
app.get("/FromSoftware/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  game.splice( req.params.number, 1 );
  res.redirect('/FromSoftware' );
});

// Create
app.post("/FromSoftware", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const name = req.body.name;
  const country = req.body.country;
  game.push( { id: id, name: name, country: country } );
  console.log( game );
  res.redirect('/FromSoftware' );
});

// Edit
app.get("/FromSoftware/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  res.render('FromSoftware_edit', {id: number, data: detail} );
});

// Update
app.post("/FromSoftware/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  game[req.params.number].id = req.body.id;
  game[req.params.number].name = req.body.name;
  game[req.params.number].country = req.body.country;
  console.log( game );
  res.redirect('/FromSoftware' );
});

//FromSoftwareゲーム詳細（ボス）
let boss = [
  { id:1, gameId:1, name:"ファランクス", region:"ボーレタリア王城", song:"盾を持った小さな人型の群れに守られた，最初のボス", url:"https://www.youtube.com/results?search_query=Demon%27s+Souls+Phalanx" },
  { id:2, gameId:1, name:"塔の騎士", region:"ボーレタリア王城", song:"巨大な盾と槍を持つ騎士．城壁の上の弓兵と同時に戦う", url:"https://www.youtube.com/results?search_query=Demon%27s+Souls+Tower+Knight" },
  { id:3, gameId:1, name:"ストームキング", region:"嵐の祭祀場", song:"空を飛ぶ巨大なエイ．嵐の剣で撃ち落とす", url:"https://www.youtube.com/results?search_query=Demon%27s+Souls+Storm+King" },
  { id:4, gameId:2, name:"鐘のガーゴイル", region:"城下不死教区", song:"教会の屋根の上で戦う2体のガーゴイル", url:"https://www.youtube.com/results?search_query=Dark+Souls+Bell+Gargoyles" },
  { id:5, gameId:2, name:"竜狩りオーンスタインと処刑者スモウ", region:"アノール・ロンド", song:"素早い騎士と巨体の処刑者を同時に相手にする", url:"https://www.youtube.com/results?search_query=Dark+Souls+Ornstein+and+Smough" },
  { id:6, gameId:2, name:"薪の王グウィン", region:"最初の火の炉", song:"最初の火を継いだ王．ラスボス", url:"https://www.youtube.com/results?search_query=Dark+Souls+Gwyn+Lord+of+Cinder" },
  { id:7, gameId:3, name:"聖職者の獣", region:"ヤーナム市街", song:"橋の上で戦う，最初の大型ボス", url:"https://www.youtube.com/results?search_query=Bloodborne+Cleric+Beast" },
  { id:8, gameId:3, name:"ガスコイン神父", region:"ヤーナム市街", song:"獣狩りの狩人．戦いの途中で獣に変わる", url:"https://www.youtube.com/results?search_query=Bloodborne+Father+Gascoigne" },
  { id:9, gameId:3, name:"教区長エミーリア", region:"大聖堂", song:"治療教会の教区長が変わり果てた姿", url:"https://www.youtube.com/results?search_query=Bloodborne+Vicar+Amelia" },
  { id:10, gameId:4, name:"灰の審判者グンダ", region:"灰の墓所", song:"最初に戦うボス．途中で姿が変わる", url:"https://www.youtube.com/results?search_query=Dark+Souls+3+Iudex+Gundyr" },
  { id:11, gameId:4, name:"冷たい谷の踊り子", region:"ロスリックの高壁", song:"踊るように剣を振る，背の高いボス", url:"https://www.youtube.com/results?search_query=Dark+Souls+3+Dancer+of+the+Boreal+Valley" },
  { id:12, gameId:4, name:"王たちの化身", region:"最初の火の炉", song:"歴代の薪の王の化身．ラスボス", url:"https://www.youtube.com/results?search_query=Dark+Souls+3+Soul+of+Cinder" },
  { id:13, gameId:5, name:"鬼庭形部雅孝", region:"葦名城下", song:"馬に乗って槍で戦う葦名の武将", url:"https://www.youtube.com/results?search_query=Sekiro+Gyoubu+Oniwa" },
  { id:14, gameId:5, name:"獅子猿", region:"落ち谷", song:"巨大な猿．一度倒しても首なしで再び動き出す", url:"https://www.youtube.com/results?search_query=Sekiro+Guardian+Ape" },
  { id:15, gameId:5, name:"剣聖 葦名一心", region:"葦名城", song:"全盛期の姿でよみがえった剣聖．ラスボス", url:"https://www.youtube.com/results?search_query=Sekiro+Isshin+the+Sword+Saint" },
  { id:16, gameId:6, name:"忌み鬼マルギット", region:"リムグレイブ", song:"ストームヴィル城の前に立ちふさがる，最初の大きな壁", url:"https://www.youtube.com/results?search_query=Elden+Ring+Margit" },
  { id:17, gameId:6, name:"星砕きのラダーン", region:"ケイリッド", song:"星の動きを止めたデミゴッド．ラダーン祭り開催中，異母兄弟のキチガイ男の娘ミケラのせいで酷い目に合う可哀想なボス", url:"https://www.youtube.com/results?search_query=Elden+Ring+Radahn" },
  { id:18, gameId:6, name:"ミケラの刃 マレニア", region:"ミケラの聖樹", song:"一度も負けたことがないとされるデミゴッド，ふんどしツボ男（Player）に負ける", url:"https://www.youtube.com/results?search_query=Elden+Ring+Malenia" },
  { id:19, gameId:7, name:"スピリット・オブ・マザーウィル", region:"ミッション「スピリット・オブ・マザーウィル撃破」", song:"6本脚で歩く巨大兵器「アームズフォート」．序盤の大きな見せ場", url:"https://www.youtube.com/results?search_query=Armored+Core+for+Answer+Spirit+of+Motherwill" },
  { id:20, gameId:7, name:"グレートウォール", region:"ミッション「グレートウォール撃破」", song:"列車のように長いアームズフォート．内部に入り込んで破壊する", url:"https://www.youtube.com/results?search_query=Armored+Core+for+Answer+Great+Wall" },
  { id:21, gameId:7, name:"アンサラー", region:"ミッション「アンサラー撃破」", song:"空に浮かぶ巨大なアームズフォート", url:"https://www.youtube.com/results?search_query=Armored+Core+for+Answer+Answerer" },
  { id:22, gameId:8, name:"バルテウス", region:"ミッション「ウォッチポイント襲撃」", song:"チャプター1の最後に戦うボス．ミサイルと火炎放射で攻めてくる", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Balteus" },
  { id:23, gameId:8, name:"シースパイダー", region:"ミッション「海越え」", song:"チャプター2で戦う大型の兵器．足を止めると集中砲火を受ける", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Sea+Spider" },
  { id:24, gameId:8, name:"アイスワーム", region:"ミッション「アイスワーム撃破」", song:"チャプター3で戦う巨大なミミズ型のC兵器", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Ice+Worm" },
  { id:25, gameId:8, name:"エア", region:"エンディング「レイヴンの火」ルートの最終戦", song:"ずっと主人公を導いてきた声の主．ルビコンを焼くことを選ぶと敵として立ちはだかる，レイヴン あなたは私が止めます この星を焼かせはしない", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Ayre+final+boss" },
  { id:26, gameId:8, name:"ハンドラー・ウォルター", region:"ミッション「ザイレム撃墜」（エンディング「ルビコンの解放者」ルート）", song:"主人公の飼い主．IB-C03: HAL 826に乗って最後の戦いに挑む，火を点けろ、燃え残った全てに", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Handler+Walter+HAL+826" },
  { id:27, gameId:8, name:"オールマインド", region:"ミッション「コーラルリリース」（エンディング「賽は投げられた」ルート）", song:"傭兵支援システムの正体．3周目でしか戦えない最後のボス,オマちゃん!", url:"https://www.youtube.com/results?search_query=Armored+Core+6+Allmind+final+boss" },
];

// Create
app.get("/boss/create", (req, res) => {
  res.redirect('/public/FromSoftware_detail_new.html');
});

// Delete
app.get("/boss/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const gameId = boss[ req.params.number ].gameId;
  boss.splice( req.params.number, 1 );
  // 削除したボスのゲーム詳細に戻る
  const gameNumber = game.findIndex(row => row.id == gameId);
  res.redirect( gameNumber >= 0 ? '/FromSoftware/' + gameNumber : '/FromSoftware' );
});

// Create
app.post("/boss", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.body.id;
  const gameId = req.body.gameId;
  const name = req.body.name;
  const region = req.body.region;
  const song = req.body.song;
  const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(name);
  boss.push( { id: id, gameId: gameId, name: name, region: region, song: song, url: url } );
  console.log( boss );
  // 追加したボスのゲーム詳細に戻る
  const gameNumber = game.findIndex(row => row.id == gameId);
  res.redirect( gameNumber >= 0 ? '/FromSoftware/' + gameNumber : '/FromSoftware' );
});

// Edit
app.get("/boss/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = boss[ number ];
  res.render('FromSoftware_detail_edit', {id: number, data: detail} );
});

// Update
app.post("/boss/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  boss[req.params.number].id = req.body.id;
  boss[req.params.number].name = req.body.name;
  boss[req.params.number].region = req.body.region;
  boss[req.params.number].song = req.body.song;
  console.log( boss );
  // 更新したボスのゲーム詳細に戻る
  const gameNumber = game.findIndex(row => row.id == boss[req.params.number].gameId);
  res.redirect( gameNumber >= 0 ? '/FromSoftware/' + gameNumber : '/FromSoftware' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
