# gakkikaitori-biyori.com — 楽器買取アフィリエイト

Discord ch: `1492366652183150694`（⚠️gold-biyori `1492366658…` と酷似、取り違え注意）
deploy: `gakki-kaitori-biyori-deploy`（方式B、out→rsync＋.txt削除でCF 20k対策）/ source push=§16 webmaster0818 HTTPS
送客3社: ヒカカク！/ウリエル/ティファナ

## 作業ログ

### 2026-06-11 MediaXAI依頼: 最短・最大成長戦略（ASP以外）
GSC実数診断:
- 28日: クリック15・表示1,459・平均22.8位・CTR 1.0%。週次表示は60→533（8週で9倍）と伸長局面
- 表示ありは220ページ中112
- 勝ち筋=地域（福岡16位/表示204・横浜13.4・仙台16・名古屋21）＋準勝ち筋ブランド5本（martin 8.1/ibanez 8.6/marshall 9.6/yamaha-yas62 7.8/sonor 8）

**最大の発見: 「楽器買取 おすすめ」（商用ヘッドターム）の専用受け皿ページが無い**。京都/横浜/札幌/広島の地域ページが代打で9〜19位に分散表示（ホームは93.5位）＝カニバリ。専用比較ページ1本に内部リンク集約すれば1ページ目を狙える。

戦略をDiscordに報告済（承認待ち）:
- Phase 0 = 「楽器買取おすすめ業者比較」決定版ページ新設（3社比較＋種別/地域ハブ兼用、TOP/ナビから直リンク）＋準勝ち筋9ページ強化＋Indexing API
- Phase 1 = 500ページ化を**地域カテゴリ優先**（region 43→110先行、model→200は後段）に組み替え提案＋バッチ毎にインデックス併走
- Phase 2 = 週次ヤフオクデータを「楽器買取相場ランキング」化（peatbid souba-rankingの移植）→被リンク
- KPI: 15→100クリック/28d（7月末）、「楽器買取 おすすめ」5位以内

### 同日 Phase 0実行（MediaXAI「phase0進めよう」）
1. **`/articles/gakki-kaitori-osusume/` 決定版ページ新設**（手書きpage.tsx）: 結論ファースト早見→3社比較表（既存記事の表内容を踏襲し事実一貫）→選び方5基準→楽器種別チップ10→地域チップ8→査定前準備3つ→FAQ（FAQPage/Article/BreadcrumbList schema）。articles-metadata.json先頭にcategory=howtoで登録
2. **内部リンク集約**: ヘッダーnav「おすすめ業者」（PC＋モバイル）＋フッター＋**TOPヒーローの第2CTA**（旧guitar-kaitori行き→差し替え）＝TOPから8リンク
3. **準勝ち筋9ページのタイトル鮮度**: martin/ibanez/marshall/sonor/yamaha-yas62/fukuoka/yokohama/sendai/nagoya を【2026年最新】→【2026年6月最新】＋更新日/dateModified更新
4. sitemap 227URL再送信＋Indexing API 10件送信（全成功）。本番反映curl確認済
- ⚠️RelatedArticlesのpropsは `currentSlug`＋`relatedSlugs`（currentではない。型エラーで発覚）

### 2026-06-12 Phase 1実行（地域カテゴリ優先増設）
- 第1陣+20: 岡山/新潟/宇都宮/高崎/水戸/長野/松本/福井/大津/奈良/和歌山/姫路/西宮/堺/東大阪/豊橋/四日市/久留米/長崎/大分（scripts/gen-phase1-areas-batch1.py、generate-phase5-areasのbuild_page()をimportlib再利用）
- 第2陣+20: 船橋/市川/川越/所沢/越谷/尼崎/豊中/枚方/吹田/岡崎/一宮/春日井/郡山/いわき/青森/秋田/旭川/函館/宮崎/佐賀（batch2）
- region 43→83。**残り27で110目標**（次候補: 相模原/横須賀/藤沢/八尾/徳島/下関/鳥取/松江/釧路/帯広/高知※既存/山口/米子/長岡/富士/沼津/川西/明石/加古川/倉敷/福山※注: fukuyama無いか要確認）
- 各バッチでsitemap再生成＋Indexing API 20件送信（クォータ全体~200/日と他サイト分に注意）

### 2026-06-18 Phase 1完了（第3陣 +27都市、region 110達成）
MediaXAI「phase1で全部終わった？」→正直に「第2陣83止まり・27未着手」を報告し即完了。`scripts/gen-phase1-areas-batch3.py`(batch2複製、generate-phase5-areas.build_page再利用)で +27=相模原/横須賀/藤沢/八尾/寝屋川/高槻/徳島/下関/山口/鳥取/米子/松江/釧路/帯広/長岡/富士/沼津/川西/明石/加古川/倉敷/福山/甲府/津/鈴鹿/弘前/佐世保。**region 83→110達成**(metadata計288: brand50/instrument49/region110/model46/howto33)。sitemap 294URL・Indexing API 27/27成功。ビルドNODE_OPTIONS=8192・方式Bデプロイ(.txt削除・818ファイル)。次=Phase2(週次ヤフオクデータの相場ランキング/指数化=peatbid移植で被リンク)提案済。

### 2026-06-18 Phase 2完了（楽器買取相場ランキング新設＝一次データ被リンク資産）
MediaXAI「進めてください」。peatbid souba-ranking移植。`scripts/generate-souba-ranking-gakki.py`＝`data/price-history-gakki/*.json`(20モデル週次history[])から中央値・週次変化率(change_1w/2w)・流通量(sample_n)を算出→`data/souba-ranking-gakki.json`。`app/souba-ranking/page.tsx`＝値上がり/値下がりTOP8・高額相場TOP12・流通量TOP10＋各モデルの/articles/{slug}/へ内部リンク＋BreadcrumbList schema＋「出典明記で引用歓迎」＋メソドロジー注記(中央値=中古実勢/買取は50-70%目安/保証しない)。デザイン=gakkiトークン(accent/gold/cream/foreground/warm-gray)。**週次cron weekly-yahoo-update.shにデータ再生成＋sitemap再生成を組込み(fetch直後)→毎週自動更新**。ヘッダーnav(PC/モバイル)に「相場ランキング」追加。sitemap 295URL(STATIC_PAGESに/souba-ranking/追加)・Indexing API送信・本番curl確認。ビルドNODE_OPTIONS=8192・方式Bデプロイ(819ファイル)。

### 2026-06-20 戦略再策定（フルフュージョン）＋P1着手（CTR最適化）
MediaXAI「今後の戦略をフルフュージョンで」→`fusion --full`(claude+codex+gemini-2.5-pro, judge=claude)で実行(3者応答確認)。最新GSC28日(5/22-6/18)=クリック30・表示2,372・CTR1.26%・20.1位。**結論=ボトルネックはCTR(pos7-13に表示滞留しSERPで選ばれていない)**。Claude独自指摘=「小サンプル(12imp等)の0clkは統計正常→追うな。表示が積み上がるクラスタだけ。CTR単独でなく順位×差別化の掛け算。差別化武器=週次一次相場データ。計測実装が基盤」。プラン全文=`gakkikaitori-30day-plan.md`。
**P1実行(MediaXAI「p1進めて」)**: 留保どおり現行title/meta実ファイル確認後にリライト。
- **機会6ページのtitle/meta意図最適化**: shinjuku/fukuoka/yokohama/nagoya/sendai/martin。旧「【年月】楽器買取 {都市}おすすめ3選｜…」→新「{都市}の楽器買取はどこがいい？相場とおすすめ3社を比較【2026年6月】」。検索意図語「どこがいい？」(GSCで楽器買取どこがいい/売るなら等がpos8-10・0clk)を前方に。descも意図+相場目安+無料査定OKに刷新。
  - ⚠️**事実確認の結果**: 地域ページの相場は静的目安(週次でない)・martinは11ブランド(BrandSpotPrices)に**含まれない**→「週次相場」は名乗らず「相場(目安)」に留めた(架空回避)。週次を名乗れるのはBrandSpotPrices注入済の11ブランドのみ。
- **martin**: dateModified 2026-04-26→2026-06-20。
- **ブランド9頁の月鮮度**: fender/gibson/yamaha/boss/selmer/kawai/steinway/bach/pearl の「【2026年最新】」→「【2026年6月最新】」(ibanez/marshallは既に6月)。
- ビルドEXIT0・方式Bデプロイ(819ファイル・.txt削除)・source+deploy両push・**本番curl全6+fender確認OK**・Indexing API 15/15(URL_UPDATED)送信。
- **未了=査定クリック計測**: 当サイトにGA4等の解析が一切無く、CV(アフィリ送客クリック)計測には測定ID/解析基盤の選定が必要→MediaXAIに方針確認中(title/meta効果自体はGSCのCTRで計測可)。
- 次候補=P2(新宿クラスタ統合・意思決定LP)／計測方針決定後に実装。

### 2026-06-18 勝ち筋ブランド押し上げ（MediaXAI「勝ち筋ブランド押し上げを進めて」）
GSC28日=クリック28・表示2,209(+51%)・164頁表示。勝ち筋ブランド/モデルがpos5-12で0-1クリック。ブランドページに一次相場データが無いのが弱点→`components/BrandSpotPrices.tsx`新設(souba-ranking-gakki.json参照→該当ブランドのモデル相場表＋各モデル/相場ランキングへ内部リンク、週次再ビルドで自動更新)。11ブランド(fender/gibson/yamaha/ibanez/marshall/boss/selmer/kawai/steinway/bach/pearl)の`<RelatedArticles`直前に注入(import追加・冪等パッチ)。勝ち筋18頁にIndexing API 18/18。方式Bデプロイ・本番curl確認。20データモデルは既に全てModelSpotPriceCard表示済を確認。次=被リンク営業(相場データ引用打診)。

### 2026-06-25 残タスク棚卸し＋①川口LP意思決定化（MediaXAI「戦略の残タスク進めたい」）
GSC28日=クリック33・表示2455・pos18.5。最大取りこぼし=高表示なのにpage2のエリアページ(福岡356imp/pos12.9・名古屋135/21.5)＋ローカル意図クラスタ(近くの楽器買取店◯◯/持ち込み◯◯)。
- **正直な判断**: 福岡は既に網羅的(天神博多/出張店頭宅配/3社/FAQ)→pos12.9は権威待ち。**勝率高い川口(pos7-9)を先行**。
- **①川口LP意思決定化**: 「近くの楽器買取店 川口」20imp/pos7.3・「持ち込み川口」21imp/pos8.8で表示あるのに本文薄(持ち込み1/近く0)→title刷新(「川口の楽器買取はどこがいい？近くの店・持ち込み・出張の選び方とおすすめ3社」)＋新section「近くの楽器買取店に持ち込み・店頭で売るには？」追加(近く10/持ち込み22に強化・店頭即現金vs出張vs一括査定底値の意思決定)＋dateModified→2026-06-25。架空店舗なし。ビルドEXIT0・方式B(.txt削除862ファイル)・両push・Indexing送信・本番確認。
- **残**: ②同手法を博多/名古屋へ横展開 ③被リンク営業(週次相場データ引用打診=本丸) ④dateMod週次cron連動。効果は1-2週GSC。

### 2026-07-01 残エリアバッチ6（中堅市+35・MediaXAI「このまま進めて」）
`scripts/gen-areas-highimp6.py`（highimp5複製・generate-phase5のbuild_page再利用）で+35中堅市。愛知(小牧/稲沢/半田/東海)・静岡(磐田/富士宮/掛川)・岐阜(大垣/多治見/各務原)・三重(松阪/桑名)・大阪(和泉/守口/門真/箕面/池田)・兵庫(三田/高砂/芦屋)・滋賀(草津/彦根/長浜)・京都(長岡京/亀岡/舞鶴)・広島(呉/東広島)・四国(今治/丸亀/新居浜)・九州(大牟田/飯塚/延岡/諫早)。**region 269→304**。事実ベース(実在隣接エリアで没個性化回避・相場目安/無料査定注記・送客3社)。build EXIT0・方式Bデプロイ(.txt削除1056ファイル)・source+deploy両push・**sitemap 489URL(generate-sitemap.mjsはpublic/へ書くのでout/へcp必須)**・**本番200確認・Indexing API 35/35**。効果1-2週GSC測定。残=中国/四国/九州の他中堅市(呉/東広島以外の県庁未満)少数。

### 2026-07-01 残エリアバッチ7（中堅市+37・MediaXAI「進めて！」）＝面拡充ほぼ完了
`scripts/gen-areas-highimp7.py`で+37。中国(尾道/周南/宇部/防府/岩国/津山/出雲)・四国(坂出/観音寺/阿南/西条/宇和島)・九州沖縄(春日/大野城/宗像/中津/日田/日向/都城/鹿屋/霧島/唐津/伊万里/大村/沖縄市/浦添/宜野湾)・近畿(富田林/河内長野/羽曳野/松原/泉佐野)・中部(江南/豊川/常滑/西尾/蒲郡)。**region 304→341**・sitemap 526URL。事実ベース・build EXIT0・方式Bデプロイ・両push・**本番200・Indexing 37/37**。**主要都市＋中核市＋中堅市をほぼ網羅＝面拡充は概ね完了**。次は測定フェーズ推奨(効果1-2週GSC・勝ち筋への内部リンク集中/CTR最適化へ移行)。

### 2026-07-02 成長戦略再策定（MediaXAI「fable5で最短・最大の実行計画を」）
GSC診断(28d 6/3-7/1): クリック41(前月15→2.7倍)・表示2,698(2.2倍)・平均18.1位・CTR1.52%。週次クリック10→13→14と安定成長(pilatesのような減速なし)。表示ありは203/526URL=新規167リージョン(6/26+7/1)は評価待ち。
- 勝ち筋=モデル/ブランド(rx-2 7.4位/ES-335 7.9/martin 9.8/ibanez 10.6)。機会バンド(8-30位×30imp+)16ページ、筆頭fukuoka 345imp/12.9位/CTR1.4%
- **金脈発見: 「ギター買取 {都市} おすすめ」12都市以上で29-87位に表示・専用受け皿ゼロ**(名古屋19.5/福岡29/神戸49/東京56/横浜68/札幌87等、楽器買取汎用ページが代打)＝楽器種別×都市レイヤー未開拓
- 楽器種別ヘッド弱い: bass-kaitori 192imp/33位・アコギ買取48-58位。「楽器買取おすすめ」=osusumeページ21.8位(あと一押し)
- 技術: **canonical全ページ欠落(pilatesと同根)**・308リダイレクトはあり。計測ゼロ(GA4なし、送客クリック測定不能=6/20から未決)

**戦略4本柱(Discord報告済)**: P0=canonical一括+機会16ページへ内部リンク集中+osusumeに一次相場注入+無料計測導入(CF Web Analytics提案) / P1=ギター買取×12都市→ピアノ買取×都市レイヤー新設(BrandSpotPrices流用・実クエリある都市のみ・最大上振れ) / P2=週次相場データの被リンク営業(本丸・費用ゼロ) / P3=面拡大凍結→新規167ページの評価測定2-4週。KPI=8月末150クリック/10月末500。

### 2026-07-02 P0実行（MediaXAI「p0進めて」）
- ①canonical: `scripts/add-canonical-202607.py`(pilates版流用)で503ページ＋homepage(サーバーC・直接metadata追加)=out 526/528にcanonical。layoutにmetadataBase既存
- ②内部リンク: app/page.tsxのFAQ手前に「今週の注目買取ガイド」チップ枠(機会ページ10リンク=fukuoka/shinjuku/ibanez/martin/pearl/kawai-rx2/rickenbacker-330/kawaguchi/mercari-vs-gyosha/souba-ranking)。【2026年6月最新】→7月バンプ8ページ
- ③osusumeに一次相場注入: `data/souba-ranking-gakki.json`をimport→比較表直下に「今週の高額買取相場ピックアップ」(median上位5+各モデル記事リンク+/souba-ranking/導線+50-70%目安・保証しない注記)。**週次cron再ビルドで自動更新**。dateModified/バッジ/更新日を7/2に整合
- ④CF Web Analytics: cf-pages-tokenにRUM権限なし(Authentication error)→**MediaXAIにダッシュボードでのサイト追加+トークン共有を依頼中**(Discord報告済)
- 方式Bデプロイ(.txt削除)・両push・本番確認(souba枠/注目ガイド/canonical)・**Indexing API 18/18**。効果1-2週GSC。次=P1(ギター買取×12都市)承認待ち

### 2026-07-04 P1第1弾: ギター買取×12都市（MediaXAI「p1進めて」）✅本番反映済み
- `scripts/gen-guitar-city.py`(冪等)で `guitar-kaitori-{nagoya,fukuoka,kobe,kyoto,sendai,chiba,osaka,hiroshima,tokyo,yokohama,sapporo,aichi}` 12ページ生成（GSC実クエリ都市のみ）
- **新規`components/GuitarSpotPrices.tsx`**=souba-ranking-gakki.jsonからギター系5モデル+機材4種の週次中央値表（週次cron再ビルドで自動更新）。Martinはデータ無→表に載せずアコギガイドへリンク（捏造回避）
- 意図分離: 汎用11ページ→専用へコールアウト＋relatedSlugs先頭、専用→汎用へ戻り導線、guitar-kaitori総合に都市チップ12。愛知は汎用無し→nagoya経由＋aichi⇄nagoya相互
- 都市事情は事実のみ（出張対応/宅配全国共通/楽器店街の一般事実）・「相場は全国共通」明記
- sitemap 526→538・metadata 519→531(region)・build EXIT0・方式B両push・本番Stratocaster実数描画確認・Indexing 12/12・sitemap再送信
- 次=P1第2弾（ピアノ買取×主要都市・同ジェネレータ複製）＋ベース/アコギ/エレキヘッド強化。効果測定2-4週GSC

### 2026-07-04 P1第2弾: ピアノ種別/ブランド（MediaXAI「第二弾行こう」）✅本番反映済み
- **軸修正**: ピアノ×都市は実クエリほぼ無し(GSC90日実測・1imp散発のみ)→「実クエリなき都市は作らない」原則で都市展開中止、**種別/ブランド軸**に変更してMediaXAI報告済み
- `scripts/gen-piano-pages.py`(冪等)。新設2=kawai-piano-kaitori/roland-denshi-piano-kaitori。grand-piano/denshi-pianoは**既存本格ページあり→新設せず鮮度+ハブ化強化**(重複回避)。内部リンク=モデル4ページ⇄ハブ相互・piano-kaitoriにチップ6・osusumeから導線
- **ピアノに相場金額は不掲載**: yahoo-mediansで全ピアノinsufficient:true(ヤフオク流通=小物/部品でジャンク中央値。Steinway¥3,443等)→「型番・製造番号を控えて無料査定へ」に統一
- 🚨**generate-souba-ranking-gakki.pyにinsufficient除外を実装**(ジャンク中央値がsouba-ranking/kawai/steinwayブランドページに本番表示されていた既存バグを根治。20→15モデル・週次cronで維持)。ModelSpotPriceCardは元からinsufficient対応済
- generate-sitemap.mjsのUTC日付バグをJST化。sitemap 538→540・build EXIT0・方式B両push・本番確認(ジャンク値消滅)・Indexing 5/5
- 次候補=ベース/アコギ/エレキヘッド強化 or P2被リンク営業

### 2026-07-10 受け皿横展開（MediaXAI「受け皿横展開進めたい」）✅本番反映済み
GSC実需で選定: ①「楽器の買取屋さん 店舗」37imp/9.4位=hyoban記事(7/8新設・1P目)に店舗情報が無く0クリック＋店舗別クエリ(名古屋守山/大阪堺/横浜/池袋等)発芽 ②ベース買取ヘッド計80imp(ベース45/51位・エレキベース25/45位)。ウリエル/ティファナ指名は表示ゼロ=第2指名受け皿は見送り(正直判断)。
- **①hyoban記事に店舗一覧セクション**: 公式店舗ページ(gakkikaitori.co.jp/kaitori/shop/)をWebFetchで直接確認→**全国26店舗**を地方別表で追加(店頭買取/持ち込み全店対応・電話予約推奨の公式案内・出典リンク・確認日・開閉店注意の正直注記)。⚠️GSCクエリの「大阪堺店」「札幌」は公式一覧に無い→記載しない(正直)。電話番号は転載せず「公式で確認」誘導
- **②bass-kaitori強化**: title「どこがいい？」型即答化＋`ModelSpotPriceCard slug="fender-jazzbass-kaitori"`注入(ヤフオク242件・中央値138,614円・週次cron自動更新)。⚠️**ModelSpotPriceCardはdefault export**(named importでビルド失敗)
- 方式Bデプロイ・両push・本番確認・Indexing 2/2。次の横展開判断はギター×12都市(7/4)の評価(現状仙台28位で発芽)を見てから

### 2026-07-12 川口方式の横展開8ページ（MediaXAI「横展開進めたい」）✅本番反映済み
GSC28日実需で選定(全てCTR0%): 博多52imp/9.8・新宿クラスタ~130imp/9-11(近くの店38/持ち込み35/専門店24)・道玄坂28/10.4・池袋店舗18/27・名古屋区部(中区12/26.9・中川区12/25.6・西区6/34・緑区6/28.5)。
- `scripts/expand-chikaku-202607.py`(ジェネレータ型5=hakata+名古屋4区: title/h1川口型刷新+chikakuセクション挿入+節番号4→5,5→6,6→7繰り下げ)＋`expand-chikaku-rich-202607.py`(リッチ型: 渋谷/池袋+新宿微調整)。全て冪等。
- **事実ベース店舗情報**(楽器の買取屋さん公式26店・hyoban記事7/10確認分のみ): 名古屋栄店=中区(nakaの実例)/池袋店=豊島区(ikebukuroの実例)/上野店=台東区/福岡店=柳川市(博多に店なし→出張宅配誘導を正直に)。渋谷は「道玄坂・宇田川町に楽器店が集まる」一般地理表現のみ(個店名なし=捏造回避)。
- **発見: 渋谷・池袋の「エリア別ガイド」h2が中身空のプレースホルダだった**→chikakuコンテンツで充填(id="area-guide"維持でTOCアンカー無傷+span id="chikaku"併設)。
- 新宿は「近くの楽器買取店」完全一致フレーズが本文に無かった→補足文で自然に組み込み(初回ビルド後のout検証で検出→再ビルド)。
- build EXIT0×2・方式B(.txt削除)・両push・本番8/8で chikaku描画確認・Indexing 8/8。効果1-2週GSC。次候補=ベース買取ヘッド(80imp/40-51位)の本格強化 or 横浜市緑区受け皿(5imp/10.4発芽)。

### 2026-07-23 G4静岡+愛知9市の川口方式（MediaXAI「都市リスト出して進めよう」→「進めよう」）✅本番反映済み
GSC実需で選定した未カバー9市に川口方式を横展開(既存base page 9本にStage-Bオーバーレイ)。対象=藤枝/焼津/掛川/三島/富士宮/湖西(静岡6)+岡崎/北名古屋/名古屋熱田区(愛知3)。全て「{市}楽器買取/持ち込み/近く」がpos15-30・0click。
- `scripts/expand-chikaku-shizuoka-aichi-202607.py`(expand-chikaku-202607複製・冪等・id="chikaku"ガード)。title「{市}の楽器買取はどこがいい？」型即答化+chikaku意思決定セクション挿入(店頭/出張/宅配+一括査定底値)+節番号4→5,5→6,6→7繰り下げ。
- **実在店舗を一次確認(並列調査2体・各社公式)**: 藤枝=ハードオフ藤枝/すみやグッディ/買取おりづる駅前・掛川=ハードオフ掛川・三島=ハードオフ静岡三島(店頭のみ)・富士宮=ハードオフ富士宮ひばりが丘・湖西=ハードオフ湖西・岡崎=島村楽器イオンモール岡崎+ハードオフ2店。**店が無い市は正直に**: 焼津=市内なし→近隣吉田IC/藤枝+出張(買取屋さん静岡全域)・北名古屋=専門店なし→2ndST西春(小型)+近隣ハードオフ空港通・名古屋熱田区=区内ゼロ→隣接2ndST桜山(昭和区)/イシバシ楽器名古屋栄(中区)+出張。架空ゼロ・買取屋さんは静岡=富士津田店(富士市)/愛知=守山・栄・豊川が最寄と正直明記。
- homepage注目ガイドチップに藤枝/岡崎追加。build EXIT0(heap8192)・方式B(sitemap→out cp・.txt削除・両push)・本番fujieda確認・**Indexing 9/9**。sitemap567不変(base既存)。効果1-2週GSC。**G4累計=川口方式 川口+8(7/12)+9(7/23)=18都市**。次候補=横浜市緑区/東京総称ハブ・効果測定後の残都市。

### 2026-07-27 ②実データ格上げ（フュージョン②・MediaXAI「②進めよう」）✅本番反映済み
GSC実測で上位＋striking distanceの市区町村ページを監査→**福岡/名古屋/横浜/仙台/札幌は既に#local-shops+#method済・tokyoもOK**。genuinely thinな高表示5市を特定=**渋谷100i/神戸70i/新宿56i/川崎37i/池袋36i**（#local-shops無し・実店舗名ほぼ無し）。並列調査5体で各市の実在買取店を各社公式店舗検索から確認→`scripts/inject-local-shops-202607.py`(冪等)で`#local-shops`セクション(実店舗h3+公式リンク+店頭/出張/宅配の選び方+正直注記)をFAQ手前に注入、TOCも追加。神戸/川崎はtitle意図型化。**正直な事実**: イシバシ神戸三宮=2019閉店(最寄大阪)・ハードオフ渋谷区内なし(高座渋谷店は神奈川大和市)・島村渋谷なし・ハードオフ池袋常設なし・島村ラゾーナ川崎2026/9閉店予定・セカストは81kg超大型ピアノ買取不可…全て記載。build EXIT0(heap8192)・方式B(.txt削除)・両push・本番shibuya確認・Indexing5/5。効果1-2週GSC。残=残thin市の同様格上げ or ③ゼロ表示棚卸し/静岡ハブ・①柱ページ強化。

### 2026-08-26 GSC再測定→型番クエリの受け皿を修復（MediaXAI「最新のGSCデータ見た上で、ネクストアクション実行して」）✅本番反映済み
- **状態**: 8月(1-23) click48 / imp4,121 / pos13.4。表示・順位は伸びているが**CTRが1.79%→1.16%に低下**。
- 🚨 **原因＝自社ページの食い合い**: `/articles/martin-kaitori/`（ハブ）が **imp207・pos8.8・0クリック**、一方 `/articles/martin-d28-kaitori/`（型番）は **imp21・pos7.5・2クリック（CTR9.5%）**。「マーチンd28 買取価格」が**型番ページではなくハブに着地**していた。
  真因は内部リンク: ハブの被リンク22に対し型番は4、そして **ハブから型番ページへのリンクが0本**。
- **全ブランドを調査したら31ハブ・37型番ページで同じ状態**（fender 10/10未リンク・yamaha 4/7・gibson 2/10・martin/prs/nord/rickenbacker/tama は全て0）。
- **対応**: 全31ハブの本文先頭（目次直後）に「**型番・モデルが決まっている方へ**」の導線を新設し、型番ページへ振り分け（31/31本番確認）。スクリプトは `/tmp/link_models.py`（h2の正規表現は `<h2[ >]` にすること。`<h2 ` だけだと `<h2>1. …` 形式の10ハブを取りこぼす）。
- **副次で404を修正**: `/articles/amp-kaitori/` `/synth-kaitori/` `/kangakki-kaitori/` が存在しないのに**29ファイルのパンくず・関連記事・構造化データから参照**されていた → 実在する `guitar-amp-kaitori` / `synthesizer-kaitori` / `saxophone-kaitori` へ振替（12ファイル）。**全566ページでリンク切れ0件を確認**。
- ⚠️ **地域ページのCTR改修は「やらない」判断**: 渋谷 imp501/pos8.8/CTR0.80%、新宿 imp260/pos9.3/CTR0.38%、「楽器買取 持ち込み 渋谷」pos6.1で0クリック。**中身は実店舗6社を住所・買取方式つきで掲載済みで十分**（渋谷区内に無いチェーンの注記まである）。それでも押されない＝**地域名×買取はGoogleマップのローカル枠に食われている**仮説。**gold-biyori の駅名クエリと同一症状（2サイト目）**。gold側で駅ページ2本を作って検証中なので、その結果が出るまで地域ページに追加投資しない。
- Indexing 39/39・sitemap再送信OK。**測定（2〜3週後）**: 型番クエリの着地がハブ→型番ページに入れ替わるか（207imp・0clickが動くか）。

### 2026-09-02 A→B実行：薄いページ117本をnoindex＋受け皿のクロール改善（MediaXAI「A→B進めて」）✅本番反映済み
- **背景**: 8月 click59 / imp5,331 / pos13.4。**表示は7月の1.6倍・順位も改善しているのにクリックは横ばい**（61→59）。原因を掘ったらサイト規模そのものだった。
  ```
  記事ページ 558本 / 90日で表示ゼロ 184本 / 表示10未満 252本
  scaled-content-lint: THIN=284/558（独自量の中央値93・しきい値100）
  中央値も最小値も93で揃う＝同一テンプレの複製が大量にある（小都市のエリアページ群）
  ```
  **takushokuがスパムアップデートで被弾したのと同じ形。**
- **A: noindex 117本**。対象は**2条件を両方満たすものだけ**にした＝ ①lintのTHIN判定 ②90日で表示ゼロ。284∩184=**117本**で、**失うクリック・表示はゼロ**。
  ⚠️ THINだが表示があるもの167本、表示ゼロだがTHINでないもの67本は**残した**。片方の条件だけで切ると、育っている途中のページを殺す。
  - 301ではなく noindex を選んだ理由: 117本に個別の統合先を手で割り当てるのは非現実的で、**誤った統合先へ送るほうが害が大きい**。noindexは可逆で、直接訪問者にはページが残る（`follow: true` なのでリンクは辿られる）。
  - **`scripts/generate-sitemap.mjs` も修正**し、noindexページをsitemapから自動除外するようにした（「索引するな」と書きながらsitemapで送るのは矛盾したシグナル）。**sitemap 567→450URL**。
- **B: 受け皿がクロールされない問題**。「楽器の買取屋さん」が **442imp/2click・15ページに分散**。受け皿 `/articles/gakki-no-kaitoriyasan-hyoban/` は存在するのに1impだった。
  🔍 **内部リンク不足を疑ったが逆だった**:
  ```
  受け皿    558ページから被リンク → 1imp
  横浜ページ   8ページから被リンク → 436imp
  ```
  **URL検査APIで真因判明＝受け皿は 2026-07-09 を最後にクロールされていない**（横浜は8/26）。リンクは足りている。さらに**アンカーが557本すべて同一文言**で定型リンク化していた。
  → よくクロールされる主要エリア6本（渋谷/新宿/横浜/名古屋/神戸/福岡）のアンカーだけ、**業者名を含む別々の文言**に変更（全298本を変えると今度はその文言が定型になる）。Indexing APIで受け皿＋主要6本に更新通知。
- **Indexing**: 更新通知8/8、**noindex化した117本にURL_DELETEDを117/117送信**（索引から外す意思を明示）、sitemap再送信OK。
- 検証: 本番で対象20本を抽出しnoindex反映を確認（20/20）、**残すページ（渋谷/横浜/martin/受け皿）にnoindexが付いていないことも確認**、sitemapにnoindexページが0件。
- ⚠️ **8/26施策（型番ページへの入れ替え）はまだ測定不能**。GSC最新日8/29で施策後3日分しかなく、「マーチンd28 買取価格」はまだハブに着地。**9月中旬に再測定**。
- **次に見るもの**: ①受け皿がクロールされ「楽器の買取屋さん」442impを拾い始めるか ②noindex後に残り449ページの平均順位/CTRが改善するか ③型番クエリの着地。

### 2026-09-16 GSC実測→「楽器の買取屋さん」受け皿を新設（MediaXAI「ネクストアクションを策定して実行」）
GSC 28日（8/17〜9/13）: click 68 / imp 5,695 / pos 14.2（前期 48 / 4,252 / 14.1）＝表示は伸びているがCTR 1.2%。
- 🚨 **最大の未回収は指名クエリ**。「楽器の買取屋さん」系が**合計526imp・3click**で、
  **専用ページが無く**川崎・名古屋・神戸・横浜・渋谷・札幌の地域記事6本に分散して拾っていた（pos 5.5〜11）。
  サブクエリも「店舗」40 /「横浜」36 /「札幌」10 /「持ち込み」/「横浜店 レビュー」/「大宮」と広い。
- → `/articles/gakki-no-kaitoriyasan/` を新設。**事実は公式サイト（gakkikaitori.co.jp・2026-09-16取得）のみ**。
  運営=UNI SOUND株式会社／店頭買取27店舗／出張の対応エリア46都道府県／古物許可番号／出張・査定無料。
  ⚠️ **口コミ・評価は載せない**（第三者投稿を転載しない方針）。「高く売れる」等の断定もしない。
  比較導線は `/articles/gakki-kaitori-osusume/` へ。地域記事6本から内部リンクを張った（被リンク7本）。
- ⚠️ **アンカー付きURLがGSCで別行になる**（`#overview` `#comparison` 等）。
  「楽器買取 渋谷 386imp」のように見えるが、実体は1ページで96imp＋アンカー3本。
  **合計を実表示数として報告しない**（サイトリンクとして1つの検索結果に出ている）。
- ⚠️ 地域クエリは pos 6〜10 に大量にいるのにCTRがほぼ0（例: 新宿 443imp pos7.8 **0click**）。
  買取系はローカルパックに押し下げられる構造で、titleは既に「どこがいい？」型で対策済み。
  **titleの手直しでは動かない可能性が高い**ため、今回は指名（＝ローカルパックに食われない）を優先した。
- 効果測定は2〜3週後。指名526impがこのページに移り、クリックになるかを見る。

### 2026-09-16（続き）GSC再測→「どこがいい」の受け皿改善＋ピアノ詐欺の節 ✅本番反映済み
再測しても診断は同じ（click68/imp5,695/pos14.2）。**未回収は指名と、1ページ目なのに0クリックの2つ**。
- 🚨 **「楽器 買取 どこがいい」系 約60impが pos6.5〜9.6 で0クリック**。着地は**札幌・神戸・名古屋の地域記事**。
  地域名の入らない問いに地域ページが出ている**クエリと着地のミスマッチ**で、スニペットに「札幌の…」と出る。
  → ①比較ページのtitleを実クエリに合わせた（「楽器買取はどこがいい？おすすめ業者3社を比較」）
    ②そのクエリで1ページ目にいる地域4記事（札幌/神戸/名古屋/渋谷）から比較ページへ導線を追加。
  ⚠️ 比較ページ自体は「楽器 買取 おすすめ」で pos54.6 と弱い。**ヘッドタームを取りにいくより、
     既に1ページ目にいる地域記事から答えのページへ送るほうが現実的**と判断した。
- **「ピアノ買取 詐欺」36imp pos22.2** が `/articles/gakki-kaitori-sagi/`（サイトで3番目にクリックが出ている
  記事・CTR2.7%）に着地しているのに、**ピアノの記述が1つも無かった**。ピアノ専用の節を追加：
  搬出費用の後出し／当日に処分費を言われる／訪問がピアノ以外に広がる の3つ＋消費者ホットライン188。
- ⚠️ 相場データ（souba-ranking-gakki.json・55モデル・2026-09-14更新）に**ピアノはYAMAHA C3の1件のみ**。
  ピアノの金額を語るには母数が足りないので、金額ではなく**トラブルの構造**で書いた。

### 2026-10-07 管楽器型番3本の関連リンク・パンくずが「サックス」になっていたのを根本修正 ✅本番反映済み
- **原因の連鎖**: `scripts/gen-souba-models-202607.py`（7/16）が型番ページを `[カテゴリハブ, ブランドハブ(無ければカテゴリハブ), …]` で生成し、管楽器は一律 `wind → /articles/kangakki-kaitori/`（存在しない）。8/26 の404修正で `kangakki-kaitori → saxophone-kaitori` に機械置換 → トロンボーン/クラリネット/フルートの型番がサックス扱いに（relatedSlugs 先頭2つ・パンくず表示・BreadcrumbList JSON-LD の3箇所）。10/5 は gen-related-groups.py の HUB_FIX でグループ側だけ上書きしていた。
- **修正**: bach-42-trombone → `trombone-kaitori`+`bach-kaitori`／buffet-r13 → `clarinet-kaitori`+`buffet-kaitori`／muramatsu-flute → `flute-kaitori`（ブランド記事なし・重複は落とす）。パンくず（表示＋JSON-LD）も「トロンボーン買取／クラリネット買取／フルート買取」→各楽器ハブへ。生成元 gen-souba-models-202607.py の CAT に trombone/clarinet/flute を追加し3本の定義を差し替え。HUB_FIX から3本を削除（kalimba のみ残す）。
- gen-related-groups.py 再実行 → `data/related-groups.json` は**差分0**（46グループ・437記事。HUB_FIX が既に同じ結果を出していたため、他ページの関連ブロックは不変）。add-og-image.py は付与0（482付与済）。影響ページ＝3本のみ。
- 🔍 **見つけたが直していない**（同じ原因）: `yamaha-ytr8335-kaitori`（トランペット）も relatedSlugs 先頭とパンくずが `saxophone-kaitori`「管楽器買取」。gen-souba-models-202607.py の CAT `amp`→`/amp-kaitori/`・`synth`→`/synth-kaitori/` も存在しないハブのまま（ページ側は8/26に guitar-amp/synthesizer へ振替済）。`conn-kaitori`（ブランド）は sax 先頭だが Conn はサックス主力なので誤りとは言えない。

### 2026-10-05 公開前チェック（site-precheck.py）不合格3項目を修正 ✅本番反映済み
初回 precheck（568ページ・noindex 117）: [7] og:image 無し 568 / [8] favicon 無し / [14] 被リンク1本以下 223（/widget/・/author/・記事221）。→ **全項目OK**。
- **[7] og:image**: `public/og-image.png`（1200×630・`scripts/make-og.py`・数字なし）。
  ⚠️ **ページ側で `openGraph` を定義すると layout の `openGraph.images` は引き継がれない**。`app/opengraph-image.png`（ファイル規約）でも同じで、482ページで出なかった（実測）。
  → 自前の openGraph を持つ482ページに `images: ["/og-image.png"]` を付与（`scripts/add-og-image.py`・冪等）。**記事を新設したら add-og-image.py を流す**（生成スクリプトは images を出さない）。
- **[8] favicon**: `app/icon.png`＋`app/favicon.ico`（make-og.py が同時に作る）。
- **[14] 孤立**: 地域記事179本は関連記事ブロック自体が無く、型番記事12本は articles-metadata.json にも無く一覧にすら出ていなかった（warwick-thumb / ehx-bigmuff は被リンク0）。
  → `components/SameGroupArticles.tsx`（同じ都道府県／同じ楽器カテゴリの記事を、並び順で近い最大8本）。グループは `scripts/gen-related-groups.py` → `data/related-groups.json`（46グループ・437記事）。
  - 地域＝description の都道府県。インデックス対象4本未満の県は同じ地方でまとめる。それ以外＝relatedSlugs の最初の楽器カテゴリ記事が親。3本未満は系統（管楽器等）でまとめる。
  - **noindex の117本はグループに入れず、ブロックも出さない**。
  - RelatedArticles を持つ記事は RelatedArticles の中から出る（ページ編集不要）。持たない地域記事182本には `<SameGroupArticles slug="…" />` を `</article>` の直前に注入した。
  - ⚠️ **記事を足した・noindex を変えたら `python3 scripts/gen-related-groups.py` を再実行**。RelatedArticles を持たない記事を新設したら SameGroupArticles の1行も入れる。
  - /author/・/widget/ はフッター「サイト情報」からリンク。
- 🔍 **見つけたが直していない**:
  - `tama-kaitori` は metadata が「楽器買取 多摩エリア」（region・badge 多摩）なのに**ページの中身はドラムの TAMA**（relatedSlugs は多摩の地域記事のまま）。一覧・関連記事に誤った名前で出ている。関連グループからは除外（gen-related-groups.py の SKIP）。
  - 型番記事24本が articles-metadata.json に未登録（一覧に出ない）。うち slug 違いの重複らしき組: `gibson-flyingv`/`gibson-flying-v`、`fender-deluxereverb`/`fender-deluxe-reverb`、`nord-stage`/`nord-stage3`。
  - 管楽器の型番3本（bach-42-trombone / buffet-r13 / muramatsu-flute）の relatedSlugs 先頭が `saxophone-kaitori`（8/26 の kangakki 振替の名残）。→ **2026-10-07 にページ側を修正済み（上記）**。
- 先頭の「source push=§16 HTTPS」は古い。remote は SSH エイリアス（`git@github.com-webmaster0818-gakki-kaitori-biyori`）。

### 2026-10-08 「ヒカカク 楽器買取 口コミ／評判」受け皿 新規（MediaXAI指示・3サイト横断） ✅本番反映済み
- 既存ページを title/h1/URL で「ヒカカク」検索→該当なし（CTA言及のみ）→ `/articles/hikakaku-gakki-kaitori-kuchikomi/` 新規（手書き page.tsx・category=howto・badge「サービス評判」）
- 一次情報は hikakaku.com の**生HTML**を curl で確認（/lp/ 使い方・よくあるご質問・利用規約・運営者情報・古物営業法表記・/hikakaku_reviews/・楽器/ピアノカテゴリ）。口コミは公式クチコミページの評価分布（総合3.4／星5=425・4=200・3=106・2=86・1=266＝1,083件・「悪い比率32.5%」は公式表示）＋内容の傾向のみ。本文転載・架空・件数捏造なし。Googleマップ等の独自集計は使っていない（取れないので書かない）
- 構成: 結論→とは（表）→楽器を出す流れ5step→注意点5→良い/気になる評判→向き不向き→FAQ6(FAQPage)→出典。PR表記＋`rel="noopener noreferrer nofollow sponsored"`
- 内部リンク元5本: gakki-kaitori-osusume / kaitori-houhou-hikaku / takaku-uru-kotsu / mercari-vs-gyosha / gakki-kaitori-sagi（最初の `<CtaBox />` 直後に1文＋relatedSlugs先頭）。sitemap 452 URL再生成
- precheck: 初回「description 167字」不合格→141字に短縮→✅全項目OK。deploy 87399d3bc・本番curl 200・Indexing API 6/6
- ⚠️ 自前 openGraph を書くページは `images: ["/og-image.png"]` を必ず入れる（layoutのデフォルトが上書きされて og:image が消える＝peatbidで precheck 不合格になった）

### 2026-10-09 /author/ 差し替え・/content-policy/ 実装なし記述の削除・型番16本に相場カード ✅本番反映済み（src c3df075 / deploy c255c3afc）
- **(a) /author/**: 10/8 既定案どおり `wip/author-policy`（7b8418e）を main にマージ（競合なし）。編集部メンバーの経歴・Person 構造化データを削り「運営方針とデータの確認手順」だけに。フッター文言「編集部紹介」→「運営方針・データの確認手順」。out/ 全体 grep: Person schema 0 件・「編集部紹介」0 件（残る「経歴」1件は「個人名・経歴は載せない」という否定文）。
- **(b) /content-policy/**: 「口コミ・評判を紹介しています」「SNS（X、Instagram等）上の投稿」「編集部独自のアンケート調査」の3記述を削除（scripts 36本・data に該当実装が0、サイト自身が口コミ本文を載せないと明記）。残した参照元は「公式サイト掲載レビュー」「口コミサイトの投稿」の2つ。out/ 全体 grep: アンケート 0・SNS投稿 0・口コミ紹介 0。
- **(c) 相場カード未表示18本の原因**: 18本は全て `scripts/gen-models-batch1.py` 製で、同スクリプトが再利用する `gen-expansion-articles.py` の gen() テンプレに `ModelSpotPriceCard` が無い（`gen-souba-models-202607.py` のテンプレには `</header>` 直後にある）。データ側は `data/yahoo-medians-gakki.json` 62件（全て fetched_at 2026-10-05）に揃っていた。18本＝fender-jaguar/jazzmaster/precisionbass・gibson-es335/j45・gretsch-6120・ibanez-rg/ts808・korg-minilogue・martin-d28・musicman-stingray・prs-custom24・rickenbacker-330・roland-jc120・tama-starclassic・taylor-814ce・vox-ac30・yamaha-c3。
  - **16本に追加**: import ＋ `</header>` 直後に `<ModelSpotPriceCard slug=… modelName={dataのlabel} />`（gibson-sg と同じ位置・同じ部品。値・n・取得日は部品が週次データから読む）。カード付きページ 45→61。
  - ⚠️ **2本は保留（vox-ac30・yamaha-c3）**: 10/5 データが VOX AC30 中央値 ¥3,200（n=178）・YAMAHA C3 ¥8,000（n=10・前週比-93.1%）で部品・小物混入が明らか。表示すると誤った相場になるのでカードは入れず、`fetch-yahoo-medians-gakki.py` に vox-ac30 の下限 ¥30,000・yamaha-c3 を常時 insufficient（他ピアノ5本と同じ扱い）を追加。**次回週次（10/12）以降に2本へカードを追加**すれば他と同じ「データ不足のため非表示」表示になる。
  - 🔍 **見つけたが直していない**: `/souba-ranking/` に YAMAHA C3 ¥8,000 が現在も載っている（souba-ranking-gakki.json に insufficient なしで入っているため）。上記ルール追加で 10/12 の再生成から外れる見込み。gen-expansion-articles.py のテンプレ自体は未変更（model カテゴリで再生成するとまたカードなしになる）。
- precheck ✅全項目OK（569ページ）。本番 curl: es335 ¥254,100・n=46・取得 2026-10-05／jc120 ¥29,800／author Person 0／content-policy 該当0。

### 2026-10-09 (2) VOX AC30 ¥3,200・YAMAHA C3 ¥8,000 を ranking/ハブ/指数から当日除外 ✅本番反映済み（src b9c7332 / deploy 7fe77a725）
- コーディネータ指示「10/12 まで待たず今日外す」。out/ grep で露出を実数確認: **YAMAHA C3 ¥8,000**＝/souba-ranking/・/articles/yamaha-kaitori/（BrandSpotPrices）の2ページ／**VOX AC30 ¥3,200**＝/articles/guitar-kaitori/＋ギター地域12本（GuitarSpotPrices）の13ページ＋/souba-index/ の構成銘柄。grand-piano の「1,000,000〜8,000,000円」は静的レンジ表の部分一致で無関係。
- 全消費側（souba-ranking/widget/BrandSpotPrices/GuitarSpotPrices/SellTimingSignal/gakki-kaitori-osusume）は `data/souba-ranking-gakki.json` を読み、ranking 生成器は history の `latest.insufficient` を除外条件にしている → **データ側に同じ規則を当てる**のが一点で済む。
- `fetch-yahoo-medians-gakki.py`: ルール適用を `apply_quality_rules()` に一本化し、**`--reapply`**（取得せず既存 medians と history の latest に現行ルールを当て直し、insufficient になった取得日の点を history[] から外す＝write_history と同じ扱い。数値は不変）を追加。ルールを足した日はこれを流してから ranking/index/widget を再生成する。
- 実行結果: reapply で2件 insufficient 化 → ranking 55→53モデル、相場指数 45→44銘柄（VOX AC30 が構成から外れ、最新 2026-10-05 の指数 95.69→95.79）、widget 変化なし。precheck ✅全項目OK。本番 curl: /souba-ranking/・/articles/guitar-kaitori/・/articles/guitar-kaitori-tokyo/・/articles/yamaha-kaitori/・/souba-index/ で該当0。
- ⚠️ 10/12 の週次 fetch は新ルールで取得時に自動 insufficient 化されるので追加作業なし。vox-ac30 の history は 10/1 以前の ¥3,2xx 台が残っている（正しい値が取れたら大きな前週比が出る。クエリ「VOX AC30 ギターアンプ」の見直しが本筋）。

### 2026-10-09 (3) 「ウリエル 楽器買取 口コミ／評判」受け皿 新規＋ヒカカク記事に使い分けの章（12:00成長ルーチン B・C） ✅本番反映済み（src 5d6a324 / deploy 557e35b70）
- 既存チェック: title/h1/URL に「ウリエル」を含むページ0（言及は TOP カード・比較表・CTA のみ）→ `/articles/uriel-gakki-kaitori-kuchikomi/` 新規（手書き page.tsx・howto・badge「サービス評判」）
- **felmat 規約**: リポ・workspace に A11184N の掲載レギュレーションのメモは無し（確認できたのは affiliate.ts の「リンク末尾を編集しない・imp 1x1 をセット」のみ）。既存と同じテキストリンク `URIEL.url`＋`URIEL.imp`、文言は TOP と同じ「出張買取を申し込む」、PR 表記・`rel="noopener noreferrer nofollow sponsored"`
- 一次情報は uriel-cuore.co.jp の**生HTML**（⚠️HTMLコメント内に旧文言＝宅配買取・営業時間が残っているので**コメントを除去してから読む**）: 会社概要（株式会社クオーレ・古物商 愛知県公安委員会 第542791100800号）／楽器買取（対象・流れ・買取例6件・お客様の声6件・FAQ・エリア）／出張買取（エリア・10-17時・最短翌日以降・1点可・本人立会い）／店頭（川崎店のみ・予約制）／クーリングオフ（出張のみ8日）
  - ⚠️ 出張エリアがページで違う（出張ページ＝関東〜九州・沖縄除外／楽器ページ＝関東・中部・近畿・岡山）→両方載せて申込時確認と書いた。宅配買取ページは404
  - 全体FAQ（/faq/）は「金・ブランド品等のみ買取」「出張・催事の2方式」と古い記述 → 楽器ページを優先
- 口コミ: 第三者＝ヒカカク！ company/23566（3件・2.67点・66.7%・楽器投稿0）。公式の楽器の声6件の傾向。本文転載なし。競合（sakai2-jh 着物買取ノート 2026-09）が引用している「カメラの低評価＋査定士の謝罪」は公式 voice 全28ページ・camera ページで見つからず→不採用
- 国民生活センター 2023-09-27（訪問購入 2022年度7,722件・60歳以上8割近く）・消費者庁「訪問購入」を出典に注意点5つ
- 内部リンク元: fender-kaitori（GSC着地ページ）/ gakki-kaitori-osusume / gakki-shucchou-kaitori / kaitori-houhou-hikaku / hikakaku-gakki-kaitori-kuchikomi
- 表記修正: fender の比較表 ウリエル「最短即日」→「最短翌日以降（出張）」（公式FAQ）、osusume・fender「出張買取専門」→「出張買取中心」（川崎店・催事あり）
- ヒカカク記事: 競合（ecopolis/uridoki/kmhc/omocha 等）が共通して持つ「他サービスとの比較」が無かった→「ヒカカク！と他の売り方の使い分け」表を追加。公開日/更新日を分けて表示（datePublished 10-08・dateModified 10-09）。評価分布は10/9再確認で変化なし。競合の「ヒカカク裁判」は一次情報が取れないため不採用
- precheck ✅全項目OK（570ページ）。本番200は push 約9分後。Indexing API 6/6

### 2026-10-10 VOX AC30 / YAMAHA C3 の週次取得を本体だけに（スクリプト修正のみ・データ書き換え/デプロイなし）
- **原因（実測）**: 10/10 に「VOX AC30 ギターアンプ」を1回だけ取得（3ページ・116出品）して出品タイトルを目視 → 本体は26件だけで、残りは **amPlug / AP2-AC / AP3-AC（ヘッドホンアンプ ¥510〜6,990）**・VGH-AC30 / APHN-AC30（ヘッドホン）・AC30 RADIO・ピンバッジ・純正ハードケース・Pathfinder。真空管・スピーカー単品は今回0件。¥3,200 の正体は amPlug で、**history 7/16〜10/1 の ¥3,4xx も全部 amPlug**。「ヤマハ C3 グランドピアノ」は5出品中3件がピアノカバー（¥5,000〜8,000）、本体2件（¥528,000 / ¥223,500）
- `fetch-yahoo-medians-gakki.py`: `TITLE_RULES`（vox-ac30・yamaha-c3 のみ）＝ `__NEXT_DATA__` の出品 title/price を読み、除外語・除外正規表現・1出品あたりの価格下限（VOX ¥8,000／C3 ¥100,000）で IQR の前に落とす。対象外の60モデルは従来の正規表現経路のまま（出力不変）。タイトルが読めない時は汚れた値を出さず insufficient
  - 「真空管」「フットスイッチ付」「カバー付き」「celestion」「消音」「キャスター」は本体タイトルにも出るので単語では落とさない（「〜のみ／単体」「AC30用」の形だけ）
  - `HISTORY_RESET_BEFORE`（両モデル 2026-10-10）: 次回 write_history でそれより前の点を捨てる。残すと 10/12 に前週比 +1,800% 級の偽の値動きがランキングに出る
- **今の取得結果で検証（取得関数そのものを保存HTMLで実行）**: VOX **¥3,200（n=182）→ ¥61,000（n=50＝26出品×2、除外180）**、残り26件は全て AC30 本体（AC30/6TB・C2・C2X・CC1/CC2・HW2・H2・AC30T 1965・VR）。C3 ¥8,000（n=10）→ ¥375,750（n=4）で引き続き insufficient（常時非表示のまま）。10/12 の書き込みを temp で再現 → VOX history は 10/12 の1点だけ（前週比なし・指数は履歴4点未満で自動除外）、C3 は history 空
  - 価格下限で落ちた本体らしき出品3件: AC30VR ¥1,600・¥3,969、「VOX AC30 ギターアンプ」¥3,500（中身不明）
  - ⚠️ VOX の ¥61,000 は AC30VR（¥1〜2万台・トランジスタ）と AC30C2/6TB（¥6〜12万）が混ざった AC30 シリーズ全体の中央値
- **見つけたが直していない（範囲外）**: Yahoo の `__NEXT_DATA__` は1ページ内で同じ出品を2回持っており、全62モデルの n（raw_n/filtered_n）が実出品数の約2倍。中央値はほぼ不変だが、出品数で数えると MIN_SAMPLE=8 を割るモデルが7本（moog-subsequent37 / ibanez-jem / gibson-explorer / tama-starclassic / taylor-814ce / ibanez-rg / gibson-firebird）。今回は他モデルと数え方を揃えるため VOX/C3 も同じ数え方
- `gen-expansion-articles.py`: model カテゴリの gen() に `ModelSpotPriceCard`（import＋`</header>` 直後・modelName は yahoo-medians の label）。非 model 52本は旧テンプレと出力が完全一致、batch1 の26本は差分がこの2行だけで、既にカードがある16本は本番と同じ行。生成器は既存 slug をスキップするので本番に差分0 → デプロイなし
- 残: 10/12 週次後に vox-ac30 の値（¥5〜7万台なら正常）を確認して vox-ac30 にカードを追加（yamaha-c3 は「データ不足」表示になる）

### 2026-10-11 ピアノ5機種の付属品・別商品混入を週次取得で除外＋n二重計上の重複除去（フラグ無効）（スクリプト修正のみ・データ書き換え/デプロイなし）
- **実測（10/11 取得・各最大3ページ・出品タイトル目視）**: U1 14出品・U3 7出品は**全て本体**（カバー等の混入0。¥1〜¥5,000 は引取限定/1円スタートの本体）。**YUS5 / K-300 / B-211 は各150出品で型番一致の本体が0件**＝Yahoo が型番を無視して他社アップライト・ピアノカバー・鍵・トイピアノ（YUS5/K-300）、インクカートリッジ・切符・腕時計・ワンピースカード等（B-211）を返していた。C3 は 10/10 と同じ5出品（カバー3＋本体2）
- `fetch-yahoo-medians-gakki.py`: TITLE_RULES に5機種を追加（C3 と同方式＋**`require_regex`＝タイトルに型番必須**、B-211 はブランド名も必須）。共通の `PIANO_ACCESSORY_REGEX`（ピアノ/トップ/レースカバー・椅子のみ・ピアノ椅子・インシュレーター・鍵（「88鍵」「鍵盤」は除外しない）・トイ/ミニピアノ・電子ピアノ・カタログ・〜用/対応 等）。1出品下限 アップライト ¥10,000 / B-211 ¥1,000,000
  - C3 の単語除外から「椅子」「イス」「チェア」を外し共通正規表現へ（U1/U3 の本体タイトルに「椅子付き」が4件）。今日のデータで C3 の結果は不変
- **除外前→後（中央値 / filtered_n）**: U1 ¥8,900/20 → ¥27,500/10、U3 ¥36,166/12 → ¥42,333/10、YUS5 ¥5,811/234 → なし/0、K-300 ¥3,050/218 → なし/0、B-211 ¥1,940/224 → なし/0、C3 ¥375,750/4（不変）。全機種 ALWAYS_INSUFFICIENT のままなので**サイト表示は不変**。保存HTMLで旧スクリプトと全62モデルを比較し、変わるのはこの5機種だけ
- **n の二重計上**: `DEDUP_LISTINGS = False`（1行で有効化）。True で全モデル auctionId 重複除去（ページ跨ぎも）。dry: 中央値は全モデル不変・n はほぼ半分。**MIN_SAMPLE=8 を割って非表示になるのは5本**: gibson-explorer 14→7 / ibanez-jem 12→6 / tama-starclassic 12→6 / mesaboogie-markv 8→4 / moog-subsequent37 8→4。境界: taylor-814ce 8・ibanez-rg 8・gibson-firebird 9
- 判断待ち: n を A 実数に直す（上記5本が非表示）/ B 今のまま

### 2026-10-12 週次後点検：VOX AC30 / YAMAHA C3 に相場カード・Rickenbacker 330 / Fender Jaguar を暫定非表示 ✅本番反映済み（src 23b6876 / deploy b698e0e3e）
- **VOX AC30**: 週次 ¥61,000・filtered_n 50（insufficient False）。同クエリ3ページを取り直して目視＝ユニーク114出品中、ルール通過26件は**全て AC30 本体**（AC30VR ¥10,000〜20,900・CC1/CC2/C2/C2X・/6TB・H2/HW2・AC30T 1965 ¥349,800）。`</header>` 直後に `ModelSpotPriceCard`（10/9 の16本と同じ部品）。ranking には週次で既に戻っていて change_1w/2w=None（履歴1点＝前週比なし・異常値なし）、指数は履歴不足で自動除外のまま
- **YAMAHA C3**: 同じ部品で「データ不足のため非表示」表示（ALWAYS_INSUFFICIENT）
- **Rickenbacker 330 / Fender Jaguar（新発見）**: 7/16 から中央値が漸減（330 ¥170,800→¥48,350・Jaguar ¥200,000→¥96,000）。目視で330は22出品中 キーホルダー4・ケース1・コピー/〜タイプ/レプリカ等7、Jaguar は17出品中 部品/ケース7＋コンポーネント1。→ `MIN_PLAUSIBLE_MEDIAN` に 330=¥90,000・Jaguar=¥100,000 を足して `--reapply`（暫定の非表示）。ranking 55→53・指数 44→42銘柄（指数系列は再計算され最新 95.5→98.23）。ギター地域12本・guitar-kaitori・各型番ページ・/souba-ranking/ から消えた
  - ⚠️ 本筋は TITLE_RULES 化（判断待ち）。直すときは HISTORY_RESET_BEFORE も要（330 は 9/7 以降、Jaguar は 10/5 以降の点が混入値）
- **dw-collectors**: 「新たに非表示」ではなく、**7/16 の追加以来ずっと insufficient**（raw_n 2→4＝実出品2件、history 空）。原因はクエリ「DW Collector's ドラムセット」がセット出品しかヒットしないこと（目視: ¥321,999 / ¥1,000,000 の2件）。「DW コレクターズ」なら15件出るがスネア・タム単体中心（＋ビートルズLP・Nikon DW-1 等の無関係品）でセット相場にはならない。ページは「データ不足のため非表示」で古い数値の露出なし。ただし本文「上の相場カードは…中央値（毎週自動更新）です」・FAQ・description が数値ありの前提の文で、カードと食い違う（insufficient 9本でこの文があるのは DW だけ・未修正）
- **ピアノ5機種**: 新ルールが効いた＝YUS5/K-300/B-211 は n=0、U1 n=10（¥27,500 前後）・U3 n=12。全て ALWAYS_INSUFFICIENT で非表示（表示不変）
- **前週比 ±50% 超**: 0本（最大 Rickenbacker 330 -28.9%）
- **ytr8335 パンくず**: `wip/ytr8335-breadcrumb`（956f309）＝表示・JSON-LD・relatedSlugs 先頭を trumpet-kaitori「トランペット買取」へ、related-groups はサックス群→トランペット群へ1本移動。未デプロイ
- precheck ✅全項目OK（570ページ）


### 2026-10-12 成長ルーチン: sitemap lastmod
- `scripts/generate-sitemap.mjs` の lastmod を「ビルド日」→「ページと参照データ（@/data の import）の最終コミット日」に変更。全URLが毎回同じ日付だと Google が lastmod を当てにせず、新規の受け皿記事が「Google が認識していない」まま残っていたため。
- 記事を直したら **コミットしてから** `node scripts/generate-sitemap.mjs`（未コミットのファイルは当日扱い）→ ビルド → deploy。週次スクリプトは従来どおり自動で生成する。

### 2026-10-13 Rickenbacker 330 / Fender Jaguar を TITLE_RULES 化（暫定非表示→本体だけの値で再表示） ✅本番反映済み（src 3a84922・77fe9a6 / deploy aaaafd422）
- **10/13 のヤフオク実データで出品タイトルを全件目視**（両クエリとも1ページで終端）:
  - 「Rickenbacker 330 ギター」22出品 → 落とす12＝キーホルダー4（¥1,500〜1,900）・「330、360 ギター用 ハードケース」1・コピー/〜タイプ/〜風/レプリカ/Honey SG-5/Academy/Legend 7（¥14,300〜48,500）。残り10は**全て本物の 330 系**（Model330・330FG・330/12・1966 MOD 等 ¥95,150〜222,200）
  - 「Fender USA Jaguar」17出品 → 落とす9＝コンデンサー・ブリッジカバー・ジャガー用ブリッジ・PU フロントのみ・ケース3・AmPro ボディ＋パーツ（¥63,000）・MJT コンポーネント（¥96,000）。残り8は**全て USA 本体**（AV62/AV65/Johnny Marr 等 ¥151,000〜264,000）
- `fetch-yahoo-medians-gakki.py` の TITLE_RULES に2本追加（AC30 と同方式）: 330＝型番 `330` と Rickenbacker 表記必須・コピー系メーカー名/タイプ/風/レプリカ除外・下限 ¥60,000／Jaguar＝jaguar と fender 表記必須・〜用/コンデンサー/コンポーネント/ブリッジカバー/〜のみ除外・下限 ¥70,000。ケースは「ケース付/あり」が続かない形だけ落とす（本体タイトルに「ハードケース付き」が普通に出る）。「ステッカー」「ストラップ」も本体の付属品表記に出るので単語では落とさない
- 結果: 330 ¥48,350（n=44）→ **¥177,001（n=18、IQR で ¥95,150 の2件落ち）**、Jaguar ¥96,000（n=34）→ **¥221,000（n=16）**。MIN_PLAUSIBLE_MEDIAN（9万/10万）は保険として残置
- **履歴**: HISTORY_RESET_BEFORE＝両方 2026-10-13（旧方式の点を全部捨てる）。指示は「330 は 9/7〜・Jaguar は 10/5〜」の破棄だったが、その期間だけ消すと前の点（330 9/1 ¥140,800・Jaguar 10/1 ¥123,500）との間に **+25%／+79% の偽の前週比**がランキングに出る。Jaguar の 9/7〜10/1 ¥123,500 も本体値 ¥22万から大きく外れており混入が 10/5 より前からの可能性が高い → VOX と同じ全リセットにした。history は 10/13 の1点、change_1w/2w=None
- **当日反映**: `--only slug,slug`（指定モデルだけ取得し既存 JSON の他モデルは残す）を追加。⚠️ ただし今日は差分確認で全62クエリ×2回を取得した直後で **Yahoo が HTTP 500 を返した**（--only 実行が fetch_failed → data は git checkout で戻した）。同じ10/13取得HTMLのキャッシュで main(only) を実行して反映。⚠️ fetch_failed の結果は insufficient キーが無く、HISTORY_RESET_BEFORE の対象モデルだと履歴が空になる（今回は戻したので無害）
- **他60モデル不変の確認**: 同じ取得HTMLで HEAD 版と新版を全62モデル実行 → 差分は2本だけ（ただし後半13モデルは Yahoo 500 で両方 error。コード上 TITLE_RULES/HISTORY_RESET の追加は2スラッグのキーのみで他経路は不変）。ranking 53→55（他53モデルの行は完全一致）・指数 42銘柄 不変（2本は履歴1点で自動除外）・widget は日付以外不変なので戻した
- precheck ✅全項目OK（570ページ）。ranking の「最終更新」は 2026-10-13 表示になる（2本だけ 10/13 取得・他は 10/12）
- ⚠️ **Yahoo closedsearch が 10/13 09:0x 以降 HTTP 500 を返し続けている**（トップは200。今日の差分確認で約190リクエストを打った後から。約30分後（09:50頃）に200へ回復）。一時的な制限と見られる。**1日に全62クエリ×複数回を打たない**こと

### 2026-10-13 DEDUP_LISTINGS=True（n を実数に）の影響を再計算 → 10/14 実行手順（今日は有効にしていない）
- **方法**: 10/13 取得HTML（49モデル。後半13モデルは上記の Yahoo 500 で取れず、10/12 週次値の n を半分にして補完＝10/11 dry で中央値不変・n ほぼ半分を確認済みのため）で DEDUP 無/有を実行し、データ複製に「次回週次 10/19」として書き込んで ranking/指数を再生成して比較
- **中央値**: 全モデル不変（取得できた49モデルで実測）
- **MIN_SAMPLE=8 を割って非表示になる4本**: gibson-explorer 14→7 / tama-starclassic 12→6 / mesaboogie-markv 8→4 / moog-subsequent37 8→4（10/11 dry の5本のうち ibanez-jem は今日 n=16→8 で境界に残った）。境界 n=8〜9: fender-jaguar・ibanez-jem・ibanez-rg・taylor-814ce（8）、gibson-firebird・rickenbacker-330（9）＝翌週以降の出入りが起きやすい
- **ranking**: 55→51（上の4本が消える）。他モデルの中央値・前週比は不変。流通量TOP10 の顔ぶれ・順位も不変（n が全体に半分になるだけ）。ModelSpotPriceCard の「サンプル数 n=」は全ページで約半分の表示になる
- **相場指数**: 42→37銘柄。🚨 指数生成器の「全履歴点で sample_n>=20」条件に、新しい点（実数 n）が引っかかって **esp-horizon / fender-mustang / gibson-lespaul-custom / ludwig-supraphonic / warwick-thumb の5本が指数から外れる**（実出品数が減ったのではなく数え方が変わっただけ）。構成が変わるので**過去の指数系列ごと再計算され、10/12 の値も 98.23→98.79 に変わる**（最新 10/19 試算 98.30→99.02）
- **10/14 の実行手順（既定案）**:
  1. `scripts/fetch-yahoo-medians-gakki.py` の `DEDUP_LISTINGS = False` → `True`（1行）
  2. 指数の数え方も揃える（推奨・同時に）: `generate-souba-index-gakki.py` の `sample_n < 20` を「DEDUP 後の点は 10」にする。例: write_history の点に `"dedup": True` を入れ、指数側は `h.get("sample_n",0) < (10 if h.get("dedup") else 20)`。これをしないと上の5本が数え方の変更だけで指数から落ち、系列も書き換わる
  3. 10/14 には取得しない（全62モデルの再取得は history に 10/14 の週外の点ができ、前週比が「2日比」になる＋今日 Yahoo 500 が出た）。**commit/push のみで、10/19 の週次から効く**
  4. 10/19 週次後に確認: insufficient 化が上の4本（＋境界6本）で収まっているか、ranking 件数、指数の構成数と最新値、カードの n 表示
- 判断が要る点: 4本（Explorer/Starclassic/Mark V/Subsequent 37）が「データ不足のため非表示」になること、指数の構成変更（手順2を入れるか）

### 2026-10-15 /author/ の「約20モデル」→ 実数（62）✅本番反映済み（src 0da0572・5860c79 / deploy 7b9753772）
- 「データの更新手順」が「ギター〜ピアノの約20モデル」（6月の初期値のまま）。週次取得は `data/yahoo-medians-gakki.json` の 62 モデル、カテゴリにシンセ（Juno/Nord/Moog/minilogue）・トロンボーン・クラリネット・フルートも入っている。数字は `Object.keys(yahoo-medians).length` から出すようにした（モデルを足しても手で直さなくてよい）
- 「過去180日分」の記述は未確認のまま（取得 URL に期間指定なし。Yahoo 側の保持期間を一次情報で確かめていない）
- 他ページに同じ数の記述なし（souba-ranking は `models.length` で動的）。型番ページ 62/62 に相場カードあり・リンク切れ0（out/ 全走査）
- DEDUP 再計算（10/13 取得キャッシュ49モデル＋残り13は n 半分補完・取得0回）: 非表示4本＝gibson-explorer 14→7 / mesaboogie-markv 8→4 / tama-starclassic 12→6 / moog-subsequent37 8→4（後2本は補完値）、境界 n=8〜9 は6本、ranking 55→51、指数 42→37（落ちる5本＝esp-horizon / fender-mustang / gibson-lespaul-custom / ludwig-supraphonic / warwick-thumb、10/12 98.23→98.79・10/19 試算 99.02）＝10/13 の一覧と一致

### 2026-10-16 指数の採用基準 n≧10（DEDUP 後）を wip に用意（main 未マージ・本番変更なし）
- wip `wip/index-n10-1016`（103771a・origin push 済み）。件数基準の所在を全部洗い出した＝**指数用の件数基準は `generate-souba-index-gakki.py` の1か所だけ**（取得側の `MIN_SAMPLE=8` は insufficient 判定用で別物・`--reapply` は点を消すだけで件数を見ない）＋表示文言 `app/souba-index/page.tsx`「全週でサンプル数20件以上」＋ generated_note。
  - 取得側: write_history の点と latest に `"dedup": DEDUP_LISTINGS` を記録（10/19 週次の点から True）。指数側: `INDEX_MIN_N = 10`、印の無い旧点（〜10/12・重複込み）は ×`LEGACY_N_FACTOR=2`（=20）で判定＝旧点の判定は従来と完全に同じ
- dry（取得0回。10/15 の 10/13 キャッシュ試算 `/tmp/gakki1015/dedup.json` を temp コピーに 10/19 点として書き込み）: 現データ → 指数 JSON が generated_note 以外完全一致（42銘柄・10/12=98.23）。10/19 試算 → **42銘柄のまま・7/16〜10/12 の系列とカテゴリ別も完全一致・10/19=98.30**（旧基準だと 37銘柄・10/12 が 98.79 に書き換わる）。救われる5本の 10/19 n は warwick-thumb 12 / mustang 15 / supraphonic 15（半分補完）/ lespaul-custom 16 / esp-horizon 19＝warwick は境界に近い
- **10/17 の手順**: `cd ~/projects/gakki-kaitori-biyori && git checkout main && git pull && git merge --no-ff wip/index-n10-1016 && python3 scripts/generate-souba-index-gakki.py`（42モデル・最新 98.23 を確認）`&& git push`。**取得・ビルド・デプロイはしない**（/souba-index/ の文言は 10/19 週次のビルドで出る）。⚠️ 週次 cron は「今チェックアウトしているブランチの HEAD」を main に push するので、**作業後は必ず main に戻しておく**
- 10/19 週次後の確認: 指数 42銘柄（warwick-thumb の n が 10 未満なら 41）・10/12 の値が 98.23 のまま・新しい点に `"dedup": true` が入っているか
- DW Collector's の wip `wip/dw-text-1014`（42f194a）を確認: 本文・FAQ・title/description から「実勢中央値（毎週更新）」前提の文が消え、カードの「データ不足」と一致。main へのマージは衝突なし。DEDUP 後も n=4→2 で insufficient のまま＝文言は 10/19 以降も正しい。判断待ち（マージすればデプロイが要る）

### 2026-10-16 全文言のビジネス文書化（MediaXAI「全ページの文言をビジネス文書基準で棚卸し」・writing-standards.md §8）✅本番反映済み
- **`scripts/normalize-copy-202610.py`（冪等）**＝言い換え規則の一覧。app/**/*.tsx・components・data（articles-metadata / dealers / related-groups）に加え、**記事ジェネレータ scripts/*.py にも同じ規則を当てた**（generate-phase5-areas の build_page で試作→再適用の置換 0 件＝再生成しても新しい文言が出る）。FAQPage JSON-LD の `\uXXXX` 表記も復号して同じ規則を当てる。⚠️ **新しい生成スクリプトを書いたら出力後にこのスクリプトを流す**。
  - 主な規則: 〜しましょう→〜してください（確認/相談/利用/依頼→ご〜ください）／メタ説明の体言止め→〜します／徹底比較・完全ガイド・一択・鉄則・正直に・けど・多いはず・〜OK・無い→ない 等。地域テンプレ324本の「〜方法。」「最適。」「利用可能。」などの体言止めもです・ます化。
  - 手で書き直し: TOP（h1「大切な楽器を、最高価格で。」「プロの目で適正価格をお約束します」→ 比較ガイドの説明に）・フッター・記事制作ポリシー（見出し4つを「〜に努めます」型）・運営方針（見出し・手順を です・ます）・相場ランキング/指数/ウィジェット（「引用歓迎」「コピペ1行」→「出典を明記のうえ引用いただけます」、指数ページの別表記「楽器買取日和」→「楽器買取びより」）・各コンポーネント。
- **事実の修正**: ウリエルの「出張買取専門」（地域テンプレ・比較表のウリエル列・紹介文）→「出張買取中心」（公式お知らせ 2026-09-17 川崎 ラ チッタデッラ店開業）、「即日現金化」→「訪問時にその場で現金買取」（公式 /visit/ は「最短翌日以降」）。
- 🚨 **`refresh-freshness-gakki.py` が歴史的な日付まで毎月当月に書き換えていた**（`20XX年X月` を全部置換）→ 後ろが 現在/時点/最新/更新/ 週次/】/版 のときだけに限定。壊れていた3か所を戻した: miseinen「2026年10月の成年年齢引下げ」→2022年4月／kobe「イシバシ神戸三宮店は2026年10月閉店」→2019年8月／kaitoriyasan-hyoban「調査時点2026年10月」→7月（実際の調査月）。
- out/ 全574 HTML で旧い言い回し・§8 NG 0 件（残る「出張買取専門」4件は中古楽器堂 福岡博多店の記述＝未確認のため未変更）。アフィリエイト計測（felmat fmcl/fmimp）は 562 ページで本番と完全一致。precheck ✅全項目OK。
- src 5081f11・b5a9fc7・08125dd・c5cd4ab・8a7b16f ／ deploy abac1b641（push 後約2分で本番反映。TOP・akita・martin-d28・content-policy・souba-index・kobe・miseinen・osusume を curl で確認・felmat 562ページ本番一致）。
- ⚠️ `wip/dw-text-1014` は今回の変更と**衝突するようになった**（dw-collectors page.tsx・articles-metadata.json）。`wip/index-n10-1016`・`wip/ytr8335-breadcrumb` は衝突なし。
- ⚠️ `python3 scripts/gen-related-groups.py` は引数を見ずに実行される（`--help` でも書き込む）。現行データで流すと 46→47グループ・437→439 記事に変わる（今回は戻した）。
- 🔍 **見つけたが直していない（事実・要確認）**: 地域テンプレ324本のウリエル「対応エリア: 〇〇を含む〇〇全域」・FAQ「主要3社がすべて対応エリア」（ウリエル公式の出張エリアは北海道・東北・沖縄等を含まない）／ティファナ「〇〇近隣に店舗あり」（店舗は首都圏中心）・「年間4万件」・「状態を問わず査定OK」（公式トップに該当の文言なし）／「需要期 1〜3月・9〜10月」の根拠／miseinen FAQ「18歳以上であれば親権者の同意書を用意することで売却可能」（18歳以上は成年で同意不要）／中古楽器堂 福岡博多店「出張買取専門」／【2026年10月最新】等の月タグは月次スクリプトが本文の見直しなしに進めている（見せかけ鮮度）。

### 2026-10-17 copy-audit 指摘の残り（失敗しないコツ）
- oya-gakki-seiri の title/h1/JSON-LD（JSON-LD は \\uXXXX エスケープ表記で置換が届いていなかった）「失敗しないコツ」→「での注意点」、gakki-no-kaitoriyasan-hyoban「するのが失敗しないコツです」→「することをおすすめします」、kaitori-houhou-hikaku 目次「メリデメ」→「メリット・デメリット」。generate-phase1-situations.py・normalize-copy-202610.py にも規則を追加。
- out/ の §8 NG 0・precheck 全項目OK・felmat 562ページ一致・copy-audit --n 60 で NG 0。source aeddaf9 / deploy 672800c4e。

### 2026-10-17 P1: 指数 n≧10 マージ＋期限切れ情報の更新 ✅本番反映済み（src 8511910・b06d6cd / deploy 4e296fe68）
- `wip/index-n10-1016` を main に --no-ff マージ（8511910）。再生成で 42モデル・10/12=98.23 不変（JSON は generated_note のみ差分）。今日のデプロイに同梱されたため /souba-index/ の「全週でサンプル数10件以上（10/12 以前は20件以上）」の文言は本番に出ている。DEDUP の点は 10/19 週次から。確認は 10/16 の項のとおり
- 期限切れ（out/ 全574 HTML を締切・期間・キャンペーン・閉店予定・古い月表記で走査）: ①川崎 島村ラゾーナ川崎店「9/23 閉店予定」→ 閉店済み（公式 shop/l-kawasaki/ 閉店のお知らせ・10/17確認）。同時に川崎ルフロン店は買取代金が銀行振込のみ（公式 shop/kawasaki/used/）→「即現金化」の括りから外した ②池袋「西武池袋本店の期間限定催事」→ 2023/8/3〜8/14 の販売のみ・買取なし（hardoff news n2367・shop p=101114）と明記 ③横浜市緑区 セカスト横浜中山店「楽器買取キャンペーンあり」→ 公式で確認できず削除 ④grand-piano の JSON-LD headline【2026年7月最新】（\u エスケープで月次スクリプトが届いていなかった）→ 未確認ページのため title/og/headline を【2026年最新】、本文「2026年10月現在」「2026年10月時点の参考値」も月を外した
- out/ 全体で 7月等の古い月タグ 0。月次スクリプトが当月に進めている【2026年10月】タグ（約480）は「古い」に当たらないため未変更（＝見せかけ鮮度の課題は残る）
- felmat 等の計測リンク: deploy 前後 1168件/562ページ完全一致・変更4ページは本番でも一致。precheck 全項目OK。⚠️ CF Pages のビルドが今回約13分かかった（push 00:21Z→完了 00:34Z）

### 2026-10-18 P2: GSC 表示上位3記事の業者・店舗情報を公式と照合 ✅本番反映済み（src d22d848・037bf9c / deploy 1a00f14b9）
- GSC 28日（9/19〜10/16）表示上位: yokohama 866・kobe 411・piano-kaitori 369（martin 335 が4位）
- 直した値（すべて10/18に公式で確認）: ①島村 横浜ビブレ店「横浜駅東口すぐ」→ 西区南幸2-15-13 ビブレ5F・みなみ西口徒歩3分、営業時間、査定UP条件（持込5%・購入品5%・下取10%・最大20%）、実施中「ローランド電子ドラム買取10%UP」、**買取代金は銀行振込のみ・現金なし**（shop/yokohama/used/）。三宮オーパ店にも同じ条件と振込のみを追記 ②ウリエル「最短即日」→ 最短翌日以降（/visit/ FAQ）、神戸「市内全域」→ 兵庫県が対応エリア（一部市町村除く） ③ティファナ: 出張=東京・埼玉・神奈川・千葉の一部、店舗=東京15・埼玉3（神奈川・関西なし）→ 横浜表「店頭なら即日」、神戸表「全国対応」、まとめの「店頭買取」を修正。宅配=送料・キット無料・返送料無料・1箱140サイズまで。「年間4万件」は公式（トップ・会社概要・楽器・宅配）に記載なし→この3記事の本文・表から外した。「状態を問わず」→ 公式は「状態が悪い・古いものも相談可」で「音が出ない楽器」は買取不可 ④Qsic 読み「キューシック」→ キュージック、営業時間・水曜定休・宅配送料無料 ⑤イシバシ横浜店 営業時間12-20時・1938年創業・店頭は即時現金（50万円以上は振込） ⑥クロサワ横浜店 西口徒歩1分、公式に無い「リペア工房併設」「地域最大級」を外した ⑦ヒカカク「最短即日（複数社）」→ 業者による／最大20社
- 🔍 未確認のまま（判断待ち・未変更）: 横浜記事のイーストマウンテン／セントラル楽器／横浜楽器／クロサワバイオリン横浜店は公式ページが見つからない（実在未確認）。神戸のハードオフ灘店（2025/12新規）・鈴蘭台・星陵台は公式店舗ページを開けず未確認。ピアノ表の「グランドピアノ 対応」（ティファナ・ウリエル）は公式に明記なし。**「年間4万件」は RecommendedServices など共通部品・地域テンプレで 263 ページに残る**
- 計測リンク（felmat ページ内ユニーク）1168件/562ページ 前後一致・ページ別も完全一致。precheck 全項目OK
- ⚠️ `scripts/normalize-copy-202610.py --help` は引数を見ずに scripts/*.py まで書き換える（fetch-yahoo-medians・generate-souba-index のコメント「無い→ない」）→ 戻した。週次の前日は流さない

### 2026-10-19 週次後点検（非表示11モデル）＋GSC 表示上位の次の3記事（martin・名古屋・渋谷）を公式と照合 ✅本番反映済み（src 4fda5bc・b8c70dc / deploy 5cee859d1）
- **非表示11モデル（本番 ?cb= で確認）**: 11ページとも相場カードは「データ不足のため非表示／サンプル数が少ないため算出不可（取得 2026-10-19）」。NaN・¥0・Infinity は0件（HTML 内の `undefined` 45件は RSC の `$undefined` で表示されない）。/souba-ranking/（51モデル）・/souba-index/（42銘柄・10/12=98.23 不変・10/19=98.78）・widget・osusume・ブランド/楽器ハブに11モデルの週次値なし（ハブに残る Explorer / Starclassic / DW の金額は静的な目安レンジ表）。前週比 ±50% 超 0本（最大 ibanez-jem -17.8%）
  - **今週新たに非表示＝4本。理由はすべて n 不足（DEDUP で実出品数に直した結果。中央値は前週と同値）**: gibson-explorer 14→7（¥150,000）／mesaboogie-markv 8→4（¥197,000）／tama-starclassic 12→6（¥154,335）／moog-subsequent37 8→4（¥242,273）。10/13・10/15 の予測どおり。異常値による非表示は0
  - 前週から非表示のまま 7本: ピアノ6本（U1 n=6・U3 n=6・C3 n=2・YUS5/K-300/B-211 n=0。ALWAYS_INSUFFICIENT）・dw-collectors（n=3）
  - 🔍 未修正: explorer / markv / subsequent37 の本文「上の相場カードは…中央値（毎週自動更新）です」がカードの「データ不足」と食い違う（DW と同じ。tama-starclassic にはこの文なし）。`wip/dw-text-1014` と同じ扱いで判断待ち
- **GSC 28日（9/19〜10/16・アンカー合算）**: yokohama 895・kobe 433・piano 374（10/18 済）の次＝ **martin 343・nagoya 330・shibuya 319**
- 直した値（10/19 に公式で確認）: ①ウリエル 最短即日→最短翌日以降（/visit/ FAQ）、出張エリア「名古屋市内全域」→愛知県（一部市町村を除く）、「渋谷エリア」→東京都、公式に無い「搬出も査定士が行う」「ピアノは運搬業者を手配」「搬出料無料」を外した（公式は「大きい品物も買取可・申込時に大きさを伝える」） ②ティファナ 名古屋：出張は東京・埼玉・神奈川・千葉の一部、店舗は東京・埼玉のみ→「名古屋は宅配のみ」に、「年間4万件」を外した（公式は「100,000件突破」「300,000件突破」とページで不一致）。渋谷：渋谷区は出張エリア（/visit/shibuya-ku/）、「全国の業者に送れる」→自社宅配、「状態を問わず」→「汚れている・音が出ないなど状態が悪い楽器も相談可」（10/19 の /music/ の文言。10/18 の「音が出ない楽器は買取不可」とは表記が変わっている） ③コメ兵：「常時約1,000本」はロッキン名古屋栄店の公式の数字で取り違え→削除、「4箇所のリペアブース」削除、「月200〜300本のリペア」→毎月集まる USED 200〜300本、買取品目を公式の列挙に、現金または振込 ④クロサワ名古屋：「マーティン・キャノンボール買取強化」「リペア工房併設」→公式は専属リペアマン常駐、所在地・即現金（高額は後日振込あり） ⑤ロッキン：「下取10%アップ」→公式は「通常よりも買取価格を大幅アップ」（率の記載なし）、出張は東海4県 ⑥高く売れるドットコム 名古屋リユースセンター：名駅ではなく中区栄2-5-11、店頭 10:30〜18:30（「19:00まで」「楽器専門スタッフ常駐」は誤り）、名称の「楽器」を外した ⑦イシバシ名古屋栄：「電話で概算査定」→フリーダイヤルで無料相談（10:00〜18:30）・価格目安は公式サイト公開・店頭即日現金 ⑧渋谷：楽器の買取屋さん都内店舗に板橋店追加、「最短30分査定」→公式「最短30分でお伺い可能」、KAIKURO「ギター・ベースに強い」→公式の買取対象一覧、島村の「最寄り新宿PePe」→新宿PePe・二子玉川など ⑨martin 比較表「全モデル対応」→ティファナ「アコギを強化買取（マーチン等）」・ウリエル「マーチンの買取例あり」
- 🔍 未確認のまま（未変更）: コメ兵「愛知県内20店舗」（店舗一覧が JS 描画で取れず）・「1980〜2000年代中心の品揃え」、セカンドストリート渋谷神南店（2ndstreet.jp が 10/17 から不正アクセス対応でメンテ中・店舗ページ読めず）、比較表の「対応楽器 全ジャンル」。共通部品 RecommendedServices の「年間4万件」は 10/18 と同じく判断待ち
- 計測リンク 1168件/562ページ 前後一致（out・deploy とも）。precheck ✅全項目OK（570ページ）
- **(続き・親指示) ティファナ「年間4万件」を全ページから削除** ✅本番反映済み（src 96df447・9f785af / deploy bec179bc6）: 公式に無い数字のため、別の公式値には置き換えず、数字なしの表現にした。RecommendedServices・TOP（description・features→「宅配は送料・宅配キット無料」）・記事41本・生成スクリプトの、比較表「年間4万件実績」→「出張・店頭・宅配の3方式」と本文の文。旧 deploy（534715dad）で「4万件」を含んでいた264ページ（記事263＋TOP）を本番 ?cb= で全件取得→0件・全200。計測リンク 1168/562 一致、precheck 全項目OK。Indexing は martin・名古屋・渋谷の3本（3/3 OK）
  - 🔍 未修正: 地域記事に「ティファナは福岡エリアでも出張買取」「大阪エリアでも店頭・出張・宅配」「広島・京都からも（3方式で）利用可能」など、首都圏外での出張・店頭を示す文が残っている（公式は出張＝東京・埼玉・神奈川・千葉の一部、店舗＝東京・埼玉）
- **(続き2・親指示) 首都圏外の地域記事のティファナ記述を公式どおりに** ✅本番反映済み（src af7ac93・f8514be / deploy ae820086a）: 10/19 に公式 /visit/（出張＝東京・埼玉・神奈川・千葉の一部）、店舗一覧（東京・埼玉のみ）、/music/（遠方は全国送料無料の宅配）を再確認。首都圏外の地域記事は249本（都道府県判定は gen-related-groups.py と同じ）で、出張・店頭・近隣店舗を示す記述は本番で **246ページ・1,212か所 → 0**（?cb= で249本を全件取得）
  - 地域テンプレ232本: 「③ ティファナ（店頭・宅配）／店頭・宅配のハイブリッド／全国の店舗ネットワーク／〇〇近隣に店舗あり」→「（宅配）／〇〇からは宅配買取／〇〇近隣に店舗なし」、FAQ（表示とJSON-LD の \u エスケープ版の両方）の「ヒカカク！・ウリエル・ティファナ等がすべて対応エリア」からティファナを外して、宅配になる旨を1文足した。tifana.net 直リンクのボタン（計測なし）の文言を「近くの店舗を探す」→「ティファナの宅配買取」に
  - ギター×都市9本（名古屋・愛知・福岡・神戸・京都・大阪・広島・札幌・仙台）と福岡・大阪・京都・広島・神戸: 比較表の対応エリア→「宅配のみ（出張・店舗は首都圏）」、即日→「発送後に査定」、「ティファナも〇〇エリアで出張」「→ ティファナ or 店頭買取」「ティファナの店頭買取なら即日現金化」を修正。同じ行のウリエル「最短即日」→ 最短翌日以降
  - 生成スクリプト: `generate-phase5-areas.py`・`gen-guitar-city.py` は pref が東京都・埼玉県・神奈川県・千葉県で始まるかを見て文言を切り替える（首都圏は従来の文言のまま）
  - 計測リンク 1168/562 一致・precheck 全項目OK。push 10:10（movi-ai の 10:17 より前）
  - 🔍 未修正: 首都圏内でも神奈川・千葉の地域テンプレの「〇〇近隣に店舗あり」はティファナの店舗が無い県（神奈川23本・千葉13本）。共通 CtaBox の「近くの店舗を探す」ボタン（全ページ・計測リンク）も首都圏外では文言と実態が合わない
- **(続き3・親指示) 神奈川23本・千葉13本の地域テンプレ** ✅本番反映済み（src 3ab5ce9 系 / deploy 03ed670262）: 「③ ティファナ（店頭・宅配）／店頭・宅配のハイブリッド／全国の店舗ネットワーク／〇〇近隣に店舗あり」→「（出張・宅配）／店舗は東京都・埼玉県のみ／出張は神奈川県の一部地域（対象かは申込時に確認）、千葉は全域が相談地域」（公式 /visit/ の文言どおり）。FAQ のティファナも同じ範囲に（表示＋JSON-LD）。本番 36ページ・180か所 → 0。generate-phase5-areas.py は神奈川・千葉を別分岐に（東京・埼玉は従来の「近隣に店舗あり」のまま＝店舗あり。55ページ）。CTA ボタン文言は未変更（指示どおり）。計測リンク 1168/562 一致・precheck 全項目OK

### 2026-10-20 確認待ち2件＋GSC 表示上位の次の3記事（札幌・川崎・磯子区）を公式と照合 ✅本番反映済み（src 8867d7e / deploy 112a09842）
- **コメ兵「愛知県内20店舗」→ 45店**: 店舗一覧は JS 描画だが、komehyo.jp/kaitori/shop/ の裏の Yext 検索（ページ内の公開キー・experienceKey=shop-search・filters address.region=愛知県）で取得。愛知52件中【閉店】4件を除く48件、うち店頭買取あり45件（買取センター含む）。楽器を扱うかは店舗ごとと明記。「1980〜2000年代中心」は公式 /include_html/landing/komehyoguitar/（「平成レトロ」）で確認→本文に。「ヴィンテージに定評」「専属リペアスタッフによる正確な状態評価」→公式の「社内リペアで修理コストを買取価格に還元」に
- **セカンドストリート渋谷神南店: 今日も未確認（未変更）**。2ndstreet.jp は全URL（robots.txt 含む）が Akamai の 403 Access Denied（curl・WebFetch とも）。メンテ表示ではなくボット遮断の可能性。第三者サイトでは代用しない
- GSC 28日（9/20〜10/17・アンカー合算）: kobe 1174・yokohama 1107・shibuya 885・martin 784・nagoya 579・piano 377（以上照合済み）の次＝ **sapporo 313・kawasaki 211・yokohama-isogo 191**
- 直した値（10/20 公式）: ①**ウリエルの出張エリアに北海道なし**（/visit/：関東=茨城・栃木・埼玉・千葉・東京・神奈川／中部=岐阜・静岡・愛知／近畿／中国／四国／九州。東北・北陸・甲信・群馬・沖縄も無し）→札幌の表・節・FAQ・流れ・まとめを修正（ウリエルの節と計測リンクは残した） ②**ウリエル川崎 ラ チッタデッラ店が 2026/9/17 開店**（/shops/kawasaki/：川崎区小川町4-1 マッジョーレ2F・11〜21時（最終受付20時）・予約不要・その場で現金）。⚠️ 10/18 のメモ「店頭は川崎店のみ・予約制」は古い。宅配買取は無い（買取方法＝出張・店頭・催事） ③島村楽器は全店で買取代金は振込のみ（/used/flow/「現金でのお支払いは実施しておりません」）→札幌の即日現金化の記述を修正 ④TOPKING は大型楽器（電子ピアノ・ピアノ・グランドハープ）の買取を休止中 ⑤JINGLE=北区北23条西7丁目、MR.GAKKI LAB=東区東苗穂、ミツノ=豊平区月寒中央通（「大通エリア」は誤り） ⑥リコレクションズ送料無料は査定合計5,000円以上 ⑦ティファナ 神奈川の出張エリア＝川崎市（多摩・高津・中原・宮前区）／横浜市（青葉・都筑区）、相談地域＝川崎市（川崎・幸・麻生区）／横浜市の残り16区（磯子区含む） ⑧島村 川崎ルフロン「駅直結」→JR川崎駅東口徒歩2分、イシバシ横浜店 西口徒歩5分 ⑨磯子区「磯子区駅周辺・郊外型店舗」「神奈川全域が対応エリア」「ヒカカク！・ウリエル等がすべて対応エリア」を修正（表示＋\u エスケープの JSON-LD）
- 🔍 未確認のまま: ミツノ「創業50年超」、島村「買取キャンペーン定期開催」、TOPKING「その場で現金」（削除のみ）、セカスト全般
- 🔍 他ページの同じ問題（未修正・件数のみ）: ウリエルの出張エリア外（北海道・東北・北陸・甲信・群馬・沖縄）の地域記事でウリエル出張対応と読める記述 約40ページ／地域テンプレ「〇〇駅周辺・郊外型店舗どちらも利用できます」322ページ・「ヒカカク！・ウリエル等）がすべて対応エリア」267ページ・「〇〇を含む神奈川全域が対応エリア」22ページ
- 計測リンク 1168/562 前後完全一致（ページ別も一致）。precheck ✅全項目OK（570ページ）。Indexing API は未送信
- **(続き・親指示) ウリエルの出張エリア外の地域記事41本を公式どおりに** ✅本番反映済み（src 564501f / deploy 4ec2f2640）: 公式 /visit/（10/20）にない県＝北海道14・群馬5・沖縄4・福島3・青森2・宮城2・長野2・新潟2・秋田・岩手・山形・富山・石川・福井・山梨 各1（都道府県判定は gen-related-groups.py と同じ）
  - 地域テンプレ37本: 「② ウリエル（出張買取）」→「（〇〇県は出張エリア外）」、方式＝出張と店頭（川崎市の1店舗）、強み＝出張エリア内では大きい品物も買取可、対応エリア＝公式の出張エリアに〇〇県は含まれない。FAQ「ヒカカク！・ウリエル等がすべて対応エリア」→ 業者により異なる＋ウリエルは対象外＋ヒカカク！は一括査定（表示＋\u エスケープの JSON-LD）
  - 手書き3本: guitar-kaitori-sapporo / guitar-kaitori-sendai / sendai-gakki-kaitori（表・節・FAQ・まとめを札幌と同じ形に。仙台の島村ロフト店の「即日現金化」→ 振込のみ）
  - 生成スクリプト: generate-phase5-areas.py に URIEL_OUT（highimp・batch も build_page を継承）、gen-guitar-city.py に同じ分岐（札幌・仙台）。phase5 の25エリアと guitar-city 3本で生成結果のウリエル部分が本番ソースと一致することを確認
  - 本番 ?cb= で41本全件200・旧表記0件・新表記41本。計測リンク 1168/562 前後一致（41本はページ別にも一致）。precheck 全項目OK。ボタン（計測リンク）は不変。Indexing は送っていない
  - 🔍 残り: エリア内の県の230本の「ヒカカク！・ウリエル等）がすべて対応エリア」は県単位では食い違わないので未変更（ウリエルは「一部対応できない市町村あり」・ヒカカク！は一括査定で出張業者ではない点は残る）。テンプレの「〇〇を含む〇〇全域が対応エリア」「〇〇駅周辺・郊外型店舗どちらも」も未変更

### 2026-10-21 デザイン刷新：②スタジオ（チャコール×アンバー）＋ロゴB（MediaXAI 選定）✅本番（src c089034 / deploy e5db85b7a）
- 案出し `scripts/gen-design-proposals.py`（FV3案＋ロゴ5案・design-proposals/ は gitignore）。採用＝②＋B
- 全ページの色は `app/globals.css` のトークンだけで切り替え（accent=チャコール、gold=アンバー #f2b134、gold-dark #a8710c は文字用）。`.bg-gold.text-white` は文字をチャコールに上書き（アンバーに白は読めない）
- ヘッダー＝bg-accent-dark＋ロゴB インラインSVG（public/images/logo-b.svg と同じ図形）。TOP キービジュアル＝hero-studio.jpg（生成・ヘッドのロゴ風文字は画素で消した）＋HeroSearch（記事名 datalist）＋相場ランキング上位3（souba-ranking-gakki.json）＋数字帯（記事数は app/articles のディレクトリ数をビルド時に数える）
- ⚠️ SEO: TOP の h1 は従来文言「楽器買取サービスの比較ガイド」を維持（大キャッチは p）。デプロイ前に全ページの title/desc/canonical/robots/og/LD/h1/h2/リンク先を旧 deploy と照合して同一を確認した
- 確認待ちの間は wip ブランチに置き main に入れない（週次・定例が main を push/deploy するため）

### 2026-10-21 地域テンプレ322本の出張・店頭の定型文を公式の範囲に ✅本番反映済み（src 1532513・a0082bc / deploy 7a709c6ec）
- 旧「{name}駅周辺・郊外型店舗どちらも利用できます。即日の現金化も可能です。」（322本・「大田区駅」等の実在しない駅名も含む）／「{name}を含む{region}全域が対応エリアです。」（322本）／ウリエルの対応エリア「{name}を含む{region}全域」（285本）を、10/21 に開いた公式の範囲に置換: ウリエル出張＝/visit/ の都府県（「一部対応できない市町村がございます」・沖縄対象外）、ウリエル店舗＝/shops/ 川崎 ラ チッタデッラ店のみ（その場で現金）、ティファナ出張＝/visit/ FAQ「東京都・埼玉県・神奈川県・千葉県の一部地域」、ティファナ店舗＝/access/ 東京都・埼玉県（川口・川口前川・上尾）のみ・店頭は現金払い（/tento/）。店頭は「3社の店舗は東京都・埼玉県・川崎市のみ、{県}内にはない」＋地元店は支払い方法（現金/振込）が店舗ごと、と書いた
- 文言の定義は `scripts/fix-area-template-stores-202610.py`（冪等・既存ページへの置換も兼ねる）に一本化し、`generate-phase5-areas.py` が importlib で読む（highimp/batch も build_page 経由で継承）
- 本番との照合: 本文が変わったのは322ページのみ（title/meta/JSON-LD 不変）、計測リンク 2336件（fmcl+fmimp ユニーク）/562ページ 前後完全一致、precheck 全項目OK
- ⚠️ ソースは /tmp の git worktree で作業した（別セッションがデザイン作業中だったため）。Turbopack は symlink の node_modules を拒否する → worktree では `cp -Rc` で複製する
- 🔍 未変更: Tokyo/Saitama テンプレの ティファナ「{name}近隣に店舗あり」（店舗の無い区市でも出る）・FAQ「主要3社がすべて対応エリア」（東京・埼玉55本）／FAQ「{name}エリアは主要業者の対応圏内」（ウリエル出張エリア外の県でも出る）／FAQ「出張買取にも最短即日で対応する業者があります」／kawasaki「楽器の買取屋さんは川崎市を含む神奈川県全域に出張」（未照合）

## 2026-10-21 配下ページのテイスト統一＋公式サイトキャプチャ（MediaXAI）
- 見出し帯: globals.css の「配下ページの見出し帯」。記事はCSSセレクタ（パンくずnav＋直後article/mainの先頭header）で適用＝生成物を触らない。非記事は <header className="subhead">
- キャプチャ: components/ServiceCapture.tsx を各社紹介h3の直下に（scripts/add-service-captures-202610.py・冪等）。⚠️記事ジェネレータで再生成・新規生成したら、このスクリプトを再実行すること。画像=public/images/services/{hikakaku,tifana,uriel}.webp（1280×800・2026-10-21撮影。撮り直したら ServiceCapture の CAPTURED_ON も更新）
- **見出し帯のテーマ画像（2026-10-21・MediaXAI 承認「テーマ単位で約160枚・約3,000円」）**: 記事559本の帯に、ページの主題の写真を出す（Nano Banana Pro・110枚・生成134回＝上限170内）。
  - 画像: `scripts/gen-subhero-images-202610.py`（プロンプト全部入り。元画像は design-proposals/subhero-raw/＝リポ外、却下版は rejected/）→ `public/images/subhero/<key>.webp`（PC 1200px）＋`<key>-m.webp`（スマホ用に右側を切り出し 780px）。
    楽器49＋補助7（無銘エレキ5種・アンプスタック・スネア/シンバル）／売り方35／地域19（8地方×2、関東・近畿・中部は×3）。無銘・人物なし・文字なし・TOP の hero-studio.jpg と同じトーン。
    ⚠️ エレキは放っておくとストラト/テレ/レスポールの形（Fender/Gibson のヘッド形状）で出る → STYLE に「3+3 の丸いヘッド・特定モデルの複製でない」を入れてある。作り直したら必ずヘッドを拡大して確認。
  - 割り当て: `python3 scripts/add-subhero-images-202610.py`（冪等）。記事の先頭 `<header>` に `style={{ ["--subhero" as string]: "url(...)", ["--subhero-m" as string]: "url(...)" }}` だけを足す（文言・リンク・metadata・JSON-LD は不変）。結果＝`data/subhero-map.json`。
    instrument＝その楽器／howto＝その記事の場面／brand・model＝その楽器の画像を流用（スクリプト内 BRAND_MODEL）／region＝description の都道府県→8地方（gen-related-groups.py の PREF_FIX/AREA を流用）を都道府県順に a・b(・c) と回す。
    ⚠️ **記事ジェネレータで再生成・新規作成したら、このスクリプトを再実行する**（新しい brand/model は BRAND_MODEL に足す。足さないと「割り当てなし」と表示され、その記事はスタジオ写真のまま）。
  - CSS: globals.css「配下ページのテーマ画像」。`header[style*="--subhero"]` の帯だけ PC は右に広く（min(58vw,820px)・不透明度0.9）、スマホは見出しの上に写真の面（高さ min(64vw,340px)・-m 画像）。--subhero の無いページ（記事一覧・相場ランキング・相場指数・author・ポリシー）は従来どおりスタジオ写真。
  - 帯の無い2本（gakki-no-kaitoriyasan / gakki-no-kaitoriyasan-hyoban：article の先頭が header でない）は画像なし。

### 2026-10-22 朝ルーチン：東京・埼玉テンプレ55本のティファナ記述＋楽器の買取屋さん店舗一覧 26店（src 8dfabc8・c1db663 / deploy 60efb3f8c）
- **07:00 点検「データが10日より古い」（hyoban 2026-08-16）**＝店舗一覧の確認日。公式 /kaitori/shop/ を再確認したら**名古屋栄店が一覧から消え、/kaitori/shop/sakae は HTTP 410**（お知らせに閉店告知なし）→ 27→26店・確認日 10/22。10店舗（群馬桐生・厚木・新潟・金沢・福井花堂中・甲府千塚・長野松本・富士津田・広島・鹿児島）が「※事前予約制」を追記。gakki-no-kaitoriyasan も SHOPS から栄店を外し SHOPS_ASOF=10/22（description の店舗数 27→26・articles-metadata も）
- **東京・埼玉55本**: `scripts/fix-tokyo-saitama-tifana-202610.py`（冪等・generate-phase5-areas.py が importlib で読む）。公式 10/22: 店舗＝/access/＋各店舗ページの住所（東京10区市・埼玉 川口/上尾）、出張＝/visit/ の「出張可能エリア」モーダルの JS データ（出張エリア／ご相談地域。無い区市は対象外）。「{name}近隣に店舗あり」→「{区市}内に店舗あり（〇〇店）／なし（店舗は…）。出張は出張エリア／相談地域／対象外」（店舗あり12・なし43、出張エリア34・相談14・対象外7）。「全国の店舗ネットワーク、宅配買取も全国対応」→ 店頭は現金払い＋宅配一時停止中。FAQ「主要3社がすべて対応エリア」→ 業者別（表示＋\u の JSON-LD）
- 🚨 **ティファナの宅配買取が一時停止中**（/shipping/ ほか全ページのお知らせ「オンラインショップと宅配買取のサービスを一時的に停止」10/22）。首都圏外の「ティファナの宅配買取」ボタン・本文は未変更（判断待ち）
- 🔍 未変更: 楽器の買取屋さん名古屋栄店の記述が5本7か所（nagoya-naka×3〔description にも〕・nishi・nakagawa・midori・okazaki）。「全国の店舗ネットワーク」が型番・ブランド記事20本に残る
- 本文が変わったのは57本＋articles 一覧のみ。title/canonical/リンクは全574 HTML で旧 deploy と一致（description・h2 は kaitoriyasan の店舗数のみ）。felmat 6338 前後一致。precheck 全項目OK

### 2026-10-23 朝ルーチン：型番・ブランド記事20本のティファナ「全国の店舗ネットワーク」＋川口・世田谷の店頭買取なし店舗（src 5b3733a・a7cff92 / deploy 2527a8424・f4dbc63a8）
- 公式 10/23: /access/ の店舗一覧＝東京都16・埼玉県3（Reuse&Vintage 豪徳寺・ReTRee store 吉祥寺を含む）、/tento/ の「買取店舗一覧」＝17店舗（東京15〔ReTRee 吉祥寺を含む〕・埼玉2＝川口・上尾）・予約不要・現金お渡し。**イオンモール川口前川店は店舗ページに「買取受付 対応不可」**、Reuse&Vintage 豪徳寺は「店頭買取を実施しておりません」
- 型番・ブランド20本（generate-phase6-models.py も）: 「全国の店舗ネットワークを持ち…」→ 店舗は東京都・埼玉県だけ・店頭買取は17店舗（東京15・埼玉2）・予約不要・現金。本番 40か所→0（20本×2）・新表記 40・全200
- 川口・世田谷: 「店舗あり（川口店・イオンモール川口前川店）」等→ 店頭買取なしの店を明記。fix-tokyo-saitama-tifana-202610.py の TIF_STORES から外し TIF_NOBUY に
- 🚨 ティファナ宅配一時停止のお知らせは 10/23 も出ている（トップ・/shipping/・/access/・/tento/）。文言は「宅配買取のサービスを一時的に停止」に変わり、10/22 の「オンラインショップと」は消えた。本文の注記は判断待ち（未変更）。型番20本の「店頭・宅配での査定に対応」も未変更
- 計測リンク 9507/9507（html 6338）一致・precheck 全項目OK・Indexing 未送信

### 2026-10-24 朝ルーチン：ティファナ店舗数の照合（src 1f75040d・979f1d38 / deploy 866786722）
- 公式 10/24: /access/ のメニュー・フッターは国内19店舗（東京16・埼玉3。台湾2店とポップアップ マルイファミリー溝口店はコメントアウト）。カード一覧は18枚（ReTRee store 吉祥寺店のカードだけコメントアウト・店舗ページは200で買取あり）。カードの「買取」×は Reuse&Vintage 豪徳寺店・イオンモール川口前川店の2店。/tento/ の「買取店舗一覧」は17店舗（東京15〔ReTRee 含む〕・埼玉2）。→ 19（全店舗）と17（店頭買取できる店舗）は食い違いではなく対象の違い
- 型番・ブランド20本＋generate-phase6-models.py: 「店舗一覧」19店舗（東京16・埼玉3）と「買取店舗一覧」17店舗を出典ページ名つきで併記・販売のみ2店を明記・確認日 10/24。kaitori-houhou-hikaku の「ティファナは全国に店舗を持つ総合買取店」→ 東京都・埼玉県のみ・17店舗。本番21本 200・新表記あり・旧表記0。計測リンク html 6338/562 一致。precheck 全項目OK。Indexing 未送信
- 🚨 宅配一時停止のお知らせは 10/24 も継続。文言は「宅配買取のサービス・ECサイトをリニューアルのため一時停止」（10/23 の「セキュリティ対策として」から変更）。注記は判断待ち（未変更）
- 🔍 未変更: tokyo-gakki-kaitori「出張買取も東京全域に対応」（10/22 の /visit/ では東京にも相談地域・対象外あり。今日は未照合）

### 2026-10-25 朝ルーチン：ティファナの出張範囲（東京全域→公式の出張可能エリア）（src 75c39172 / deploy 5503796eb）
- 公式 10/25: /visit/ の「出張可能エリア」JS データは 10/22 と同一。東京都＝出張エリア 23区全部＋西東京・武蔵野・三鷹・調布・狛江・小金井・国分寺・国立の8市／相談地域 立川・府中・町田・小平・日野・東村山・東大和・清瀬・東久留米・多摩・稲城の11市／八王子など他は対象外。千葉県＝相談地域のみ（市川・船橋・松戸・柏・流山・浦安）。ウリエル /visit/ は千葉県・東京都を含む（一部対応できない市町村あり）
- tokyo-gakki-kaitori: 「ティファナも東京全域で出張買取」（FAQ表示＋JSON-LD）・「出張買取も東京全域に対応」・比較表のティファナ「23区+多摩」→ 上の区分どおり（確認日つき）
- guitar-kaitori-tokyo: 比較表ティファナ「対応エリア」→「出張は23区＋多摩8市（11市は相談地域）」
- guitar-kaitori-chiba: 「ウリエル・ティファナなど全国対応の主要業者が千葉市とその周辺を出張エリア」×4（本文2・FAQ表示・JSON-LD）→ ウリエル＝千葉県（一部除く）、ティファナ＝6市が相談地域で千葉市は含まれない。比較表ティファナ「対応エリア」→「出張は6市が相談地域（千葉市は対象外）」。gen-guitar-city.py の chiba/tokyo に tif_area と outreach を反映（再生成で戻らないように）
- 本文が変わったのは3本のみ（全 HTML の可視テキスト比較）。felmat 6338/6338 一致。precheck 全項目OK。Indexing 未送信
- 🚨 宅配一時停止のお知らせは 10/25 も継続（トップ「宅配買取のサービス・ECサイトをリニューアルのため一時停止」、/shipping/ は「システムリニューアルのため」）。注記は判断待ち（未変更）
- 🔍 未変更: chiba-gakki-kaitori（手書き）の「出張・店頭・宅配の3方式に対応し、千葉からも利用可能」・比較表「全国対応（千葉含む）」・「すぐ現金化→ティファナ」（千葉に店舗なし）＝宅配の判断と一緒に直す。guitar-kaitori-chiba「すぐに現金化したい → ティファナ」も同様。guitar-kaitori-yokohama 表「対応エリア」（横浜は2区が出張エリア・16区は相談＝範囲外ではない）

### 2026-10-26 朝ルーチン：ティファナ宅配一時停止の注記（既定案A 実行）＋千葉2本＋kawasaki 照合（src acdf22c7・78a6b1ca / deploy af027250c・f7173508e）
- 公式 10/26: トップ「宅配買取のサービス・ECサイトをリニューアルのため一時停止」、/shipping/「…システムリニューアルのため一時停止」。再開時期の記載なし（10/22 から継続）
- `scripts/fix-tifana-shipping-pause-202610.py`（冪等）: ティファナ紹介 h3 直下（ServiceCapture の下）に注記段落 326本／「…宅配買取になります・利用可能です・送れます 等。」の後に「なお、…一時停止中です（公式のお知らせ）。」495か所（表示＋raw/\u の JSON-LD）／「→ …ティファナ…宅配」行に「（宅配は一時停止中）」30／地域テンプレの強み 268／tifana.net 直リンク（計測なし）ボタン「ティファナの宅配買取（一時停止中）」232。既に「一時停止」記述のある東京・埼玉テンプレ55本は注記を入れない。宅配の記述・ボタン自体は残した（A＝注記）
- 共通カード RecommendedServices（全記事末尾）と TOP の features にも一時停止を併記
- 生成器: generate-phase5-areas.py・generate-phase6-models.py は build_page をラップして patch() を通す（highimp/batch も継承）。gen-guitar-city.py も build_page の最後で patch()。phase5 25本・phase6 20本・guitar-city 12本で生成結果のティファナ行が本番ソースに含まれることを確認
- chiba-gakki-kaitori: h3「3方式対応」→「千葉県内に店舗なし・出張は6市が相談地域」、本文「3つの方法に対応し、千葉からも利用可能」→ 店舗なし・6市相談地域（千葉市含まず）・宅配一時停止、表「全国対応（千葉含む）」(ティファナ列)→ 同上、査定スピード「最短即日」→「見積もりは最短5分（LINE・公式）」、特徴「3方式」→「（千葉は出張の相談地域のみ）」、宅配FAQ（表示＋JSON-LD）を一時停止に、「手軽に売りたい → ティファナで宅配/店頭買取」→ 近くの楽器店の店頭買取
- guitar-kaitori-chiba: h3・本文・表「すぐ売りたい人」→「ギター以外もまとめて売りたい人」・「すぐに現金化したい → ティファナ or 千葉駅周辺」→ 千葉駅周辺の店頭（ティファナ店舗は東京・埼玉のみ）。gen-guitar-city.py の chiba に tif_h3/tif_p/tif_pick/quick
- kawasaki 照合（10/26 公式）: 楽器の買取屋さん＝/area/kanagawa/「神奈川県全域が出張買取の対象」（川崎市あり）・出張費/査定料/搬出費無料・出張はその場で現金・神奈川の店舗は横浜/厚木のみ＝一致。ハードオフ小田栄＝10:00〜20:00・出張買取「実施なし」・ギター/ベース買取強化中＝一致。ティファナ /visit/「最短即日査定」＝表の「出張は最短即日査定」一致。本文「宅配買取は送料無料で全国から利用できます」→ 一時停止中に修正。セカスト 2ndstreet.jp は今日も 403（未照合）
- 🔍 FAQ「{name}エリアは主要業者の対応圏内」322本・「出張買取にも最短即日で対応する業者があります」323本: 最短即日の根拠はティファナ /visit/「最短即日査定」のみ（ティファナの出張範囲＝東京・埼玉・神奈川・千葉の一部）。ウリエルは最短翌日以降、楽器の買取屋さんは「即日現金化（出張はその場で現金）」で訪問日の記載なし → 首都圏外では根拠なし（未修正・報告のみ）
- felmat html fmcl 2910・fmimp 3340 前後一致。precheck 全項目OK。Indexing 未送信

### 2026-10-27 朝ルーチン：fukuoka（GSC 28日 表示9位・117imp・照合未実施の最上位）の業者・店舗情報を公式と照合（src e5b2f0f9 / deploy c030d45ff）
- GSC 9/27〜10/24 表示上位: yokohama 927・kobe 399・martin 343・shibuya 318・sapporo 301・nagoya 286・kawasaki 207・gakki-kaitori-sagi 176・fukuoka 117（上位7本は 10/18〜10/26 に照合済み）
- 直した値（10/27 公式）: ①**島村楽器 アミュプラザ博多店「10万円未満はその場で現金」→ 買取代金は銀行振込のみ・現金なし、10万円以上の振込は1週間ほど**（/shop/hakata/used/・/used/flow/shop/）。本文2か所・FAQ（表示＋JSON-LD）・流れ ②ウリエル「福岡市内」→ 福岡県（一部市町村除く）、「即日対応可能」→ 最短翌日以降、「搬出も査定士・搬出料無料」→ 大きな品物も買取可（申込時に大きさを伝える）・出張料/査定料無料（/visit/）。出張はその場で現金＝一致 ③クロサワ ミーナ天神店「ギター・ベース・管楽器の専門知識」→ 公式は「ギター・ベース専門店」、天神駅徒歩3分・11:00〜20:00、**修理の新規受付を一時停止中**（店舗トップのお知らせ）を追記 ④「楽器高く売れるドットコム 福岡リユースセンター…博多エリア・テレビ出演バイヤー・楽器専門スタッフ」→ 高く売れるドットコム 福岡リユースセンター＝南区清水2-2-18（高宮駅徒歩14分・博多駅から車10分）、店頭 10:30〜18:30 年中無休、宅配/出張/店頭、店頭は現金 ⑤イシバシ「福岡パルコ店」→ 公式店名「福岡店」（福岡パルコ8F）。住所・10:00〜20:30・天神駅直結・買取 0120-51-1484・店頭即日現金＝一致
- 🔍 未確認のまま（未変更）: 中古楽器堂 福岡博多店（出張買取専門・事前予約制・リペアマン在籍）、福岡楽器買取センター（楽器王福岡店／AI即時査定・市内全域出張）＝公式ページが見つからない。イシバシ「商品によっては価格保証」未照合。コツ3「クロサワのリペア工房」は修理受付停止中
- 本文が変わったのは fukuoka 1本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340 前後一致。precheck 全項目OK。Indexing 未送信
- 🚨 ティファナ宅配一時停止は 10/27 も継続（トップ「宅配買取のサービス・ECサイトをリニューアルのため一時停止」、/shipping/「…システムリニューアルのため一時停止」、再開時期の記載なし）→ 注記はそのまま

### 2026-10-29 朝ルーチン：gakki-kaitori-sagi・kawai-kaitori の業者事実を公式と照合（src 822604fe / deploy 91b05a990）
- 公式 10/29: ティファナ /shipping/ FAQ「返却を希望した場合は弊社負担で返送（取扱対象外の品物は客負担）」・/visit/「出張は完全無料・キャンセル料など請求なし」・トップ「最短5分！完全無料でスピード査定」。ウリエル トップ/FAQ の買取方法は出張・店頭・催事（宅配買取はコメントアウト＝無い）、/visit/「出張料・査定料無料・断ってもキャンセル料なし・大きい品物も買取可（申込時に大きさを伝える・後日引き取りあり）・最短翌日以降」、/instrument/ の主な買取対象＝ギター・ベース／弦楽器／管楽器／和楽器／デジタル楽器（ピアノなし）。ヒカカク！ /lp/「完全無料・最大20社・納得しなければ買取依頼しなくてOK」。カワイ /company/history/ 1927年 河合小市「河合楽器研究所」＝一致、kawai.jp/piano/「グランドのウルトラ・レスポンシブ・アクションⅡにカーボンファイバー入り樹脂素材」
- sagi: 「3社ともキャンセル料・返送料無料」→ 業者別（ティファナ返送料同社負担・対象外は自己負担・宅配一時停止中／ウリエル宅配なし／ヒカカク！依頼先による）。比較表の返送料・キャンセル料（ヒカカク！）列。「楽器専門の買取業者に依頼できる」→ 最大20社に一括査定
- kawai: FAQ「ウリエルの出張買取ならグランド/アップライトも自宅で完結」（表示＋JSON-LD）・コツ5・まとめ → ピアノは主な買取対象に無い＝申込時に確認。「カーボンファイバー入りハンマー」→ アクションの樹脂素材
- 本文が変わったのは2本のみ（全 HTML の可視テキスト・JSON-LD・href 比較）。felmat fmcl 2910・fmimp 3340 前後一致。precheck 全項目OK。__next*.txt 3,986件は rsync 前に削除。Indexing 未送信
- 🚨 ティファナ宅配一時停止は 10/29 も継続（トップ「宅配買取のサービス・ECサイトをリニューアルのため一時停止」、/shipping/「…システムリニューアルのため一時停止」＋マイページ不具合で宅配申込不可のお知らせ）→ 注記はそのまま
- 🔍 未変更: kawai の相場表の機種名（CA49/59/79/99・CN29/39・ES920 等）は旧世代の型番が混在（業者事実ではないため今日は触らず）。sagi まとめ「ティファナで宅配/店頭買取」（店頭は東京・埼玉のみ）・CtaBox「近くの店舗を探す」は共通ボタンの判断待ち

### 2026-10-30 朝ルーチン：kawai-kaitori 相場表の型番の世代を公式の製品一覧どおりに明記（src 574ca9ef / deploy a499ffaa4）
- 公式 10/30（kawai.jp/product/c/ の各シリーズ一覧）: CA＝CA401/CA501/CA701/CA901（CA49/CA59 は製品ページが残るが一覧に無い・CA79/CA99 は 404）、CN＝CN201/CN301 とも「生産終了」表示（CN29/CN39 は 404）、ES＝ES920/ES120 Filo/ES60（ES920 は現行）、NV＝NV6/NV12（NEW）・NV5S/NV10S は「生産終了」、K＝K-200/K-300/K-400/K-500/K-700（K-800 は 404）、SK-2/3/5/6/7/SK-EX・GX・GL-10/30/50 は現行。GM・BL・US・BS は現行一覧に無い。生産終了品の一覧ページは公式に見当たらない（各一覧の「生産終了」表示で判断）
- 備考欄に現行/旧世代を明記（CA・CN・ES・NV・K）。表の下に注記2つ（型番は混在・相場は従来の掲載値で型番別ではない／旧モデルとK-800は現行一覧に無い）。FAQ「現行Kシリーズで」→ K-800 を含むと明記、CA の FAQ に現行型番（表示＋JSON-LD）。相場の金額は不変
- 本文が変わったのは kawai-kaitori 1本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340 前後一致。precheck 全項目OK。__next*.txt 3,986件は rsync 前に削除。本番 09:28 反映（新表記あり・旧表記0）。Indexing 未送信
- 🔍 未変更: denshi-piano-kaitori にも CA49 等の旧型番あり（今日は未照合）

### 2026-10-31 朝ルーチン：denshi-piano-kaitori の型番に現行/旧世代を公式の製品一覧どおりに明記（src e6985bae / deploy e00ab8af4）
- 公式 10/31: ヤマハ Clavinova 一覧＝CLP-800シリーズ（CLP-825/835/845/875/885 等）・CVP-905/909・CSP-255/275（CLP-700/600・CVP-800/700 は一覧に無い）、Pシリーズ一覧＝P-525/P-225/P-145（P-515・P-125 は無い）。ローランド JP カテゴリ一覧＝HP702/HP704・LX-5/6/9・RP701/RP107・FP-10/30X/60X/90X 等、LX708/LX706/LX705/LX-17/HP605/HP603/RP501R は製品ページに「販売完了」。カワイ＝CA401/501/701/901、CN201/CN301 とも「生産終了」、ES920/ES120 Filo/ES60（ES520・ES110 は無い）
- 直した表記: CLP表の特徴欄を「旧世代（CLP-700/600シリーズ）」に・CLP-785「最上位」→ 旧世代の最上位、CVP-809「最新フラッグシップ」→ 旧世代、P-515 旧モデル、HP/RP/FP/CA の現行品に「現行」、LX708「プロジェクター付き」→ 公式に記載なし＝削除し「販売完了」、CN301「新世代エントリー」→ 生産終了、ES520/ES110 旧モデル。各メーカー節に注記（現行型番・確認日）。金額は不変（全「〜万円」一致を diff で確認）。更新日/dateModified 10/1→10/31（title不変）
- 本文が変わったのは denshi-piano-kaitori 1本のみ（全 HTML 可視テキスト＋JSON-LD 比較）。felmat fmcl 2910・fmimp 3340・t.felmat.net 6338 前後一致。precheck 全項目OK。Indexing 未送信
- 🔍 未変更: 発売年列（CLP-700「2021」・CA901「2023」・CA99/79/49「2020」等）は公式で未照合。roland-kaitori の FAQ・表に LX706/LX708 が「上位機」として現行品のように書かれている（同方針で要対応）。FAQ の JSON-LD「KAWAI CNシリーズで3万〜10万円」と表示 FAQ「KAWAI CAシリーズで5万〜18万円」が不一致（金額のため未変更）

### 2026-11-01 朝ルーチン：点検「データが10日より古い」の切り分け＋roland LX706/LX708＋denshi-piano FAQ JSON-LD（src e8a71785 / deploy 0c45ff171・f421e61a8）
- 07:00 点検 toda-saitama（2026-10-21）＝**誤検知**。拾っていたのは ServiceCapture のキャプチャ撮影日「画像：〇〇 公式サイト（…）2026年10月21日時点」で、このページに週次データ（取得日）は無い。週次データは 11/01 05:23 の月次鮮度で 62件とも fetched_at 2026-11-01（正常）。workspace の daily-site-check.py に CAPTION_RE（キャプション撮影日を照合前に除外）を追加。⚠️ 地域ページは RecommendedServices 等の「2026年10月26日時点で一時停止中」も拾うため、11/6 以降は同じ形の誤検知が出る見込み（未対応）
- roland-kaitori（Roland 公式 11/1: /jp/products/lx706/・lx708/・gp609/ に「販売完了」、lx-5/lx-6/lx-9・gp-3/gp-6/gp-9・hp704/hp702/rp701/fp-30x/fp-90x は表示なし）: FAQ（表示＋JSON-LD）「上位機のLX706で」→ LXシリーズ（LX706・LX708は販売完了・現行はLX-5/6/9）、表 LX 行「高級感あり」→ 販売完了の旧世代、GP 行「GP609/GP6/GP9」→ GP609（販売完了）/GP-6/GP-9、表下に確認日つき注記。金額は不変
- denshi-piano: FAQ JSON-LD「KAWAI CNシリーズで3万〜10万円」→ 表示と同じ「CAシリーズで5万〜18万円」（本文 CA表＝CA501 5万〜CA901 18万。CN は本文 1万〜6万で 3万〜10万の根拠なし）
- ⚠️ 週次と同じ `find out -name "__next*.txt"` だけだと index.txt 570本が deploy に入る（今回一度 push → 削除コミット）。robots.txt 以外の .txt を消すこと
- 本文が変わったのは2本のみ（可視テキスト比較）。felmat 2336/2336 一致。precheck 全項目OK。本番 09:25 反映。Indexing 未送信

### 2026-11-02 朝ルーチン：週次（11/2 04:00）の中央値点検＋週次で再混入した index.txt の削除（src 本コミット / deploy bdba7b93b）
- 週次 deploy 818c15f0a / src 4c810f67（49/62）。前週比（history 1点前・2点前）±30% 超は **0本**。最大は vox-ac30 ¥44,950（n=21・11/1 ¥52,975 比 -15.1%・10/26 ¥61,300 比 -26.7%）。TITLE_RULES 経路でタイトル除外 84件・下限 ¥8,000 通過・min ¥10,000（10/12 目視で AC30VR が ¥10,000〜20,900 の本体だった帯）。warwick-thumb が n 8→7 で新たに insufficient（中央値はほぼ同値）
- ⚠️ **出品タイトルは保存されていない**（fetch-yahoo-medians-gakki.py は中央値・n・min/max だけ書く）＝再検索しない限り目視できない。今回は統計値（n・min/max・title_excluded_n・history）で判定
- ⚠️ history に 11/1（月次鮮度）と 11/2（週次）の点が並ぶ＝今週の change_1w は実質「前日比」
- 🚨 **週次スクリプトが `__next*.txt` だけ消していたため index.txt 570本が 818c15f0a で再混入** → deploy から削除（bdba7b93b）、weekly-yahoo-update.sh を「robots.txt 以外の .txt を全部消す」に修正。precheck 全項目OK
- ティファナ宅配一時停止は 11/2 も継続（トップ「…リニューアルのため一時停止」、/shipping/「…システムリニューアルのため一時停止」）→ 注記はそのまま

### 2026-11-03 朝ルーチン：/author/ C3 は誤検知／guitar-kaitori-yokohama のティファナ出張・店舗（src 7e771d07 / deploy e30548abe）
- 点検 C3 /author/「監修者・筆者や経歴ではなく、当サイトが実際に」: 本番原文は「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針と、掲載データの取得・更新の手順を公開」「掲載していないもの：執筆者・監修者の個人名…」＝監修者を置かない旨の否定文・運営方針の説明。体験・実績の主張ではないため誤検知（未変更）
- ティファナ宅配一時停止は 11/3 も継続（トップ「宅配買取のサービス・ECサイトをリニューアルのため一時停止」、/shipping/「…システムリニューアルのため一時停止」＋マイページ不具合で宅配申込不可）→ 注記はそのまま
- 公式 11/3 /visit/ 出張可能エリア（神奈川）: 出張＝川崎市（多摩・高津・中原・宮前区）／横浜市（青葉・都筑区）、相談地域＝川崎市（川崎・幸・麻生区）／横浜市の残り16区。/access/ 店舗は東京都・埼玉県のみ（マルイファミリー溝口店はコメントアウト＝掲載なし）
- guitar-kaitori-yokohama: 「ティファナも横浜エリアで出張・宅配買取」（本文・FAQ表示＋JSON-LD 計4か所）→ 青葉・都筑区が出張対象・16区は相談地域、h3「出張・店頭・宅配の3方式に対応」→「横浜市内に店舗なし・出張は青葉区・都筑区」、本文「宅配買取は全国共通で利用でき、店頭・出張と使い分け」→ 店舗は東京・埼玉のみ・出張範囲（確認日つき）、表「横浜対応」→「出張は青葉区・都筑区（16区は相談地域）」、おすすめ「すぐ売りたい人」→「ギター以外もまとめて売りたい人」、「すぐに現金化したい → ティファナ or 横浜駅西口」→ 横浜駅西口の店頭（ティファナ店舗は東京・埼玉のみ）。gen-guitar-city.py の yokohama に tif_area/tif_h3/tif_p/tif_pick/quick と outreach を反映（build_page の出力と page.tsx のティファナ行が一致を確認）。本番 新表記12・旧表記0。計測リンク html 6338/6338・当該ページ 24/24 一致。precheck 全項目OK。Indexing 未送信
- 🔍 未変更: 同ページ ウリエル「横浜市内全域への出張買取」（公式 /visit/ は神奈川県・一部対応できない市町村あり＝「全域」は未照合）／共通カード「ティファナ 出張・店頭・宅配の3方式に対応」（全ページ・CtaBox 判断待ちと一緒）

### 2026-11-03 12:00 成長ルーチン：店名指名「楽器の買取屋さん」が着地する横浜・川崎・神戸に公式の基本情報の節（src 16e773a8 / deploy 43599e21a）
- GSC 10/4〜10/31: yokohama 181imp・9.3位（「楽器の買取屋さん 横浜」99・8.1／「…横浜店 レビュー」35・10.3）、kawasaki 77・7.2、kobe 51・7.5。クリックほぼ0
- 公式 11/3（gakkikaitori.co.jp）: 運営 UNI SOUND株式会社・古物 神奈川県公安委員会 第451310006356号・本社 横浜市中区新山下（買取は行っていない）。会社概要の店舗欄に横浜店＝中区万代町1-2-3 座間ビル3F・10〜19時（店舗欄で営業時間があるのは横浜店のみ）。出張＝/kaitori/trip/（訪問・査定費無料・最短即日30分・その場で現金・キャンセル料なし・出張のみクーリングオフ8日）、/area/kanagawa/{yokohama,kawasaki}/＝神奈川県全域、/area/hyogo/kobe/＝兵庫県全域。宅配＝/kaitori/deliv/（着払い・成立後24時間以内に振込・不成立の返送料は客負担・身分証コピーと住民票の写し）
- 🚨 公式の変化: **店頭買取の店舗一覧 /kaitori/shop/ が 404**（/kaitori/shop/{slug}/ は /shop/{slug}/ 等へ 301。/shop/ の店舗紹介は本文が「店舗を持たず買取用の倉庫のみ」の定型文で住所なし）。会社概要・/shop/ 一覧の店舗は **23**（10/22 の当サイト 26 店から 甲府千塚・金沢・奈良神殿 が無い）→ gakki-no-kaitoriyasan（SHOPS・SHOP_COUNT・「店頭買取に対応する店舗が26店」）と hyoban の店舗表は**未変更・要照合**
- 実装: `components/KaitoriyasanInfo.tsx`（area=yokohama|kawasaki|kobe・ASOF 11/3・計測リンクなし・電話番号は転載しない・口コミ/評点なし）を各記事の地域ガイド h2 の直前に。冒頭（header 直後）に節へのリンク、目次に1行。更新日/dateModified 11/1→11/3（title 不変＝11/1 月次で変更済みのため）
- WebSearch（米国経由・日本の SERP 取れず）: uridoki「【横浜】楽器買取おすすめ店12選」（10/31）は楽器の買取屋さんの住所・営業時間が空欄、口コミは Google 引用＋最終閲覧日。hikakaku の店舗ページは住所欄が別拠点。→ 公式の所在地・営業時間・条件を出典つきで載せた
- 本文が変わったのは3本のみ（可視テキスト比較）。felmat 6338/562 前後一致・ページ別も一致。precheck 全項目OK。sitemap lastmod は3本（＋朝の guitar-kaitori-yokohama・TOP/一覧）のみ。Indexing 未送信（16時）

### 2026-11-04 朝ルーチン：ティファナ宅配は停止継続（注記不変）／fukuoka コツ3 にクロサワの修理受付停止を明記／/author/ C3 は誤検知
- ティファナ 11/4: /shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」が表示。申込ボタン4か所はコメントアウト、申込先 online.tifana.net は 503（申込フォームの GET のみ・送信なし）→ 注記 327 ファイルは不変
- ⚠️ **ティファナの HTML はコメントアウトを含めて読むこと**。タグ除去だけだと `<!-- -->` 内の文言が本文に混ざる。11/4 時点でトップの「リニューアルのため一時停止」はコメント内＝非表示（/shipping/ は表示）。「マイページ不具合で宅配申込不可」は 11/2 の保存 HTML でもコメント内＝10/29・11/3 の記録の「＋マイページ不具合」は誤読。再開の判定は /shipping/ の表示と online.tifana.net の応答で見る
- クロサワ ミーナ天神店 公式 11/4（/sh_fuk/）: 「修理受付一時停止のお知らせ」継続（再開時期は未定）・リペア工房併設/リペアマン常駐の説明も掲載・買取/下取・ギターベース専門店・天神駅徒歩3分・11:00〜20:00 は本文と一致。コツ3「リペア工房を併設するクロサワ楽器」に修理受付停止を追記（同ページの他2か所は 10/27 時点の記載で一致）
- 中古楽器堂: 福岡博多店 公式 11/4＝住所・予約制・出張時間・店頭振込・電話とも本文と一致。サイトからのリンク3本（shinjuku/ikebukuro/dogenzaka）は 200・リダイレクトなし。sites.md の「旧URL」が指す URL は記録に見当たらず特定できない
- 点検 C3 /author/: 原文は「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針…」「掲載していないもの：執筆者・監修者の個人名…」＝否定文・運営説明。Person 構造化データ 0。誤検知（未変更）
- 本文が変わったのは fukuoka 1本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340 前後一致。precheck 全項目OK。Indexing 未送信

### 2026-11-04 12:00 成長ルーチン：新宿の誤記2件のみ訂正／指示の3本は 10/26 の本文変更があるため追加は見送り
- ルール「10/25 以降に内容の変更があるURLは本文も触らず報告だけ（誤記訂正は可）」により、shibuya・shinjuku・martin の冒頭への追加は見送り。3本とも acdf22c7（10/26 ティファナ宅配停止の注記＝本文変更）あり。ce410967（11/1 月次鮮度）は日付のみ。title も 11/1 に変更があるため不変
- 公式 11/4 で訂正（shinjuku のみ）: 島村楽器 新宿PePe店＝買取代金は銀行振込のみ・現金なし・10万円以上は振込1週間ほど（/shop/shinjuku/used/）→ 店舗欄と「持ち込み＝その場で現金化」の行に明記。クロサワ楽器 日本総本店＝「11:00〜20:00年中無休」→ 平日・土 11〜20時、日・祝 11〜19時（/sh_ohkubo/。年中無休の記載は確認できず削除）、買取方式に出張を追加（/kaikuro/）
- 公式 11/4 で一致: イシバシ渋谷（12〜20時・予約なし可）・イシバシ新宿・中古楽器堂 渋谷（店頭は要予約）・中古楽器堂 新宿（店頭 11:00〜18:30・電話24時間）・イケシブリユース住所・ハードオフ新宿マルイメン。渋谷は誤記なし＝未変更
- 🔍 未確認のまま: イシバシ新宿「1981年開業」「1階に買取カウンター」、ハードオフ「首都圏出張買取センターが23区対応」、クロサワ G-CLUB 渋谷の住所・買取対象（/sh_gcshibuya/ の本文が短く取れず）、セカンドストリート（公式 403）、クロサワ「メール回答」
- 🔍 楽器の買取屋さんの都内実店舗が shibuya「上野・池袋・板橋」／shinjuku「上野・池袋」で不一致（店舗数の判断待ちと一緒に）
- 10日経過後（11/5 以降）の候補: 新宿・渋谷の冒頭に持ち込み早見表、martin の冒頭に当サイト週次中央値（D-28 ¥221,100 n=91・D-45 ¥746,735 n=23・000-28 ¥280,250 n=46、いずれも 11/2 の中古実勢＝買取価格ではない）へのリンクと店別の掲示買取価格（要確認）
- felmat fmcl 2910・fmimp 3340・fmimg 88・562ページ 前後一致。本文が変わったのは shinjuku 1本のみ。precheck 全項目OK。Indexing 未送信（16時）

### 2026-11-05 朝ルーチン：vs-kojin-baibai の★削除（点検 C6）／ティファナ宅配は停止継続／roland・denshi-piano は対応済みを確認（src 810c5976 / deploy 36e90b70c）
- 点検 C6: gakki-kaitori-vs-kojin-baibai の比較表「手間」行「★（少ない）／★★★（多い）」は出典も評価基準もなし → 「少ない／多い」。generate-phase3-faq.py も同じ表記に。本文が変わったのは1本のみ（全 HTML 可視テキスト比較）。JSON-LD 変更なし。fmcl 2910・fmimp 3340・fmimg 88 前後一致。precheck 全項目OK。sitemap lastmod は当該ページ＋TOP/一覧（生成器の仕様で最新記事の日付に追従）
- 🔍 未変更: 同じ根拠なしの★表が hikkoshi-gakki-shobun 5行・kabi-gakki-kaitori 5行・gakki-shobun-houhou 10行（計3ページ20行。generate-phase1-situations.py・generate-phase3-faq.py にも同じ値）
- ティファナ 11/5: /shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」が表示。トップの同文はコメント内。online.tifana.net は 503（GET のみ）→ 注記 327 ファイルは不変
- roland-kaitori: FAQ（表示＋JSON-LD）・表とも LX706/LX708 は「販売完了」明記済み。Roland 公式 11/5 も lx706・lx708 に「販売完了」→ 変更なし。denshi-piano: JSON-LD・表示とも「KAWAI CAシリーズで5万〜18万円」、ソースに「CNシリーズで」0件・本番も CA のみ → 変更なし

### 2026-11-05 12:00 成長ルーチン：渋谷・新宿の冒頭に持ち込み早見表／martin の冒頭に2社の掲示買取価格＋相場の食い違いを訂正
- 公式 11/5 で確認して早見表（店名・所在地・駅徒歩・受付時間・買取品目・予約/支払い）: 渋谷＝イシバシ渋谷（12〜20時・予約なし可）／クロサワ G-CLUB（道玄坂2-29-17・ハチ公口徒歩5分・平日土11〜20時/日祝11〜19時）／イケシブリユース（西口徒歩3分・11〜20時・元日除き無休）／中古楽器堂 渋谷（完全予約制）。新宿＝イシバシ新宿／中古楽器堂 新宿本店（店頭11:00〜18:30・FAQ で事前予約必要）／島村 PePe（振込のみ・11/4 と一致）／クロサワ日本総本店（11/4 と一致）／ハードオフ新宿マルイメン（11〜20時・無休）。セカスト（公式未確認）は表に入れず
- martin: 島村楽器「買取価格検索」（brand=112）とイシバシ楽器「買取価格検索」（reuse.ishibashi.co.jp・JS 描画のためヘッドレス Chrome で確認）の掲示額を表に。D-28 Standard 島村 264,000/214,000/148,000・イシバシ 215,000/195,000/170,000、HD-28 Standard 301,000/244,000/169,000・200,000/180,000/160,000、000-28 Standard 301,000/244,000/169,000・260,000/235,000/210,000、D-45 Standard 813,000/661,000/457,000・700,000/620,000/540,000
- 訂正（martin のみ）: 掲示額と食い違っていた相場表 D-28「10万〜25万」→「8万〜26万（現行Standard 15万〜26万）」（下限は島村の旧 D-28 C ランク 84,000）、D-45「25万〜60万」→「46万〜81万」、000-28「10万〜22万」→「17万〜30万」、FAQ の D-28・D-45（表示＋JSON-LD）
- 🔍 未変更: martin-d28-kaitori（現行Standard 10万〜20万）等の型番ページと shibuya/shinjuku の相場表 D-28「10万〜25万」は掲示額と未整合／ハードオフ新宿マルイメン店舗ページが「出張買取 実施なし」と「出張買取を行っております」の両方を記載＝shinjuku の「首都圏出張買取センターが23区対応」は未解決／クロサワ日本総本店「新大久保駅徒歩1分」は今日の公式で確認できず（早見表は「新大久保エリア」）
- WebSearch は米国経由で日本の SERP 取れず。title 不変（11/1 に変更済み）。description は3本とも変更。本文が変わったのは3本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340・fmimg 88 前後一致。precheck 全項目OK。Indexing 未送信（16時）

### 2026-11-06 朝ルーチン：鮮度アラート 11/12件は誤検知（ティファナ注記の日付に反応）／ティファナ宅配は停止継続で確認日を 11/6 に更新
- 週次データは正常: com.gakki.weekly-yahoo-update は 11/2 04:00 開始→04:05 完了（終了コード 0）、yahoo-medians-gakki.json は 62 件すべて fetched_at 2026-11-02。次回は 11/9。
- 原因: daily-site-check の DATE_RE が「2026年10月26日時点で一時停止中」を取得日扱いした。11/6 に 11 日経過で初めて閾値 10 日を超えた。更新前の本番を同じ判定にかけると sitemap 453 本中 344 本が該当（日付なし 43 本）。この 344 本に週次の取得日はない。
- ティファナ 11/6: /shipping/ の表示に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」。online.tifana.net は 503（GET のみ）。申込リンク online.tifana.net は /shipping/ の表示部分に 0 件（17 件すべてコメント内）。再開時期の記載なし。トップの同文はコメント内。→ 注記の日付を 10/26 → 11/6 に更新（330 ファイル・1,095 か所。うち JSON-LD の \\u 表記 232 か所）。fix-tifana-shipping-pause-202610.py の CHECKED も更新し、生成器も同じ日付になる。
- 🚨 注記の日付を更新すると、週次の取得日を持つページも最新日付が注記の日付になる（max を取るため）。点検が直るまで、週次停止はこの点検では検知しにくい。週次の監視はログと git log で見る。注記の日付は 11/17 に再び閾値を超える。
- クロサワ ミーナ天神店 11/6（/sh_fuk/）: 修理の新規受付の一時停止は継続（再開時期は未定）。fukuoka の記載は変更なし。
- 点検 C3 /author/: 11/3・11/4 と同じ否定文の誤検知（未変更）。


### 2026-11-06 12:00 成長ルーチン：RX-2 の掲示買取価格と相場訂正／川口・三鷹・多摩の持ち込み早見表（多摩は noindex 解除）／fender の冒頭に2社の掲示買取価格
- kawai-rx2: title・description・h1・冒頭を掲示買取価格の答えに。ピアノワン参考表 RX-2 ¥500,000〜650,000（表は 2026/7/7 更新、11/6 確認）、未来ピアノガーデン実績 RX2 2006年製 ¥670,000。カワイ発表資料で奥行き 178cm、カワイ公式 FAQ（古い・故障は査定額なし・有料廃棄の可能性）。島村の買取価格検索にピアノの項目なし。SCHECTER RX-2-24-CTM（島村 A229,000／B177,000／C106,000）は別の楽器と明記
- 訂正（rx2 のみ）: 出典のない「10万〜35万円」（本文・FAQ 表示＋JSON-LD）を削除し掲示額に置換／ティファナ「店頭・宅配に対応」→ 宅配は 11/6 時点で一時停止＋持ち込みの注意／「3社とも出張・送料無料」→ 査定料・キャンセル料無料、搬出費用は申込時に確認
- kawaguchi: 冒頭に早見表（島村かわぐちキャスティ・ティファナ川口・島村イオンモール川口前川・ハードオフ川口上青木）。ピアノは出張の案内。title 不変（11/1 変更）。ティファナ前川店は買取受付「対応不可」、ハードオフ上青木の出張対象はオーディオ・テレビのみ（楽器なし）、草加西は電車来店が厳しいと公式
- mitaka: 市内で確認できたのはハードオフ三鷹深大寺のみ＋最寄り島村吉祥寺パルコ。ティファナ吉祥寺・西荻窪は店舗ページの買取品目に楽器なし。title 変更
- tama-tokyo: 島村京王聖蹟桜ヶ丘（駅直結）・ハードオフ多摩和田・島村フレンテ南大沢。多摩センター周辺は公式で確認できず。title 変更。**中身を足したので noindex（9/2）を解除し sitemap に復帰**（sitemap 453→454）。GSC に表示は出ていた（18@8.0）
- fender: 冒頭に島村・イシバシの掲示買取価格（AmPro II Strat／AV II 1957／MIJ Traditional 50s／Player Tele／Player Jazz Bass。公式 11/6）。既存の相場表と矛盾なし＝本文の相場は未変更。title 不変。島村の AmPro II Strat は通常品の行がなく Anniversary(2CS) の値と注記
- 🔍 未変更: piano-kaitori の「KAWAI RXシリーズ 15万〜50万円」は今回の掲示額（50万〜65万）と未整合。kawai-kaitori・kawai-piano-kaitori・grand-piano-kaitori は未照合。イシバシ検索の「Fender Player Stratocaster」はヘッドレスで描画できない回があり表に入れず
- WebSearch は米国経由で日本の SERP 順位は取れず。RX-2 はピアノワン・未来ピアノガーデン・pianosouba 等が価格を掲示。本文が変わったのは5本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340・fmimg 88 前後一致。precheck 全項目OK。Indexing 未送信（16時）


### 2026-11-07 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/7 に更新／ミーナ天神は修理受付停止継続／ウリエル「市内全域」を公式の記載に訂正
- ティファナ 11/7: /shipping/ の表示に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」。online.tifana.net は 503（GET のみ）。表示部分に申込リンクなし（残る online.tifana.net は JS の svg 取得のみ）。再開時期の記載なし。→ 注記の日付を 11/6 → 11/7（331 ファイル・1,096 か所。うち JSON-LD の \\u 表記 232 か所）。店舗の確認日など 11/6 のティファナ以外の日付は不変。
- クロサワ ミーナ天神店 11/7（/sh_fuk/）: 修理の新規受付の一時停止は継続（再開時期は未定）。リペア工房併設の説明も掲載＝fukuoka の3か所は一致のため不変。リペア工房の記載は他ページになし。
- ウリエル: /visit/ は「買取対応エリア ※一部対応できない市町村がございます」で神奈川県・京都府。「横浜市内全域」「京都市内全域」「18区すべて」と区名の列挙を公式の記載に（yokohama 7か所・guitar-kaitori-yokohama 4か所・kyoto 3か所。gen-guitar-city.py も同じ）。title は不変。
- 🔍 未確認のまま: セカンドストリート（www.2ndstreet.jp は robots.txt を含め 403）。未変更: 東京・埼玉テンプレ55本の「宅配買取は一時停止中（公式のお知らせ・2026年10月22日確認）」は日付が古いまま。
- 点検 C3 /author/: 「個人の執筆者や経歴ではなく」「監修者の個人名…掲載していないもの」の否定文で誤検知（未変更）。


### 2026-11-07 12:00 成長ルーチン：conn・bass の掲示買取価格、藤枝・磯子・千種の持ち込み早見表（kawai-kaitori・gakki-kaitori-sagi は 10/29〜30 の変更ありで未変更）
- conn: 冒頭にイシバシ楽器「買取価格検索」の掲示額（CAS280・CTS280・CSS280R・CBS280・88H・88HR・8D・8DS・1B）＋楽器の買取屋さんの相場表（8D ¥167,000・8DS ¥148,000・89HY ¥135,000）と事例（アルトサックス ¥63,000・2025/6/20）。島村の検索にコーンの管楽器なし。6M・10M はイシバシの検索が読み込み完了せず（「CONN 6M」「C.G.CONN 10M」各4回）、C.G.CONN は 1〜2 ページ 40 行まで確認で行なし＝掲示を確認できず。「10万〜40万円以上」は裏付けなしと本文に明記（値は未変更）
- 訂正（conn のみ）: 「いずれも査定料・送料・キャンセル料が無料」「掲載3社はすべて無料」（FAQ 表示＋JSON-LD）→ 査定は無料・条件は業者で異なる（sagi 10/29 の照合に合わせた）。ティファナ「店頭・宅配に対応」→ 店舗は東京・埼玉のみ・宅配は 11/7 時点で一時停止（/shipping/ 11/7 確認）。このページは 10/26 の一括注記から漏れていた
- bass: 冒頭にアコベの掲示額（島村・イシバシ。Kingman Bass SCE／V2、Taylor GS Mini-e Bass、AEB10E、AEGB24E）。相場表を掲示額に合わせ訂正: Taylor 3万〜6万→1.4万〜6.5万、Kingman 2万〜5万→1.2万〜4.4万、Ibanez 1万〜3万→0.7万〜3万。title 不変（11/1 変更）。イシバシの AEGB24E は読み込めず「確認できず」
- fujieda: ハードオフ藤枝店＋島村静岡パルコ店。すみやグッディ藤枝店・買取おりづる藤枝駅前店は公式を確認できず表に入れない旨を明記（本文の 7/23 の記述は未変更・description からは外した）。ハードオフの出張はカテゴリに楽器があるが取扱品目は大型テレビ・オーディオ＝電話確認と記載
- isogo: 磯子区内は確認できず（ハードオフ一覧に磯子・港南・南・中区なし）。ハードオフ横浜金沢富岡店（出張なし）・イシバシ横浜店・島村横浜ビブレ店。chikusa: ハードオフ名古屋覚王山店（区内）・イシバシ名古屋栄店・島村名古屋パルコ店。title はいずれも不変
- 🔍 未変更: kawai-kaitori（574ca9ef 10/30）・gakki-kaitori-sagi（822604fe 10/29）はルールにより見送り。楽器の買取屋さんのトップに偽サイトの注意喚起は見当たらず（WebFetch 11/7・サイト全体は未確認）。bass の Tacoma Thunderchief 5万〜12万と conn FAQ「プリウォーや Chu Berry 期は高額」は掲示で裏付けられず
- WebSearch は米国経由で日本の SERP 順位は取れず。本文が変わったのは5本のみ（全 HTML 可視テキスト比較）。felmat fmcl 2910・fmimp 3340・fmimg 88 前後一致。precheck 全項目OK。sitemap lastmod は conn のみ変化（他4本は 11/7 の注記コミットで既に当日）

### 2026-11-08 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/8 に更新／ミーナ天神は修理受付停止継続（src 8bfcd76a / deploy fac012afe）
- ティファナ 11/8: /shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」。online.tifana.net は 503（GET のみ）。表示部分の online.tifana.net は JS の svg 取得のみ。再開時期の記載なし。トップの表示に一時停止の文言なし（11/4 以降と同じ）。→ 注記の日付を 11/7 → 11/8（332 ファイル・1,097 か所。うち JSON-LD の \u 表記 232 か所）。置換は「確認・再開時期の記載なし」「時点は/時点で一時停止中」「時点で公式サイトのお知らせにより一時停止中」の4型のみ。ウリエル等 11/7 の他の確認日は不変。fix-tifana-shipping-pause-202610.py の CHECKED も 11/8
- クロサワ ミーナ天神店 11/8（/sh_fuk/）: 「修理受付一時停止のお知らせ」継続（受付再開の時期は決まり次第案内）。リペア工房併設の説明も掲載＝fukuoka の3か所は不変
- 点検 C3 /author/: 本番原文「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針と…手順を公開」「掲載していないもの：執筆者・監修者の個人名、肩書、経歴」＝否定文・運営説明。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・fmimg 88（574 html）前後一致。precheck 全項目OK。本番で 6 ページ new>0・旧日付 0。Indexing 未送信（日付のみの変更）

### 2026-11-08 12:00 成長ルーチン：sagi の冒頭に訪問購入のルール（消費者庁）＋偽サイトの確かめ方／岡崎・佐賀・札幌の冒頭に持ち込み早見表（src be6b34e4 / deploy f4076e693）
- sagi（「ピアノ買取 詐欺」26@15.8・「楽器の買取屋さん 偽サイト」16@8.7）: 冒頭 #answer に表。消費者庁 特定商取引法ガイド「訪問購入」（/what/doortodoorpurchases/・11/8）＝書面受領から8日以内・書面又は電磁的記録でクーリング・オフ／期間内は引渡し拒絶可／不招請勧誘の禁止（査定依頼だけで査定を超えた勧誘は抵触）／再勧誘の禁止。政令34条の具体例 PDF（自動車・携行困難な家電・家具・書籍・有価証券・CD等）に楽器なし。国民生活センター 2023/9/27＝訪問購入相談 2022年度 7,722件
- 偽サイト: 楽器の買取屋さん公式の新着情報に注意喚起なし（11/8）＝「注意喚起は見当たらない」と書き、公式ドメイン gakkikaitori.co.jp（gakkikaitori.jp は 301 で同じ公式へ）・フッターの古物許可番号・UNI SOUND株式会社の確認を案内。偽サイトの存在は書いていない
- 訂正（sagi）: クーリング・オフの通知「書面で」→「書面または電磁的記録（電子メール等）」（本文・FAQ 表示・JSON-LD の3か所）／FAQ「本記事で紹介している3社はすべて安心して利用できます」（表示＋JSON-LD）→ 条件を公式で確認／まとめ ティファナ「宅配/店頭」に店舗は東京都・埼玉県のみ（tifana.net/shop/ 11/8）。title 不変・description 変更
- 早見表（公式 11/8・調査サブエージェント3体）: okazaki＝ハードオフ岡崎六名（六名駅北へ徒歩3分）・岡崎上里（大門駅徒歩20分・楽器買取強化中）・島村イオンモール岡崎（振込のみ・査定13〜18時がスムーズ）。chikaku の島村「ギター・ベースの下取り／買取」→ 管楽器等も・振込のみ。saga＝ハードオフイオン佐賀・島村イオンモール佐賀大和（ピアノは店頭不可）・小川楽器佐賀店（ピアノ買取の問い合わせ受付・佐賀駅北口徒歩3分）＋島村の電子ピアノ出張は佐賀県対象（2026/5/14 追加・製造8年以上不可）。sapporo＝島村 パルコ・ステラプレイス・クラシック、ハードオフ南郷20丁目・伏古。楽器の買取屋さん・イシバシ・クロサワは札幌に店舗なし、玉光堂は楽器を買取品目にしていない
- 🔍 未変更: sapporo の #local-shops（ミツノ楽器「創業50年超」・中古楽器堂 札幌店・札幌TOPKING・JINGLE・リコレクションズ）は今日照合していない（中古楽器堂の札幌店は要確認）。ハードオフ各店の店舗ページは出張買取が「実施なし」と「実施」の両方を記載。sagi パターン2「返送料が5,000〜10,000円」は出典なし。nagoya は確認のみ＝冒頭は3社比較表（「どこがいい」への一文の答えはない）、表のティファナ「名古屋対応＝宅配買取のみ」は宅配一時停止中（直下の注記で説明）
- felmat fmcl 2910・fmimp 3340・fmimg 88（574 html）前後一致・4本ページ別も一致。本文が変わったのは4本のみ（全 HTML 可視テキスト比較）。precheck 全項目OK。sitemap lastmod は sagi のみ変化（他3本は朝の注記コミットで既に当日）。本番 12:13 反映（新表記あり・旧表記0）。Indexing 未送信

### 2026-11-09 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/9 に更新／ミーナ天神は修理受付停止継続（src c20ab0f9 / deploy 0e22dd7bf）
- ティファナ 11/9: /shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止」。online.tifana.net は 503（GET のみ）。表示部分の online.tifana.net は JS の svg 取得のみ（他はメールアドレス tifana-online@tifana.net）。再開時期の記載なし。トップの表示に一時停止・再開の文言なし。→ 注記の日付を 11/8 → 11/9（332 ファイル・1,097 か所。うち JSON-LD の \u 表記 232 か所）。置換は 11/8 と同じ4型のみ。fix-tifana-shipping-pause-202610.py の CHECKED も 11/9
- ⚠️→✅ 04:00 の weekly-yahoo-update はビルドで失敗（next/font の Noto Sans JP が module-not-found＝フォント本体を取れず）。未コミット67本（data/yahoo-medians・price-history 62本・souba-ranking/index・public/sitemap.xml・widget.js）は mtime 04:00〜04:04・差分は fetched_at/date 11-02→11-09 と 11/9 の追記のみ＝週次の出力と確認。ヤフオクは再取得せず、そのデータで再ビルド→precheck OK→deploy c060ded49・src f5011186（09:35 push・本番 09:54 反映。/souba-ranking/ 最終更新 2026-11-09・widget.js 2026-11-09更新）。原因：layout.tsx/next.config/package に 11/2 以降変更なし、10/12〜11/2 の週次は 04:05 に成功、09:2x と 09:3x の再ビルドはキャッシュなしでフォント取得成功＝設定ではなく 04:04 時点のネットワーク一時障害と判断（ログはビルドの tail -5 しか残らず、エラーコードは取れていない）
- クロサワ ミーナ天神店 11/9（/sh_fuk/）: 「修理受付一時停止のお知らせ」継続＝fukuoka の3か所は不変。セカンドストリート（www.2ndstreet.jp）は 11/9 も 403
- 点検 C3 /author/: 11/8 と同じ否定文・運営説明（「掲載していないもの：執筆者・監修者の個人名、肩書、経歴」）。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・fmimg 88 前後一致。precheck 全項目OK。本番 09:33 反映（5ページ new>0・旧日付 0）。Indexing 未送信（日付のみ）

### 2026-11-09 12:00 成長ルーチン：kawai・ibanez の冒頭に型番別の掲示買取価格＋相場訂正／名古屋市中村区の冒頭に持ち込み早見表（src 34cd3703・a0042a16 / deploy 7ffa30856）
- kawai-kaitori（「カワイ楽器 買取」22@11.4c4）: 冒頭 #kakaku にピアノワン「カワイピアノ買取価格参考表」（2026/7/7 更新・11/9 確認）と未来ピアノガーデンの買取実績の型番別表（SK-2・RX-2/3・GL10・CA-40・K-700/400・K-7・K-3・K-70・US-7X・US-95・BS20・K48/K20 有料引取）＋持ち込み/出張（ピアノは出張・当日現金/高額は振込・減額時無料キャンセル、島村 アコピ出張は全国で1週間後振込、電子ピアノ出張は一部地域・製造8年以上不可、イシバシ店頭はアコピ不可）。CA-40 はグランドの旧型番で電子ピアノの CA とは別と明記。電子ピアノの型番別掲示は見つからず（島村の検索に該当なし）と明記
- 訂正（kawai）: 相場表 SK 50万〜200万→180万〜230万（SK-2）、GX 20万〜80万→GX2 実績95万、GL 10万〜40万→GL10 実績72万、GM 5万〜25万→1万〜35万、K 5万〜30万→3万〜65万、BL 1万〜8万→BL71 実績1万、US 2万〜10万→2,000円〜20万、BS 1万〜5万→2,000円〜1万。FAQ（表示＋JSON-LD）のアップライト相場も掲示・実績に。ピアノワンの参考表は古い型番の一部がマイナス付きの金額で掲載（意味の説明は参考表になし＝解釈は書いていない）
- ibanez-kaitori（「アイバニーズ 買取」8@12.6・「ibanez 買取」10@19.3）: 冒頭に島村楽器「買取価格検索」の掲示 17 型番（A/B/C・11/9）。`search.html?cat=4&model=<型番>&num=100` で curl 可（ベースは cat=5）。島村・イシバシの店頭の支払い条件。訂正: J.Custom 8万〜20万→4万〜52万（JCRG 系 C ¥43,000〜A ¥519,000）、Prestige 4万〜12万→4万〜18万、AZ 5万〜12万→5万〜18万、SR Prestige 3万〜10万→3万〜12万、BTB 2万〜8万→1万〜11万、GSR 3,000〜1万→9,000〜2万、FAQ（表示＋JSON-LD）Prestige/J.Custom/JEM（「JEM7V 15万円以上」→掲示 A ¥104,000）/ベース。社名「名古屋の星野楽器製作所」→ 星野楽器（HOSHINO GAKKI・公式トップの表記）。イシバシの掲示は未確認（ヘッドレス未使用）
- nagoya-nakamura（「楽器 買取 名古屋」10@13.9c2）: 冒頭 #mochikomi に早見表＝島村 名古屋則武新町（西区・JR名古屋駅徒歩12分・振込のみ）／イシバシ名古屋栄（予約なし可・現金or振込・50万以上振込）／島村 名古屋パルコ（矢場町直結・振込のみ・生ドラムセットも店頭可）／ロッキン名古屋栄（矢場町徒歩2分・水曜定休・ギター/ベース専門）。中村区内に楽器の店頭買取は公式で確認できず。ハードオフは中村・西・中川・中区に店なし（調査サブエージェントが公式店舗検索で確認）、セカスト 403
- 🔍 楽器の買取屋さん公式 /kaitori/shop/ は 11/9 に開けた（11/3 は 404）。愛知の店舗は豊川・名古屋守山の2店で**栄店なし**（調査サブエージェント）＝ nagoya-naka 等の「名古屋栄店」記述は店舗数の判断待ちと一緒に要照合（今日は未変更）
- 🔍 fukuoka-gakki-kaitori は 11/4（99f42208 コツ3）に個別の本文変更あり → ルールにより持ち込み早見表は見送り（冒頭は3社比較表で、持ち込み早見表は無い）。11/14 以降の候補
- title は3本とも不変・description 変更。本文が変わったのは3本のみ（全 HTML 可視テキスト＋JSON-LD 比較）。felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338（574 html）前後一致・3本ページ別も一致。precheck 全項目OK。sitemap lastmod は kawai・ibanez のみ変化（nagoya は朝の注記で既に当日）。本番 12:23 反映（新表記あり・旧表記0）。WebSearch は米国経由で日本の SERP 順位は取れず。Indexing 未送信

- 11/9 12:3x（親）nagoya-nakamura 早見表の注記から「ハードオフは中村区・西区・中川区・中区に店舗が見当たりません」を削除（調査サブエージェントの未検証の一文。公式ドメインの検索結果で中区錦2丁目に名古屋栄伏見店あり＝誤り）。src 13bc28fd／deploy 238ff1df0。本番で0件を確認

### 2026-11-10 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/10 に更新／週次スクリプトのログ全文化＋ビルド再試行（src 970cf54d・16889752・e584555e / deploy 3bac376b0）
- ティファナ 11/10: /shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503（GET のみ）。表示部分の online.tifana.net は JS の svg 取得のみ（他はメールアドレス）。再開時期の記載なし。トップの表示に一時停止・再開の文言なし。→ 注記の日付を 11/9 → 11/10（332 ファイル・1,097 か所。うち JSON-LD の \u 表記 232 か所）。置換は 11/8 と同じ4型のみ（日付以外の差分 0 を確認）。11/9 の他の確認日（kawai・ibanez・nagoya-nakamura の掲示・更新日）は不変。fix-tifana-shipping-pause-202610.py の CHECKED も 11/10。sitemap lastmod 231 URL 更新（A/B 判断待ちのため従来どおり）
- weekly-yahoo-update.sh: 各工程の出力を全文 `~/Library/Logs/gakki-weekly/<日時>.log`（ビルドは `<日時>-build-<回>.log`）に残す（SRC 内は git add -A でコミットされるので外に置く・90日で削除）。ビルド失敗時は 180 秒（BUILD_RETRY_WAIT）待って1回だけ再試行、2回目も失敗なら従来どおり ERR trap で通知して終了。完了通知に再試行の有無と全文ログのパス。注意：safe_rm_rf のループ変数 attempt は local でないため、呼び出し側で同名変数を使わない（run_build は try_no）。バックアップ ~/projects/weekly-yahoo-update.sh.bak-20261110-gakki。検証は bash -n と npx をスタブにした再試行の3通り（成功／1回失敗→成功／2回失敗→trap exit 1）のみ。ヤフオクは叩いていない
- 点検 C3 /author/: 11/8・11/9 と同じ否定文・運営説明（「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針と…手順を公開」「掲載していないもの：執筆者・監修者の個人名、肩書、経歴、顔写真」）。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338（574 html）前後一致。precheck 全項目OK。本番 09:2x 反映（/・akashi・nagoya・kawai・tokyo・fukuoka で新日付あり・旧4型 0）。Indexing 未送信（日付のみ）

### 2026-11-10 12:00 成長ルーチン：名古屋・瑞穂区・北区の冒頭に持ち込み早見表／osusume に選び方5項目の表／ihin に売る前の確認表（src 9acd32df / deploy a0759b9e6）
- nagoya（「楽器 買取 どこがいい」11@8.9・「楽器の買取屋さん」10@10.4）: 冒頭 #mochikomi に6店＝イシバシ名古屋栄（11-20時・予約なし可・その場で現金or振込・50万以上振込）／クロサワ名古屋（伏見4分・月〜土11-20/日祝11-19・持ち込み/宅配/出張）／ロッキン栄（矢場町2分・水曜定休）／島村 パルコ（矢場町直結・10-20・スムーズ13-19）・名古屋ギター&リペア（中区千代田・鶴舞駅7分・木曜定休・11-19:30）・則武新町（10-21）。島村は全店「銀行振込のみ・現金なし・10万以上は1週間ほど」。訂正: 本文「イシバシ…店頭買取は即日現金払い」→現金または振込（50万以上振込）、FAQ（表示＋JSON-LD）「大須・栄の楽器店やリサイクルショップは即日現金化できる」→店による（島村は振込のみ）
- mizuho（「楽器買取 瑞穂区」12@14.3）・kita（8@14.2）: 冒頭 #mochikomi に4店。楽器チェーン4社（島村・イシバシ・クロサワ・ロッキン）の公式店舗一覧に瑞穂区・北区の店舗なし（島村 /shop/ の東海一覧・イシバシ全店一覧・クロサワ トップの店舗一覧（バイオリン名古屋店も中区栄2）・ロッキン店舗一覧で確認）。リサイクルショップは未確認と明記。ハードオフは /shop/list/?a=23&t1=on で名古屋市内は緑・天白・千種・守山・名東のみ出るが、11/9 に中区の名古屋栄伏見店が別にあったため一覧が網羅的か不明＝ハードオフの有無は書いていない
- osusume（「楽器 買取 業者 選び方」13@15.8）: 冒頭の目的別リスト直下に #checklist（専門査定・相見積もり・売り方と店頭の支払い方法・手数料・訪問購入のクーリング・オフ8日/引渡し拒絶/不招請勧誘＝消費者庁 11/10）。順位・★なし
- ihin（「遺品整理 楽器」9@10.2）: 冒頭 #checklist（相続人複数は共有＝民法898条／相続財産の処分は単純承認＝921条1号／熟慮期間3か月＝915条／訪問購入8日）。e-Gov 法令API で条文を 11/10 確認
- title は5本とも不変・description 変更。可視テキスト＋JSON-LD が変わったのは5本のみ。felmat fmcl 2910・fmimp 3340・t.felmat 6338 前後一致（ページ別も一致）。precheck 全項目OK。sitemap lastmod は osusume・ihin のみ変化（名古屋3本は朝の注記で既に当日）。.txt 4550 本削除。本番 12:17 反映（新表記あり・旧表記0）。WebSearch は米国経由で日本の SERP 順位は取れず（ウリドキ・オークファン等は店舗列挙・相見積もり・手数料の解説型）。Indexing 未送信
- 🔍 未変更: mizuho/kita の FAQ「地元の楽器店も数店あります」「店頭買取であれば当日中の現金化が可能」は根拠未確認（島村は振込のみ）。ihin の「数十万円の価値がある楽器が数千円で引き取られてしまうケースも実際に起きています」「その場で現金を受け取れます」は出典なし。osusume の目的別「今日すぐ現金化→店頭買取（ティファナ）」はティファナ注記 A/B 判断待ちのため未変更。コメ兵名古屋本店ギターフロアの公式店舗ページは今日見つからず（本文の営業時間 10:30〜19:00 は未照合）

### 2026-11-11 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/11 に更新／名古屋コメ兵・札幌の地元店（中古楽器堂・TOPKING・ミツノ）を公式照合＝食い違いなし（src 82345120・164a26ef / deploy 52c225328）
- ティファナ 11/11: /shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503（GET のみ）。表示部分の online.tifana.net 0 件。再開時期の記載なし。→ 注記の日付を 11/10 → 11/11（332 ファイル・1,097 か所。うち JSON-LD の \u 表記 232 か所）。置換は 11/8 と同じ4型のみ（日付以外の差分 0 を確認）。11/10 の他の確認日（nagoya・mizuho・kita・osusume・ihin）は不変。fix-tifana-shipping-pause-202610.py の CHECKED も 11/11。sitemap lastmod 231 URL 更新（A/B 判断待ちのため従来どおり）
- 照合（変更なし）: nagoya のコメ兵ギターフロア＝営業時間 10:30〜19:00・本館5F・大須3-25-31・USED 毎月200〜300本・大須観音2番/上前津8番 徒歩5分・現金または振込・創業79年（komehyo.jp/kaitori/shop/kc-nagoya-honkan と /include_html/landing/komehyoguitar/ 11/11）＝一致。sapporo: 中古楽器堂 札幌店は実在（gakkidou.co.jp/shop/hokkaido/sapporo/・中央区南八条西9・店頭11:00〜18:30・自社リペアの記載あり）、札幌TOPKING は江別・北広島・千歳も出張対象・大型楽器の買取休止（sapporo-gakki.tt-media.co.jp）、ミツノの出張は mitsuno.co.jp には記載なしだが買取サイト gakki-kaitori.com に「札幌市内・近郊へ出張買取」＝本文どおり
- 🔍 未変更: ミツノ「創業50年超」は公式に創業年の記載なし（第三者に 1966 年創業）。sapporo の FAQ は JSON-LD と表示で文が一部違う（JSON-LD のみ「TOPKING は札幌市外への出張にも対応」「JINGLE…買取に対応」）。中古楽器堂の出張時間は公式ページ内で 9:00 と 9:15 が混在
- 点検 C3 /author/: 11/8〜11/10 と同じ否定文・運営説明（「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針と…手順を公開」「掲載していないもの：執筆者・監修者の個人名、肩書、経歴、顔写真」）。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・t.felmat 6338（out html）前後一致。precheck 全項目OK。本番 09:2x 反映（/・akashi・nagoya・kobe・tokyo・fukuoka で新日付あり・旧4型 0）。Indexing 未送信（日付のみ）

### 2026-11-11 12:00 成長ルーチン：roland の冒頭に電子ピアノ・ステージピアノの掲示買取価格／瑞穂区・北区 FAQ と ihin の出典なし文を訂正（src 30dff86d / deploy d16aaac92）
- roland-kaitori（「ローランド 電子ピアノ 買取」10@12.5）: 冒頭 #kakaku。イシバシ「買取価格検索」（reuse.ishibashi.co.jp・ヘッドレス Chrome。部分一致の「Roland FP」等は読み込み中のまま描画されないことが多く、型番完全指定なら出る）＝FP-30X 3万/2.5万/2万・FP-E50 5.5万/4.8万/4万・FP-90X 7万/6万/5万・RD-88 5.5万/4.6万/3.8万・RD-88EX 7万/6万/5万・RD-2000 9.5万/8.1万/6.7万・RD-2000EX 11.5万/9.8万/8.2万。島村 search.html?model=RD- ＝RD-88 5.2万/4.4万/3.2万・RD-88EX 8万/7万/5.3万・RD-2000 10.5万/9万/7.5万・RD-2000EX 15.5万/13.5万/10.3万（RD-64 2.8万も掲示）。家庭用 HP・LX・GP・RP・FP-10/30/60 は両社の検索で掲示を確認できず（イシバシは描画できなかった型番あり）と明記。条件表＝イシバシ店頭（その場で現金・50万以上振込・アコピ/エレクトーン/オルガン不可）、イシバシ出張（預かり査定・振込・対応エリアのみ）、島村 電子ピアノ出張（対象エリア・製造8年以上不可・指定業者引き上げ・1週間ほどで振込）。相場表訂正: FP 1万〜5万→2万〜7万、RD 3万〜10万→3万〜15.5万。description 変更・title 不変
- 瑞穂区・北区: FAQ「地元の楽器店も数店」→チェーン4社の公式一覧に区内店舗なし（11/10）・個人店/リサイクルは未確認、「当日中の現金化が可能」→イシバシ栄は現金（50万以上振込）・島村は振込のみ（/kaitori/tentou/・/used/flow/shop/ 11/11）。表示＋JSON-LD。h3「持ち込み即現金化」→「持ち込み」、節1「地域密着型の小規模楽器店もありますが…」を公式一覧の事実に。FAQ 後半「出張買取にも最短即日」は 323 本テンプレの判断待ちのため残した
- ihin: 「数十万円の価値がある楽器が数千円で引き取られてしまうケースも実際に起きています」→おそれの表現、流れ4「その場で現金」→ウリエル出張は現金（/visit/ FAQ 11/11）・島村は振込のみ
- 🔍 未変更: recorder-kaitori は島村・イシバシの検索にリコーダーの掲示なし（Moeck・Mollenhauer＝ファゴットのみ・YRA 該当なし）＝公式値がなく冒頭の答えは足さず。同ページの「いずれも査定料・送料・キャンセル料が無料」「ティファナ…店頭・宅配に対応」はティファナ注記 A/B 判断待ちと一緒に要訂正。roland FAQ「ウリエルの出張なら大型の電子ピアノも…」はウリエル公式の品目一覧に電子ピアノの記載なし（未訂正）
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338 前後一致（ページ別も一致）。precheck 全項目OK。可視テキスト＋JSON-LD が変わったのは4本のみ。sitemap lastmod は roland・ihin のみ変化。本番 12:1x 反映（新表記あり・旧表記0）。WebSearch は米国経由で日本の SERP は取れず（高く売れるドットコムのキーワード頁のみ）。Indexing 未送信

### 2026-11-12 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/12 に更新／週次スクリプトの全文ログ＋再試行は 11/10 実装済みを再確認（src 05b37a94・474f5586 / deploy 61d0a94df）
- ティファナ 11/12: https://www.tifana.net/shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503（GET のみ）。表示部分の online.tifana.net は JS の svg 取得のみ。トップの表示に一時停止・再開の文言なし。再開時期の記載なし。→ 注記の日付を 11/11 → 11/12（332 ファイル＋生成器 CHECKED・1,098 か所。うち JSON-LD の \u 表記 232 か所）。置換は 11/8 と同じ4型＋\u 型のみ（diff を逆置換して元と一致＝日付以外の差分 0）。11/11 の他の確認日（roland・瑞穂区・北区・ihin 等 12 か所）は不変。sitemap lastmod 231 URL 更新
- ⚠️ tifana.com ではなく **tifana.net**（tifana.com/shipping/ は 404）。シェルの heredoc 内 Python で r'\u…' を書くと \u がデコードされて一致 0 件になった（理由未確認）→ \u 型の置換は chr(92) で組み立てたスクリプトファイルで実行
- weekly-yahoo-update.sh: 全文ログ（~/Library/Logs/gakki-weekly）とビルド再試行は e584555e（11/10）で実装済み。11/12 は bash -n OK、関数とビルド工程だけを抜き出し npx をスタブにした3通り（成功／1回失敗→再試行成功／2回失敗→ERR trap で失敗通知）を再確認＝変更なし。ヤフオク・Discord は叩いていない。LaunchAgent は月曜 4:00（次回 11/16）で、~/Library/Logs/gakki-weekly は初回実行時に作られる（まだ無い）
- 点検 C3 /author/: 11/8〜11/11 と同じ否定文・運営説明。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338 前後一致。precheck 全項目OK。本番 09:34 反映（/・akashi・nagoya・tokyo・chiba・kawasaki で新日付あり・旧4型 0、sitemap 2026-11-12 231）。Indexing 未送信（日付のみ）

### 2026-11-12 12:00 成長ルーチン：fender-precisionbass の冒頭にプレベ9型番の掲示買取価格／相場・FAQ を掲示に合わせ訂正（src f06a5f18・68802c5a / deploy d0e102b1c）
- fender-precisionbass-kaitori（「プレシジョンベース 買取」8@9.1c1）: git log --since=11/3 で変更なし（11/9 は週次の yahoo データのみ）。roland 11/11・fender 11/6 と同じ型で h1 直下（ModelSpotPriceCard の前）に #kakaku。島村「買取価格検索」`search.html?cat=5&model=Precision%20Bass&num=100`（242件・3ページ curl 可）＝Player 4.9万/4万/2.8万・Player II 5.3万/4.3万/2.9万・TraditionalⅡ 60s Rose 6.7万/5.5万/3.8万・MIJ Traditional 2025 '60s 7.9万/6.4万/4.4万・Am Pro II 14万/11.3万/7.9万・Am Ultra II 18.2万/14.8万/10.2万・Am Vintage II 1960 18.9万/15.3万/10.6万・1954 19.8万/16.1万/11.1万・1978 Precision Bass 15.7万/12.8万/8.8万。イシバシ（ヘッドレス Chrome）＝Player (2018-) 5.2万/4.7万/4.1万・Player II (2024-) 5.8万/5.3万/4.7万・Traditional II 60s (2020-) 5万/4.5万/4万・2025 Collection 7.5万/6.8万/6万・Am Pro II (2020-) 12万/11万/10万。Am Ultra II・Am Vintage II は「読み込み中」のまま描画されず＝「確認できず」と明記
- 訂正: 相場本文と FAQ（表示＋JSON-LD）「日本/メキシコ 2万〜6万・USA現行 5万〜12万・ヴィンテージ 15万〜100万以上」→ 掲示どおり 2.8万〜7.9万・7.9万〜19.8万、1950〜60年代のオリジナル個体は掲示なし＝個別査定。FAQ「ヴィンテージのプレベは高いですか？」・「費用」・ティファナ行（注記 A/B 判断待ち）は不変。description 変更（157字）・title 不変・dateModified/更新日 11/12
- 競合: WebSearch は米国経由で日本の SERP は取れず（ウリドキ＝ベース全体の平均・aucfan＝落札価格で、型番別の掲示買取価格は無し）
- 候補2（/tmp/g1112 の last=-）: fragment 付き（martin・shibuya・kobe・yokohama）は本体が 11/3 以降に変更あり、fukuoka（11/14）・tokyo（11/6）・recorder（掲示なし）は対象外＝追加なし
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338 前後一致（ページ別 16→16）。precheck 全項目OK。可視テキスト＋JSON-LD が変わったのは1本のみ。sitemap lastmod は当該ページのみ。Indexing 未送信

### 2026-11-13 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/13 に更新／ミーナ天神は修理受付停止継続（src 2963c66a・667252e2 / deploy f39fceaf2・06b2f2f02）
- ティファナ 11/13: https://www.tifana.net/shipping/ の表示（コメント除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503（GET のみ）。トップの表示に一時停止・再開の文言なし。再開時期の記載なし。→ 注記の日付を 11/12 → 11/13（332 ファイル＋生成器 CHECKED・1,098 か所。うち JSON-LD の \u 表記 232 か所）。置換は 11/8 と同じ4型＋\u 型のみ（日付を正規化した diff が一致＝日付以外の差分 0）。fender-precisionbass の 11/12 掲示日は不変。sitemap lastmod 231 URL 更新
- ⚠️ deploy で `git add -u` を使ったため新しい buildId の `_next/static/<id>/`（manifest 3ファイル）が入らず旧 id の3ファイルだけ削除された → 06b2f2f02 で追加。HTML から buildId manifest への参照は 0 件で表示影響なし。.txt（RSC）は従来どおりコミットしない
- クロサワ ミーナ天神店 11/13（/sh_fuk/）: 「修理受付一時停止のお知らせ」継続（受付再開は決まり次第案内）。リペア工房併設・11:00〜20:00・天神駅徒歩3分も掲載＝fukuoka の3か所は不変
- 点検 C3 /author/: 11/8〜11/12 と同じ否定文・運営説明（「個人の執筆者や経歴ではなく…」「掲載していないもの：執筆者・監修者の個人名、肩書、経歴、顔写真」）。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338（out）前後一致、ソース t.felmat 1140 前後一致。precheck 全項目OK。Indexing 未送信（日付のみ）

### 2026-11-13 12:00 成長ルーチン：横浜・神戸・川崎の冒頭に持ち込み早見表／mixer・sonor の冒頭に島村の掲示買取価格／takaku に高く売る方法の公式根拠（src d0fe3299 / deploy 9ffeeaaea）
- git log --since=11/3: yokohama・kobe・kawasaki は 16e773a8（11/3）以降は日付注記と 099497cf（11/7 ウリエル「全域」訂正＝誤記訂正）のみ。takaku は日付注記のみ、mixer・sonor は変更なし。title は6本とも不変・description 変更
- 早見表 #mochikomi（公式 11/13）: 横浜＝イシバシ横浜（12〜20時・予約なし可・その場で現金/50万以上振込）・クロサワ横浜（/sh_hama/・モアーズ4F・11〜20時・支払い方法は記載なし）・島村横浜ビブレ（振込のみ・スムーズ13〜18時）・楽器の買取屋さん横浜店（10〜19時・まず電話・その場で現金）。神戸＝Qsic 神戸本店（さんプラザ3F・水曜定休。qsic.jp は EUC-JP）・島村三宮オーパ（スムーズ13〜20時）・島村イオンモール神戸北・ハードオフ神戸玉津（p=201165 は玉津店。本文の「灘店は2025/12新規」のリンク先とは別）。川崎＝島村川崎ルフロン・ウリエル川崎（/shops/kawasaki/・JR川崎徒歩約5分）・ハードオフ小田栄・楽器の買取屋さん横浜店
- 訂正: yokohama FAQ「クロサワ…店頭買取なら即日現金化」（表示＋JSON-LD）とまとめ → 店ごとの支払い方法。kawasaki ウリエル川崎「予約不要」→ 公式 /shop/「店頭・持込は事前にお電話にてご予約」「事前のご予約が必須」（/shops/kawasaki/ の「ご予約不要」は催事買取の項）。ハードオフ小田栄「出張は非対応」→ 店舗ページに「実施なし」と「行っております」の両方
- 🔍 楽器の買取屋さん /kaitori/shop/ は 11/13 も 200（横浜店・厚木店〈事前予約制〉ほか掲載）→ KaitoriyasanInfo の店頭行（「表示されない」）を公式の流れ（電話→その場で査定→現金、身分証コピー・住民票の写し）に更新・ASOF 11/13。店舗数の表記は判断待ちのため触っていない
- mixer: 島村 `search.html?model=DJM`・`model=Xone` の DJ ミキサー 17 型番（DJM-V10 A¥242,000 ほか）。本文「Pioneer DJ DJM は2万〜十数万円以上」→ 掲示 ¥4,000（DJM-250 C）〜¥248,000（DJM-V10-LF A）。PA 卓の掲示は未確認
- sonor: 島村の Sonor はスネアのみ（SQ2-1406SD EHI PA A¥89,000・SQ1 系 5万〜5.8万・D515・HLD588・AQ2・SEF11 の 15 型番）。model=SONOR は Fender Sonoran に当たるので型番（SQ1/AQ2/D515/HLD/SEF）で検索すること。セットの掲示なし
- takaku-uru-kotsu: 冒頭 #answer（島村 A/B/C の差の例・持ち込み5%/下取10%UP、クロサワ /kaikuro/ 付属品欠品は減額、イシバシ現金/島村振込）
- 🔍 未変更: sonor の「人気モデル別買取相場」Vintage（HLD590等）15万〜50万は HLD588 スネアの掲示 A¥52,000 と大きく食い違う（HLD590 の掲示なし＝未訂正）・SQ2/SQ1 30万〜80万等のセット相場は未照合。takaku の各コツ見出し「効果: 5〜20%アップ」等は出典なし。mixer FAQ「掲載3社はすべて無料」はティファナ注記 A/B 判断待ちと一緒。kobe 本文のハードオフ「灘店は2025/12新規」は未照合
- WebSearch（米国経由）: uridoki「横浜でおすすめの楽器買取店」は★評価つきの列挙、hikakaku は楽器の買取屋さんの住所欄が別拠点。公式の住所・営業時間・支払い方法を出典つきで1表にしたものは見当たらず
- felmat fmcl 2910・fmimp 3340・fmimg 88・t.felmat 6338 前後一致（ページ別も一致）。precheck 全項目OK。可視テキスト＋JSON-LD が変わったのは6本のみ。sitemap lastmod は mixer・sonor のみ変化（他4本は朝の注記で当日）。deploy は .txt を rsync 対象外にし、新 buildId の _next/static も含めて明示 add。本番 12:13 反映（新表記あり・旧表記0）。Indexing 未送信

### 2026-11-14 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/14 に更新（src 41b645af・63c012a2 / deploy 290388404）
- ティファナ 11/14: https://www.tifana.net/shipping/ の表示（コメント・script 除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503（GET のみ）。トップの表示に一時停止・再開の文言なし。再開時期の記載なし。→ 注記の日付を 11/13 → 11/14（332 ファイル＋生成器 CHECKED・1,098 か所。うち JSON-LD の \u 表記を含む）。置換は 11/8 と同じ4型＋\u 型＋chiba FAQ の「時点で公式サイトのお知らせにより一時停止中」型のみ（日付を正規化した diff が一致＝日付以外の差分 0）。11/13 の他の確認日（yokohama・kobe・kawasaki・mixer・sonor・takaku の掲示日・更新日）は不変。sitemap lastmod 231 URL 更新
- deploy は rsync で `*.txt` を除外し `git add -A -- . ':(exclude)*.txt'`（新 buildId の manifest も含めて1コミット。手元の未追跡 RSC .txt 4,550 本は触らず）
- 点検 C6 kabi-gakki-kaitori「楽器別・カビの影響範囲」★★★★★（極大）等＝根拠なし★表3ページ（hikkoshi・kabi・gakki-shobun-houhou）の既定案どおり 11/15 に A 文言へ置換予定（今日は未変更）
- 点検 C3 /author/: 11/8〜11/13 と同じ否定文・運営説明。Person 0。誤検知（未変更）
- felmat fmcl 2910・fmimp 3340（out）前後一致。precheck 全項目OK。Indexing 未送信（日付のみ）

### 2026-11-14 12:00 成長ルーチン：fukuoka の冒頭に博多・天神の持ち込み早見表／クロサワ ミーナ天神の修理受付は 11/16 再開の告知に更新（src 9c2c53cc / deploy c21c43abf）
- git log --since=11/5: fukuoka はティファナ注記の日付一括のみ（11/4 99f42208 から10日）。title 不変・description 変更（113字）・更新日/dateModified 11/14
- 早見表 #mochikomi（公式 11/14・「楽器 買取 博多」10@9.2）: 島村アミュプラザ博多（博多駅中央街1-1 アミュプラザ7F・中央改札 徒歩2分・10〜20時・持ち込み5%UP・振込のみ／10万以上1週間・電子ピアノ/ピアノ/防音室は出張・ドラムセット一式は筑紫野など指定店のみ）・イシバシ福岡（パルコ8F・天神駅直結・10〜20:30・予約なし可・店頭は即日現金／高額は最短2営業日振込か現金書留＝/ec/sp/kaitori-flow/）・クロサワ ミーナ天神（天神4-3-8 8F・徒歩3分・11〜20時・買取/委託販売・支払い記載なし）・中古楽器堂 福岡博多（美野島2-27-13・平尾 徒歩約7分・出張 毎日9〜20:30・店頭完全予約・振込）・高く売れるドットコム福岡RC（南区清水2-2-18・高宮 徒歩14分・店頭10:30〜18:30・現金または振込）
- 🚨 クロサワ ミーナ天神 /sh_fuk/ 11/14（コメント外の表示）: 「【リペア（修理）受付再開のお知らせ】一時停止しておりましたリペア（修理）の新規受付を11月16日（月）より再開」→ 本文3か所（天神エリア・店舗ガイド・コツ3）の「一時停止中」を「11月16日（月）から再開と公式が案内（11/14 確認）」に。11/16 以降の朝ルーチンで「再開済み」の表記に直す候補
- 載せていない: 楽器王（福岡楽器買取センター）＝公式ページが見つからない（10/27 と同じ）。楽器の買取屋さんは店舗数表記・ティファナ注記 A/B 判断待ちのため触らず
- WebSearch（米国経由）: 「楽器 買取 博多」は島村アミュプラザ博多の公式ページと買取大吉のブログ（2023年）が上位。持ち込み店の住所・時間・支払いを1表にしたものは見当たらず
- felmat fmcl 2910・fmimp 3340・t.felmat 6338（out html）前後一致、ソース t.felmat 1131 前後一致。precheck 全項目OK。deploy は rsync で *.txt 除外、`git add -u`＋新 buildId の _next/static を明示 add。本番 12:22 反映（#mochikomi 1・「11月16日（月）」あり・旧「一時停止中」0・fmcl 18＝deploy と一致）。Indexing 未送信

### 2026-11-14 20:00 kwexp（競合ベンチマーク型の作成・初日）：新規5本（src 55c9359b / deploy 02c7af019）
- queue（11/14 13:09 棚卸し）の上から5本。「高く売れるドットコム 評判」は hold（MediaXAI 回答待ち）で作らない。重複は own-pages・GSC 90日・app/ で確認（「管楽器 買取」は saxophone に1imp のみ・専用ハブなし→作成）
- `/articles/electone-shobun/`（エレクトーン 処分・1040）: 電子オルガンの粗大ごみ手数料を4市の公式で比較（名古屋 2,500円〈9/30更新・ピアノは排出禁止物〉／相模原 2,400円〈重量制限あり〉／京都 2,000円〈R7.4.1告示〉／広島 1,250円）。山野楽器は鍵盤楽器不可・イケベは古い電子楽器/PSE なしは不可の場合あり。買取相場の金額は書いていない
- `/articles/yamano-gakki-kaitori/`（山野楽器 買取・384）: 公式「中古買い取り」＝店頭のみ9店舗・ギター系のみ（管楽器・弦楽器・デジタル・鍵盤は不可と明記）・振込1週〜10日（1万円未満は現金）・古物 第301069602133号
- `/articles/yamaha-piano-seizou-bangou/`（ヤマハピアノ 製造番号・208）: 位置＝ヤマハ取扱説明書 PDF（アップライト屋根内／グランド譜面台の下、製造時期は特約楽器店へ）。年表＝米国ヤマハ「Finding the Age of Your Yamaha Piano」の浜松製 1950〜2021 を転記。⚠️国内の掛川年表 PDF（jp.yamaha.com/files/…/kakegawa_serial_history2025.pdf）は curl 404・WebFetch 403 で取れず＝数字は載せていない（jp.yamaha.com の files/ は全般に取得不可）
- `/articles/kangakki-kaitori/`（管楽器 買取・208・instrument）: yahoo-medians の管楽器8型番（週次で自動更新・insufficient は非表示）＋イケベリユース掲示の通常買取価格4型番を並べた表（「N型番のうちM型番で下回る」は動的計算）＋買う店/買わない店（ウリエル・イケベ＝可／山野＝不可）。以前の 404 だった kangakki-kaitori の URL を実ページ化
- `/articles/ikebe-gakki-kaitori/`（イケベ楽器 買取・208）: 公式「買取方法」＝店頭/宅配/出張（方式で査定額差なし）・預かり代行販売 手数料20%・最長3か月・出張エリア・リユース4店・掲示価格6例（掲示日つき）
- 口コミ・★・人物なし。ASP 計測リンクは本文に足していない（RelatedArticles 内の RecommendedServices のみ＝新規5本×fmcl4/fmimp4、既存ページの felmat はページ別に前後一致）
- 導線: relatedSlugs に追加（electone-kaitori・denshi-piano → 処分／u1・u3・c3・piano → 製造番号／sax・trumpet・flute・clarinet・trombone → 管楽器／guitar・effector・trumpet → 山野・イケベ）。gen-related-groups.py 再実行（⚠️川口が 11/6 に description から県名が消えてピアノ群に入っていた→PREF_FIX に埼玉県を追加。多摩は noindex 解除分が東京都群に入った。electone-kaitori は新設の「鍵盤楽器」群へ）。kangakki 群は2本（警告のみ）
- sitemap 454→459（変更 lastmod は新規5＋relatedSlugs を足した9本）。precheck 全項目OK（575ページ）・trust-audit check_page で新規5本の指摘0。Indexing は親がまとめて送る

### 2026-11-15 朝ルーチン：★表3ページ20行を事実の記述に置換（既定案A）／ティファナ宅配は停止継続で確認日を 11/15 に更新（src 7280d39a・ac760020・97b6c549 / deploy 28320b169）
- ★表（既定案A・MediaXAI 回答なし）: hikkoshi-gakki-shobun（5行）・gakki-shobun-houhou（10行）の「手間」★ → 列名「自分で行う主な作業」＋手順の記述（粗大ごみ＝中央区「粗大ごみの出し方」の申込み→処理券→収集日に排出、不用品回収・廃品回収車＝環境省Q&A の一般廃棄物処理業の許可・委託／無許可業者の高額請求事例、フリマ＝メルカリガイド「商品が売れたら」の梱包・発送・評価。いずれも 11/15 確認）。表の直下に出典注記。kabi-gakki-kaitori（5行）は ★の評価列（極大〜少）を外し、既存の説明列を「カビへの注意点」に統合（新しい事実は足していない）。generate-phase1-situations.py・generate-phase3-faq.py も同値。★ 45個→0（ページ）・生成器 ★ 0。粗大ゴミの★がページ間で ★/★★ と食い違っていた＝基準なしの裏づけ
- 🔍 未変更: kabi の備考「木材への侵食が音色に深刻な影響」等・hikkoshi/shobun の費用・所要時間（「3,000〜10,000円」「1〜2週間」等）は出典なし。サイト全体の ★ は 0
- ティファナ 11/15: https://www.tifana.net/shipping/ の表示（コメント・script 除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503。トップの表示に一時停止・再開の文言なし。再開時期の記載なし。→ 注記の日付 11/14 → 11/15（333 ファイル＝生成器 CHECKED 含む・1,098 か所。日付を正規化した diff が一致＝日付以外の差分 0）。fukuoka の 11/14 確認日（ミーナ天神・早見表）と kwexp 新規の 11/14 確認日は不変
- felmat fmcl 2930・fmimp 3360・fmimg 88・t.felmat 6378（out html＝deploy 前と一致）、ソース t.felmat 1140 前後一致。precheck 全項目OK。deploy は rsync で *.txt 除外・`git add -A -- . ':(exclude)*.txt'`
- 点検 C3 /author/: 11/8〜11/14 と同じ否定文・運営説明。Person 0。誤検知（未変更）

### 2026-11-15 12:00 成長ルーチン：martin に表記ゆれ＋D-28 中古相場（ヤフオク落札）／渋谷に楽器の買取屋さんの出張エリア・受付方法（src 5b6c5271 / deploy 6b21430c2）
- git log --since=11/6: 3本とも 11/5（31cfae67）以降はティファナ注記の日付一括と 11/7 ウリエル訂正のみ。title は 11/8 以降変更なし
- martin: 島村（brand=112 の search.html）・イシバシ（reuse.ishibashi.co.jp、ヘッドレス Chrome --dump-dom・`timeout` コマンドは無いので sleep→kill）で D-28/HD-28/000-28/D-45 Standard を 11/15 再照合＝11/5 と全て同値→確認日を 11/15（表・FAQ 表示＋JSON-LD）。title/description に「マーティン/マーチン」。#kakaku に h3 #chuko-souba「D-28 の中古相場（ヤフオクの落札価格）」= fetch-yahoo-medians-gakki.py の median_for_query をその場で呼んだ値（データファイルには書いていない）: 「Martin D-28 Standard」中央値 254,101（約25.4万・19件・205,700〜320,000）、「Martin D-28 アコースティックギター」221,107（約22.1万・87件・125,400〜318,000）。martin は TITLE_RULES 対象外＝タイトル除外なしと注記。FAQ に「D-28 の中古相場」1問
- 🔍 島村の D-28 Standard A ¥264,000 は落札中央値（約25.4万）を上回る＝ModelSpotPriceCard の「買取は中古相場の50〜70%」注記と食い違う（カードは martin ハブには入れていない・注記は未変更）
- shibuya: 早見表4店（イシバシ・クロサワ G-CLUB・イケシブリユース・中古楽器堂）を公式 11/15 で照合＝差なし→確認日 11/15。表の下に「楽器の買取屋さん」1段落（公式 /area/tokyo/ = 東京都全域が出張対象・電話24時間/フォーム/LINE・出張はその場で現金手渡し、/kaitori/shop/ の都内店 上野・池袋・板橋 10〜19時）。店舗数は書いていない（判断待ち）
- shinjuku: 早見表5店を公式 11/15 で照合＝差なし（ハードオフ新宿マルイメンは引き続き「出張買取 実施なし」と「行っております」の併記）→未変更
- WebSearch（米国経由だが日本語の結果あり）: 「martin 買取」上位は otakaraya（D-28 は「ASK」で金額なし）・hikakaku（金額なし）。「楽器買取 持ち込み 新宿」は島村公式・hikakaku・aucfan。「ギター 買取 渋谷」は aucfan・oikura・my-best・uridoki の比較記事で、楽器の買取屋さんの渋谷の店舗有無を答えたものなし
- felmat fmcl 2930・fmimp 3360・fmimg 88・t.felmat 6378（out html）、ソース t.felmat 1140 前後一致。precheck 全項目OK（575ページ）。可視テキスト＋JSON-LD が変わったのは2本のみ。sitemap lastmod は martin のみ変化。deploy は rsync で *.txt 除外・`git add -u`＋新 buildId の _next/static を明示 add。Indexing 未送信

### 2026-11-15 20:00 kwexp（競合ベンチマーク型の作成・2日目）：新規5本（src ba4a5087・494f0a35 / deploy 006beb22a）
- queue の status 空欄の上から5本（クラビノーバ・和楽器・ピアノの買取屋さん・オルガン・Qsic）。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（和楽器は琴/三味線/尺八/和太鼓の個別ページのみ・総合なし、クラビノーバは denshi-piano 内の表のみ）
- `/articles/yamaha-clavinova-kaitori/`（208）: ヤフオク落札「クラビノーバ」200件（11/15 取得・4ページ・取得は fetch-yahoo-medians-gakki.py の fetch/extract_listings を流用、データファイルには書いていない）からタイトルで型番を読み、フロッピー・楽譜・椅子のみ・部品・ジャンク・新品を除外した126件を世代別に集計（iqr_filter）。中央値 CLP-700番台 98,000（n13）・600番台 68,700（n20）・500番台 53,000（n21）・400番台 39,800（n8）・100〜300番台 18,425（n28）・旧CVP 9,800（n17）。島村楽器 /used/gakki/digital-piano/ の「製造から8年以上経過しているもの」対象外・年単位区分・1週間後振込。⚠️ 島村の買取価格検索は CLP/CVP/CSP/SCLP とも0件、イシバシは CLP-845 0件・CLP-745 は描画されず＝掲示買取価格は載せていない。⚠️ CLP-5xx/7xx/8xx は1990年代の旧型（560・760・840 等）と番号が重なるので末尾5（535・745 等）で現行世代を判定
- `/articles/wagakki-kaitori/`（168）: 5社の対応（ウリエル /instrument/「和楽器（三味線、琴など）」・ティファナ /music/・楽器の買取屋さん＝買う／島村 /used/「買取取り扱いのない楽器」に和楽器・イシバシ /kaitori/「買取の難しい楽器」に和琴/大正琴）＋楽器の買取屋さんの和楽器買取事例7件（2017〜2019・3万〜201,960円）
- `/articles/piano-no-kaitoriyasan/`（168）: 公式 piano-kaitoriyasan.com（/lp/・フッター）。**運営 UNISOUND株式会社・古物 神奈川県公安委員会 第451310006356号＝楽器の買取屋さんと同じ**。ピアノは出張のみ・出張エリア33都府県（「全国」表記だが北海道・東北・新潟・山陰・山口・宮崎・鹿児島・沖縄なし）・搬出基本無料（特殊作業料金・メーカー等で費用発生あり・金額記載なし）・搬出日に現金。口コミなし。⚠️ 最初 title に「評判を調べる前に」と入れたら trust-audit C5（title が評判なのに口コミなし）→ title/h1 を「ピアノの買取屋さんとは？」に変更
- `/articles/organ-kaitori/`（136）: 島村（オルガン取扱いなし・エレクトーンは ELB-02/ELC-02/ELS-02系/03系のみ）・イシバシ店頭「お取り扱いできない物」にオルガン・ウリエル/ティファナは記載なし＋楽器の買取屋さんのオルガン事例8件（2.7万〜27万・ハモンド5件）＋粗大ごみ（名古屋 オルガン1,500/電子2,500・相模原 1,600/2,400・文京区 2,300）
- `/articles/qsic-kaitori/`（88）: Qsic の買取サイトは qsic.jp ではなく **gakkikaitori.com（株式会社LUXTIS・古物 兵庫県公安委員会 第631160700008号）＝楽器の買取屋さん（gakkikaitori.co.jp）とは別会社**。宅配（着払い・送料無料枠は最終査定額で決まる表）・店頭4店・出張（2026年11月に関東4都県追加・関東はその場払い/関西は振込）・下取り最大10%（qsic.jp ?mode=f6）
- 導線: relatedSlugs に追加（denshi-piano・yamaha → クラビノーバ／三味線・琴・尺八・和太鼓 → 和楽器／piano・grand-piano・gakki-no-kaitoriyasan → ピアノの買取屋さん／electone・electone-shobun → オルガン／kobe・ikebe → Qsic）。⚠️ 先頭に入れると gen-related-groups.py の親（最初の楽器カテゴリ記事）が変わる＝yamaha-kaitori がクラビノーバ群へ、electone-shobun がオルガン群へ移り keyboard-kaitori がどの群からも外れた → yamaha・denshi-piano・electone・electone-shobun は2番目に入れ、organ の relatedSlugs 先頭を piano-kaitori にして既存群を維持（変化は koto 群→wagakki 群・howto/piano 群への追加のみ）
- sitemap 459→464。precheck 全項目OK（580ページ）・trust-audit check_page 新規5本の指摘0。t.felmat は既存ページのページ別件数が前後一致（新規5本は RecommendedServices の分のみ）。Indexing は親がまとめて送る

### 2026-11-16 朝ルーチン：週次ヤフオク（全文ログ＋再試行の初回）は1回目のビルドで成功／ティファナ宅配は停止継続で確認日を 11/16 に更新（src 8fcb7bf4・eda94b1f / deploy 345270d66）
- 週次 04:00: ~/Library/Logs/gakki-weekly/20261116-040004.log（704行）＋ -build-1.log のみ（build-2 なし＝再試行は発動せず）。48/62 モデル信頼値・souba-ranking/index/widget 11-16・sitemap 464・scaled-content-lint 違反 0/571・deploy 7e0f4c351・src 6e3caae1・04:05:08 完了（304s）。ログに error/failed なし。本番 /souba-ranking/ に 2026-11-16 ×4・widget.js「2026-11-16更新」
- ティファナ 11/16: https://www.tifana.net/shipping/ の表示（コメント・script 除外）に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503。トップの表示に一時停止・再開の文言なし。再開時期の記載なし。→ 注記の日付 11/15 → 11/16（333 ファイル＝生成器 CHECKED・components/RecommendedServices.tsx 含む・1,098 か所。日付を正規化した −/＋ 行が一致＝日付以外の差分 0）。piano-no-kaitoriyasan の「2026年11月15日時点の公式サイトには…」（kwexp の確認日）は不変
- felmat fmcl 2950・fmimp 3380・fmimg 88・t.felmat 6418（out html＝deploy 前と一致）、ソース t.felmat 1140 前後一致。precheck 全項目OK（580ページ）。本番 osusume/fukuoka/chiba/akita/トップで 11/16 注記あり・11/15 注記 0
- 点検 C3 /author/: 11/8〜11/15 と同じ否定文・運営説明。Person 0。誤検知（未変更）

### 2026-11-16 12:00 成長ルーチン：fukuoka のミーナ天神 修理受付を再開済みに／RX-2 の title に KAWAI（カワイ）・年式別の買取実績（src 73e61b39 / deploy d0470479d）
- git log --since=11/7: 2本ともティファナ注記の日付一括のみ（fukuoka は 11/14 の個別変更あり・未クロール＝下記の訂正以外は足さない）。RX-2 の title は 11/6 以降変更なし
- fukuoka: クロサワ ミーナ天神 /sh_fuk/ 11/16（コメント・script 除外の表示）に「一時停止しておりましたリペア（修理）の新規受付を11月16日（月）より再開いたします」が掲載、延期の告知なし → 本文3か所を「公式のお知らせどおり11月16日（月）に再開しています（2026年11月16日確認）」に。「11月16日（月）から再開」0件
- kawai-rx2: 公式掲示を 11/16 再照合＝ピアノワン参考表 RX-2 ¥500,000〜650,000（参考表 2026年7月7日更新・ページ更新日 2026.11.08）・未来ピアノガーデン RX2 2006年製 ¥670,000（ページは「2026年11月更新」）・島村 SCHECTER RX-2-24-CTM A229,000/B177,000/C106,000 すべて一致 → 確認日 11/16。表にピアノワン実績 RX2MR 1996年製 ¥530,000（/saitama/buying1996rx2mr/・川口市・買取日 2025/9/20）・RX2AF 1999年製 ¥550,000（/item/grandpiano/）を追加。カワイ公式 FAQ「製番から年式が知りたい」（大屋根→譜面台を外したフレームに型番・製番、年式は直営店/問い合わせ）。title/h1「KAWAI（カワイ）RX-2の買取価格｜掲示50万〜65万円・年式別の買取実績【2026年11月】」、description 119字。FAQ「古いRXでも値段がつきますか？」の出典なし「はい…海外需要もあります」→ 実績1例＋カワイ公式の廃棄注意に（表示＋JSON-LD）
- 載せていない: 未来ピアノガーデンの RX2 1995年製 船橋 ¥620,000・RX2A-CLE 2002年製 横浜 ¥660,000 は検索スニペットに出たが今日の公式ページで確認できず。pianosouba は販売価格からの推定のため不使用
- WebSearch（米国経由）: 「rx-2 買取」はカメラ・マツダ車の結果のみ、「カワイ rx-2 買取 相場」は米国の販売店のみ＝日本の上位は取れず。ドメイン指定で piano1・miraipiano・pianosouba の年式別ページ（RX2A/RX2G/RX2MR 等）を確認＝当ページに無かったのが年式別の実績と製番の場所
- felmat fmcl 2950・fmimp 3380・t.felmat 6418（out html）前後一致、ソース t.felmat 1132 前後一致。precheck 全項目OK。可視テキスト＋JSON-LD が変わったのは2本のみ。sitemap は変化なし（2本とも朝の注記で 11/16）。deploy は rsync で *.txt 除外・`git add -u`＋新 buildId の _next/static を明示 add。Indexing 未送信（親）

### 2026-11-16 20:00 kwexp（競合ベンチマーク型の作成・3日目）：新規5本（src 1c9db877・b9d4ce47 / deploy 88120480d）
- queue の status 空欄の上から5本（ハードオフ・大正琴・埼玉・群馬・島村）。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（ハードオフ・島村の専用ページなし、大正琴は koto/wagakki のみ、埼玉・群馬は市ページのみで県ハブなし）
- `/articles/hardoff-gakki-kaitori/`（56）: 公式 /sell/・all-items（楽器は店頭・オファー・出張・宅配すべて○）・店頭（予約不要・10〜15分・現金）・出張（電話・現金/振込）・宅配（takuhai-kaitori＝ケースなし本体・ライセンス解除要は不可、送料0、自動承諾はキャンセル不可、入金2〜4営業日）。**店舗検索 t1=on 全15ページ 440件を集計＝出張買取受付○ 229**（閉店済み2・一時閉店中2を含む）、都道府県上位10表（埼玉48/19が最多・新潟19/17・大阪21/6・熊本/宮崎は○0）。楽器館 t12=on 3店。古物表示は許可番号39件
- `/articles/taishogoto-kaitori/`（56）: ヤフオク落札「大正琴」新しい順200件（fetch-yahoo-medians-gakki.py の fetch/extract_listings/iqr_filter 流用・データファイルには書いていない）→ 調律器・楽譜・CD・アンプ・弦・ケース単体・まとめ売りをタイトルで除外し140件。IQR 132件 中央値1,555・1円18件・≤1000円51件・≥1万14件。機種別：あゆ TES-151 21,600(n4)・こはく 9,900(n14)・ライリッシュ 8,300(n8)・ヤマハ 4,990・全音 4,190・カワイ 2,000・蘭 1,540(n18)・琴伝流 640(n15)。鈴木楽器公式の税込価格（こはくソプラノ104,500・アルト/バス121,000・特松60,500・あすなろ38,500・桂82,500）。買う/買わない：島村✕（明記）・イシバシ難しい・ハードオフ宅配は和楽器記載・ティファナは和楽器（大正琴の明記なし）・**ウリエルは /instrument/ の取引傾向に「大正琴」を明記**
- `/articles/saitama-ken-gakki-kaitori/`（56・region）: ハードオフ埼玉48店を市町村32別に集計（出張○19・草加西店は川口市峯・AUDIODIGITAL館1を含む）＋楽器館狭山。島村 /shop/ の services の class="off" で「買取受付」判定＝埼玉13店中12（ピアノセレクションセンター×）。楽器の買取屋さん 大宮店・/area/saitama/ 県全域出張・事例12件。ティファナ3店（/visit/ メニュー）・イケベ南東部
- `/articles/gunma-gakki-kaitori/`（40・region）: ハードオフ9店（○7）・島村3店（高崎・前橋・太田）・楽器の買取屋さん群馬桐生店（事前予約制）・/area/gunma/ 県全域・事例12件（うち9件は3社の店舗がない市）。イケベ・ティファナは群馬対象外
- `/articles/shimamura-gakki-kaitori/`（40）: /used/ と flow 4ページ。支払いは振込のみ・店舗5%UP/下取10%/自社購入5%・出張条件（複数各2万/単品3万以上・指定業者が引取）・宅配（単品5千円以上）・委託（26店・10万円以上・手数料20%/15%・3か月）・対象外楽器・出張エリア・古物 第307779503948号。店舗一覧184店中「買取受付」166（当サイト集計・総数表示186）。⚠️ title/h1 に「評判」を入れない（C5）
- 導線: relatedSlugs の末尾に追加（ikebe・yamano → ハードオフ/島村、sonor・mixer → 島村、wagakki・koto → 大正琴、omiya・kawaguchi → 埼玉）。gen-related-groups.py 再実行：⚠️ 島村の relatedSlugs に taishogoto/wagakki（instrument）を入れたら島村が inst:taishogoto 群に入った → 外して cat:howto に。最終の変化は新規5本の追加のみ（埼玉・群馬は pref 群、大正琴は inst:wagakki 群）
- sitemap 464→469。precheck 全項目OK（585ページ）・trust-audit check_page 新規5本の指摘0。t.felmat 既存ページのページ別件数は前後一致（新規5本×8＝RecommendedServices 分のみ）。本番 20:18 に5本とも200・h1 確認。Indexing は親がまとめて送る

### 2026-11-17 朝ルーチン（15時台のやり直し）：ヒカカク口コミを公式で再照合＝掲載数・ピアノ最低実績を更新／ティファナ宅配は停止継続で確認日を 11/17 に更新（src 569953fa・d8732774・15068352 / deploy 8f58ac3dd）
- 07:00 点検「データが10日より古い」= /articles/hikakaku-gakki-kaitori-kuchikomi/（数値は 10/8 確認のまま＝正しい指摘）。公式 11/17 の生HTML（コメント・script 除外）：クチコミ 総合3.4・星5 425/4 200/3 106/2 86/1 266・比率32.5%＝不変。楽器 39,236点・1,117社 → **39,480点・1,125社**（実績 最低1円〜最高1,700,000円は不変）。ピアノ 854点・616社 → **858点・616社**、実績 最低100円 → **最低1,000円**（最高1,000,000円は不変）。lp（最大20社・最短1日・月間300万人以上・最大3つ）・FAQ・利用規約（最終改定2024年10月1日・第6条 原則無料）・運営者情報・古物表記（平尾 丈・虎ノ門3-4-8）は不変。確認日・UPDATED を 11/17、title は不変（C5 判断待ち）。運営者氏名は /pages/company/ ではなく /pages/kobutsu_hyoki/ に記載
- ティファナ 11/17: https://www.tifana.net/shipping/ の表示に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」。online.tifana.net は 503。トップに一時停止・再開の文言なし。→ 注記の日付 11/16 → 11/17（333 ファイル・1,098 か所。日付を正規化した −/＋ 行が一致＝日付以外の差分 0）
- felmat fmcl 2970・fmimp 3400・fmimg 88・t.felmat 6458（out html＝deploy 前と一致・ページ別も一致）、ソース t.felmat 1140 前後一致。precheck 全項目OK（585ページ）。sitemap lastmod 232 URL。CF 反映は push 15:10 → 15:39（約30分）
- 点検 C3 /author/: 11/8〜11/16 と同じ否定文・運営説明。Person 0。誤検知（未変更）

### 2026-11-17 20:00 kwexp（競合ベンチマーク型の作成・4日目）：新規5本（src cc51daeb / deploy 74cbe086e）
- queue の status 空欄の上から5本（クロサワ・中古楽器堂・三木・マリンバ・楽器ケース）。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（3社とも専用ページなし・中古楽器堂は渋谷/福岡等の店舗表のみ、マリンバは島村の対象外リストのみ、楽器ケースは gakki-fuzokuhin＝楽器とセットの付属品の話で「ケース単体を売る」意図は未カバー）
- `/articles/kurosawa-gakki-kaitori/`（40）: KAIKURO 公式（/kaikuro/ store・takuhai・syuchou・kiyaku）。店頭は現金（高額は後日振込）・宅配は住民票原本必須・送料着払い・振込/現金書留・不成立の返送料は利用者・出張16都府県。**店頭買取ページの19店×「買取お取扱い楽器種別」を表にして種別ごとの店舗数を集計**（エレキ10・アコギ10・管5・弦7・デジタル5・ピアノ/キーボード4・ドラム2）。対象外＝アコピ・エレクトーン・オルガン・DTMソフト。古物 第305509505081号。株式会社黒澤楽器店（/company/）。title/h1 に「評判」なし（C5）
- `/articles/chuko-gakkido-kaitori/`（40）: 運営 株式会社リサイクルマイスター（古物 第305590806398号）。売却方法3つ（出張/店舗＝その場現金、宅配＝3営業日以内振込・送料無料・マイナンバーカード不可）。**店舗一覧41店の店舗ページを1店ずつ取得（2秒間隔）→店頭買取時間 要予約8店／時間掲載33店、電話24時間・出張9:00〜20:30は41店共通**。福岡博多店は一覧外の出張専門（店頭予約制・振込）
- `/articles/miki-gakki-kaitori/`（40）: 窓口3つ（楽器＝mikigakki.com の受付10店〈大阪7・東京2・DZONE 所在地記載なし〉・ピアノ買取センター・防音室 MIKI MUSIC DESIGN+）。弦楽器は対象外。**ピアノ標準買取価格一覧305行を集計（〜無料13行・50万以上30行・昭和102行中35行が3万以下）＋抜粋14行**。ピアノ対象地域・下見3,300円・キャンセル無料。古物番号は公式で見つからず未掲載
- `/articles/marimba-kaitori/`（40・instrument→inst:drum 群）: **ヤフオク落札「マリンバ」上位200件→メーカー名ありの本体61件（中央値106,480・引取限定等41件・10万以上34/5万未満13・KOROGI 33件 中央値約13.6万/YAMAHA 14件 約7.5万）**。fetch-yahoo-medians-gakki.py の fetch/extract_listings 流用（データファイル不変）。売り先＝楽器の買取屋さん事例47件（中間110,000）・こおろぎ社（FAQ で買取は問い合わせフォーム）・三木（DrumCenter が受付店舗・マリンバ明記なし）・島村は対象外
- `/articles/gakki-case-kaitori/`（40）: **ヤフオク5検索（ギター/ベース ハードケース・SKB・BAM・Hiscox）からケース単体106件を選別**（ギター53 中央値10,000／ベース15 8,800／管26 約2.2万／弦12 約3.3万・ブランド偏りを明記）＋**イシバシ買取価格検索「ケース」117件中表示20件**（ヘッドレス Chrome --dump-dom・RITTER ギグバッグ 美品500〜2,000円等）。イシバシは買取対象に「ギター・ベース用ケース」「ドラム用ケース」明記、クロサワ/イシバシは付属品欠品で減額、島村は周辺アクセサリー対象外（ケース単体は明記なし）
- 導線: relatedSlugs 末尾に追加（shimamura → クロサワ/三木、ikebe・ochanomizu → クロサワ、hardoff・gakki-no-kaitoriyasan → 中古楽器堂、osaka・umeda → 三木、drum・cajon → マリンバ、fuzokuhin・takaku-uru-kotsu → ケース）。⚠️ howto の新規ページの relatedSlugs に instrument 記事を入れない（三木に piano-kaitori を入れかけた→inst:piano 群に入るので外した）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 469→474。precheck 全項目OK（590ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 0。t.felmat 既存ページのページ別件数は前後一致（6458→6498＝新規5本×8）。deploy は rsync --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`。Indexing は親がまとめて送る

### 2026-11-18 朝ルーチン：07:00 点検「データが10日より古い」nagoya（10/20）＝コメ兵 愛知45店を公式で再集計（不変）・持ち込み早見表6店も再照合して確認日 11/18／ティファナ宅配は停止継続で確認日を 11/18 に更新（src ceeb3afe・41674570・db2113df / deploy c7f268e4d）
- 点検の拾った日付は本文のコメ兵「45店（2026年10月20日時点）」だけ（daily-site-check の DATE_RE は「時点/取得/現在」のみで「確認」は見ない）。komehyo.jp/kaitori/shop/ の Yext（experienceKey=shop-search・vertical=ロケーション・filters address.region=愛知県）を 11/18 に再取得：52件・【閉店】4件を除く48件・c_storeType に「買取」あり45件＝不変 → 「2026年11月18日時点」に。ギターフロア（10:30〜19:00・大須3-25-31 5F・店頭/宅配/出張・平成レトロ・社内リペア・毎月200〜300本）も komehyo.jp の店舗ページと /include_html/landing/komehyoguitar/ で一致
- 早見表6店を 11/18 に公式で再照合＝すべて一致（イシバシ栄 /kaitori/tentou/nagoya-sakae.html＋/kaitori/tentou/ の現金/振込・50万以上振込・対象外、クロサワ名古屋 /sh_nagoya/＋/kaikuro/store.html の種別、ロッキン /shopinfo/nagoya/＋/buy/、島村 パルコ・ギター&リペア・則武新町の /used/ と店舗トップのアクセス、生ドラム一式の受付店舗リストに則武新町なし）→ 「11月10日に確認」3か所＋FAQ（表示＋JSON-LD）を 11/18 に。dateModified/更新日 11/10 は不変（値の変更なし）
- 🔍 未変更・候補: ロッキン /buy/nagoya_guitar に「名古屋栄店へギターをお持ちいただければその場で現金買取」→ 早見表の支払い「店舗ページに記載なし」は現金に書ける。島村パルコ /used/ の店舗情報欄に「営業時間 11:00-20:00」が残る（同ページの受付時間・店舗トップは 10:00〜20:00＝表は 10:00 のまま）
- ティファナ 11/18: /shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに再開の文言なし → 注記 11/17 → 11/18（333 ファイル・1,098 か所。日付を正規化した −/＋ 行が一致）。hikakaku・kwexp 新規の 11/17 確認日は不変
- felmat fmcl 2990・fmimp 3420・t.felmat 6498（out＝deploy 前と一致・ページ別も一致）、ソース t.felmat 1140 前後一致。precheck 全項目OK（590ページ）。sitemap lastmod 231 URL。deploy は rsync --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`。CF 反映 push 09:35 → 09:58。点検 C3 /author/ は 11/8〜 と同じ否定文・Person 0＝誤検知（未変更）

### 2026-11-18 12:00 成長ルーチン：sagi に国民生活センターの訪問購入の最新件数／fender に Player II 3型番／bass AEGB24E のイシバシ掲示／岡崎に KOMEHYO東岡崎／藤枝のハードオフ支払い（src ad67787e・af5ed017 / deploy 761790f8f）
- git log --since=11/9: 5本ともティファナ注記の日付一括のみ（sagi は 11/8 be6b34e4 が最後）。crawl-2026-11-18.md のクロール待ちに5本とも無し。fender（c9）・bass（c4）・岡崎・藤枝の title は不変
- sagi: 国民生活センター「訪問購入」/soudan_topics/data/doorstep_purchase.html（2026/7/31 更新・11/18 確認）＝PIO-NET 2023年度 8,623・2024年度 7,909・2025年度 7,523（2026/5/31 現在・経由相談除く）で 2022年度 7,722 の文を置換、「不用品や和服の買い取りのはずが貴金属を買い取られた」相談をピアノ③にも出典つきで。楽器の買取屋さん公式（トップ・/news/）に偽サイトの注意喚起なし（最新 2026/7/16 メディア掲載）＝確認日を 11/18 に。sitemap lastmod は sagi のみ変化
- fender: 島村（curl）・イシバシ（Chrome --headless --dump-dom）で冒頭5行を 11/18 再照合＝全一致。現行 Player II（2024-）Strat/Tele/Jazz Bass を追加＝島村 Maple の Black/Polar White 等 ¥53,000/43,000/29,000（Mocha・Aged Cherry Burst 等は ¥61,000/49,000/34,000）、イシバシ Maple (2024-) ¥58,000/53,000/47,000
- bass: 5行再照合＝一致。イシバシ AEGB24E が今回は読めた＝¥20,000/18,000/16,000 を記入（11/7 は「確認できず」）。イシバシ AEB10E は「AEB10E」単独だと結果が出ず「Ibanez AEB10E」で出る
- okazaki: ハードオフ2店・島村の公式一致。KOMEHYO買取センター東岡崎（komehyo.jp/kaitori/shop/kc-higashiokazaki・明大寺本町1-34 岡崎センタービル1F・10:00〜19:00・「その他取扱いアイテム」にギター／ギター以外の楽器・現金か振込・査定/キャンセル無料・20歳未満不可）を早見表に追加。エコリング東岡崎（比較サイトでピアノ・楽器・PA）は eco-ring.com が 403 で公式未確認＝入れていない
- fujieda: ハードオフ藤枝・島村静岡パルコ一致。ハードオフの支払い「店舗ページに記載なし」→ /sell/tentou/ の「予約不要・その場で現金」に（岡崎と同じ書き方）。すみやグッディ・おりづるは今日も公式未確認
- WebSearch（米国経由）: 日本の結果は返るが順位は取れない。偽サイト＝minhyo・hikakaku の口コミページのみ、ピアノ詐欺＝国民生活センター・引越し侍（出典なし）、fender／アコベ＝高く売れるドットコムの実績ページ、岡崎＝ウリドキ一覧（エコリング・KOMEHYO）、藤枝＝大吉 静岡店のブログ
- 計測リンク fmcl 2990・fmimp 3420・fmimg 88・t.felmat 6498（out＝deploy・ページ別も一致）、ソース t.felmat 1132 前後一致。precheck 全項目OK（590ページ）・trust-audit check_page 5本 指摘0。可視テキストが変わったのは5本のみ。deploy は rsync --exclude="*.txt"・`git add -u`＋新 buildId の _next/static を明示 add。Indexing 未送信（親）

### 2026-11-18 20:00 kwexp（競合ベンチマーク型の作成・5日目）：新規5本
- queue の status 空欄の上から。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（岩手・山梨・滋賀は市ページ〈盛岡／甲府／大津・草津・彦根・長浜〉のみで県ハブなし＝埼玉・群馬と同じ扱い。ロッキンは名古屋系ページの店舗行のみ。電子楽器は電子ピアノ・キーボード等の個別ページのみで「電子楽器全般の買取条件」は未カバー）
- skip: 「テクニトーン 買取」＝ヤフオク落札（テクニトーン・Technics SX 等4検索）で本体は SX-GN5 の1件（1円）のみ、メーカー（パナソニック）公式に修理・買取の記載が見当たらず、買取業者の公式にも明記なし（競合ページのみ）→ 一次情報不足
- `/articles/iwate-gakki-kaitori/`（32・region）: ハードオフ a=03 3店（全店 出張○）・島村 盛岡南（/shops/ の services で買取受付・中古あり、所在地は店舗ページ）・中古楽器堂 岩手盛岡店（店頭 11:00〜18:30・出張 9:00〜20:30）・楽器の買取屋さん /area/iwate/ 県全域・事例12件（7件が店舗のない市）。島村出張は東北=宮城のみ、クロサワ16都府県・イケベ関東/関西に岩手なし
- `/articles/yamanashi-gakki-kaitori/`（32・region）: ハードオフ a=19 6店（○4）・島村 甲府昭和（昭和町）・中古楽器堂 山梨甲府店（10:00〜16:30・来店前電話）・楽器の買取屋さん 県全域・事例12件（2025/1〜2026/9・8件が店舗のない市）。クロサワ出張エリアに山梨県あり（syuchou.html）
- `/articles/rockin-kaitori/`（32・howto）: /buy/・/buy/purchase/・/buy/nagoya_guitar/・shopinfo 6ページ。店頭=現金（金額により振込）・出張=東海4県・預かりで**その場の支払いなし**・宅配=5万以上送料負担/10万以上梱包材無料・住民票原本・翌営業日振込・委託20%＋調整代6,600円〜。和楽器・民族楽器は買取なし。古物 愛知県公安委員会 第543819800700号。title/h1 に「評判」なし
- `/articles/denshi-gakki-kaitori/`（24・instrument→family:鍵盤楽器）: 7社（島村・イケベ・ハードオフ宅配・イシバシ・クロサワ・楽器の買取屋さん・ロッキン）の PSE表示／音楽制作ソフト／その他条件を同じ項目で比較（PSE言及3社・ソフト対象外5社）。METI の PSE ページは 403 のため引用せず
- `/articles/shiga-gakki-kaitori/`（24・region）: ハードオフ a=25 3店（全店○）・島村 草津・中古楽器堂 /shop/shiga/ は「近隣に店舗が見つかりません」・楽器の買取屋さん 県全域・事例12件（7件が店舗のない市）。島村出張=大阪/兵庫、イケベ=大阪北東部・尼崎・伊丹で滋賀なし
- 導線: relatedSlugs 末尾に追加（morioka→岩手、nagoya・kurosawa→ロッキン、keyboard・denshi-piano→電子楽器）。山梨・滋賀は SameGroupArticles の pref 群（gen-related-groups.py の変化は新規5本の追加のみ）
- sitemap 474→479。precheck 全項目OK（595ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat 6498→6538（新規5本×8）。Indexing は親がまとめて送る

### 2026-11-19 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/19 に／ロッキン名古屋栄店の支払い「店舗ページに記載なし」→「その場で現金（買取金額によっては振込）」（src 12275823・dcbc15be / deploy 2a832b104＋空 03b9d29fc）
- ティファナ 11/19: /shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/18 → 11/19（333 ファイル・1,098 か所＝11/18 の 332 ファイル＋nagoya（11/18 は ceeb3afe で別更新）。日付を正規化した −/＋ 行が一致）。置換対象の文型: 「（D確認・再開時期の記載なし）」「宅配買取はD時点で一時停止中」「ただしD時点は一時停止中」「（D時点は一時停止中）」「宅配キット無料）は、D時点で公式サイトのお知らせにより一時停止」「宅配買取（送料無料）はD時点で一時停止中」＋各 \u エスケープ形＋生成器 CHECKED。ほかの 11/18 確認日（nagoya 早見表・fender・bass・hikakaku 等）は不変
- ロッキン: /buy/nagoya_guitar/ に「ロッキン名古屋栄店へギターをお持ちいただければその場で現金買取」「（買取金額によってはお振込にてお支払いさせていただく場合もございます）」（/buy/ も同文・11/19 確認）。nagoya・nagoya-mizuho・nagoya-nakamura の早見表の支払い欄を公式リンク付きで置換、mizuho の要約文「その場で現金を受け取れるのはイシバシ楽器」→「イシバシ楽器とロッキン」。3ページの dateModified/更新日を 11/19 に。nagoya-kita の同型の要約文は表にロッキン行が無いため未変更。nagoya FAQ「その場で現金を受け取りたいならイシバシ楽器」は推奨文のため未変更
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」）・Person 0＝誤検知（未変更）
- 計測リンク fmcl 3010・fmimp 3440・fmimg 88・t.felmat 6538（out＝deploy 前・ページ別も一致）、ソース t.felmat 1140 前後一致。precheck 全項目OK（595ページ）。sitemap lastmod 231 URL。deploy は rsync --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`。push 09:37 → CF 反映が 30 分超来ず 10:08 空コミット

### 2026-11-19 12:00 成長ルーチン：kawaguchi に「楽器の買取屋さん」の答え（src 581304fa / deploy ae3afe8ce）
- 対象「ピアノ買取 川口市」17@7.7・「楽器の買取屋さん」12@8.8（GSC 10/20〜11/16）。git log --since=11/10 は 11/16 kwexp の relatedSlugs のみ＝内容変更なし。crawl-2026-11-18 のクロール待ちに無し。title 不変
- 「楽器の買取屋さん」＝UNI SOUND株式会社（gakkikaitori.co.jp・古物 神奈川 第451310006356号）。ウリエル（uriel-cuore.co.jp＝株式会社クオーレ）とは別会社・提携なし（11/19 両社公式で確認）
- 公式 11/19: /area/saitama/kawaguchi/「埼玉県全域が出張買取の対象」（川口市あり）・川口市の買取事例8件（Martin 160,000円 2026/5/28 ほか）・近隣店舗＝大宮店（さいたま市大宮区桜木町2-2-22 鈴木ビル4F・10:00-19:00・駐車場なし）。会社概要の店舗欄 23店で埼玉は大宮店のみ。出張/宅配/店頭/年齢の各行は 11/13 の記載と一致
- 実装: KaitoriyasanInfo に area=kawaguchi（asof＝地域別確認日・extraRow＝買取事例）。既存3地域（yokohama/kawasaki/kobe）の出力は不変（可視テキスト比較で変化は kawaguchi 1本のみ）。冒頭に案内1行、ティファナ宅配停止の確認日 10/22→11/19（/shipping/ 11/19 表示）、description に楽器の買取屋さん、dateModified 11-19
- WebSearch（米国経由）: 日本の結果は返るが順位は取れない。ウリドキは運営を「株式会社GRACE」と記載（公式は UNI SOUND）、hikakaku の口コミページ、島村楽器の川口2店。川口市内の楽器の買取屋さん店舗を示す結果なし
- 計測リンク t.felmat 6538→6538（out＝deploy 前）。precheck 全項目OK（595ページ）。sitemap lastmod は kawaguchi のみ 11/19。Indexing 未送信（親）

### 2026-11-19 20:00 kwexp（競合ベンチマーク型の作成・6日目）：新規5本（src 817fc048・a6c4c03a / deploy 09d78cd2d）
- queue の status 空欄の上から。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（スネアは drum-kaitori の FAQ・表と ludwig-supraphonic〈型番〉のみ、ハモンドは organ-kaitori の事例5件の記載のみ、二胡・打楽器・ブックオフは専用ページなし）
- skip: 「セカンドストリート 楽器 買取」＝www.2ndstreet.jp は今日も全URL 403（Akamai・10/17 から）。公式で事実が取れないため（第三者サイトで代用しない）
- `/articles/snare-drum-kaitori/`（24・instrument→inst:drum）: **島村 買取価格検索 cat=12（ドラム）全8,073行を取得**（シンバル3,781・スネア2,914・ハードウェア1,256・電子ドラム122）→ スネア2,914型番の A 中央値22,000・価格帯・ブランド別（DW 59,000・SONOR 41,000・Ludwig 35,000 ほか）。ヤフオク「スネアドラム」200件→本体125件（中央値25,501・ブランドはタイトル先頭のブランド名で分類）。**LM400 の島村 A 17,000 に対し 1970年代 LM400/402 の落札は 69,300〜150,000**。楽器の買取屋さん スネア事例86件のメーカー別、イシバシ /ec/sp/52snare/ の減点方式の確認項目
- `/articles/hammond-organ-kaitori/`（24・instrument→inst:piano）: ヤフオク3検索253件をタイトルで1件ずつ分類＝本体・レスリー31件を系統別（SK1/SK PRO 13.2万〜22万・XB/XE/XM 中央値25,000・家庭用旧型 中央値11,792・B-3＋レスリー 52万台）。**島村は「オルガン」を対象外に挙げつつ買取価格検索にハモンド7型番（SKX PRO 150,000・XK-5 143,000・SK PRO-73 122,000 ほか）を掲示**。鈴木楽器＝ホームオルガン・B-3 生産完了、XK-7/7D 2026/3/7 発売
- `/articles/niko-kaitori/`（24・instrument→inst:wagakki）: ヤフオク「二胡」200件→本体76件（中央値約4,295・半数以上が5,000円未満）を材別（老紅木4 約4.5万・紫檀7 24,988・紅木10 約1万・記載なし49 3,000）。売り先＝ウリエル /instrument/ に「二胡（古月琴坊）」、楽器の買取屋さん 民族楽器カテゴリに二胡（事例はバラライカ1件のみ）、島村・イシバシは記載なし（島村 価格検索「二胡」0件）、ブックオフは民芸品・手工芸品が対象外
- `/articles/dagakki-kaitori/`（24・instrument→inst:drum）: 島村 cat=12 の内訳＝ハンド/コンサート打楽器の掲示0。ヤフオク6種（ティンパニ29 中央値65,010・ビブラフォン18 62,700・コンガ23 18,000・ジャンベ26 14,960・グロッケン31 11,244・ボンゴ7）を打楽器メーカー名ありに限定して集計＋直接引取の記載件数（ティンパニ17/29・ビブラフォン13/18）。楽器の買取屋さん パーカッション事例68件の内訳
- `/articles/bookoff-gakki-kaitori/`（16・howto）: **公式店舗検索の API（ページが読む as.blue.asp.appirits.com/bookoff2/search.json・楽器4区分 tag 2/3＝公式の楽器買取ページのリンクと同条件）で全779店中137店**。業態（SUPER BAZAAR 52・BOOKOFF 44・Rehello 22・PLUS 17）・都道府県（27都道府県・東京30のうち Rehello 21）・区分別（管楽器106店）。買取対象外（ピアノ・エレクトーン・5年以上の電子ピアノ・民芸品＝バイオリン/三味線/琴/ハープ）を島村・イシバシと比較（島村 cat=11 にバイオリン388行）。title/h1 に「評判」なし
- 導線: relatedSlugs 末尾に追加（drum・ludwig-supraphonic・pearl → スネア、drum・marimba・cajon → 打楽器、organ・electone → ハモンド、wagakki・taishogoto → 二胡、hardoff・senmonten-vs-recycle → ブックオフ）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 479→484。precheck 全項目OK（600ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat 6538→6578（新規5本×8）。⚠️ fetch-yahoo-medians-gakki.py を import すると scripts/__pycache__ の .pyc（追跡対象）が変わる → git checkout で戻した。Indexing は親がまとめて送る

### 2026-11-20 深夜02時の回 kwexp（競合ベンチマーク型の作成・追加の回）：新規5本（src f57f922f / deploy d80cc13b6）
- queue の status 空欄の上から。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（島根・香川は市ページ〈松江・出雲／高松・丸亀・坂出・観音寺〉のみで県ハブなし。カマカは ukulele-kaitori の言及のみ、モーリスは guitar-kaitori の表1行のみ、民族楽器は niko・wagakki のみ）
- skip: 「管弦屋 口コミ」＝公式サイトを特定できない（kangenya.com／kangen-ya.com 等は接続不可、Web 検索でも公式が出ない）。第三者サイトで代用しない（朝に確認）
- `/articles/shimane-gakki-kaitori/`（16・region）: ハードオフ a=32 2店（松江浜乃木○・出雲高岡×）・**島村 イオンモール出雲店は shops 一覧で「買取受付」「中古取扱」とも off**（出張は中国・四国＝広島市のみ）・中古楽器堂 /shop/shimane/ は対応店舗の記載なし・楽器の買取屋さん 県全域＋事例12件（8件が持ち込み先のない市）＋近隣店舗3店（広島・高松・門真）・三木楽器ピアノ買取の対象に島根（離島除く）
- `/articles/kagawa-gakki-kaitori/`（16・region）: ハードオフ a=37 5店（○3）・楽器の買取屋さん 高松店（十川東町）・中古楽器堂 高松店（出張 毎日9:15〜20:30）・島村 イオンモール綾川店（買取受付 on・中古 off）・事例12件（Martin 3件 119,000〜207,000円・6件が店舗のない市）・三木ピアノ
- `/articles/morris-guitar-kaitori/`（16・brand）: **島村 買取価格検索 cat=1×brand=120 全509行**（A 中央値33,000・最低10,000・Sシリーズ中央値104,000・MD 15型番は全て1万〜1.9万・B/A 81%・C/A 56%）。ヤフオク2検索 201件（中央値7,150・W 2桁型番67件 中央値6,325＝島村の掲示にない型番）。公式＝モーリス楽器製造（松本市・昭和42年創業）・塗装を伴う修理 11/9 再開
- `/articles/kamaka-ukulele-kaitori/`（16・brand）: **島村 cat=3×brand=307 全227行**（A 中央値146,000＝20型番以上のウクレレブランドで最高、ウクレレ全3,260行の中央値28,000）・基本型番 HF-1 56,000/HF-2 68,000/HF-3 80,000/HF-4 89,000。ヤフオク2検索 155件（中央値63,000・HF-1/2/3 別・ゴールドラベル11件 23,000・ホワイトラベル15件 60,500）。公式（英語）＝ラベルの年代・シリアル 2000年〜（保証ページは1999年）・保証は譲渡不可
- `/articles/minzoku-gakki-kaitori/`（16・instrument→inst:wagakki）: ヤフオク6検索を本体だけに手で絞って種類別（エレクトリックシタール10件 97,950・シタール12件 5,682・バグパイプ9件 17,846・チャランゴ25件 13,200・ディジュリドゥ20件 5,711・バラライカ12件 2,250・カリンバ36件 1,900）。「バラライカ」は BLACK LAGOON の商品が大半、「バグパイプ」はアークナイツ・切手が混ざる＝タイトル除外が必須。売り先＝楽器の買取屋さん 民族楽器カテゴリ7種（事例はバラライカ1件のみ）・ウリエル・島村の価格検索に区分なし・ブックオフ 民芸品対象外
- 導線: relatedSlugs 末尾に追加（acoustic-guitar・takamine→モーリス、ukulele→カマカ、niko・wagakki・dagakki→民族楽器）。⚠️ 新規ページの relatedSlugs 先頭の instrument 記事が gen-related-groups.py の「親」になる → カマカは guitar-kaitori、民族楽器は wagakki-kaitori を先頭にして ukulele・niko が既存グループから抜けないようにした（変化は新規5本の追加と香川の市3本が pref:香川県 へ移ったのみ）
- sitemap 484→489（lastmod 2026-11-20 は新規5＋導線6本）。precheck 全項目OK（605ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat 6578→6618（新規5本×8）。本番 02:21 に5本とも200・h1 確認。Indexing は親がまとめて送る

### 2026-11-20 深夜04時の回 kwexp（競合ベンチマーク型の作成・追加の回）：新規5本（src 50211ef8・9efcda52 / deploy b96b99a6e）
- queue の status 空欄の上から6語。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（リードオルガンは organ-kaitori の「種類」1行・事例なしの記載のみ、サイレントギターは専用ページなし、DTM機材は audio-interface・midi-keyboard の個別ページのみで「DTM機材全般」は未カバー、ファゴットは buffet の言及のみ、ピッコロは専用ページなし）
- skip: 「DJコントローラー 買取」＝dj-kizai-kaitori（DJ機材＝ターンテーブル・CDJ・DJコントローラー・ミキサー）と pioneer-dj-kaitori（DDJ）で同じ意図をカバー済み（GSC「dj機器 買取」も dj-kizai に着地）
- **島村 買取価格検索のカテゴリー・楽器 ID は `/used/get-options.php?cat=&inst=&brand=` の JSON で取れる**（cat 9=木管〈inst 38 ピッコロ・46 ファゴット・41 その他木管〉、cat 18=音楽制作・配信機器〈76 インターフェース・75 キーボードコントローラー・74 その他〉）。ピッコロ・ファゴットは大半が inst 41「その他木管楽器」に入っている＝型番「ピッコロ」「ファゴット」の文字検索で拾う
- `/articles/reed-organ-kaitori/`（16・instrument→inst:piano）: ヤフオク「リードオルガン」「足踏みオルガン」27件→本体22件（中央値3,750円・13件が5,000円以下・8件が引取限定）。ヤマハ型式つき3件 35,000円・西川ベビー 66,000円・KIMBALL 299,800円。島村・イシバシはオルガン対象外、楽器の買取屋さん オルガン事例8件にリードオルガンなし、ヤマハ歴史（1887年オルガン修理）
- `/articles/silent-guitar-kaitori/`（16・instrument→inst:guitar）: **島村 型番「SLG」ヤマハ15行**（SLG200S A35,000・SLG100N 20,000・B/A 75〜82%・C/A 46〜57%）＋ヤフオク200件→SLG 型番つき本体139件の型番別中央値（SLG200S 46件 38,500・SLG100S 24件 18,700）。ヤマハ公式「あゆみ」で発売年、現行は SLG200 Series のみ。楽器の買取屋さん事例4件
- `/articles/dtm-kizai-kaitori/`（16・instrument→family:DTM・DJ機材）: **島村 cat=18 全509行**（インターフェース284 A中央値22,000・コントローラー192 11,000・その他33 のうちソフト20行は¥0）。ブランド別、UA 33行「トランスファー処理必要」・NI 15行「トランスファーID必要」。イシバシ＝音楽制作ソフト不可・MIDI鍵盤/コントローラー可・ACアダプター欠品
- `/articles/fagott-kaitori/`（16・instrument→inst:clarinet）: 島村 型番「ファゴット」30行（A中央値646,000・YFG-812 は区分違いで926,000/694,000 の2行）＋ヤフオク210件→本体30件（中央値222,800）・ボーカル9件。「ファゴット」は MiG-15 の愛称のプラモデル・FAGOTTO 腕時計が混ざる。楽器の買取屋さん事例5件、ヤマハ現行 YFG-811/812・スーパーボーカル 176,000円
- `/articles/piccolo-kaitori/`（16・instrument→inst:flute）: 島村 型番「ピッコロ」80行−金管11行＝69行（A中央値241,000・ヤマハは YPC-62 以上7型番のみ＝YPC-32 掲示なし）＋ヤフオク349件→YPC 型番つき本体97件（YPC-32 39件 29,376・62 22件 101,270・81 11件 149,000）。「ピッコロ」はドラゴンボール・メダカ・スネアが大半＝除外必須。楽器の買取屋さん19件、ヤマハ希望小売価格
- 導線: relatedSlugs 末尾に追加（organ・hammond→リードオルガン、classic-guitar・acoustic-guitar→サイレントギター、audio-interface・midi-keyboard→DTM機材、oboe・kangakki→ファゴット、flute→ピッコロ）。新規の先頭は既存の親（piano・guitar・audio-interface・clarinet・flute）にして既存グループを崩さない（oboe を先頭にすると oboe が親になり clarinet 群から抜ける）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 489→494。precheck 全項目OK（610ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。fetch-yahoo-medians-gakki.py は PYTHONDONTWRITEBYTECODE=1 で import（.pyc 変化なし）。Indexing は親がまとめて送る

### 2026-11-20 朝ルーチン：07:00 点検「データが10日より古い」gakki-no-kaitoriyasan（10/22）＝公式で基本情報を再照合し ASOF 9/16→11/20（店舗一覧 26店・SHOPS_ASOF 10/22 は判断待ちで不変）／ティファナ宅配は停止継続で確認日を 11/20 に（src 8df4ea4d / deploy 2e188ef78）
- 点検の拾った日付は SHOPS_ASOF「2026年10月22日時点」（ASOF 9/16 の方が古いが max を見る）。公式 11/20：トップ（0120-1717-67・24時間・年中無休・土日祝OK・最短30分・無料出張見積対応エリア46都道府県＝沖縄なし・古物 神奈川 第451310006356号・「出張費・査定料・搬出費用はすべて無料。…キャンセル料もかかりません」）、会社概要（UNI SOUND株式会社・新山下3-4-17 カリカチュアビル1F「こちらの方では買取は行っていません」）＝FACTS 一致 → ASOF 11/20・dateModified 11-20。費用欄と FAQ「出張料や査定料は…」を公式の「搬出費用も無料・キャンセル料なし」に（FAQ の「売らない場合の扱いは申し込み時に確認」→公式記載に置換）
- 🔍 店舗：会社概要・/kaitori/shop/ とも 23店（甲府千塚・金沢・奈良神殿なし）。当ページ SHOPS 26店・SHOPS_ASOF 10/22 は判断待ちのため未変更（11/3 から継続）
- ティファナ 11/20: /shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/19 → 11/20（334 ファイル・1,099 か所＝11/19 の 333＋kawaguchi の「宅配買取は一時停止中（公式のお知らせ・D確認）」1か所。日付を正規化した −/＋ 行が一致）。🔍 東京・埼玉54本の同型「（公式のお知らせ・2026年10月22日確認）」は 10/22 のまま（未変更・置換対象に入れるかは要確認）
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」）・Person 0＝誤検知（未変更）
- 計測リンク t.felmat 6658・fmcl 3070・fmimp 3500（deploy 前＝out 後で一致）、ソース t.felmat 1140 不変。precheck 全項目OK（610ページ）。sitemap lastmod 231 URL。1回目のビルドは next/font（Google）取得失敗で rc=1 → 再実行で成功。deploy は rsync --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`

### 2026-11-20 12:00 成長ルーチン：三鷹の持ち込み早見表を公式で再照合＋持ち込みに必要なもの（src 4cea8027 / deploy 4822c7ac4）
- 対象 /articles/mitaka-gakki-kaitori/（「楽器 店頭買取 三鷹」9@8.8・「楽器買取 持ち込み 三鷹」8@7.1）。11/6 変更以降の個別変更なし（git log）・crawl-2026-11-19 のクロール待ちに無し。冒頭に答え（早見表2店）は既にあり＝title 不変
- 公式 11/20: ハードオフ三鷹深大寺店（/shop/detail/?p=201432）所在地・10:30〜19:30・年中無休・駐車場28台・0422-30-5655・小田急バス 吉01/境91「第二住宅」徒歩2分＝一致。⚠️同じページの店舗情報欄は「出張買取 実施なし」、下の「出張買取について」は三鷹市・武蔵野市ほか・毎月27日受付＝表記ゆれ → 「出張は電話で確認」と注記。支払い方法は記載なしのまま。/faq/「18歳未満の方は買取させていただけません」。島村 吉祥寺パルコ店 /used/：10:00〜20:00・査定がスムーズな時間 13:00〜17:00・0422-28-0560・銀行振込のみ（10万円以上は1週間程）・持ち込み5%UP・現住所記載の身分証・18歳未満は保護者同伴・音が出ない（修理不可）は原則不可＝一致＋追記
- 実装: 早見表に電話・定休・駐車場・バス系統・査定がスムーズな時間、表の下に「持ち込むときに必要なもの」1段落。確認日 11/6→11/20・dateModified 11-20・sitemap lastmod は mitaka のみ 11-20。ティファナ「2026年10月22日確認」（東京・埼玉54本の判断待ち）は触っていない
- 競合（WebSearch・US 経由）: ウリドキの店舗ページ（ハードオフ三鷹深大寺＝店頭は現金と記載・公式未記載のため書かない）と島村の各店ページ（持ち込みの流れ・身分証）。三鷹市内の他の楽器買取店は出てこない
- 計測リンク t.felmat 6658→6658（out html＝deploy）、mitaka ページ 6→6。precheck 全項目OK（610ページ）。可視テキストが変わったのは mitaka 1本のみ。deploy は rsync --delete --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`。push 12:27 → 本番 12:28 反映（新表記あり・旧「11月6日確認」0）。Indexing 未送信（親）

### 2026-11-21 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/21 に／確認日が最も古い地域記事＝仙台を公式で再照合（src 7ef11120 / deploy fbf05b84a）
- ティファナ 11/21: /shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/20 → 11/21（333 ファイル＋生成器 CHECKED・1,099 か所。置換は5型＋\u 型のみ、日付を正規化した −/＋ 行が一致）。東京・埼玉54本の「2026年10月22日確認」は判断待ちで不変
- 地域記事の確認日（ティファナ注記・更新日を除く「確認」「時点」「ASOF」の日付）: 確認日がある region 31本のうち、ページ内の最新の確認日が最も古いのは sendai（10/20 のみ）。次点 tokyo・guitar-kaitori-chiba（10/25）。個別項目で最古は kawasaki の 10/17（同ページ内に 11/13 もあり）。312本は確認日の記載なし
- sendai 公式 11/21: ウリエル /visit/ 出張エリアに宮城県なし・店頭は川崎店のみ（/shop/「川崎店以外の店舗は現在準備中」）＝一致 → 10/20→11/21。島村 /shop/sendai/（青葉区中央1-10-10 仙台ロフト7階・10:00〜20:00・買取受付/中古取扱 on・東北地方随一の品数）・/shop/sendai/used/（査定無料・銀行振込のみ・現金なし）・/shop/nagamachi/（太白区長町7-20-15 ザ・モール仙台長町Part2 3F・10:00〜21:00・スタジオ on）・/shop/sendai-izumi/（泉区寺岡6-5-1 タピオ2F・10:00〜20:00）＝本文と一致 → 営業時間・ロフト店の支払い・長町の住所を追記し、確認日注記1行。更新日/dateModified 11-01→11-21
- 🔍 未照合（今日は触っていない）: 一番町ギター・BIGBOSS 仙台・高く売れるドットコム 仙台リユースセンター・中古楽器堂 仙台店・仙台買取サービス・ニーゴ・リユース 仙台店・出張買取チェンジ仙台・楽器の買取屋さんの仙台出張。サービス一覧の li01（class）＝off（ロフト店は管楽器メンテ・防音室展示・クラシック特化が off）
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」）・本番 Person 0＝誤検知（未変更）
- 計測リンク t.felmat 6658・fmcl 3070・fmimp 3500（deploy 前＝out 後で一致）、ソース t.felmat 1140 不変。precheck 全項目OK（610ページ）。sitemap lastmod 232 URL。deploy は rsync --delete --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`

### 2026-11-21 12:00 成長ルーチン：ibanez の title/h1 に「Ibanez（アイバニーズ）」・冒頭に島村 Ibanez 買取10%UP と高く売れるドットコムの買取実績（src 4b376a23・507cc0a7 / deploy dee922f38）
- 対象 /articles/ibanez-kaitori/（「ibanez 買取」18@17.1・「アイバニーズ 買取」8@10.9・クリック0）。11/9 変更以降の個別変更なし（ファイル単位 git log --since=11-12 は空）・11/14 以降の title 変更なし・crawl 11/20 でクロール済み
- title/h1/OG/Article headline/BreadcrumbList: 「Ibanez買取おすすめ3社比較」→「Ibanez（アイバニーズ）買取おすすめ3社比較」（月次の【2026年11月 週次相場更新】は不変）。description に 10%UP・他店実績（148字）
- 島村「買取価格検索」掲示17型番（`scripts` なし・cat=4/5 で curl）を 11/21 再照合＝全一致。BTB・JCRG・AZ 系のレンジも一致 → 確認日 11/9→11/21（表・FAQ 表示＋JSON-LD）。更新日/dateModified 11-21
- 追加（#kakaku 内）: 島村 /p/campaign/used/eg-ibanez_esp_musicman-sell.html「一本からのギター整理応援！買取10%UPキャンペーン」11/1〜11/30・コード CP-043A・店舗5%/下取10%/購入品5% 併用で最大30%・適用例 AZ224F A ¥80,300（+7,300）・RG2570MZ A ¥72,600（+6,600）（11/1 時点）。⚠️公式ページの「買取対象商品」見出し下に「下記ブランドの電子ドラム」と誤記あり（タイトルはエレキギター）→ 当ページはエレキギターと記載。**11/30 で終了 → 12/1 以降に節の削除か終了表記が必要**
- 追加: 高く売れるドットコム /gakki/guitar/ibanez/ の買取実績8件（RG8527Z 美品 ¥206,000 10/31 〜 AZES40 ¥8,000 10/2）と相場目安「5,000円〜50,000円前後」
- 競合（WebSearch・US 経由）: 「ibanez 買取」は島村の検索結果・キャンペーンページ、高く売れるドットコムのキーワード頁が上位。「アイバニーズ 買取」は高く売れるドットコム・ウリドキ（エレアコ最高 5,000円）。日本の SERP 順位そのものは取れず
- 未照合: 島村「10万円以上は1週間ほど」（/used/flow/shop/ には記載なし＝11/9 確認のまま）。イシバシ店頭の現金/振込・50万以上振込は 11/21 一致（文中の確認日は 11/9 のまま）
- 計測リンク out html 6658→6658・当該ページ 20→20、ソース 1132 不変。precheck 全項目OK（610ページ）。可視テキストが変わったのは ibanez 1本のみ（buildId 正規化で比較）。sitemap lastmod は ibanez のみ 11-21。deploy は rsync --delete --exclude=.git --exclude="*.txt"・`git add -u`＋新 buildId の _next/static を明示 add。push 12:12 → 本番 12:16 反映（新表記あり・旧 title／旧確認日 0）。Indexing 未送信（親）

### 2026-11-22 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/22 に／確認日が最も古い地域記事＝東京を公式で再照合（src fd090f86 / deploy b9038549f）
- ティファナ 11/22: tifana.net/shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/21 → 11/22（333 ファイル＋生成器 CHECKED・1,098 か所。日付を正規化した −/＋ 行が一致）。⚠️ www.tifana.com は別サイト（/shipping/ 404）＝公式は tifana.net。東京・埼玉54本の「2026年10月22日確認」は判断待ちで不変
- 地域記事の確認日: 最新の確認日が最も古いのは tokyo・guitar-kaitori-chiba（10/25 のみ）の同率 → tokyo を実施。次は guitar-kaitori-chiba（10/25）、その次 shinjuku（11/5）
- tokyo 公式 11/22: ティファナ /visit/ の東京都出張エリア＝23区＋8市・相談地域11市＝本文と一致 → 10/25→11/22（3か所）。ウリエル /visit/「関東エリア…東京都」「※一部対応できない市町村がございます」・FAQ「最短で翌日以降」「原則10:00〜17:00」・出張料・査定料・買取手数料無料・「査定士が責任を持ってお運びします」・大きな品物は申込時に大きさを伝える → 食い違い訂正: 比較表 ウリエル「最短即日」→「最短翌日以降（出張）」、「23区+多摩」→「東京都（一部の市町村を除く）」、h3「東京23区・多摩地域へ」→「東京都内へ」、本文「八王子・町田・立川などの多摩地域にも対応」・FAQ「23区・多摩地域全域に対応」「ピアノは専門の運搬業者を手配」「搬出料無料」（公式に記載なし）→ 公式の記載に、流れ「23区内なら即日対応可能」→「最短で翌日以降」。更新日/dateModified 11-01→11-22
- 🔍 未照合: 御茶ノ水・渋谷・池袋の店名（イシバシ・クロサワ・ギタープラネット・島村・イケベ）は店舗の列挙のみ・確認日なし。「多摩地区でも宅配買取なら全国対応」はティファナ宅配停止中だが東京テンプレの判断待ちに含めて未変更
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」）＝誤検知（未変更）
- 計測リンク t.felmat 6658・fmcl 3070・fmimp 3500（deploy 前＝out 後で一致）、ソース t.felmat 1140 不変。precheck 全項目OK。sitemap lastmod 233 URL。deploy は rsync --delete --exclude=.git --exclude="*.txt"・`git add -A -- . ':(exclude)*.txt'`（__next 混入 0）
- push 09:23 → 本番 09:50 反映（CF ビルド約27分）。本番 tokyo：新表記「最短翌日以降」2・旧「10月25日」「最短即日」「多摩地域全域」「搬出料」0、TOP・akita・kawaguchi の 11/21 注記 0。計測リンク tokyo 32＝out 32。Indexing 未送信（親）

### 2026-11-22 12:00 成長ルーチン：Flying V の title/h1 に表記と買取実績・冒頭に公開買取実績13件／roland に年式つきの電子ピアノ買取実績（src c8bb1b42 / deploy b44266195）
- /articles/gibson-flying-v-kaitori/（「フライングv 買取」17@5.9c0）: 変更記録なし・11/15 以降の title 変更なし。title/h1/Article headline/BreadcrumbList を「Gibson Flying V（ギブソン フライングV）の買取価格｜買取実績3万〜11万円・Custom Shop 15万〜20.5万円【2026年】」に、desc も実績レンジに（153字）。冒頭に #kakaku: 高く売れるドットコム /keyword/ギブソン/ 1〜70頁を 11/22 に確認して Gibson 製 Flying V の行を転記（Custom Shop 以外10件 2024/02〜2026/04 30,000〜110,000円／Custom Shop 3件 150,000〜205,000円。ジャンク2件・Epiphone・2023年の程度不良は除外）。出典のない目安「現行USA 8万〜18万円・Custom Shop 15万〜40万円・ヴィンテージ数十万〜数百万円」を本文・FAQ（表示＋JSON-LD）とも実績の記述に置換。
  - 判断待ち（報告のみ）: /articles/gibson-flyingv-kaitori/（ヤフオク中央値型）が同じ「フライングV 買取」を受けるカニバリ。統合・301 は親判断。
- /articles/roland-kaitori/（「ローランド 電子ピアノ 買取」12@13.8）: 11/11 変更以降の個別変更なし。冒頭の掲示表は家庭用 HP/LX/RP の掲示が無かった → 高く売れるドットコム /gakki/denshi-piano/roland/ の電子ピアノ実績6件（HP603 2017年製 5,000・RP501R 2016年製 8,000・DP90S 2015年製 7,000・FP-60X 2022年製 20,000・RD-88 2023年製 40,000・RD-700NX 訳有 17,000円、10/22〜10/29）を h3 で追加。title 不変。更新日/dateModified 11-22。
- nagoya-gakki-kaitori は 11/18（ceeb3afe）・11/19（12275823 ロッキン栄の支払い）の個別変更があるため触らず。
- 競合（WebSearch・US 経由）: 日本の SERP 順位は取れず。おたからや（Flying V 1978 は ASK）・高く売れるドットコムの実績一覧が出た。
- 計測リンク out html t.felmat 6658・fmcl 3070・fmimp 3500（変更前と一致）、ページ別 Flying V 16→16・roland 28→28。precheck 全項目OK。可視テキスト差分は2本＋sitemap。deploy は rsync --delete --exclude=.git --exclude="*.txt"・`git add -u`＋新 buildId を明示 add。push 12:54 → 本番 12:55 反映（新 title 8・旧「8万〜18万」0）。Indexing 未送信（親）

### 2026-11-23 深夜02時の回 kwexp（競合ベンチマーク型の作成・追加の回・競合 gakkiou.com の初回）：新規5本（src acf5e16f / deploy e8034b6cf）
- queue（11/22 gakkiou 棚卸し）の status 空欄12語を上から。「高く売れるドットコム 評判」は hold のまま
- skip 7語（「フルート／サックス／クラリネット／トロンボーン／ホルン／オーボエ／ユーフォニアム メーカー」）: 買取の話で書けるのは「メーカー別の中古買取相場の差」だけで、既存の各楽器ページ（flute・saxophone・clarinet・trombone・horn・oboe・euphonium-kaitori）の title に「メーカー別査定額」「メーカー別の価値」とあり意図が重なる（sites-tomomi-2 のサイト別注意どおり）
- `/articles/yamaha-trumpet-kaitori/`（ヤマハ トランペット 買取・16・brand）: **島村 型番「YTR」69行→トランペット64行**（A 中央値82,500・シリーズ別、掲示は6000番台以上のみ＝2330/3335 等の入門機は掲示なし）＋ヤフオク200件を型番別（YTR-135 23件 8,500・1335 27,450・2335 47,840・4335G 109,064・8335 系 180,088）＋楽器の買取屋さん ヤマハ TP 事例100件（中間 51,250）＋ヤマハ公式の希望小売価格（2330 96,800・3335 126,500・8335 467,500/8335S 495,000/G 473,000/GS 500,500・9335 649,000）
- `/articles/yamaha-flute-kaitori/`（ヤマハ フルート 買取・16・brand）: **島村 型番「YFL」94行→フルート92行**を百の位別（500番台 70,000・600番台 96,000・700番台 145,000・800番台 155,000、200/300番台は掲示なし）＋ヤマハ公式の材質（200 白銅／300 頭部管銀／400 頭部管・管体銀／500 頭部管銀・管体白銅／600 頭部管・管体銀／700 総銀製／イデアル 817 1,650,000〜）＋**H足部管の有無29組（H ありが高い23・同額5・低い1）**＋ヤフオク200件（200番台 82件 中央値13,531）＋楽器の買取屋さん29件
- `/articles/yanagisawa-wo2-kaitori/`（ヤナギサワ WO2・72・model）: ヤナギサワ公式 A-WO2 506,000/SP 770,000・S-WO2 583,000・T-WO2 605,000（ブロンズブラス「ライト仕様」、AC140/TC180 標準付属）＋島村 型番「WO2」19行（A-WO2 A166,000＝標準価格の約33%・**A-WO2SP 131,000＝ラッカーより低い**・T-WO2 185,000・WO20 との差）＋ヤフオク中古 アルト17件 中央値277,200・テナー5件 385,001＋楽器の買取屋さん ヤナギサワ86件（型番なし）
- `/articles/lacquer-silver-plate-kaitori/`（ラッカー メッキ 違い・24・howto）: 査定への影響として作成。**島村の YAS/YTS/YTR/WO2 から同じ型番・同じ製造期間のラッカー／銀メッキ36組を突き合わせ＝銀メッキが高い25・同額6・低い5、差の中央値 約7%**。ヤナギサワ A-WO2（−21.1%）・A-WO20（−12.3%）は新品で銀メッキが38〜52%高いのに掲示は逆転。ヤマハ YAS-62/62S・YTR-8335/S/G/GS の公式の仕上げ説明と希望小売価格。ラッカーのはがれがどのランクかは記載なしと明記
- `/articles/mouthpiece-kaitori/`（マウスピース 買取・32・howto）: ヤフオク4検索591件→マウスピース単体345件をブランド別（オットーリンク メタル49件 19,000・ラバー35件 15,000・メイヤー80件 14,410・セルマー33件 8,250・バック29件 3,850・ヤマハ33件 3,740、サックス用242件 14,800／トランペット用86件 3,970）。NY/USA/ヴィンテージ表記は1.7〜2.2倍。売り先＝イシバシ「各種マウスピースなどの買取」・楽器の買取屋さん事例1件・島村は掲示0件
- ⚠️ 楽器の買取屋さんの事例一覧は Python urllib だと 403（curl は 200）→ curl で取得（UA 偽装はしていない）。一覧ページによって取得件数が揺れるので5秒間隔で取得。YTR は11ページ中10ページ目が0件で止まった＝「一覧から取得できた100件」と表記
- 導線: relatedSlugs 末尾に追加（trumpet・ytr8335→ヤマハTP、flute・muramatsu→ヤマハFL、yanagisawa・awo10・saxophone→WO2、sax・yas62・kangakki・ytr8335・awo10→ラッカー、trumpet・sax・kangakki・fuzokuhin→マウスピース）。新規の先頭は既存の親（trumpet・flute・saxophone・kangakki）。gen-related-groups.py の変化は新規5本の追加のみ（kangakki 群が2→4本）
- sitemap 494→499（lastmod 2026-11-23 は新規5＋TOP・記事一覧・導線9本。gakki-fuzokuhin は sitemap 外）。precheck 全項目OK（615ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat 6658→6698（新規5本×8）。Indexing は親がまとめて送る
- push 02:22 → 本番 02:23 反映。5本とも 200・h1 一致、本番 sitemap 499 URL、trumpet-kaitori から新規への導線あり

### 2026-11-23 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/23 に／千葉ギター（guitar-kaitori-chiba）を公式で再照合（src 3d3942cb・850d3e55 / deploy 9f1b60719）
- ティファナ 11/23: tifana.net/shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/22 → 11/23（334 ファイル＋生成器 CHECKED・1,099 か所。日付を正規化した −/＋ 行が一致）。「宅配買取は…時点で一時停止中です（公式のお知らせ）」型3か所（kawai-rx2・conn・RecommendedServices）も含む
- guitar-kaitori-chiba 公式 11/23: ティファナ /visit/ 千葉県＝相談地域6市（市川・船橋・松戸・柏・流山・浦安）・千葉市なし、/access/ 店舗は東京都12・埼玉県3＝本文と一致。ウリエル /visit/「関東エリア…千葉県」「※一部対応できない市町村がございます」「出張料・査定料無料」＝一致 → 確認日 10/25→11/23・更新日・dateModified（07-04→11-23）・sitemap
- 🔍 報告のみ: 同ページの比較表 ティファナ「出張/店頭/宅配」と「宅配買取 ── 全国どこからでも」節にティファナ宅配停止の注記なし（指示外で未変更）。次の地域は shinjuku（11/5）
- 計測リンク t.felmat 6698（deploy 前＝out）。precheck 全項目OK。push 09:39 → 本番 09:51 反映確認

### 2026-11-23 12:00 成長ルーチン：横浜・川崎・神戸の冒頭に「楽器の買取屋さん」の答え＋3市の公式買取事例／店舗ページの「倉庫のみ」定型文の消滅を反映（src 1109a0a9 / deploy c812da737）
- 対象（GSC 10/24〜11/20）: yokohama「楽器の買取屋さん」133@8.0c1・「楽器の買取屋さん 横浜」127@8.5c0・「楽器の買取屋さん 店舗」42@8.5／kawasaki「楽器の買取屋さん」61@6.0c0／kobe「楽器の買取屋さん」35@7.5・「楽器 買取 兵庫県」19@6.6。git log --since=11/13 は3本ともティファナ注記の日付一括と kwexp relatedSlugs のみ。**title は3本とも不変**（横浜はクリック計11前後）
- 公式 11/23（curl 200）: /area/kanagawa/yokohama/・/kawasaki/・/area/hyogo/kobe/＝「神奈川県全域／兵庫県全域が出張買取の対象」・各市の買取事例12件・近隣店舗（神奈川＝横浜・厚木・板橋、兵庫＝門真・高松・名古屋守山）。/kaitori/shop/（横浜・厚木〈事前予約制〉・心斎橋・門真あり）、/kaitori/trip/（最短即日30分・キャンセル料なし・クーリングオフ8日）、トップ（出張費・査定料・搬出費用無料・キャンセル料なし）、/company/（UNI SOUND・新山下・古物番号）、/kaitori/deliv/（着払い・24時間以内振込・返送料負担・住民票の写し）＝表の各行と一致
- 🔍 店舗ページ（/kaitori/shop/yokohama/・atsugi・kadoma・shinsaibashi・ueno）に「店舗を持たず買取用の倉庫のみ」の定型文が無くなっていた（「待ち時間なしでご案内」「ご来店予約」あり）→ KaitoriyasanInfo 店頭行と横浜早見表の注記を訂正（kawaguchi も同じ部品なので表示が変わる＝誤記訂正）
- 実装: 3ページの冒頭 cream 枠を案内文から「答え」（所在地・営業時間・出張対象・費用/キャンセル料・事例件数・確認日）に。KaitoriyasanInfo に yokohama/kawasaki/kobe の extraRow（各市の事例4件＋計12件）・ASOF 11/13→11/23。kawasaki description を楽器の買取屋さんの答えから、kobe description に「神戸市を含む兵庫県全域」。dateModified・更新日 11-23
- WebSearch（米国経由）: 「楽器の買取屋さん 横浜」は uridoki（★評価つき列挙）・島村各店・高く売れるドットコムの横浜の買取実績。「楽器 買取 兵庫県 おすすめ」は hikakaku の業者一覧のみ。順位は取れない。うちに無かった「地域の買取実績」を公式の事例で足した
- 計測リンク out html t.felmat 6698・fmcl 3090・fmimp 3520（deploy 前＝out 後で一致）、ページ別 横浜36・川崎32・神戸32・川口12 不変、ソース 1140 不変。precheck 全項目OK（615ページ）。可視テキスト差分は4本（横浜・川崎・神戸・川口）のみ。sitemap は朝の一括で 11-23 済み。deploy は rsync --delete --exclude=.git --exclude="*.txt"・`git add -u`＋新 buildId を明示 add。push 12:15 → 本番 12:17 反映（答え枠・事例あり／「倉庫のみ」0）。Indexing 未送信（親）

### 2026-11-24 朝ルーチン：ティファナ宅配は停止継続で確認日を 11/24 に／新宿（shinjuku）を公式で再照合（src a28b0bca / deploy 1f8467d6f）
- ティファナ 11/24: tifana.net/shipping/ に「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 注記 11/23 → 11/24（333 ファイル＋生成器 CHECKED・866 か所＋1。日付を正規化した −/＋ 行が一致）。置換は停止注記の文型だけ（「確認・再開時期の記載なし」「時点は/時点で一時停止中」「時点で公式サイトのお知らせにより一時停止中」「宅配買取は一時停止中（公式のお知らせ・…確認）」）。千葉ギターの「各社公式・2026年11月23日確認」・KaitoriyasanInfo の 11/23 等は対象外で不変。東京・埼玉テンプレの「10月22日確認」（明日の既定案）・楽器の買取屋さん 26→23店（同）は触っていない
- shinjuku 公式 11/24（curl 200）: 早見表5店＝イシバシ新宿店（新宿3-3-2 地下鉄会館ビル・C4 徒歩0分・新宿駅徒歩5分・予約なし可・12:00〜20:00、買取の流れ＝店頭は即日その場で現金／高額は振込・現金書留）・中古楽器堂 新宿本店（西新宿1丁目2-13 山田ビル2階・西口徒歩約3分・店頭 11:00〜18:30・電話24時間・店舗買取は事前予約）・島村 新宿PePe店（歌舞伎町1-30-1 西武新宿ペペ6F・11:00〜21:30・査定 13:30〜18:00・振込のみ/現金なし/10万円以上は1週間程）・クロサワ 日本総本店（百人町1-10-8・平日土 11-20/日祝 11-19「(土曜日を除く)」）・ハードオフ新宿マルイメン（新宿5丁目16-4・E2 徒歩約3分・東口徒歩約10分・11:00〜20:00・年中無休）＝全一致 → 確認日 11/5→11/24（2か所）・店舗説明の 11/4→11/24（2か所）・更新日/dateModified 11-24。title・description 不変
- 🔍 報告のみ: ハードオフ新宿マルイメンは引き続き「出張買取 実施なし」と「出張買取を行っております」の併記（11/15 と同じ）。島村「地域最大級の品揃え」は出典なし（未変更）
- 計測リンク out html t.felmat 6698・fmcl 3090・fmimp 3520（deploy 前＝out 後で一致）。precheck 全項目OK。sitemap lastmod 231 URL を 11-24（ティファナ注記の変わったページのうち sitemap にあるもの）。deploy は rsync --delete --exclude=.git --exclude="*.txt"（削除は旧 buildId のみ）・`git add -u`＋新 buildId。push 10:08 → 本番 10:09 反映（shinjuku「2026年11月24日に各店の公式で確認」・TOP/zama 11/24・旧 11/23 0）
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」）＝誤検知（未変更・11/24 本番で原文確認）。次の地域は確認日の古い順に（東京・埼玉テンプレは既定案と一緒に）

### 2026-11-25 深夜02時の回 kwexp（競合 gakki-takakuureru.com の初回）：新規5本
- queue（11/24 棚卸し）の status 空欄7語を上から。「高く売れるドットコム 評判」は hold のまま。重複は own-pages・GSC 90日・app/ で確認（三線・琵琶・ベリンガーは本文の言及0、防音室は miki・shimamura 等の窓口説明のみ、スタジオ機材は dtm-kizai〈cat=18〉・mixer・microphone の個別のみ、ピックアップは専用ページなし）
- skip:「楽器メーカー 一覧」＝メーカーの名簿（日本の楽器メーカー比較）が意図で、メーカー別の中古買取相場の差として書ける語ではない（sites-tomomi-2 のメーカー語ルール）。「琵琶 買取」は5本の上限で未着手（空欄のまま）
- `/articles/bouonshitsu-kaitori/`（112・instrument→inst:piano）: **島村 /used/gakki/soundproof/**（対象＝ヤマハ セフィーネII/IIev/NS・ウッディミニ/ボックス、カワイ ナサール。簡易防音室は対象外。製造11年以上は不可の場合あり・喫煙/ペット/カビ/解体済は不可・解体搬出運搬は差し引き・2週間後振込・下取10%UP）と **三木 design.miki.co.jp/purchase/**（アビテックス歴代＋販売期間・近畿圏原則・1週間以内振込・ナサール/だんぼっち不可）を比較。11年基準＝おおむね2015年以前製造。ヤフオク「防音室」「アビテックス」113件→ユニット型15件 中央値82,000（14件が解体済/引取限定）・簡易50件 34,900。楽器の買取屋さん事例2件（2018）
- `/articles/sanshin-kaitori/`（40・instrument→inst:wagakki）: ヤフオク「三線」200件→本体49件 中央値16,500。本皮表記13件 25,280・人工皮18件 10,890・棹材表記（黒木/黒檀）9件 45,000。「三線」は尺八（銀三線）・鉄道模型（三線式）が混ざる＝除外必須。島村 型番「三線」0件、楽器の買取屋さん 和楽器の取扱いカテゴリに三線（事例0）、ウリエル「三線袋・駒・撥など付属品がそろっていると査定に有利」
- `/articles/behringer-kaitori/`（32・brand→inst:synthesizer）: **島村 brand=1060 全37行**（cat=13 シンセ21 A中央値22,000・SYSTEM 55 148,000、cat=16 PA 16 同11,000）。ほかのカテゴリーのブランド選択肢にベリンガーなし。ヤフオク273件→単品189件 中央値4,200（シンセ/リズムマシン10件 27,235・XENYX 18件 3,450）
- `/articles/studio-kizai-kaitori/`（16・instrument→inst:microphone）: **島村 cat=16 全866行**（区分別：アウトボード175 37,000・ミキサー112 26,000・スピーカー264 24,000・マイク269 21,000・ヘッドホン46 16,500／ブランド別 NEUMANN 177,500・SSL 123,000・GENELEC 54,000）。B/A 84%・C/A 59%。島村 PA ページ「ピュアオーディオ・ホームシアターは買取不可」、楽器の買取屋さん レコーディング・PA・DAW 43件
- `/articles/guitar-pickup-kaitori/`（16・instrument→inst:guitar）: ヤフオク6検索570件→単体267件・主要5ブランド254件 中央値10,500（Gibson 21,500・EMG 14,900・DiMarzio 10,000・Duncan 9,500・Fender 9,000、Gibson の年代表記7件 45,000、セット57件 17,500）。「〜搭載」「交換」のギター本体が大量に混ざる＝除外必須。イシバシ買取に「ギター・ベース用ピックアップ」、島村は掲示なし
- 導線: relatedSlugs 末尾に追加（piano・grand-piano→防音室、wagakki・shamisen・minzoku→三線、synthesizer・mixer→ベリンガー、dtm-kizai・microphone→スタジオ機材、gakki-fuzokuhin・effector→ピックアップ）。⚠️ miki-gakki に防音室を足すと防音室が miki の「親」になり miki が既存グループから抜ける → 足さない。スタジオ機材の先頭を dtm-kizai／audio-interface にすると family:DTM・DJ機材 が割れる → microphone を先頭に。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 499→504。precheck 全項目OK（620ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat 6698→6738（新規5本×8）。Indexing は親がまとめて送る

### 2026-11-25 深夜04時の回 kwexp（競合 gakki-takakuureru.com・2回目）：新規1本（src 746807e8・842b3d8b / deploy cecf37fd4）
- queue の status 空欄は「琵琶 買取」1語のみ（02時の回で上限のため未着手だった語）。重複は own-pages・GSC 90日・app/ で確認（琵琶の言及0）
- `/articles/biwa-kaitori/`（琵琶 買取・16・instrument→inst:wagakki）: **ヤフオク カテゴリー 和楽器＞琵琶（auccat=2084305875）終了180日間 198件を全件取得**→本体114件 中央値27,740。薩摩のみ表記20件 50,750・筑前のみ43件 20,000・表記なし/両方51件 20,500。筑前の五弦23件 40,000／四弦23件 16,000。桑13件 45,000。撥の単品32件 13,500。中国琵琶（ピパ）量産品9件はすべて2万円以下。除外＝撥・台・弦・ケース・教本の単品53・中国琵琶12・ジャンク14・正倉院レプリカ2・月琴2・セット1
- 買取の扱い（公式 11/25）: おたからや 参考買取価格「琵琶 和楽器」（2019/5/26 時点・**金額は ASK 表示**。HTML コメント内に 181,000 があるが表示されていないので使わない）／ウリエル 和楽器の評価ポイント（琵琶の名前なし）／楽器の買取屋さん 和楽器の取扱いカテゴリ＝三味線・尺八・三線・和太鼓・笙（琵琶なし）／島村 型番「琵琶」0件
- ⚠️ ヤフオク closedsearch の SSR は1ページ20件しか返さない（n=100 でも20件）→ b=1,21,…,181 の10ページを3秒間隔で取得。行の抽出は `_cl_link:ib` だけだと3件しか取れない（ページ内の他リンク種別 tc/ic 等で cid・catid・p= を拾う）。TC楽器（tcgakki.com）の琵琶商品ページは 429（local_rate_limited）→回避せず不使用
- 導線: relatedSlugs 末尾に追加（wagakki・shamisen・sanshin→琵琶）。新規の先頭は wagakki-kaitori。gen-related-groups.py の変化は新規1本の追加のみ
- sitemap 504→505。precheck 全項目OK（621ページ）・trust-audit check_page 指摘0・heading-lint 新規分0。t.felmat 6738→6746。push 04:08 → 本番 04:09 反映（200・h1 一致・本番 sitemap 505・wagakki から導線あり）。Indexing は親がまとめて送る

### 2026-11-25 朝ルーチン：既定案（11/24 宣言）＝楽器の買取屋さん 26→公式23店／東京・埼玉54本のティファナ確認日を毎日更新に含める／ティファナ宅配停止継続で注記 11/25（src a22e1e96 / deploy ddf4b21d5）
- 楽器の買取屋さん 公式 11/25: /kaitori/shop/・/company/ とも店舗リンク23（甲府千塚・金沢・奈良神殿なし。/kaitori/shop/kanazawa・nara は 301→/kanazawa/・/nara/、kofu 404）。23店の住所の市区は hyoban の表と全一致。事前予約制は8店（群馬桐生・厚木・新潟・福井花堂中・長野松本・富士津田・広島・鹿児島）→ gakki-no-kaitoriyasan SHOPS 26→23・SHOPS_ASOF 10/22→11/25・metadata description 23店舗／hyoban 表「全国26店舗」→23・店舗表から3店を外す・予約制 10→8店・「2026年10月22日時点／公式掲載26店舗」→11/25・23。dateModified 両ページ 11-25
- 渋谷/新宿の食い違い: 公式 /area/tokyo/ の近隣店舗＝池袋・板橋・上野 → 新宿の「上野店・池袋店」に板橋店を足し確認日 11/25（渋谷は既に3店で一致・未変更）。島村 shimamura「対象店舗26店」は島村の話で別物
- ティファナ 11/25: tifana.net/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503 → 注記 11/25。**今日から東京・埼玉54本の「宅配買取は一時停止中（公式のお知らせ・D確認）」も毎日の置換対象（10/22→11/25）**。⚠️ 11/24 の置換は \u エスケープ形（JSON-LD の FAQ「なお、ティファナの宅配買取はD時点で一時停止中です」232か所）を取りこぼし 11/23 のまま本番に出ていた → 今日まとめて 11/25 に。置換は 1,152 か所・387 ファイル＋生成器 CHECKED（日付を正規化した −/＋ 行が一致）。毎日の置換は文型5つ×（リテラル・\u エスケープ）で行うこと（scripts/update-tifana-pause-date.py: 「（D確認・再開時期の記載なし）」「D時点は一時停止中」「D時点で一時停止中」「D時点で公式サイトのお知らせにより一時停止」「一時停止中（公式のお知らせ・D確認）」）
- 本番 out の停止注記: 11/24 2,358→0・11/23 464→0・10/22 108→0・11/25 2,946。計測リンク out html t.felmat 6746・fmcl 3114・fmimp 3544（deploy 前＝out＝deploy 後）、ソース 1140 不変。precheck 全項目OK（621ページ）。sitemap lastmod 272 URL 変化
- 点検 C3 /author/ は 11/8〜 と同じ否定文（「個人の執筆者や経歴ではなく」「掲載していないもの 執筆者・監修者の個人名…」）・本番 Person 0＝誤検知（未変更）

### 2026-11-26 朝ルーチン：ティファナ宅配は停止継続で注記 11/26／楽器の買取屋さん 都内3店を再照合（src 2f1d6653 / deploy 770c7fa20）
- ティファナ 11/26: tifana.net/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → `scripts/update-tifana-pause-date.py . 2026年11月26日 --apply`（1,152か所・387ファイル＝11/25 と同数・全部 11/25 から）＋生成器 CHECKED。東京・埼玉54本（一時停止中（公式のお知らせ・D確認））55か所を含む。out の 11/25 停止注記 0
- 楽器の買取屋さん 公式 11/26: /area/tokyo/ の近隣店舗＝池袋・板橋・上野、/kaitori/shop/ の東京都の住所は 台東区上野7丁目・豊島区西池袋1丁目・板橋区前野町1丁目の3つだけ → 渋谷・新宿とも「上野・池袋・板橋」で一致（未変更）
- バイセル（buysell）は app/components/data に言及0＝掲載業者ではない
- 計測リンク out html t.felmat 6746・fmcl 3114・fmimp 3544（deploy 前＝out＝deploy 後）・ソース 1140 不変。precheck 全項目OK。sitemap lastmod 272 URL を 11-26。rsync は set -e のスクリプトで dry→deleting は旧 buildId のみ

### 2026-11-27 朝ルーチン：横浜 持ち込み早見表4店を公式で再照合／ティファナ宅配は停止継続で注記 11/27（src d2d62d24 / deploy 5e2993bac）
- 機械点検「10日より古い」（yokohama 10/18）: 公式 11/27 でイシバシ横浜（/kaitori/tentou/yokohama.html・/kaitori/tentou/ の現金/50万以上振込・ピアノ等不可・1938年創業）、クロサワ横浜（/sh_hama/・モアーズ4F・11〜20時・支払い記載なし）、島村ビブレ（/shop/yokohama/used/・振込のみ・10万以上1週間・スムーズ13〜18時・UP条件）、楽器の買取屋さん横浜店（/kaitori/shop/yokohama/・/area/kanagawa/yokohama/ 事例12件・神奈川全域）＝一致 → 確認日 11/13・11/23 → 11/27
- 訂正2件: ①島村「2026年10月18日時点ではローランド電子ドラムの買取10%UP」→ 公式の実施中4件（11/1〜11/30・Gibson/K.Yairi/Headway アコギ、Ibanez/ESP/MUSICMAN エレキ、FREEDOM/dragonfly ベース、Fulltone/Pro Co/Universal Audio/One Control エフェクター。⚠️11/30 で終わるので 12/1 以降に要再確認）②早見表 楽器の買取屋さん（店頭）「身分証明書のコピーと住民票の写しの送付が必要」は宅配の条件 → 店舗ページ「本人確認書類いずれか一点をお見せください」に。KaitoriyasanInfo（ASOF 11/23・共通部品）は未変更
- ティファナ 11/27: /shipping/「…システムリニューアルのため一時停止しております。」・online 503 → update-tifana-pause-date.py 1,152か所・387ファイル＋CHECKED。ビルドは他サイトと並行で 16 分（1回目は 10 分枠で中断→再実行）。計測リンク out t.felmat 6746・fmcl 3114・fmimp 3544・ソース 1140 不変。precheck 全項目OK。本番 10:20 反映。点検 C3 /author/ は同じ否定文・Person 0＝誤検知（未変更）

### 2026-11-28 朝ルーチン：既定案＝千葉ギターにティファナ宅配停止注記／注記 11/28／点検 10日超 2件（gakki-case-kaitori・kobe）を公式で再照合（src 3edb8993・e3c574e8）
- 既定案（11/27 宣言・回答なし）: guitar-kaitori-chiba の比較表「買取方式」ティファナ欄を「出張/店頭/宅配（宅配はD時点で一時停止中）」、「宅配買取 ── 全国どこからでも」節の後に他326ページと同じ注意枠（D確認・再開時期の記載なし）。どちらも update-tifana-pause-date.py の文型なので毎日の置換に乗る
- ティファナ 11/28: www.tifana.net/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」・online.tifana.net 503・トップに停止/再開の文言なし → 1,154か所・388ファイル（11/27 の 1,152＋千葉2）＋CHECKED
- 07:00 点検「10日超 2/12」: ログ（/tmp/daily-site-check.log）は例の1件しか残らない。抜き取りは random なので2件目は特定不可 → out 全頁で同じ判定を流すと19本（kobe 10/18 が最古、他は 11/14〜11/17）。gakki-case-kaitori と kobe を対応。①gakki-case: イシバシ買取価格検索は reuse.ishibashi.co.jp/ja/search に移転（旧 kaitori_search.php は 301）。API（api.reuse.ishibashi.co.jp/api/v1/storefront/items/search?limit=60000・キーワード絞り込みはクライアント側）で抜粋7件の美品/良品/並品が全て同じ → ISHI_SEARCH を新URL・「7件の価格は11/28時点でも同じ」・117件ヒットは 11/17 の観測と明記。ヤフオク集計（11/17 取得・106件）は取り直していないので日付不変。/kaitori/・クロサワ takuhai・島村 /used/ の記載も一致。dateModified 11-28 ②kobe: 島村 三宮オーパ「10/18 時点ローランド電子ドラム10%UP」→公式の現行4件（アコギ/ギター整理/ベース/ペダル）。営業時間 11-21・振込のみ一致。残り17本（11/14〜11/17）は未対応
- 点検 C3 /author/ は同じ否定文・Person 0＝誤検知（未変更）

### 2026-11-28 20:00 kwexp（競合 epco-inc.co.jp の初回・20時の回）：新規5本（src b480ed02 / deploy a504c0040）
- queue（11/28 02時 epco 棚卸し・作れる23）の status 空欄を上から6語。decisions-20261128.json の check どおり。重複は own-pages・GSC 90日・app/ で確認（寿命・粗大ごみ・古い・大阪・福岡の電子ピアノ語は GSC 0・専用ページなし。denshi-piano-kaitori の「年式による価格差」表は出典なしの目安のみ＝未変更）
- skip:「電子ピアノ 処分 無料」＝同じ回の denshi-piano-sodaigomi（粗大ごみ・出張買取・有料引取の費用比較）と意図が重なる
- `/articles/denshi-piano-jumyou/`（704・howto→inst:denshi-piano）: 補修用性能部品の保有期間＝ヤマハ 8年（P-145BT 取説 PDF・有寿命部品の例）／カワイ 5年（/support/service/ep/repair/）／ローランド 6〜8年（補修対応に関して）／カシオ ピアノ8年・木製鍵盤10年（修理サービス利用規約 第12条）。**ローランド「機種別経過年数＆修理対応期間一覧」（2026年11月現在・3,159行）から保有期間8年の電子ピアノ系 307型番（HP/HPi/LX/RP/F/DP/FP/GP/KF・色違い別）を製造完了年別に集計＝2017年以前 203型番すべて×・2018年 4中3×・2019年 17中14〇（HP601 だけ×）・2020年 〇8△2（FP-30）・製造中54〇**。一覧冒頭に「6年：お預かり修理終了／8年：出張修理終了」
- `/articles/denshi-piano-sodaigomi/`（208・howto→inst:denshi-piano）: 5市区の公式＝大阪市 1,000円（手数料一覧 2026/10/29。品目別収集区分は小型家電リサイクル回収〈宅配・有料〉が先、ピアノ＝収集しません）・福岡市 1,000円（エレクトーン・電子ピアノ〈イス別〉・持ち出しサービス 屋内500/玄関300）・秋田市 1,500円（目安・R4.10.3）・中央区 1,800円（重さ70kgまで・PDF）・名古屋市 2,000円（脚付き・9/30）。買取側＝島村（引き上げ基本料無料・オプション有料は買取額から差引・8年以上不可→有料引取）・楽器の買取屋さん（出張費・査定料・搬出費用無料）・高く売れるドットコム（5年目安）。⚠️ 横浜市・札幌市は手数料一覧の URL 404／検索で金額を取れず不使用。相模原・広島の一覧に電子ピアノの行なし
- `/articles/furui-denshi-piano-kaitori/`（136・howto→inst:denshi-piano）: 年式の基準＝島村 8年以上不可（ラベルの年・年単位）・ブックオフ 5年以上対象外・高く売れるドットコム 5年目安（人気シリーズは相談可）・山野は鍵盤不可。**高く売れるドットコム /gakki/denshi-piano/・/clavinova/・/roland/ の実績のうち商品名に製造年がある20件（8/19〜11/17）を経過年数で整理＝8年以上11件 5,000〜25,000円 中央値15,000（CLP-280 2007年製 5,000 が最古）／8年未満9件 中央値12,000**（古い側はクラビノーバ中心で機種構成が違うと明記）。⚠️ イケベ /Page/reuse_purchase_method.aspx から「古い電子楽器」の文言は消えていた（PSE なし不可のみ）＝electone-shobun の記載は要再確認（未変更）
- `/articles/denshi-piano-kaitori-osaka/`（88・region→pref:大阪府）・`/articles/denshi-piano-kaitori-fukuoka/`（72・region→pref:福岡県）: 業者2社以上の条件＝島村（電子ピアノ出張の対象地域に大阪府・福岡県）・楽器の買取屋さん（/area/osaka/・/area/fukuoka/「全域が出張買取の対象」・取扱いに電子ピアノ）・高く売れるドットコム（/flow/visit/ 出張エリアに大阪・福岡）の3社。実績＝大阪 CLP-635WA 2018年製 20,000（10/6）／福岡 PX-S1100 2021年製 12,000（11/4）・楽器の買取屋さん ヤマハ 11,500（2025/10/8）。各市の粗大ごみ。楽器の買取屋さん 電子ピアノ事例一覧はページによって取得件数が揺れる（取得できた33件と表記）
- 導線: relatedSlugs 末尾に追加（denshi-piano-kaitori→新規5本、osaka/fukuoka-gakki-kaitori→各県、electone-shobun・gakki-shobun-houhou→粗大ごみ、roland-denshi-piano→寿命、kowareta→古い）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 505→510（lastmod 11-28 は新規5＋導線7本）。precheck 全項目OK（626ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。ビルドは peatbid の長時間ビルド（20:17〜・21:50〜 各1時間超）でロック待ち、21:48 に1分で完了。push 22:35 → 本番 22:36 反映（5本 200・h1 一致・本番 sitemap 510）。Indexing は親がまとめて送る
- 🔍 未反映（次の回で）: furui-denshi-piano-kaitori の「8年以上と8年未満で中央値に大きな差は出ていません」は実際 15,000円 vs 12,000円＝「8年以上のほうが高い（機種構成の違い）」に直したいが、再ビルドのロックが 23:30 までに取れず見送り
- 22:5x 親（tomomi-2）が上の 🔍 を反映：furui-denshi-piano-kaitori の文を「中央値は8年以上 11件 15,000円・8年未満 9件 12,000円で古い年式のほうが高い（機種構成の違い）」に訂正（src 7d441aa5 / deploy a11f17b1c・precheck 全項目OK・本番 22:56 確認）

### 2026-11-29 深夜02時の回 kwexp（競合 epco-inc.co.jp・2回目）：新規5本（src e38c5ff5・7d70adfe / deploy f73f231d19）
- queue の status 空欄17語を上から5語（東京・運ぶ・神奈川・広島・千葉）。decisions-20261128.json の check どおり。重複は own-pages・GSC 90日・app/ で確認（いずれも専用ページなし。hikkoshi-gakki-shobun は楽器全般の処分で意図が別）
- 都道府県4本の業者2社以上の条件＝島村 /used/gakki/digital-piano/（対象地域に4都県。⚠️広島県は「庄原市、神石郡（神石高原町）を除く」）・楽器の買取屋さん（gakkikaitori.co.jp/area/<pref>/ 「◯◯全域が出張買取の対象」・FAQ「作業代、搬出費用なども一切掛かりません」・出張もその場で現金）・高く売れるドットコム（/flow/visit/ 出張エリア関東・中国、リユースセンター）の3社。⚠️ www.gakkikaitori.co.jp は 301→gakkikaitori.co.jp
- 実績＝高く売れるドットコム /gakki/denshi-piano/・/clavinova/・/roland/ の「◯◯県で買取」から抽出：東京6件（6,000〜30,000・中央値16,000・CA15R 2013年製 12,000）／神奈川2件（CLP-685B 50,000・CLP-545WA 2015年製 23,000）／千葉3件（CLP-735WA 2021 45,000・545WA 2016 15,000・280PE 2007 5,000）／広島は該当なし→楽器の買取屋さん /area/hiroshima/ の事例 KORG 電子ピアノ 23,000（2026/07/24 広島市）
- 自治体：中央区 1,800円（70kgまで）／横浜市は手数料を外部の「インターネット品目一覧」（検索フォームで金額取得できず＝金額は書かない）／千葉市 一覧（更新 2026/1/15）に電子ピアノの行なし・電子オルガン 1,560円／広島市 大型ごみ品目別一覧表（更新 2025/2/19）に電子ピアノの行なし・電子オルガン 1,250円
- `/articles/denshi-piano-hakobu/`（運ぶ・56）: 質量7機種＝ヤマハ P-145BT 11.1kg（取説）・CLP-835 57/845 60/875 71/885 87kg（つや出し +3kg。CLP-885/875/845/835 取説 data.yamaha.com …/CLP-885_owners_manual_Ja_B0.pdf。⚠️ jp.yamaha.com・usa の URL は 404/301、data.yamaha.com で取得）・カワイ CA401 58.0kg（梱包 80.0kg）・ローランド HP704 59.5kg（PE 61.0）。取説の「楽器の移動と設置」（2人以上・水平・底面を持つ・アジャスターを床から離す・ケーブルを外す・設置後ネジ確認・引っ越しは組み立て/解体どちらでも可）。中央区「70kgまで」を CLP-875/885 が超える。カシオ公式は 403（回避せず不使用）
- 導線: relatedSlugs 末尾に追加（tokyo→東京、yokohama・kawasaki→神奈川、chiba→千葉、hiroshima→広島、denshi-piano-kaitori→5本、denshi-piano-sodaigomi・hikkoshi-gakki-shobun→運ぶ）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 510→515。precheck 全項目OK（631ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。t.felmat out 6826（新規10本×8 で 11/25 の 6746 から＋80）。本番 5本 200・h1 一致・本番 sitemap 515・tokyo から導線あり。Indexing は親がまとめて送る

### 2026-11-29 深夜04時の回 kwexp（競合 epco-inc.co.jp・3回目）：新規5本（src a6f6fb98 / deploy 42aed61a7c）
- queue の status 空欄12語を上から（京都・埼玉・鹿児島・熊本・岡山・群馬）。decisions-20261128.json の check どおり。重複は own-pages・GSC 90日・app/ で確認（いずれも電子ピアノの専用ページなし）
- skip:「電子ピアノ 買取 鹿児島」＝公式で確認できたのは楽器の買取屋さん（県全域・鹿児島店）の1社のみ。島村 /used/gakki/digital-piano/ の対象地域に鹿児島なし・高く売れるドットコム /flow/visit/ の九州は福岡・佐賀・長崎・大分・熊本
- 業者2社以上の条件：京都・埼玉・熊本＝島村・楽器の買取屋さん・高く売れるドットコムの3社（⚠️島村は京都府「船井郡、綾部市、福知山市、宮津市、京丹後市、与謝郡を除く」→楽器の買取屋さん /area/kyoto/ はうち4市を対象の市に掲載）。岡山・群馬＝島村の対象外（中国は広島のみ・関東は東京/千葉/埼玉/神奈川のみ）→楽器の買取屋さん＋高く売れるドットコムの2社
- 実績：高く売れるドットコム /gakki/denshi-piano/ の京都府 PX-S1100WE 2025年製 10,000（11/4）のみ。埼玉・熊本・岡山・群馬は高く売れるドットコム3ページ・楽器の買取屋さん各県ページとも電子ピアノの事例なし＝「該当なし」と明記（熊本は福岡の実績へ誘導）
- 自治体：京都市告示第19号（R8.4.1 適用）電子ピアノ・電子オルガン・エレクトーン 脚付 2,000円／さいたま市 家庭ごみの出し方マニュアル R8 版＝電子ピアノ 粗大 ★5「鍵盤が2段までの大人2人で運べるものに限ります」・戸別 1品550円・持込 180円/10kg（R8.12まで）→240円（R9.1から）／熊本市 処理施設持込ページ（2025/9/8）＝扇田の受け入れない例に「電子ピアノ、エレクトーン、オルガン（事業ごみに限る。）」・家庭の大型ごみ手数料は取れず（書かない）／岡山市 粗大ごみの出し方＝戸別有料・持込無料・100kg超/1.8m超は断る場合・「ピアノ」は収集又は持込みできないもの／前橋市 ごみ分別ガイドブック（20250826修正版）＝電子ピアノの行なし・エレクトーン/オルガン 粗大・戸別1回3点まで無料
- 導線: relatedSlugs 末尾に追加（denshi-piano-kaitori→5本、kyoto/saitama-ken/kumamoto/gunma-gakki-kaitori→各県、denshi-piano-kaitori-hiroshima→岡山、-fukuoka→熊本、-tokyo→埼玉、-osaka→京都）。okayama-gakki-kaitori は noindex・RelatedArticles なしで未変更。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 515→520（lastmod 11-29 は新規5＋導線7本）。precheck 全項目OK（636ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。本番 5本 200・h1 一致・本番 sitemap 520・denshi-piano-kaitori から導線あり。Indexing は親がまとめて送る

### 2026-11-29 朝ルーチン（P1 点検「データが10日より古い」ikebe・ティファナ注記）
- `/articles/ikebe-gakki-kaitori/`：公式3ページ（買取方法 reuse_purchase_method.aspx・買取価格一覧 sax/trumpet）を11/29に curl で取得し、記事の全項目（4方式の支払い・注記、手数料20%/80%・最長3か月・約1週間、4店舗の住所、出張エリア全市名、18歳未満不可、買取不可品、本人確認書類4種、古物商許可番号2つ、掲示価格6件の金額と掲示日、件数 sax128/trumpet43、キャンペーン特典の文言）を照合→**食い違い0**。ASOF・dateModified を 2026-11-29 に更新。
- ティファナ宅配停止：tifana.net/shipping/ に「システムリニューアルのため一時停止」のお知らせが継続、online.tifana.net は 503（メンテナンス）→停止継続と判断し `scripts/update-tifana-pause-date.py . 2026年11月29日 --apply`（388ファイル・リテラル922＋JSON-LDエスケープ232）＋生成器の CHECKED を11/29に。
- 点検 /author/ C3 は「個人の執筆者や経歴ではなく…」という運営方針の説明への誤検知。変更なし。
- Indexing API は tomomi-2 の枠切れ（0/55）のため sitemap 再送信（204）で代替。

### 2026-11-29 20:00 kwexp（競合 epco-inc.co.jp・20時の回）：新規5本（src c2b5bd6c / deploy 027e9e738d）
- queue の status 空欄6語を上から5語（大分・奈良・滋賀・新潟・茨城）。decisions-20261128.json の check どおり。重複は own-pages・GSC 90日・app/ で確認（いずれも電子ピアノの専用ページなし）。残り空欄1語＝静岡（島村〈下田市等を除く〉・楽器の買取屋さん・高く売れるドットコムの3社を確認済み＝次の回で作れる）
- 業者2社以上の条件：奈良＝島村（吉野郡・宇陀郡・宇陀市・五條市を除く）・楽器の買取屋さん・高く売れるドットコムの3社／大分・滋賀・茨城＝島村の対象外→楽器の買取屋さん＋高く売れるドットコム／新潟＝高く売れるドットコムの /flow/visit/ 出張エリア一覧に新潟なし→島村（離島は対象外＝佐渡）＋楽器の買取屋さん（新潟店・佐渡市を対象に掲載）
- 実績：高く売れるドットコム /gakki/denshi-piano/ に「新潟県で買取」KORG PA300 15,000（11/16・商品名はシンセサイザー表記もあり明記）。他4県は3ページ・楽器の買取屋さん各県ページとも電子ピアノの事例なし（シンセの事例のみ注記）
- 自治体：大分市 分別事典 p18p49（2026/3）＝電子ピアノ「不」・袋に入らなければ持込か有料収集、有料収集 最低1,890円・屋内搬出なし（p15）・持込 10kgごと40円／奈良市 ごみ分別事典（R5.4 改訂・R5.3 時点と明記）＝電子ピアノ 大型ごみ○・持込①（ピアノは搬入不可）・2か月に1回6点・持込100kgまで無料／大津市 r8book008（2026/4）＝重さ区分 350/700/1,400/2,800円・エレクトーン 2,800円・1階まで→**hakobu の7機種の重さを区分に当てはめた表**（CLP-835/CA401/HP704 は1,400円、CLP-845 以上は2,800円）／新潟市 百科事典 p40（画像PDF・目視）＝「電子ピアノ・オルガン」粗大ごみ・大人2人で持ち上げられるもの・処理券100〜500円・自己搬入 R8.6.1 から10kgごと100円／水戸市 4737（2026/6/4）＝粗大 50kgまで・3辺合計3m未満1,000円/3〜5m 2,000円・3166 にオルガン/エレクトーンは処理不可（電子ピアノの品目名なし→ごみ減量課へ）。hakobu の据え置き6機種はすべて50kg超と明記
- 導線: relatedSlugs 末尾に追加（denshi-piano-kaitori→5本、shiga-gakki-kaitori→滋賀、-fukuoka→大分、-osaka→奈良、-kyoto→滋賀、-gunma→茨城・新潟、-chiba→茨城）。gen-related-groups.py の変化は新規5本の追加のみ
- sitemap 520→525（lastmod 11-29 は新規5＋導線7本）。precheck 全項目OK（641ページ）・trust-audit check_page 新規5本の指摘0・heading-lint 新規分0。deploy は set -e スクリプトで dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。本番 5本 200・h1 一致・本番 sitemap 525・denshi-piano-kaitori から導線あり。Indexing は親がまとめて送る

### 2026-11-30 深夜02時の回 kwexp（競合 epco-inc.co.jp・最後の1語）：新規1本（src 72eaaab4・c5453ceb / deploy 28581b5e33）
- queue の status 空欄は「電子ピアノ 買取 静岡」1語のみ → 作成。これで epco の queue 空欄0。decisions-20261128.json の check どおり。重複は own-pages・GSC 90日・app/ で確認（電子ピアノの静岡専用ページなし。shizuoka/hamamatsu-gakki-kaitori は楽器全般）
- `/articles/denshi-piano-kaitori-shizuoka/`（16・region→pref:静岡県）: 業者3社＝島村 /used/gakki/digital-piano/（静岡県※6「榛原郡吉田町、根本町、賀茂郡東伊豆町、河津町、西伊豆町、松崎町、南伊豆町、下田市を除く」⚠️公式表記「根本町」＝川根本町と判断し本文は川根本町＋注記）・楽器の買取屋さん（/area/shizuoka/「静岡県全域が出張買取の対象」・対象23市・県内 富士津田店）・高く売れるドットコム（/flow/visit/ 中部に静岡）
- 実績：楽器の買取屋さん Roland 電子ピアノ 100,000（静岡市 2026/04/22・型番なし）／高く売れるドットコム /gakki/denshi-piano/clavinova/ CLP-470 2011年製 訳あり 8,000（静岡県 9/19）。⚠️ 高く売れるドットコムの旧 URL /gakki/clavinova/・/gakki/roland/ は 404 → 現行は /gakki/denshi-piano/clavinova/・/roland/。/gakki/denshi-piano/ から「5年ほど目安」の文言は見当たらず（本ページは「製造年が新しいほど高くなる傾向」と記載）＝既存ページの「5年目安」は要再確認（未変更）
- 自治体：静岡市 ごみの分け方早見表 /gomi/hinmoku/02616.html＝電子ピアノ 葵区・駿河区／清水区とも「不燃・粗大ごみ」（エレクトーン 00399 も同じ・ピアノ 03192 は収集不可）。/gomi/s000679.html＝戸別収集（安倍6地区は集積所）・収集日の1週間前まで・1回7点まで。手数料の記載は見当たらず＝金額は書かない。早見表本体は JS（/gomi_product.xml）で品目URLを引いた
- 導線: relatedSlugs 末尾に追加（denshi-piano-kaitori・shizuoka-gakki-kaitori・hamamatsu-gakki-kaitori・denshi-piano-kaitori-kanagawa）。gen-related-groups.py の変化は新規1本の追加のみ
- sitemap 525→526（変更4本＋新規が 11-30。11/29 の related-groups コミット分で region 約270本の lastmod が 11-28→11-29 に）。precheck 全項目OK（642ページ）・trust-audit check_page 指摘0・heading-lint 0。deploy は set -e スクリプトで dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。本番 02:06 200・h1 一致・本番 sitemap 526・denshi-piano-kaitori から導線あり。Indexing は親がまとめて送る

### 2026-11-30 朝ルーチン（P1 点検「データが10日より古い」gunma・ティファナ注記）
- `/articles/gunma-gakki-kaitori/`（確認日 11/16）：公式を11/30に curl で再照合。ハードオフ 群馬9店（店名・住所・出張○×）・/sell/tentou/（予約不要・その場で現金）、島村 /shop/ 群馬3店（買取受付・太田は中古取扱 off）・/used/flow/visit/（群馬含む・単品3万/複数各2万）・/used/（店舗5%UP）・/used/flow/shop/（振込のみ）、楽器の買取屋さん /area/gunma/（県全域・出張は現金）・/kaitori/shop/（群馬桐生店）、イケベ・ティファナの出張エリアに群馬なし → 一致。**食い違い2点を公式どおりに**：①楽器の買取屋さんの事例は新しい順12件の掲載で、11/23 前橋市 YAMAHA その他の管楽器 46,000 が加わり 2/19 渋川市 Selmer 280,000 が外れた→表・FAQ（金額幅 〜265,000・品目）・「12件のうち8件（渋川1件）」②全国ハードオフ店舗検索（?t1=on 全15ページ）が 441件中○228件（旧 440/229）。ASOF・dateModified 11/30。⚠️ hardoff-gakki-kaitori の 440/229 は未変更（同じ数え直しが要る）
- ティファナ宅配停止：/shipping/ の「システムリニューアルのため一時停止」継続・online.tifana.net 503 → `update-tifana-pause-date.py . 2026年11月30日 --apply`（388ファイル・1154か所）＋生成器 CHECKED 11/30
- /author/ C3 は運営方針の説明への誤検知（変更なし）。計測リンク t.felmat 6914/634ページ 前後一致。precheck 全項目OK（642ページ）

### 2026-12-01 朝ルーチン（P1 点検「データが10日より古い」yamaha-clavinova・ティファナ注記）✅本番（src 186494be・224e14f6 / deploy 7b781c461b）
- `/articles/yamaha-clavinova-kaitori/`（公式確認日 11/15）：島村楽器 /used/gakki/digital-piano/ と ヤマハ公式（クラビノーバ一覧＝/musical-instruments/pianos/products/clavinova/・CLP-800シリーズ頁）を12/1に curl で再照合。島村＝買取不可4項目・ラベル位置・年単位区分・有料引取・本人住所のみ・指定業者が訪問・基本料無料（階段等有料・買取額から差引）・5%/10%UP・1週間後目安の振込・対象地域（北海道※一部市町・宮城・福島・関東4・新潟・石川・富山・東海4・近畿4・広島・福岡・熊本・佐賀・離島対象外）、ヤマハ＝CLP-800シリーズ（825/826/835/836/845/875/885）・CVP-905/909・CSP-255/275 → **食い違い0**。公式の確認日を新定数 CHECKED=12/1 に分け、ヤフオク集計の取得日 ASOF=11/15 は据え置き（集計し直していないため）。ヤマハ一覧の旧URL（/products/musical_instruments/…/index.html は転送）を転送先に。
- ティファナ宅配停止：/shipping/「システムリニューアルのため一時停止」継続・online.tifana.net 503・トップに停止/再開の文言なし → `update-tifana-pause-date.py . 2026年12月1日 --apply`（388ファイル・1154か所）＋生成器 CHECKED 12/1。sitemap 再生成（526・lastmod 12-01 が501）。
- 共有ビルドロックを peatbid が 09:21 から保持（next build は2時間半以上）→ 10:22 にいったん打ち切り、coordinator 指示で待ち直し。12:16 にロック取得→build EXIT0（12:18）→ロック返却。precheck（out／deploy）全項目OK（642ページ）・t.felmat deploy HTML 6914→6914。rsync は set -e スクリプトで dry（deleting は旧 _next のみ5件）→ --exclude=*.txt。本番（push 12:27→反映 12:36）: clavinova「2026年12月1日確認」4・旧「11月15日確認」0・注記「12月1日時点で一時停止」2／osusume・guitar-kaitori-chiba・TOP も 11/30 の注記0、robots 200、sitemap 526。Indexing は 429（枠切れ）→ sitemap 再送 204。
- /author/ C3 は運営方針の説明（個人の執筆者や経歴を掲載していない旨）への誤検知。変更なし。

### 2026-12-01 20:00 kwexp（競合 pianocenter.jp の初回・20時の回）：新規4本（src 464df97e / deploy 093f2f6eda）
- queue（12/1 02時 pianocenter 棚卸し・作れる54）の status 空欄を上から7語。decisions-20261201.json の check どおり（アコースティックピアノに絞る・電子ピアノ/楽器全般の既存ページは書き直さず相互リンク）。重複は own-pages・GSC 90日・app/ で確認（ピアノ処分は kodomo-piano-yameta が「子どもが辞めた時」・GSC「ピアノ 処分 後悔」2imp のみ＝意図別）
- skip 3: ユーロピアノ（ブランドか輸入販売会社か曖昧・買取での扱いを公式で示せない）／ピアノ 寿命（ヤマハ公式に年数の記載なし）／ピアノ 買取 福岡（県内拠点の業者を公式で2社確認できず・九州ピアノセンターは公式未特定。三木・ピアノの買取屋さんは対象地域のみ＝大阪と同じ業者の並べ替え）＝いずれも要確認
- `/articles/piano-shobun/`（1920・howto）: 板橋区 FAQ（適正処理困難物・申込不可）・名古屋市 粗大手数料ページ（排出禁止物）・広島市（ピアノ〈電子ピアノを除く〉・販売店か専門処理業者）・静岡市 03192（収集不可）の4市区表＋買取3社の費用条件＋**三木 標準買取価格一覧の「〜無料」13行**（U1H×3・U2M・MC 8型番・カワイ XO-2）・付属品の扱い（三木 FAQ）
- `/articles/piano-uru-chuui/`（800・howto）: タケモト・三木・ピアノの買取屋さんの見積り情報／当日／追加費用／キャンセルを同じ項目で比較、三木の当日減額6例（100台に1〜2台）・消音装置、消費者庁 訪問購入（8日以内）＋**施行令34条の具体例6種にピアノ・楽器なし**（PDF 20230421la02_10 を確認）
- `/articles/takemoto-piano/`（312・howto・piano-no-kaitoriyasan と同じ型）: 会社概要（堺市堺区・古物商 大阪府公安委員会 第622071006538号・関連会社ピアノバンク 第622071606171号・1979 高知創業・日本中古ピアノ協会）・買取条件（全国47・電子ピアノも可・通常運送無料/大型重機は別途・当日現金）・お知らせ（10/21 フォーム停止→10/22 再開・3/16 迷惑メール）。⚠️ 初回 title「評判を調べる前に」で trust-audit C5（口コミなし）→「タケモトピアノとは？」に変えて再ビルド。「買取台数1位」は出典記載なしと明記
- `/articles/piano-kaitori-osaka/`（312・region→大阪）: 府内拠点2社＝タケモト（本社 堺）・三木（本町 開成館）＋ピアノの買取屋さん（エリアに大阪）。**三木「お客様の声」20件中10件が大阪府内**を数え、ヤマハ5機種を標準買取価格と対応表。大阪市 粗大手数料一覧に電子ピアノ 1,000円はあるがピアノは品目なし
- 導線: relatedSlugs 末尾に追加（piano-kaitori→4本、piano-no-kaitoriyasan→takemoto/uru-chuui、miki→osaka/takemoto、osaka-gakki・denshi-piano-kaitori-osaka→osaka、kodomo-piano-yameta・gakki-shobun-houhou→shobun）。gen-related-groups.py は新規4本の追加のみ・add-og-image 付与0（新規は images 記載済み）
- sitemap 526→530。precheck 全項目OK（646ページ）・trust-audit check_page 4本 指摘0・heading-lint 新規分0。deploy は set -e スクリプトで dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。⚠️ CF Pages のビルドが push 20:29 → 完了 21:03（34分・他サイトと混雑）。本番 4本 200・h1 一致・本番 sitemap 530・piano-kaitori から4本へ導線あり。Indexing は親がまとめて送る

### 2026-12-02 深夜02時の回 kwexp（競合 pianocenter.jp・2回目）：新規2本（src 012314cc / deploy eff02cff3a）
- queue の status 空欄47語を上から。decisions-20261201.json の check どおり（業者名語＝公式で運営会社・古物商許可・エリア・費用条件が確かめられる場合だけ・takemoto-piano と同じ型／県語＝県内に拠点がある業者を公式で2社以上）。重複は own-pages・GSC 90日・app/ で確認（ピアノプラザ・グランドギャラリーとも記載・表示なし）
- `/articles/piano-plaza-kaitori/`（72・howto）: 株式会社ピアノプラザ（千葉県野田市山崎・1979年設立・古物 千葉県公安委員会 第441080000565号・札幌店あり）。/buy/・/faq/＝全都道府県（一部対象外）・運搬費は同社負担（査定額＝受取額）・当日現金（地域により振込）・**査定の有効期限1週間**・天災/響板割れは不可。/buy-purchase/ の販売時配送料金（アップライト関東22,000〜沖縄110,000円）を「運搬費負担の大きさ」の目安として掲載（買取の費用ではないと明記）。タケモト・三木・島村と同じ項目で比較表（12/2 各社公式を取得）。⚠️「ピアノプラザ」は群馬（日本ピアノホールディングス）・広島（音楽館ピアノプラザ）にも同名店＝本ページは野田市の会社のみと明記
- `/articles/grand-gallery-kaitori/`（16・howto）: 株式会社グランドギャラリー（愛知県岡崎市・2002年設立・古物 愛知県公安委員会 第543850204300号・東京 日本橋茅場町）。/ggblog/ggpianokaitori/・kaitorifaq1〜7＝全国47（離島相談）・電子ピアノ/エレクトーン/オルガン対象外・有効期限1週間・申告どおりなら当日減額なし（再査定に納得できなければ無料キャンセル）・**引取日決定後のキャンセル料1万円**・角椅子1脚無料引取（丸椅子・トムソン椅子不可）・2名/2tユニックで可能なら追加費用なし・強化買取18ブランド。「年間20,000台」は出典記載なしと明記。購入者向け買戻し（6か月以内・24か月償却・上限95％）は別制度として1行
- skip（queue に理由）：スクエアピアノ・ブリュートナー・アポロ（買取の一次情報が足りない）／熊本・埼玉・千葉（県内拠点の業者を公式で2社確認できず＝朝に確認。千葉はピアノプラザ1社のみ）／宮崎ピアノ（社名特定不可）・川本ピアノサービス（公式サイト未特定）。参考：北海道はピアノプラザ札幌（pianoplaza.net・ピアノ買取あり）を公式で確認済み、愛知はグランドギャラリー1社＝2社目が見つかれば作れる
- 導線: relatedSlugs 末尾に追加（piano-kaitori・takemoto-piano・piano-no-kaitoriyasan→2本、grand-piano-kaitori→グランドギャラリー、bouonshitsu-kaitori→ピアノプラザ）。gen-related-groups.py の変化は新規2本の追加のみ
- sitemap 530→532。precheck 全項目OK（648ページ）・trust-audit check_page 2本 指摘0・heading-lint 新規分0。ビルドはロック取得後 1分半（02:09〜02:10）。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。本番 02:12 2本 200・h1 一致・本番 sitemap 532・piano-kaitori から導線あり。Indexing は親がまとめて送る

### 2026-12-02 深夜04時の回 kwexp（競合 pianocenter.jp・3回目）：新規4本（src 40e83431 / deploy c3cf12352f）
- queue の status 空欄（県語中心）を上から。decisions-20261201.json の check どおり（県内に拠点がある業者を公式で2社以上・アコースティックピアノに絞る・電子ピアノ/楽器全般の既存ページは書き直さず相互リンク）。重複は own-pages・GSC 90日・app/ で確認（4県ともピアノ専用ページ・表示なし）
- 新しく公式で確認した業者：**ピアノ買取ピアノワン**（piano1.jp・株式会社ピアノ買取ピアノワン 大阪府枚方市・古物 大阪府公安委員会 第62227R046045号・営業所＝東京〈新宿区西新宿〉・神奈川横浜〈旭区〉・埼玉・愛知名古屋〈熱田区〉・兵庫神戸・福岡）。県別ページ /tokyo/・/kanagawa/・/aichi/ に地域・機種・製造年・搬出方法つきの買取実績が各26〜27件→**当サイトでメーカー別・搬出方法別に集計**（グランド/アップライトは機種名で分類。公式表記の食い違い＝東京 C3LSTSN が「アップライト」、愛知 U3H が「グランド」）。**十字屋（JEUGIA）**技術サービスグループ（ピアノ出張買取＝京都府・滋賀県・大阪府北摂・訪問査定15分・契約書・運送費込み・振込・電子ピアノ対象外・古物 京都府 第2768号）、**ぴあの屋ドットコム**（京都市伏見区・古物 京都府 第611092030024号・写真/メール査定・有効期限1週間・国産はカワイ/ヤマハ/ディアパソン/ボストン/シュベスター/クロイツェルKE600/大橋/アポロSSS 以外は原則不可）
- `/articles/piano-kaitori-tokyo/`（88）: ピアノワン東京営業所・グランドギャラリー東京（茅場町）・ピアノの買取屋さん（LP 店舗一覧に池袋店・上野店）。実績27件＝アップライト26件 中央値37,500（ヤマハ16 75,000／カワイ10 14,000）
- `/articles/piano-kaitori-kanagawa/`（40）: ピアノの買取屋さん（UNISOUND 横浜市中区・横浜店/厚木店）・ピアノワン横浜営業所。三木の対象は県内では横浜市・川崎市のみ。実績26件＝アップライト24件 中央値65,000（ヤマハ16 180,000／カワイ8 5,500）・グランド2件
- `/articles/piano-kaitori-aichi/`（32）: グランドギャラリー（本社 岡崎）・ピアノワン名古屋営業所・ピアノの買取屋さん（豊川店・名古屋守山店）。実績27件＝グランド7件 300,000〜1,100,000・アップライト20件 中央値50,000（ヤマハ14 120,000／カワイ6 2,000）
- `/articles/piano-kaitori-kyoto/`（112）: 十字屋・ぴあの屋ドットコムを同じ項目で比較（訪問査定 vs 写真査定）。京都市告示第19号（R8.4.1）にピアノの品目なし（電子ピアノ等2,000・オルガン1,600）
- 導線: relatedSlugs 末尾に追加（piano-kaitori→4本、piano-kaitori-osaka→京都、denshi-piano-kaitori-tokyo/kanagawa/kyoto・tokyo/yokohama/nagoya/kyoto-gakki-kaitori→各県、grand-gallery-kaitori→東京・愛知、piano-no-kaitoriyasan→神奈川）。gen-related-groups.py は新規4本の追加のみ
- sitemap 532→536。本番 04:14 4本 200・h1 一致・本番 sitemap 536・piano-kaitori から4本へ導線あり。precheck 全項目OK（out 652ページ／deploy も OK）・trust-audit check_page 4本 指摘0・heading-lint 0。ビルドはロック取得後 約1分（04:12〜04:13）。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。Indexing は親がまとめて送る
- ⚠️ 朝に確認：①ピアノの買取屋さん LP（/lp/）の「店舗一覧」に大阪心斎橋店・門真店・広島店・福岡店（柳川市）・鹿児島店など25店が載っている＝piano-kaitori-osaka の「府内の拠点の記載なし」と食い違い（未修正）②グランドギャラリー会社概要の実績表記が「年間10,000台以上の買取・販売」（grand-gallery-kaitori は「年間20,000台」と記載・未修正）③県語の候補：北海道＝ピアノプラザ札幌＋株式会社ピアノセンター（帯広・公式サイト未特定＝引越し侍の掲載のみ）、広島＝ピアノの買取屋さん 広島店＋音楽館ピアノプラザ（ピアノ買取の公式記載未確認）、福岡＝有限会社ピアノセンター（糟屋郡志免町 piano-center.co.jp・ピアノ買取あり）＋ピアノワン福岡営業所＝2社見込み（福岡は 12/1 に skip 済み＝作り直すか判断）、埼玉＝ピアノワン埼玉営業所＋ピアノの買取屋さん大宮店（12/2 02時に skip・朝に確認の行＝作り直すか判断）、滋賀＝十字屋1社のみ

### 2026-12-02 朝ルーチン（P1 点検「データが10日より古い」hammond-organ-kaitori・ティファナ注記）（src d26e2604 / deploy c9a9a01be0）
- 点検が拾った日付＝`/articles/hammond-organ-kaitori/` の ASOF「2026年11月19日」（ヤフオク集計の取得日・公式の確認日を兼用。本文の「…取得」「…確認」と FAQ JSON-LD）。2件目はログに例1件しか残らないため特定不可 → out 全頁を同じ判定（DATE_RE/CAPTION_RE・10日超）にかけると **36本**（11/14 electone-shobun・yamano-gakki-kaitori が最古、11/14〜11/20 の kwexp 新規ページが日ごとに順に期限切れ）
- **ヤフオクを取り直し**（12/2・初回と同じ3検索「ハモンドオルガン」「HAMMOND」「ハモンド オルガン」各3ページ・fetch-yahoo-medians-gakki.py の fetch/extract_listings・auctionId で重複除去）＝222件（初回253件）→タイトルを1件ずつ分類し本体・レスリー **36件**（初回31件）。B-3＋レスリー 2件 522,000/541,200（17,900 観賞用は期間外）／SK1・SK PRO・SKX PRO 7件 79,200〜220,000（中央値152,000）／XK 4件（XK-3 85,800 追加）／XB・XE・XM 12件 3,300〜41,600（中央値 約2.1万＝20,000と22,011の平均）／家庭用旧型 7件 中央値11,792（不変）／レスリー 4件 820・147・312・Vibratone 31H 4,213〜71,500（初回の 3300P 198,000 は期間外）。プリアンプ・補修部品・CU-1・HEK-3・リズムボックス・鍵盤ハーモニカは除外。**訂正**: 旧「44 HYPER・PRO-44Hv2 が17,000円前後」は鍵盤ハーモニカ（オルガンではない）→ 削除し、HEK-3 3件・型番不明本体＋レスリー147 セット 28,662 を「このほか」に。FAQ B-3「いずれも店舗受取や直接引取の条件」→ タイトルで確認できるのは1件のみ → 「うち1件は店舗受取限定」に。description「落札31件」→36件。M-solo の落札は今回の範囲になし（本文から外れた）
- **公式を取り直し（12/2 curl）＝食い違い0**：島村 買取価格検索（SK PRO 111,000/96,000/74,000・SK PRO-73 122,000/105,000/81,000・SK1-73 64,000/53,000/37,000・XK-5 143,000/121,000/88,000・M-solo 53,000/46,000/34,000〈M-solo BLUE も同額〉・SKX 66,000/53,000/33,000・SKXPRO 150,000/128,000/97,000、XK-3/XK-4 は0件）・/used/（買取取り扱いのない楽器に「オルガン」・現金でのお支払いは実施しておりません）、イシバシ /kaitori/tentou/（お取り扱いできない物に「オルガン」）、楽器の買取屋さん オルガン事例（ハモンド5件 27,000/53,000/100,000/108,000/135,000・2017〜2018）＋トップ「出張費・査定料・搬出費用はすべて無料」、鈴木楽器（ホームオルガン・B-3「生産を完了しております」・2026年3月7日 XK-7＆XK-7D 発売）→ ASOF 11/19→12/2・dateModified 12-02
- ティファナ宅配停止：tifana.net/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」継続・online.tifana.net 503 → `update-tifana-pause-date.py . 2026年12月2日 --apply`（388ファイル・1154か所）＋生成器 CHECKED 12/2。sitemap 再生成（536）
- build EXIT0（ロック 09:25〜09:31）・precheck（out 652ページ／deploy）全項目OK。rsync dry の deleting は旧 buildId のみ → --exclude=*.txt
- ⚠️ 残り35本（11/14〜11/20）は毎日1〜2本ずつ期限切れで点検に出続ける。中身は kwexp 作成時の公式確認日・ヤフオク取得日
- 本番（push 09:31→反映 09:58・27分）: hammond「2026年12月2日」18・旧「11月19日」0・「落札36件」「222件」「中央値約2.1万円」あり・注記「12月2日時点で一時停止」／osusume・guitar-kaitori-chiba も 12/2・robots 200・sitemap 536。Indexing は親がまとめて送る

### 2026-12-02 朝ルーチン 追加（coordinator 指示＝鮮度切れは A「毎朝古い順に1〜2頁」）：electone-shobun・yamano-gakki-kaitori（11/14）（src 12beb9c5 / deploy 73f9c6482d）
- 2本とも落札データはなく、日付は公式の確認日（ASOF 11/14）のみ。12/2 に全出典を curl で取り直し → ASOF 12/2・dateModified 12-02
- `/articles/electone-shobun/`：名古屋（電子オルガン 2,500・電子ピアノ脚付 2,000・ピアノは排出禁止・更新日 2026/9/30）・相模原（電子オルガン 2,400 重量制限あり・それ以外 1,600・最終更新 R7.12.22・家電リサイクル6品目）・広島（電子オルガン 1,250・その他 750・更新日 2025/2/19）＝一致。**京都市は出典の告示第24号（R7.4.1）が告示第19号（R8.4.1 から・r0804/0401/0401_20.pdf）に置き換わっていた** → 出典を差し替え。手数料は 2,000円で同じだが品目名が「電子ﾋﾟｱﾉ、電子ｵﾙｶﾞﾝ、ｴﾚｸﾄｰﾝ ※脚付のもの」、オルガン 1,600。山野楽器（鍵盤楽器は買い取りできません）・イケベ（PSE/旧法表示のない並行輸入品・古い電子楽器・電子ピアノ等は買取できない場合・鍵盤は原則預かり）＝一致
- `/articles/yamano-gakki-kaitori/`：/service/used-purchasing/ の全項目（店頭のみ・予約不要・無料1点から・対象/対象外・振込1週間〜10日／1万円未満は現金・持ち物・18歳未満不可・同時購入で査定アップ・本人確認1点/2点・NG条件・実施9店舗）と /about-regulation/（東京都公安委員会 第301069602133号）＝一致。ロックイン難波の住所だけ公式どおり「南海なんば駅なんばシティ南館 2F」に
- build EXIT0（10:00〜10:03）・precheck（out／deploy）全項目OK・dry の deleting は旧 buildId のみ。out 全頁の10日超は 36→33本（最古は 11/15 organ-kaitori・piano-no-kaitoriyasan・qsic-kaitori・wagakki-kaitori）
- 京都市 R7 告示（0401_33.pdf）を出典にしている他ページは app/ に0件（grep 確認）
- 本番（push 10:03→反映 10:09）: electone-shobun「2026年12月2日」12・旧11/14 0・R8告示リンクあり／yamano「12月2日」16・旧11/14 0・難波の住所更新／hammond も12/2のまま・robots 200

### 2026-12-02 20:00 kwexp（競合 pianocenter.jp・20時の回）：新規1本（src fdffe359 / deploy 2512048f44）
- queue の status 空欄（県語中心）を上から。decisions-20261201.json の check どおり（県内に拠点がある業者を公式で2社以上・アコースティックピアノに絞る・電子ピアノ/楽器全般の既存ページは書き直さず相互リンク）。重複は own-pages・GSC 90日・app/ で確認（群馬はピアノ専用ページなし・表示なし）
- `/articles/piano-kaitori-gunma/`（112・region→群馬）: **日本ピアノホールディング株式会社＝ピアノプラザ群馬**（高崎市問屋町西・いせさき店・自社再生工房・1974前橋創業/1975設立。/purchase_rental/purchase.html＝国内外メーカー問わず・電話/メール査定・訪問は出張料の場合あり・引取時に原則その場で支払い/高額は振込・事前メモ5点〔メーカー・機種・製造番号・ペダル数・色〕。⚠️同ページの「ピアノ買取事例」価格表は HTML コメントアウト＝使っていない。古物商番号は公式に記載なし）＋**ピアノの買取屋さん 群馬桐生店**（LP 店舗一覧・出張のみ・基本無料/クレーン等は有料・その場で現金）。前橋市ガイドブック＝ピアノは「前橋市では取り扱えないごみ」。⚠️千葉の株式会社ピアノプラザ（piano-plaza-kaitori）とは別会社と明記
- skip（queue に理由）：広島・鹿児島・新潟・静岡（ピアノの買取屋さんの店舗1社のみ）／北海道（ピアノプラザ札幌1社のみ）／岡山・沖縄（県内拠点の業者なし）／岐阜（未来ピアノガーデンの岐阜倉庫のみ）／チッペンデール・コンソール・イトーシン・猫脚（買取の一次情報なし＝本文が足りない）。WebSearch は島村楽器の店舗ページばかり返る＝他県も2社目の公式が見つけにくい
- 導線: relatedSlugs 末尾に追加（piano-kaitori・denshi-piano-kaitori-gunma・gunma-gakki-kaitori・piano-no-kaitoriyasan・piano-plaza-kaitori→群馬）。gen-related-groups.py は新規1本の追加のみ
- sitemap 536→537。precheck 全項目OK（out 653ページ／deploy も OK）・trust-audit check_page 指摘0・heading-lint 新規分0。ビルドはロック取得後 約1分（20:11〜20:12）。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。本番 200・h1 一致・本番 sitemap 537・piano-kaitori から導線あり。Indexing は親がまとめて送る

### 2026-12-03 深夜02時の回 kwexp（競合 pianocenter.jp）：新規0本（ビルド・deploy なし）
- queue の status 空欄（すべて「ピアノ 買取 <県>」）を上から調べた。県内に拠点がある業者を公式で2社確認できた県なし → 12県を `skip:県内2社未確認（朝に確認）`：長野・奈良・香川・山梨・福井（ピアノの買取屋さんの県内店1社のみ。長野 ピアノハウス〔諏訪〕・奈良 コウキ商事〔天理〕は引越し侍の掲載のみで公式サイト未特定）／茨城・和歌山・愛媛・長崎・富山・岩手（県内拠点のピアノ買取専門業者を公式で確認できず）／大分（島村 パークプレイス大分店の店舗ページに「アップライトピアノの買取/下取」＝1社。⚠️島村の県内店を窓口と数えない過去判断と食い違い＝朝に確認）
- 空欄のまま（未調査）：滋賀・徳島・高知・宮崎（朝に確認）・佐賀・秋田・山形・鳥取。WebSearch は島村・比較サイト・総合リユースの一覧ばかり返る＝小さい県ほど2社目の公式が見つからない

### 2026-12-03 深夜04時の回 kwexp（競合 pianocenter.jp）：新規0本（ビルド・deploy なし）
- 対象は queue 空欄のうち滋賀・徳島・高知・佐賀・秋田・山形・鳥取（宮崎は朝に確認＝触らず）。7県とも県内拠点の業者を公式で2社確認できず → skip
- 滋賀：十字屋/JEUGIA（県内に草津A･SQUARE店・大津京・彦根店、滋賀県公安委員会 第60102H130015号、jeugia.co.jp hall_91/news-detail_13198 のピアノ出張買取対象＝京都府・滋賀県・大阪府北摂）で1社。2社目は島村楽器 イオンモール草津店しかない＝`skip:県内2社未確認（島村を数えれば成立・朝に確認）`
- 佐賀・秋田・山形・鳥取：島村の県内店（佐賀大和・秋田〔県内唯一〕・天童〔県内唯一〕・日吉津）のみ。徳島・高知：ピアノ買取専門の県内業者が公式で見つからず（総合買取店の第三者一覧だけ）
- ピアノの買取屋さん LP 店舗一覧25店に7県の店なし。pianocenter.jp /anarea/ は 403（回避せず）
- 残り空欄は宮崎1（朝に確認）＝pianocenter の作れる語0

### 2026-12-03 朝ルーチン（P1 点検「データが10日より古い」marimba-kaitori＋次の1本 organ-kaitori・ティファナ注記）（deploy f11613a184）
- `/articles/marimba-kaitori/`（ASOF 11/17）：**ヤフオクを取り直し**（12/3・初回と同じ「マリンバ」落札済み検索 上位200件・fetch-yahoo-medians-gakki.py の fetch/extract_listings・auctionId 重複除去＝200件）→ タイトルを1件ずつ分類し、メーカー名ありの本体 **58件**（初回61件）。中央値 106,480→**109,450**（108,900 と 110,000 の平均）・10万以上 34（不変）・5万未満 13→10・引取限定等 41→39（「配送/来店引取可」「関東のみ発送可/直接引取OK」は数えない）・ジャンク 6→4。メーカー別 KOROGI 34件 約13.4万（17,732〜1,090,100）／YAMAHA 11件 約7.9万（13,000〜550,000）／SAITO 4件 約4.0万／ADAMS 3件 約34.3万・KOSTH 2件・その他4件（MIZUNO・Musser・DEAGAN・KMK）は範囲不変。除外：CD・楽譜・マレット・マリンバ型ボトル・カリンバ・MALLETKAT（電子）・MARINBIKES（自転車）・メーカー名なし木琴（ENNBOM 37音）。本文の型番例（UM2400CC・3000CF・AD-MAHC50・MIZUNO／650DX・650K・700・YM-4000・YM-400C／YM-35・YM-40・RM40 は1万〜8万）は今回のデータでも成り立つ
- 公式を取り直し（12/3 curl）＝食い違い0：楽器の買取屋さん /kaitori/marimba/（マリンバ47件 最低15,000・中間110,000・最高450,000・コオロギ25・ヤマハ15・斎藤楽器6、事例 YM-5100A 450,000・1500F 351,000・No.300 168,480）・島村 /used/（鍵盤打楽器〈マリンバ…〉）・こおろぎ社 /faq/・/support/・三木 contact.aspx（DrumCenter 西心斎橋が店舗一覧に・マリンバの語は0件）→ ASOF 12/3・dateModified 12-03・title/description/articles-metadata の「61件」→58件
- `/articles/organ-kaitori/`（ASOF 11/15・次の候補の先頭）：落札データなし。12/3 に全出典を curl＝楽器の買取屋さん オルガン事例8件＋金額なし1件（2012 ローランド）一致・区分「エレクトーン・オルガン・チェンバロ」・トップ「出張費・査定料・搬出費用はすべて無料」／島村 /used/ オルガン・electric-organ 9型番一致／イシバシ tentou オルガン／ウリエル・ティファナにオルガン記載なし／名古屋 1,500・2,500（更新日 2026/9/30）・相模原 1,600・2,400（R7.12.22）・文京区 2,300（R8.6版）一致 → ASOF 12/3
- ⚠️ **楽器の買取屋さん「無料出張見積対応エリア」（フッター）は今日 45都道府県＝北海道も沖縄も載っていない**（/area/hokkaido/ には「北海道全域が出張買取の対象です」）。11/20 の記録は「46都道府県＝沖縄なし」。食い違うため organ-kaitori の「沖縄を除く46都道府県」を「無料出張見積対応エリアに沖縄県の記載なし」に（数を書かない）。**同じ「46都道府県」が gakki-no-kaitoriyasan・wagakki-kaitori に残っている（未修正・報告のみ）**
- ティファナ：/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」継続・online.tifana.net 503 → `update-tifana-pause-date.py . 2026年12月3日 --apply`（388ファイル・1154か所）＋生成器 CHECKED 12/3。sitemap 再生成（537）
- build EXIT0（ロック 09:21〜09:22）・precheck（out 653ページ／deploy）全項目OK・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。10日超の残りは 33→31本（次は 11/15 の piano-no-kaitoriyasan・qsic-kaitori・wagakki-kaitori）
- 本番（push 09:23→反映 09:36・13分）: marimba「2026年12月3日」12・旧11/17 0・「落札58件」16・109,450 あり／organ「12月3日」16・旧11/15 0・「沖縄県の記載なし」2・「46都道府県」0／osusume ティファナ注記「12月3日時点で一時停止」・旧12/2 0・robots 200・sitemap 537。Indexing は親がまとめて送る（src fe01e5cc）

### 2026-12-03 kwexp 20時の回（作成0本・記録のみ）
- 対象は queue 空欄の「ピアノ 買取 宮崎」（月56）1行のみ → skip:県内2社未確認（島村除く）。ビルド・deploy なし
- 宮崎県内の拠点：島村楽器 イオンモール宮崎店（/shop/miyazaki/used・数えない判断待ち）のみ公式で確認。「宮崎ピアノ」＝有限会社宮崎ピアノ運送（宮崎市糸原・引越し侍ピアノ買取の掲載ページ d-mpu_pianok のみ）＝公式サイトが見つからず数えない。ピアノの買取屋さんは出張エリアに宮崎なし。ハードオフは宮崎の出張○0
- 残り空欄0＝pianocenter の作れる語0（queue.csv.bak-20261203）

### 2026-12-04 12:00 成長ルーチン：selmer-kaitori の冒頭に島村楽器の掲示買取価格表・相場/FAQ を掲示に合わせ訂正（src 00c76db6・dd9bc5e5 / deploy 98b5b1b680・4d43dfc112）
- GSC（11/21〜12/1）129表示・9.0位・クリック2（「セルマー 買取」48@7.9・「selmer 買取」40@12.2）。手本は sonor-kaitori（11/13）
- 冒頭 #kakaku（h1 直下）：島村楽器「買取価格検索」12/4 の掲示から22型番（Series III・Reference 54/36・SA80 II・Signature・Supreme・Axos の通常仕上げ中心、A/B/C）。検索結果は SERIEⅢ 64・SA80 58・REFERENCE 14・SUPREME 19・AXOS 6・Signature 12（⚠️ Signature は 210件中 pg=2 にだけ出る＝**100件超の検索はページ送りして確認**）。⚠️ Series III は model=SERIEⅢ（全角ローマ数字）で検索。「SERIES」「SIII」では出ない。**Mark VI・Mark VII・Balanced Action は掲示なし**（MARK 124件 2ページ・MARKⅥ・MARK6 で Selmer 0）。Reference 54 テナーは「REFERENCE 54 TS」¥214,000 と「REFERENCE 54(テナーサックス)」¥467,000 の2表記がある（表は前者と REFERENCE 36 を採用）
- 訂正（公式掲示に合わせた）：アルト表 Series III 15万〜30万→11.2万〜30.3万・Reference 54 20万〜35万→12.1万〜25.0万・SA80 II 10万〜25万→9.0万〜34.3万、ヴィンテージ3行は金額を外し「掲示なし（個体ごとの査定）」。テナー段落・ソプラノ/バリトン（Series III バリトン 25万〜50万→Jubilee GL 67.7万〜97.8万 等）・FAQ「相場はいくら」（表示＋JSON-LD）・FAQ クラリネット「3万〜15万」→ Recital/Privilege/Signature B♭ 21.6万〜34.0万
- description（159字）を掲示額に。title/h1/headline/breadcrumb は「Selmer買取」→「Selmer（セルマー）買取」だけ（月次 refresh-freshness-gakki.py の `20YY年M月(?= 週次)` 置換は壊さない）。dateModified/更新日 12-04。sitemap は selmer のみ 12-04（生成器の仕様でトップ・/articles/ も 12-04）
- felmat t.felmat 7002・fmcl 3242・fmimp 3672・fmimg 88（deploy 前＝out 後・ページ別も一致）・ソース 1140。可視テキストが変わったのは selmer-kaitori のみ。precheck（out／deploy）全項目OK。ビルドはロック取得 12:20〜12:21・12:23〜12:24。dry の deleting は旧 buildId のみ
- 本番 12:23 反映（12/4確認 18・旧「15万〜30万」「30万〜80万」「3万〜15万」0）、description 修正版 12:24 反映・robots 200・sitemap lastmod 12-04
- 点検 C3 /author/（trust-audit 12/4）：本番原文は「個人の執筆者や経歴ではなく…」「掲載していないもの 執筆者・監修者の個人名…」の否定文・Person 0＝誤検知（未変更）
- 🔍 未変更：セルマー マークVI 頁（selmer-markvi-kaitori）の「数十万〜100万円超」等は出典なし・島村に掲示なし。SA80 II の旧称「Super Action 80（初代）」は Super Action80/SS ¥193,000 の掲示1件のみ（未掲載）。島村の支払い方法（振込のみ等）は今日は未確認＝書いていない

### 2026-12-04 16時 遅れ挽回：sonor-kaitori の title/h1 に SONOR（ソナー）・上位シリーズの掲示買取価格表（src 2コミット・sitemap／deploy a0dd725764）
- GSC（11/04〜12/01）「sonor 買取」62@6.0・「ソナー 買取」23@7.3・「ソノー 買取」12@8.6・クリック0（表示 3→53/週と増加中）。title/h1 にカナが無かった（title 変更履歴なし）
- title「【2026年12月最新】SONOR（ソナー）買取価格・相場｜スネア掲示額 最大25.7万円」（月次置換の先頭タグは維持）・h1「SONOR（ソナー）買取価格と相場｜型番別の掲示額と高く売るガイド」・description 140字・dateModified/更新日 12-04
- 冒頭 #kakaku に「答え」1文＋**上位シリーズ表 17型番**（島村 買取価格検索 12/4：AS-1406BRB 257,000/AS-1405MB 90,000/AS-1406CM 76,000/D-516 86,000/D516 53,000/PL- 42,000〜74,000/PL12 38,000〜68,000/F314 7,000〜8,000）。競合（WebSearch・島村の検索結果ページ・高く売れるドットコム）に Artist・ProLite・D-516 の掲示があり、うちに無かった
- 既存15型番は 12/4 に再照合＝全一致（確認日 11/13 は据え置き）。SQ1405SD MHI 57,000・SEF11-1002SDJ 7,000 を追加
- build EXIT0（ロック 16:05）・precheck（out 653／deploy）全OK・felmat 出現 18,172→18,172・可視テキストが変わったのは sonor-kaitori のみ（656 html は buildId のみ）・本番 16:07 200・旧 title 0・sitemap lastmod 12-04
- Indexing 枠切れ→sitemap 再送信
- 未変更：conn-kaitori は URL 検査「クロール済み－インデックス未登録」（最終クロール 10/08）＝11/07 の掲示価格追加後に再クロールされていない（中身ではなくクロール側）。sitemap 再送のみ

### 2026-12-05 朝ルーチン（07:00 点検「データが10日より古い」yanagisawa-wo2-kaitori・ASOF 11/23）（src 513d1f30 / deploy a32a3918bc）
- **公式を取り直し（12/5 curl）＝食い違い0**: 島村 買取価格検索 model=WO2＝19件（A-WO2 166,000/140,000/115,000・A-WO2S 131,000/111,000/91,000・S-WO2 175,000/145,000/116,000・T-WO2 185,000/154,000/123,000・A-WO20 227,000・A-WO20S 199,000・T-WO20 245,000 ほか）全額一致／ヤナギサワ view/829・844・835・830・827（A-WO1 478,500）・828（A-WO10 610,500）の標準価格・管体・AC140/TC180・「ライト仕様」「ヘヴィー仕様」一致
- 楽器の買取屋さん ヤナギサワ サックス事例（curl・5秒間隔・page 1〜10）＝取得86件（ページ4・5・9が一部欠ける型は 11/23 と同じ）・アルト38 中央値113,300（26,000〜220,000）・テナー27 94,000・ソプラノ7 130,000・2013/06/21〜2026/09/22＝**全て不変**（サイト上の集計表示は107件・アルト46件…＝一覧から取れる件数とは別）
- **ヤフオクを取り直し**（同じ4検索・fetch-yahoo-medians-gakki.py の fetch/extract_listings・auctionId 重複除去＝25件）: A-902 1件を除き アルト18件（初回17）中央値 277,200→**279,100**（260,700〜335,000）・テナー5件 385,001（346,000〜399,000・不変）・ソプラノ1件 381,260（不変）。新品と明記した出品は今回なし（初回1件）→ 出典注記を「A-902 1件を除いた本体（新品と明記した出品はありませんでした）」に。島村Aとの倍率 約1.7倍／約2.1倍・シリアル例 #00371591 は今回のデータでも成り立つ
- ASOF 11/23→12/5・dateModified 12-05・sitemap は本頁のみ 12-05。build EXIT0（ロック 09:29）・precheck（out）全項目OK・felmat 出現 md5 作業前 deploy と一致・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt
- 本番: push 09:33 → Cloudflare Pages が約40分 in_progress → 10:14 反映。「2026年12月5日」16・旧「11月23日」0・279,100 8・277,200 0・sitemap lastmod 12-05
- 点検 trust-audit 12/5 C3 /author/: 本番原文は「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針…」「掲載していないもの 執筆者・監修者の個人名…」＝体験主張ではない（判断待ちの /author/ C3・未変更）

### 2026-12-06 深夜02時の回 kwexp（競合 sellpiano-highprc.net・22soundbox.kanngakki.jp の初回）：新規5本（src 22f77367 / deploy d466836b68）
- queue（12/5 棚卸し・空欄28）を上から。TANAOROSHI-STATUS 12/5 節の注意どおり（ブランド語は公式に買取の記載があるものだけ・処分語は自治体公式・下取りは新品購入時の条件に絞る）。重複は own-pages・GSC 90日・app/ で確認（電子ピアノの重さは denshi-piano-hakobu＝本ページはアコースティックだけ）
- `/articles/piano-omosa/`（800・howto）: ヤマハ b113 194・b121 237・YUS1/3/5 229/247/253・CXシリーズ C1X 290〜C7X 415kg、カワイ K-300 227・GL-10 282kg（各公式仕様表）＝13機種を重さ順に。ピアノプラザ配送料金表（階段2階・クレーン）と島村の「特殊作業代は買取額から差し引き」
- `/articles/diapason-piano-kaitori/`（576・brand）: ピアノワン /brand/diapason/（2025/10/1 183E 15,000・D164F 300,000・125/126/132 有料引取 40,000〜）⇔ぴあの屋「特にこんなピアノを探しています」に 125型・132型・中型（製造番号1万台以降）＝**古いモデルで業者の扱いが逆**。島村・グランドギャラリーの取扱ブランドにも DIAPASON。カワイ ニュース 2019/3/1（ラインナップ一新）
- `/articles/bechstein-piano-kaitori/`（384・brand）: ピアノワン 買取実績3＋参考表（2026年10月更新）7＝グランド5件 70万〜250万・アップライト5件 65万〜120万（件数少で中央値は出さない）。島村 取扱ブランドに BECHSTEIN と Hoffmann 別記・輸入ピアノは事前訪問査定（有料/無料）。ベヒシュタイン・ジャパン 1853 ベルリン・製品ライン。ピアノワンの Google 口コミ欄は転載しない
- `/articles/guitar-sutekata/`（256・howto）: ギターの粗大ごみ手数料＝新宿区 400（ケース含む）・船橋市 370・京都市 400（告示19号 R8.4.1・楽器類）・相模原市 400・広島市 250。ドラムは京都 800・相模原 1,600
- `/articles/piano-shitadori/`（208・howto）: 島村の下取/買取の定義・買い替え下取 査定5%UP（グランド対象外）・納品時に引き上げ・購入額を上回れば後日振込／カワイ FAQ「製造後の年数に応じた査定基準価格」（直営店）。店舗ブログの「10%UP」は期間限定の告知のため不使用
- skip（queue に理由・朝に確認）：ピアノ 移動（TANAOROSHI 朝に確認4）・アトラス ピアノ（公式なし・業者公式は実績1行のみ）・楽譜 買取（買取店公式で条件を確認できず）
- 導線: relatedSlugs 末尾に追加（piano-kaitori→4本、denshi-piano-hakobu・piano-shobun→重さ、kawai-piano-kaitori→ディアパソン・下取り、grand-piano-kaitori→ベヒシュタイン・ディアパソン、guitar-kaitori・gakki-shobun-houhou→捨て方、piano-uru-chuui→下取り）。gen-related-groups.py は新規5本の追加のみ
- sitemap 537→542。precheck 全項目OK（out 658ページ／deploy も OK）・trust-audit check_page 5本 指摘0・heading-lint 新規分0。ビルドはロック取得後 約35秒（02:12）。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。Indexing は親がまとめて送る
- 本番 03:01（push 02:13→反映 約48分・CF 混雑）5本 200・h1 一致・本番 sitemap 542・piano-kaitori から4本・guitar-kaitori から捨て方へ導線あり。queue 空欄 28→20（ザウター・シュベスター・グロトリアン〔島村の取扱ブランドに SAUTER・GROTRIAN〕・業者語・処分語が残り＝作れる語あり）

### 2026-12-06 深夜04時の回 kwexp（競合 sellpiano-highprc.net・2回目）：新規5本（src cace3870 / deploy 6bcaab4544）
- queue 空欄20を上から。ブランド語（ザウター・シュベスター・シュバイツァスタイン・グロトリアン・エテルナ）は、島村（取扱ブランドに SAUTER・GROTRIAN）・グランドギャラリー（ブランド一覧に名前）とも**中古買取価格の掲載なし**＝相場の差を書けず skip（ブリュートナーと同じ）。piano1.jp /brand/ に5ブランドとも無し（404）。伸和ピアノ＝公式サイト見つからず skip（朝に確認）。楽器買取アローズ＝kaitori-arrows.jp はゲーム・カメラ等で楽器なし skip（朝に確認）
- `/articles/piano911-kaitori/`（72・業者語）: 会社案内（センチュリー・オー・カンパニー・千葉県公安委員会 第441210001041号）・ヤマハ/カワイのアコースティックのみ・北海道/沖縄/離島除く・引取時現金・3〜4日。実績一覧1頁目12件は横浜/栃木/群馬/埼玉 各3（金額なし＝目安は出さない）
- `/articles/piano1-kaitori/`（56・業者語）: 会社概要（法人番号 2120001245423・2022年4月創業・大阪府公安委員会 第62227R046045号・営業所7・持ち込み不可）・流れ（減額時無料キャンセル・搬出費 5,000〜30,000円）・キャンセル（2日前16時まで無料）。**/item/old/ の実績63件を集計＝中央値55,000円／1979年以前31件 30,000円／1980年以降32件 77,500円**（UX3 5件 13〜20.5万・U1H 5件 2,000〜10,000円）
- `/articles/epco-piano-kaitori/`（40・業者語）: 会社概要（2018/3/6 設立・古物商 第431310037151号・産廃収集運搬 埼玉/東京/千葉・拠点）・減額なし・その場で現金・実績16件 22,000〜165,000円（15件は2023年）。⚠️ 対象エリアは本文「北海道・四国4県・沖縄を除く」⇔地図に四国＝本文に合わせ、申込み時に確認と注記。「他社買取相場」はエプコの記載のため不掲載
- `/articles/piano-isu-kaitori/`（32・howto）: ピアノワン（椅子は買取価格が付かないことが多い・本体と一緒なら無料）／三木楽器（無償引取り・上乗せなし）＋粗大ごみ 新宿区 400・船橋市 370（1人用2脚まで）・広島市 250
- `/articles/yamaha-piano-service-kaitori/`（24・業者語）: ヤマハ製のみ・電子ピアノ不可・査定額100%保証（有効期限1か月）・運搬費込み総額・買受契約書・引取後1週間〜10日で振込・北海道/沖縄/離島は運送費割高・下見有料。買取可能一覧 U シリーズは U1（製番6万〜）から＝ピアノワンの U1H 実績（2,000〜10,000円）と並べた
- 導線: piano-kaitori→5本、piano-shobun→椅子・エプコ、yamaha-piano-seizou-bangou→YPS・911、piano-plaza-kaitori→ピアノワン・911、bechstein→ピアノワン。gen-related-groups.py は新規5本の追加のみ。sitemap 542→547
- build EXIT0（ロック 04:09・約35秒）・precheck（out 663ページ）全項目OK・trust-audit check_page 5本 指摘0・heading-lint 新規分0。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。push 04:10。Indexing は親がまとめて送る
- queue 空欄 20→8（ピアノ 椅子 は作成済み。残り＝富士蔵・ピアノ 2階 搬出〔piano-omosa と意図が近い〕・ギターアンプ 処分・PA機材 買取・ドラムセット 処分・楽器 無料回収・シールド 捨て方・楽器 LINE査定）
- 本番 04:11（push 04:10→反映 約1分）5本 200・h1 一致・本番 sitemap 547・piano-kaitori から5本へ導線あり。queue done 5・log 5行（深夜04時の回）

### 2026-12-06 朝ルーチン（07:00 点検「データが10日より古い」guitar-pickup-kaitori・ASOF 11/25）（src e53e467b / deploy 79c1fed4e6）
- **ヤフオクを取り直し**（初回と同じ6検索×2ページ・fetch-yahoo-medians-gakki.py の fetch/extract_listings・auctionId 重複除去＝569件。分類スクリプト /tmp/pickup-1206-final.py）→ タイトルを1件ずつ分類し単体328件・主要5ブランド296件（初回267/254）。中央値 10,500→**10,000**・1万円未満 136件（46%）。ギブソン49件 17,500（7,000〜207,900）・EMG 56件 10,500・ディマジオ70件 10,000・ダンカン84件 9,500・フェンダー37件 8,000（880〜38,000）。セット61件 18,800
- 分類の変更点（本文の注記にも反映）: 「現状品」「訳あり」はジャンク表記がなければ含め、ジャンク・動作未確認・導通なし・NOS は除外。**「Custom Shop Texas Special／Fat '50s・'60s クローン」11件はフェンダーに数えない**（初回の扱いは不明）。ギブソンの年代もの＝製造年代がわかる表記（ナンバード PAF・T-Top・1950〜70年代の製造年）9件 中央値50,000（37,500〜207,900）。'59 Tribute・New PAF・2014年製は含めない（初回の7件 19,999〜 とは基準が違う）。他ブランドの製造年代表記は ダンカン2・ディマジオ3・フェンダー1（4,990〜25,000）
- 公式を取り直し（12/6 curl）＝食い違い0：イシバシ /kaitori/（ギター・ベース用ピックアップ）・楽器の買取屋さん ピックアップ頁（「ギター用のピックアップは買取できます」・メーカー別事例なし・小物とまとめて）・島村 型番「ピックアップ」＝ウクレレ1件のみ
- ASOF 11/25→12/6・dateModified 12-06・title/h1/description/metadata「254件」→296件・sitemap 本頁のみ 12-06。build EXIT0（ロック 09:32）・precheck（out 663）全項目OK・felmat 7082=7082・表示テキストが変わったのは本頁＋metadata 説明が出る3頁（articles・effector・gakki-fuzokuhin）のみ
- 点検 12/6 C3 /author/: 「当サイトが実際に行っている運営方針」「掲載していないもの 執筆者・監修者の個人名…」＝体験主張・人物の記載ではない（誤検知・未変更）

### 2026-12-06 20時の回 kwexp（競合 sellpiano-highprc.net・22soundbox.kanngakki.jp・3回目＋自サイト GSC 由来の初回）：新規4本（src 4df712d8 / deploy e3e50345d8）
- gsc-queue 6語はすべて skip（作成0）：ピアノ買取 詐欺・ピアノ買取 トラブル＝gakki-kaitori-sagi の「ピアノの買取で起きやすいトラブル」節で答えている／楽器 買取 東京都＝tokyo-gakki-kaitori／楽器 買取 神奈川県＝yokohama-gakki-kaitori（queue の「楽器買取 神奈川」も同ページと重複扱い済み）／カワイ楽器 買取＝kawai-kaitori（表記ゆれ）／60年前のピアノ 買取相場＝「40年前のピアノ」と同系統で要確認。いずれも成長ルーチンの title 即答へ
- queue 空欄8：富士蔵（店名語・要確認）・ピアノ 2階 搬出（朝に確認中）・PA機材 買取（GSC「pa機器 買取」が studio-kizai-kaitori＝重複）・楽器 無料回収（gakki-shobun-houhou の無料回収/廃品回収車の注意と比較表で答えている＝重複）は skip
- `/articles/guitar-amp-shobun/`（16・howto）: アンプの粗大ごみ品目と手数料を6市区の公式で比較＝新宿 オーディオ機器（10kg以下・スピーカー除く）400／中央区 400／船橋 映像・音響機器 370／相模原 400（スピーカー 60cm未満400・以上800）／京都 音響機器 400（告示19号）／広島 アンプ 250。コンボアンプ（スピーカー内蔵）をどの品目にするか明記した自治体なし＝受付で確認と書いた。堺市 小型家電早見表 アンプ△（投入口 縦8×横30）・コード類○
- `/articles/drum-set-shobun/`（16・howto）: ドラムセット一式＝京都 800（練習用）・中央区 1,300・相模原 1,600。中央区は「ドラム（単体）」200円も別にある。売る側：島村はアコースティックドラムセットを一部店舗の店頭のみ（出張・宅配不可）／イシバシはスネア・シンバル・ペダル等を個別に買取対象／楽器の買取屋さんは出張・搬出費無料
- `/articles/shield-cable-sutekata/`（16・howto）: 電気コードの区分が4市区で3通り＝横浜 燃やすごみ（★小型家電対応）・広島 不燃ごみ（小型家電対象）・中央区 拠点回収（持ち込めなければ燃やさない）・堺 小型家電回収○。島村は「ケーブル、スタンド類等の周辺アクセサリー類」を買取取り扱いなしと明記
- `/articles/gakki-line-satei/`（16・howto）: 3社の LINE査定ページを比較＝島村（上限額・2営業日以内・高額/希少は現物確認・ピアノ/エレクトーン可・防音室不可）／イシバシ LINE鑑定（11〜17時は当日中・他は24時間以内・画像だけ可・鑑定NO.）／楽器の買取屋さん（大まかな見積もり・目安時間の記載なし）
- 導線: guitar-amp-kaitori→アンプ処分、drum-kaitori→ドラム処分、gakki-shobun-houhou→3本、guitar-sutekata→アンプ・シールド、effector-kaitori→シールド、kaitori-nagare・satei-yomikata・gakki-takuhai-kaitori→LINE査定。gen-related-groups.py は新規4本の追加のみ。sitemap 547→551
- build EXIT0（ロック 20:12・約35秒）・precheck（out 667ページ／deploy）全項目OK・trust-audit check_page 4本 指摘0・heading-lint 新規分0。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。本番 20:14（push 20:13→反映 約1分）4本 200・h1 一致・本番 sitemap 551・guitar-amp-kaitori から導線あり。queue 空欄 8→0・gsc-queue 空欄 6→0（作れる語0）。Indexing は親がまとめて送る

### 2026-12-07 0:00 受け皿強化: hikakaku-gakki-kaitori-kuchikomi（10日ルール明け・差分 growth/ukezara-serp/2026-12-06/diffs-misc.md §3）（src c40d29ac / deploy 65b7b0f10b）
- 追加（注意点 8〜10・FAQ 2問）: ①売るときの本人確認（古物営業法15条・e-Gov 12/7）と18歳未満の同意（民法4・5条）②出張買取＝訪問購入のクーリング・オフ8日・引き渡し拒絶・政令34条の対象外品目（消費者庁 特商法ガイド・具体例PDF 12/7）③業者ごとのクチコミページ（hikakaku.com/company/1763/ 楽器の買取屋さん 総合4.64・星5 2,673/星1 65・悪い比率2.5%＝サイト全体3.4と別物）④加盟業者の条件の例（楽器買取Qsic のヒカカク利用者向け案内 12/7：着払い指定・事前査定額で送料無料の梱包数・未成年は宅配不可）
- 公式再確認 12/7: クチコミ 3.4・1,083件・内訳・最新 2026-03-19（変化なし）／楽器 39,643点・1,129社・直近1年最高 1,700,000→**1,100,000円**／ピアノ 864点・616社／FAQ・規約（改定 2024-10-01）・PP（2024-12-16）変化なし。食い違いなし（件数の更新のみ）
- 書かなかった: 和楽器・真空管アンプの扱い（公式で確認不可）・note の体験談（方針）・フォーム備考欄（JS 描画）
- UPDATED 12-07・sitemap は本頁のみ 12-07。build EXIT0（ロック 00:10・2回目 description 178字で precheck 不合格→157字に）・precheck（out 667）全項目OK・ASP計測リンク 7,114=7,114・可視テキストが変わったのは本頁のみ・rsync --exclude=*.txt。本番 ?cb= で 39,643・クーリング・オフ・業者ごとのクチコミページ・sitemap 12-07 を確認

### 2026-12-07 深夜02時の回 kwexp（競合 wienhall.sakura.ne.jp・treasure-market.net の初回）：新規4本（src 4069675f / deploy feac3af85b）
- queue 空欄6を上から。12/6 自動採用の初回＝既存の「業者語（公式の会社情報・条件ガイド）」型と「一括査定サービス単体」型（hikakaku-gakki-kaitori-kuchikomi）と「売り方ガイド」型で書けるものだけ。title に「怪しい」「評判」は入れない（既存の業者語ページに合わせ「◯◯とは？」）
- `/articles/kaitori-zamurai-piano/`（買取侍 怪しい 384）: 単独の公式サイトは見つからず＝ズバット参加会社ページ det_173（株式会社Precious・渋谷区笹塚1-54-7・古物商 第305501705591号・設立 2017/2/23・買取可能 9都府県・5つの約束）＋国税庁 法人番号 8013301040160（同所在地）で確認。ズバット掲載の口コミ16件を選択項目で集計（価格が高かった10・その他5・対応4・サービス2／ヤマハ9・カワイ5／アップライト12）。本文は転載せず。消費者庁 訪問購入（査定を超えた勧誘・8日）
- `/articles/hikkoshi-zamurai-piano-kaitori/`（引越し侍 ピアノ買取 72）: 公式 /piano-kaitori/（相場表の定義・集計期間 2022/7〜2024/6・満足度アンケート 2,323件/236件・タケモトは依頼不可・40年前FAQ）＋エイチーム 2015/1/15 リリース。**ヤマハ アップライト21機種（口コミ676件）の最高値÷最安値＝中央値1.80倍・差額中央値66,600円**、2倍超6機種は最安値6万円未満・1.6倍未満4機種は最安値10万円超（当サイト計算）。/company/・/flow/ は 403（回避せず）
- `/articles/zubat-piano-kaitori/`（ズバット ピアノ買取 56）: Cookie を受けると表示（403 ではない）。最大5社・参加「32社（2024/4/1）」⇔一覧表示21社・Q&A 9問（電子ピアノ一部地域・電話停止はヘルプの「電話による連絡停止希望」・引取後キャンセルは各社）。ズバット/引越し侍/ヒカカクを同じ項目で比較表。担当者名は載せない
- `/articles/kaizou-guitar-kaitori/`（改造ギター 買取 16）: 楽器の買取屋さん FAQ（カスタマイズ品も高価買取可・大手リサイクルは改造品で下がる傾向）⇔クロサワ KAIKURO 買取規約（宅配：改造品で価格がつかない場合は買取不可・着払い返却）＋当サイトのピックアップ落札集計（12/6）。島村・イシバシの買取ページに改造品の記載なし。GSC「改造ギター 買取 おすすめ」3回が guitar-kaitori＝コツ5 の本文から新ページへリンク
- skip（朝に確認）：ウェルカム買取査定ナビ（公式・運営会社が見つからない）／バイオリン 弓 買取（買取店公式で弓単体の条件を確認できず）
- 導線: piano-kaitori→3本、hikakaku・kaitori-houhou-hikaku→ズバット・引越し侍、piano-uru-chuui→買取侍、piano-plaza-kaitori→ズバット、guitar-kaitori（relatedSlugs＋コツ5本文）・guitar-pickup-kaitori→改造ギター。gen-related-groups.py は新規4本の追加のみ。sitemap 551→555
- build EXIT0（ロック 02:18・約35秒）・precheck（out 671ページ）全項目OK・trust-audit check_page 4本 指摘0・heading-lint 新規分0。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。push 02:37。Indexing は親がまとめて送る
- queue 空欄 6→0（作れる語0＝wienhall・treasure-market used 相当。次の競合採用の対象）

### 2026-12-07 朝ルーチン: 楽器の買取屋さん「46都道府県」2頁・selmer-markvi の出典なしの幅（12/6 宣言の既定案A）（src c6fb0d2a・6b7bbb0c / deploy abc9c57836）
- 公式トップ（gakkikaitori.co.jp・12/7 curl）のフッター「無料出張見積対応エリア」= /area/ リンク45件（青森〜鹿児島）・**北海道・沖縄県なし**。ただし /area/hokkaido/・/area/okinawa/ の出張買取頁は 200 で存在し、フッター上部に「日本全国出張買取中！」→ 件数を外し「フッターの一覧に北海道と沖縄県の記載なし・対象かは申込み時に確認」と書いた（gakki-no-kaitoriyasan の FACTS・FAQ・#area 本文、wagakki-kaitori の比較表 note・FAQ）。dateModified 12-07
- selmer-markvi-kaitori: 相場表（アルト「数十万〜100万円超」・テナー「数十万〜数百万円」・「高額傾向」）と FAQ1・FAQ schema を、上部カードと同じ data/yahoo-medians-gakki.json の値に置換（import で描画＝週次更新で自動追従）。12/7 週次値＝中央値 569,250円・外れ値除外後 70件・390,500〜841,800円（宣言時の「約57万円・67件」から週次更新済み）。h2/目次/description を「中古相場（ヤフオク!落札データ）」に。状態ランク別の比率表（55〜75% 等・出典なし）は宣言範囲外のため未変更
- build: 1回目 09:20 next/font（Google Fonts）の一時エラーで失敗→2分後に再試行 EXIT0。precheck（out 675）全項目OK・ASP計測リンク 7,146=7,146・可視テキストが変わったのは3頁のみ・rsync --exclude=*.txt（deleting は旧 buildId のみ）
- 点検 12/7 C3 /author/: 「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針…」「掲載していないもの 執筆者・監修者の個人名…」＝否定文・Person schema 0＝誤検知（未変更）

### 2026-12-08 朝ルーチン: 10日超の次の1本 piano-no-kaitoriyasan・ティファナ注記 12/8（src 8cbb4b5e / deploy 4dd5f58341）
- 公式を取り直し（12/8 curl・HTMLコメント/script 除外）＝**食い違い0**：piano-kaitoriyasan.com /lp/（【全国】出張対応エリア 33都府県＝同じ並び・ピアノは「出張買取」のみ・出張/査定/搬出 基本無料・クレーン専用車等の特殊作業料金・メーカー/モデル/状態で費用発生あり（金額なし）・搬出日に現金・キャンセル料なし・本人確認〈住所変更済み・コピー不可〉・近隣最短30分・電子ピアノ/エレクトーンの記載なし）／/lp-contact/ と gakkikaitori.co.jp フッター（UNISOUND 株式会社・神奈川県公安委員会 第451310006356号）→ ASOF 11/15→12/8・dateModified 12-08・sitemap は本頁のみ 12-08。参考：/lp/ 末尾の店舗一覧に【鹿児島店】があるが出張対応エリアの一覧に鹿児島はない（本文は「一覧に含まれていない」と書いており事実どおり・未変更）
- ティファナ：/shipping/「宅配買取のサービス・ECサイトをシステムリニューアルのため一時停止しております。」継続・トップに再開の文言なし・online.tifana.net は SSL 接続不可 → `update-tifana-pause-date.py . 2026年12月8日 --apply`（388ファイル・1154か所）＋生成器 CHECKED 12/8。日付を正規化した差分 0
- 点検 12/8 C3 /author/：本番の原文「個人の執筆者や経歴ではなく…」「記事は編集部名義…個人名・肩書・経歴は掲載していません」「掲載していないもの 執筆者・監修者の個人名…」＝否定文・Person schema 0＝誤検知（未変更）
- build EXIT0（ロック 09:24・約35秒）・precheck（out 671）全項目OK・ASP計測リンク 7,146=7,146・可視テキストの変化は日付のみ（663頁）・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。本番 ?cb= で piano「12月8日」14・旧 11/15 0・osusume「12月8日時点で一時停止」2・sitemap 12-08。10日超の次は 11/15 の qsic-kaitori・wagakki-kaitori

### 2026-12-09 朝ルーチン: 10日超 shimamura-gakki-kaitori の取り直し・ティファナ注記 12/9（src 603cd4cf / deploy 4e506340c3）
- 公式を取り直し（12/9 curl・HTMLコメント/script 除外）: /used/・flow 4ページ・permit・店舗一覧。食い違い4件を直した：①委託販売の対象店舗 26→**27店**（/used/flow/consignment/ の一覧を数えた）②実施中キャンペーン「アコギ・ギター・ベース機材・エフェクター」→ 年末の「エレキギター／エレキベース／エフェクターボード 買取10%UP」③店舗一覧 /shop/ は /shops/index.html へ 301 → リンクを /shops/ に ④「電話番号つきで掲載された184店」→ 補聴器専門店（Baton 浦和パルコ）とテーマパーク（オトビバ甲子園）も電話番号つきになったため「サービス表示のある184店（186店から2店を除く）」に。店舗買取の支払い「後日、銀行振込」→ 公式の文言どおり「手続き完了後、銀行振込」。買取受付166・中古取扱132・地域別（近畿24・東京22・東海20・九州沖縄20・千葉17・埼玉12・神奈川10）・出張エリア・査定UP条件・対象外楽器・委託手数料・古物番号は一致。ASOF 12/9・dateModified 12-09・sitemap は本頁のみ 12-09（手で1行）
- ティファナ：www.tifana.net/shipping/「…システムリニューアルのため一時停止しております。」継続・online.tifana.net は SSL 接続不可 → update-tifana-pause-date.py 12/9（388ファイル・1154か所）＋生成器 CHECKED 12/9
- build EXIT0（ロック 09:22・約35秒）・precheck（out 671／deploy）全項目OK・felmat 7,146=7,146・可視テキストが日付以外で変わったのは shimamura のみ・dry の deleting は旧 buildId のみ。本番 09:37 反映（?cb= で 12月9日 16・27店 2・旧 11/16 0・旧キャンペーン 0・osusume「12月9日時点で一時停止」2）。点検 12/9 C3 /author/ は否定文＝誤検知（未変更）

### 2026-12-10 深夜02時の回 kwexp（競合 yokosho.sakura.ne.jp・trade-mania.com の初回）：新規4本（src a7d6c2f9 / deploy 2b0cc922fb）
- queue 空欄9を上から。TANAOROSHI-STATUS 12/9 adopt 節の注意どおり（処分語は自治体公式・三味線 皮 破れは shamisen-kaitori と書き分け・ブランド/機種語は掲載店公式の買取価格が要る）
- `/articles/shamisen-kawa-yabure-kaitori/`（88・howto）: 皮が破れた三味線の扱いを6社の公式で比較＝おたからや FAQ（中央から破れた本皮でも査定・棹材/トチ・綾杉彫り・金細を重視）／ウリエル（棹の素材・胴・皮のコンディションが評価ポイント）／楽器の買取屋さん（自社リペア・和楽器に三味線・事例4件）／ティファナ（和楽器買取・宅配は一時停止）／ネットオフ（買取基準：破損・ひび割れは買取が難しい）／島村（和楽器は対象外）。張り替え費用は公式の料金表が取れず不掲載
- `/articles/epiphone-lespaul-kaitori/`（24・model）: 島村「買取価格検索」型番 Les Paul（895件）から Epiphone 204件→ベース5・SG型2を除く197型番を集計＝A 中央値34,000（12,000〜96,000）・B/A 81%・C/A 56%。系統別（Inspired By Gibson Custom 5件 中央値83,000／Elite・Elitist 16件 54,000／アーティスト名49件 44,000／Standard 50s・60s 等11件 40,000／Limited 29件 24,000）。Gibson LP Standard 50s (TB) A 124,000 と比較
- `/articles/koto-shobun/`（24・howto）: 品目名に琴がある3自治体＝堺 800（更新 2012/12/19）・志木 520（12/7 更新）・小金井 500（ケース含む）＝同じ一覧のギターの約1.7〜2.5倍。豊島区は楽器類 400（80kg以下・琴の名なし）、江東区早見表は「琴（楽器）粗大ごみ」。売る側：島村 対象外・イシバシ 和琴は買取の難しい例・ウリエル/ティファナは琴を買取
- `/articles/kemper-kaitori/`（16・brand）: 島村 型番 PROFILER 4件（Power Head/Rack A 95,000・Head/Rack A 74,000）＝B 75〜76%・C 41〜42%（ギターより下がり幅大）。Kemper 公式の MK 2（Head・Rack・Stage・Remote）・Player・Native は島村に掲示なし
- skip（queue に理由・朝に確認）：古いフルート（メーカーの製造番号表が公式で見つからず）・エレクトーン買取センター 評判（公式・運営会社を確認できず）・和太鼓 処分／三味線 処分（自治体の品目に記載なし）・ベース 処分（品目に記載なし・guitar-sutekata と重複）
- 導線: shamisen-kaitori・wagakki-kaitori→三味線、wagakki・koto-kaitori・gakki-shobun-houhou→琴処分、epiphone-kaitori・gibson-lespaul-standard→エピフォン LP、guitar-amp-kaitori→Kemper。related-groups.json は gen-related-groups.py の出力が既存グループを組み替える（family:和楽器 新設・koto-kaitori 移動）ため、新規4本の追加だけを手で反映。sitemap 555→559
- build EXIT0（ロック 02:17・約36秒）・precheck（out 675）全項目OK・trust-audit check_page 4本 指摘0・heading-lint 新規分0・felmat 7,178=7,178。deploy は set -e で dry（deleting は旧 buildId のみ）→ rsync --exclude=*.txt。push 02:18。Indexing は親がまとめて送る

### 2026-12-10 朝ルーチン: 10日超 qsic-kaitori・wagakki-kaitori の取り直し（食い違い0）・ティファナ注記 12/10（deploy 6a44a74cd0）
- qsic（12/10 curl・HTMLコメント/script 除外）: gakkikaitori.com /profile/（LUXTIS・4店の住所/営業時間/定休・創業2005/3・設立2007/3・古物 第631160700008号）・/way/（着払い・即日現金・高額は振込・身分証・未成年同意書・出張混雑時2週間）・/way/visit.html（対応エリア3行・関東4都県はその場払い・関西は近日現地払い予定・小型/少数は店頭/宅配を案内）・/yuso/（送料無料表 8行・北海道/沖縄の上限・30万円補償）・qsic.jp ?mode=f6（10%・7日・税抜50%上限・他サイト/カード等5%・小物対象外・併用不可）＝全一致。トップのキャンペーン表示は期間 2026/3/18〜4/30（終了済み・本文に記載なし）
- wagakki: ウリエル /instrument/「和楽器（三味線、琴など）」・/visit/ 6エリア＋沖縄対象外・/shop/ 川崎店のみ営業／ティファナ /music/「三味線や琴、横笛、尺八、和太鼓」・出張4都県の一部・その場で現金／楽器の買取屋さん 和楽器事例7件（同じ7件）・フッター「無料出張見積対応エリア」45県（北海道・沖縄なし。トップの /area/hokkaido/ リンクは事例欄）／島村 /used/「買取取り扱いのない楽器」・買取価格検索 三味線/箏/琴/尺八 0件／イシバシ「和琴/大正琴」＝全一致 → ASOF・本文の確認日を 12/10 に
- ティファナ /shipping/ 一時停止継続・online.tifana.net SSL 不可 → update-tifana-pause-date.py 12/10＋生成器 CHECKED 12/10。sitemap は2頁のみ 12-10
- build EXIT0（ロック 09:26・約35秒）・precheck（out 675）全項目OK・felmat 7,178=7,178・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。点検 12/10 C3 /author/ は否定文＝誤検知（未変更）。10日超の次は 11/15 の organ-kaitori 以降

### 2026-12-11 朝ルーチン: selmer-markvi 状態ランク別比率表の削除（12/10 宣言の既定案A）／07:00 点検 denshi-gakki-kaitori（11/18）の取り直し・ティファナ注記 12/11（src df478ae4 / deploy 553ba5b36f）
- selmer-markvi-kaitori: h3「状態ランク別の査定額の目安」＋導入文＋比率表（新品同様 90〜100%〜難あり 10〜35%・出典なし）＋注記を表ごと削除。相場表・FAQ（ヤフオク!週次値）は不変。dateModified 12-11・sitemap 本頁 12-11
- denshi-gakki-kaitori: 9頁（島村 /used/・イケベ 買取方法・ハードオフ宅配 not-covered・イシバシ /kaitori/・/kaitori/tentou/・クロサワ 規約・/kaikuro/・楽器の買取屋さん FAQ・ロッキン /buy/）を 12/11 curl（UA 指定なし・HTMLコメント/script 除外）＝7社の PSE・ソフト・その他・FAQ の記載すべて一致（食い違い0）→ ASOF 12/11・dateModified 12-11・sitemap 本頁 12-11
- ティファナ /shipping/ 一時停止継続・online.tifana.net SSL 不可 → update-tifana-pause-date.py 12/11（388ファイル・1154か所・日付以外の差分0）＋生成器 CHECKED 12/11
- build EXIT0（ロック 10:15・約35秒）・precheck（out 675）全項目OK・felmat 7,178=7,178・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。本番 ?cb= で比率表 0・denshi 12月11日 12・ティファナ 12/11。Indexing 2本（selmer・denshi）。点検 12/11 C3 /author/ は否定文・Person 0＝誤検知（未変更）

### 2026-12-12 深夜02時の回 kwexp（競合 wooc.co の初回）：新規1本
- queue 空欄1（プリフラ 評判 312）。TANAOROSHI-STATUS 12/11 20:00 adopt 節どおり、takemoto-piano・grand-gallery-kaitori と同じ「業者を知る」型・title に「評判」を入れず・ピアノ買取に関わる条件だけ
- `/articles/prefla-piano-kaitori/`（312・howto）: 公式 kaitori-prince.com（12/12 curl・HTMLコメント/script 除外）/company/（株式会社TSO・新宿区・設立 2016/1/25・資本金1,000万・古物 東京都公安委員会 第305551604692号・事業所一覧＝新宿本社＋支店27・沿革「2023年5月 出張買取事業を『プリフラ』に改題」）・/piano/（対象・買取できる/できない例・参考価格表・本人確認書類・対応エリア38都道府県・FAQ）・/faq/（19歳以下/法人不可・持ち込み不可・遠隔査定不可・運搬費は買取金額に加味・1,000万円まで当日現金）。三木 標準買取価格（12/12 取得）と U1H/U1A/U3H/U3A/U30A を並べた表（プリフラは製造年区分なし）。「満足度No.1」は JMRO Webアンケートの注記つきで記載。「他社比較」表は A社/B社 表記で社名・条件なしと記載。お客様の声・査定員の個人名は転載せず。「プリンスフラワー」は公式に表記なし＝旧名称は書いていない
- 導線: takemoto-piano・piano-kaitori の relatedSlugs 末尾に追加。related-groups.json は inst:piano-kaitori に1本と label を手で追加。sitemap 559→560
- build EXIT0（ロック 02:06・約35秒）・precheck（out 676）全項目OK・trust-audit check_page 指摘0・felmat 7,178→7,186（新規1本×8）。deploy は dry（deleting は旧 buildId のみ）→ rsync --delete --exclude=.git --exclude="*.txt"。Indexing は親がまとめて送る

### 2026-12-12 朝ルーチン: 07:00 点検「10日超 3/13件」→ bouonshitsu・楽器の買取屋さん2頁の取り直し・ティファナ注記 12/12（src 135c4a0c / deploy 7d686a2e1b）
- 点検ログは例1本（bouonshitsu 11/25）しか出さないため、out/ 全頁に daily-site-check と同じ日付抽出をかけて 10日超を一覧化＝61頁（最古 11/16：hardoff-gakki-kaitori・saitama-ken・taishogoto）。今回は 11/25 群の bouonshitsu と、同じ公式で照合できる gakki-no-kaitoriyasan・-hyoban
- bouonshitsu: 公式4頁（島村 /used/gakki/soundproof/・三木 design.miki.co.jp/purchase/・楽器の買取屋さん 防音室カテゴリー・ヤマハ 防音室）を 12/12 curl（UA 指定なし）＝全項目一致。ヤフオク落札（「防音室」「アビテックス」・curl UA なし・extract_listings 流用）を取り直し＝重複除き111件→ヤマハ12（中央値133,500）・カワイ2・ユニット型14（91,500・条件つき12）・簡易50（42,000・だんぼっち14 30,800・OTODASU 12 75,650・DIY.M 4 29,500〜45,590）。title/h1/metadata「落札65件」→64件。分類結果は /tmp/b1212/bouon-classified-20261212.json（一時）
- gakki-no-kaitoriyasan: トップ（24時間・年中無休・最短30分・無料4点・フッター45県 北海道/沖縄なし）・/company/・/kaitori/shop/（23店）＝一致 → ASOF・SHOPS_ASOF 12/12。-hyoban: 食い違い2件を訂正＝概要「10店舗は事前予約制」→ 公式 /kaitori/shop/ の ※事前予約制 8店に／「宅配の送付先倉庫は横浜市金沢区」→ 会社概要の【宅配買取送り先 横浜本倉庫】横浜市中区万代町に。「2025年に GRACE 楽器事業部から会社分割で独立」は公式の会社概要に記載なし（未変更・報告）
- build EXIT0（ロック 09:22・約35秒）・precheck（out 676）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ。点検 12/12 C3 /author/ は否定文・Person 0＝誤検知（未変更）

### 2026-12-13 朝ルーチン: 07:00 点検「10日超 2/13件」→ denshi-piano-kaitori-kyoto（11/29）・hardoff-gakki-kaitori（11/16＝最古）の取り直し・ティファナ注記 12/13（src 83941103 / deploy 98f8be2ddb）
- 点検ログは例1本しか出さないため、deploy 済み out に daily-site-check と同じ日付抽出をかけて 10日超を一覧化＝71頁（最古 11/16：hardoff・saitama-ken・taishogoto）。例示の kyoto と最古の hardoff を対象に
- denshi-piano-kaitori-kyoto: 島村 /used/gakki/digital-piano/・楽器の買取屋さん /area/kyoto/・高く売れるドットコム /flow/visit/・/gakki/denshi-piano/（＋clavinova・roland・korg・gurantatchi）・京都市告示第19号 PDF を 12/13 curl（UA 指定なし）＝表・FAQ・告示の値すべて一致。ただし高く売れるドットコムの京都府の事例（PX-S1100WE・11/4）は実績ページから外れた（掲載は 11/10〜11/26 分）→ 本文を「11/29 の確認時点で1件・12/13 時点では掲載分に京都府なし」に、出典の確認日を 11/29 に。roland の京都府事例 JUNO-DS61（11/15）はシンセのため「電子ピアノはありませんでした」は維持。ASOF・FAQ 12/13
- hardoff-gakki-kaitori: 店舗検索 ?t1=on 全15ページを 12/13 curl＝442件（閉店済み2・一時閉店中0・「買取オープン」2）・出張○228。旧 440/229 → 442/228（title 以外の description・FAQ・本文）。上位10県のうち 千葉 ○12→11・福岡 13→14店。新潟19/17・大阪21/6・熊本5/0・宮崎3/0・群馬9/7・楽器館3店・/sell/ 系4頁・宅配3頁・古物表示39件＝一致。iwate の「440件中229件（当サイトの11月16日集計）」は日付つきのため未変更
- ティファナ /shipping/（www.tifana.net）一時停止継続 → update-tifana-pause-date.py 12/13（388ファイル・1154か所）＋生成器 CHECKED 12/13。sitemap は2頁のみ 12-13
- build EXIT0（ロック 09:27・約35秒）・precheck（out 677）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。本番 09:4x ?cb= で 442件 6・440件 0・一時閉店 0・kyoto 12/13 18。Indexing は枠切れ（0/55）→ sitemap 再送信。点検 12/13 C3 /author/ は否定文・Person 0＝誤検知（未変更）

### 2026-12-14 朝ルーチン: 07:00 点検 minzoku-gakki-kaitori（11/20）の取り直し＋10日超の次1本 taishogoto-kaitori（11/16）・ティファナ注記 12/14（src 58df1bb3・7e9ef708 / deploy 86c23d2a39・3378ccfa4b）
- minzoku: ヤフオク落札済み6語×2頁を 12/14 curl（UA 指定なし）で再取得し手で分類（/tmp/b1214g/minzoku-classified-20261214.json・一時）。エレクトリックシタール 10件 97,950→14件 91,900円（メーカー不明 23,507円の1件あり＝「全件7万円以上」を「14件中13件」に）／シタール 12件 5,682→14件 12,125円／バグパイプ 17,846→28,600円（EJ Jones スモールパイプ 147,741円が窓に入った）／チャランゴ 25→35件 15,400円・acha 6件 30,775円／ディジュリドゥ 20→24件 5,403円・Gurruwiwi 3→2件／バラライカ 12→7件 3,960円（BLACK LAGOON 関連が大半で本体は7件）／カリンバ 36→71件 1,300円（新品・未使用・本・ガチャ・ケース単体・まとめは除外、ミニカリンバ30件を含む）。落札日は 6月〜12月。公式4社（楽器の買取屋さん 民族楽器7種・事例バラライカ1件／ウリエル 二胡／島村 get-options.php cat=11・12 の区分／ブックオフ 民芸品・手工芸品）は一致。ASOF・dateModified・sitemap 12-14
- taishogoto: 「大正琴」新しい順200件を再取得 → 機械除外（調律器・楽譜・CD/LP/カセット・アダプター・接続器・アンプ単体・ケース単体・ヴィオリラ・まとめ）で 140→147件、IQR 136件 中央値 1,555→1,400円・1円 18→20・1,000円以下 51→58・1万円以上 14→20。機種別：あゆ 4→1件（31,500）・こはく 19件 9,350・ライリッシュ 9件 6,800・ヤマハ 5件 5,000・カワイ 1件・蘭 20件 1,400・琴伝流 16件 570・全音 6件 525（表を中央値順に並べ替え）。特松 3件・桂 2件。title/h1/description/articles-metadata の「落札140件」→147件。公式（島村 /used/・イシバシ・ハードオフ /not-covered・ティファナ /music/・ウリエル・鈴木楽器 3頁の税込価格）は一致
- ティファナ /shipping/ 一時停止継続 → update-tifana-pause-date.py 12/14（388ファイル・1154か所）＋生成器 CHECKED 12/14
- build EXIT0 ×2（ロック 09:20・09:31）・precheck 全項目OK・felmat 7,186=7,186。点検 12/14 C3 /author/ は否定文・Person 0＝誤検知（未変更）

### 2026-12-15 朝ルーチン: 07:00 点検 denshi-piano-kaitori-shiga（11/29）＋10日超の最古 saitama-ken-gakki-kaitori（11/16）の取り直し・ティファナ注記 12/15（src b0769da7 / deploy 034d87b5b6）
- 点検は例1本だけなので deploy 済み out に daily-site-check と同じ日付抽出をかけて 10日超を一覧化（最古 11/16 saitama-ken・次 11/17 chuko-gakkido・kurosawa・miki）。例示の shiga と最古の saitama-ken を対象に
- shiga: 楽器の買取屋さん /area/shiga/（全域・13市・近隣3店・費用・鍵盤の事例は Roland シンセ 6/17 長浜の1件）・高く売れるドットコム /flow/visit/（近畿2府5県・現金/振込）・/gakki/denshi-piano/（5年目安）・clavinova/roland（滋賀の事例なし）・島村 /used/gakki/digital-piano/（滋賀なし）・大津市ガイド令和8年版 PDF（重さ4区分・エレクトーン 2,800・1階まで・LINE）を 12/15 curl（UA 指定なし）＝全項目一致 → ASOF・FAQ 12/15
- saitama-ken: ハードオフ ?t1=on&a=11（pg=2 で2頁）48件・出張○19・市町村別32行一致・楽器館 狭山×・東京33＝埼玉最多のまま／島村 店舗一覧 13店中 purchase 12（li class="off" で判定）・中古取扱7・出張条件 30,000/20,000・/used/flow/shop/ 現金なし／楽器の買取屋さん 大宮店・全域／イケベ 南東部・預かり→振込（確認日 11/14→12/15）／ハードオフ /sell/tentou・shuccho 現金・希望で振込。🆕 楽器の買取屋さん 埼玉の事例12件が入替（Gibson エレアコ 190,000〈3/16 蓮田〉外れ→Franz Kirschnek バイオリン 55,000〈11/24 川口〉）＝表・FAQ 上限 169,000円・品目にバイオリン。🆕 ティファナ /visit/ でイオンモール川口前川店は「買取 NG」→店舗欄・FAQ を「買取 OK は川口店・イオンモール上尾店の2店」に（型番頁の 10/24 記述と一致）
- ティファナ /shipping/ 一時停止継続 → update-tifana-pause-date.py 12/15（388ファイル・1154か所）＋生成器 CHECKED 12/15。sitemap は2頁のみ 12-15
- build EXIT0（ロック 09:19・約35秒）・precheck（out 676）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。点検 12/15 C3 /author/ は「掲載していないもの」の否定文・Person 0＝誤検知（未変更）

### 2026-12-17 朝ルーチン: 07:00 点検 piano-shitadori（12/06）＋10日超の最古 chuko-gakkido-kaitori（11/17）の取り直し（src 3b5f7197 / deploy 3533b701b6）
- 点検ログは例1本のみ → deploy 済み out に daily-site-check と同じ日付抽出＝10日超 82頁（最古 11/17 chuko-gakkido・kurosawa・miki）。例示の piano-shitadori と最古の chuko-gakkido を対象に
- piano-shitadori: 島村 /used/gakki/acoustic-piano（下取/買取の定義・査定5%UP※グランド対象外・購入10年以内・特殊作業代差し引き・輸入ピアノ事前訪問査定・納品とあわせ引き上げ・上回る分は後日振込・1週間後目安振込）・カワイ FAQ・ピアノプラザ /buy/・/faq/（運搬費負担・有効期限1週間）・タケモト /kaitori/（当日現金）を 12/17 curl（UA 指定なし）＝全項目一致 → ASOF・dateModified・sitemap 12-17
- chuko-gakkido: /shop/ 41店（URL 集合一致）の店舗ページを2秒間隔で取得＝住所・店頭買取時間 41店とも一致・電話受付 41店「24時間対応」。🆕 店舗ページから「出張買取時間（毎日9:00〜20:30）」と新宿本店（時間外対応）・渋谷店（完全予約制の注記）の個別文が消え、全店同じ定型文（店頭のほか出張も・FAQ「店舗買取には事前予約が必要」）に → 該当文を削除し FAQ の文に置換、会社概要の「電話受付 9:15～20:30（年中無休）」を併記。福岡博多店「出張買取専門・振込」→ 公式の現表記（店頭買取は完全予約制・出張も対応）に、FAQ の「博多店は振込」を削除。マイナンバー不可は公式では出張買取ページの注記 → 出張の行へ移し、宅配は「本人確認書類のコピー同封」に。宅配（3営業日以内振込・送料/返却配送料/査定料無料）・会社概要・古物番号は一致。ASOF・dateModified・sitemap 12-17
- build EXIT0（ロック 09:30・約33秒）・precheck（out 676）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。本番 09:57 反映（push 09:31・CF 約26分）旧文言 0。Indexing 2本。ティファナ注記（12/15）は今回未更新。点検 12/17 C3 /author/ は「個人の執筆者や経歴ではなく、当サイトが実際に行っている運営方針」＝運営手順の説明・Person 0＝誤検知（未変更）

### 2026-12-18 朝ルーチン: 10日超の最古 kurosawa-gakki-kaitori・miki-gakki-kaitori（11/17）の取り直し（src 2b81b819 / deploy dfaaafefc4）
- kurosawa: KAIKURO 5頁（トップ・store・takuhai・syuchou・kiyaku）を 12/18 curl（UA 指定なし・HTMLコメント/script 除外）＝19店の住所・買取お取扱い楽器種別・支払い・宅配の同梱書類・出張16都府県・対象外4品・古物番号は一致。🆕 トップの「買取強化中」に「メタル魂」（alt＝メタルギター買取）が載っている → 本文の列挙に「メタル系のギター」を追加、「ドラム」→公式どおり「ドラム/パーカッション」。ASOF・dateModified・sitemap 12-18
- miki: 楽器買取 contact.aspx の受付店舗が 10→**11店**（🆕 ベース専門店 Bass it.〈神田駿河台1-8-5 2F〉）・WindForest は移転先 **南本町3-3-22 WEAVE HONMACHI 1F**（旧 南船場＋「移転の告知あり」を置換）・LowBrassCenter の住所に「8-1C」→ SHOPS・概要・h3・本文「東京3店」・description・articles-metadata を 11店に。ピアノ買取センターの標準買取価格一覧は再集計＝305行・〜無料13・50万以上30・昭和102行うち3万以下35（不変）、抜粋14行・対象地域・FAQ（下見3,300円・減額時キャンセル無料・消音装置）・防音室（対象・近畿圏・1週間以内振込）も一致。ASOF・dateModified・sitemap 12-18
- build EXIT0（ロック 09:20・約35秒）・precheck（out 676）全項目OK・felmat 7,186=7,186。⚠️ deploy に 12/17 受け皿デプロイ（e140d90cdd）由来の RSC .txt が 5,405本 tracked → robots.txt 以外を git rm（CF 20k 対策）。push 09:21 → 本番 09:32 反映（旧文言 0）。点検 12/18 C3 /author/ は運営方針の説明・Person 0＝誤検知（未変更）

### 2026-12-19 朝ルーチン: 07:00 点検 reed-organ-kaitori（11/20）の取り直し＋10日超の最古 rockin-kaitori（11/18）の照合（src b154249d / deploy e98aa6882e）
- deploy 済み out に daily-site-check と同じ日付抽出＝10日超 83頁（最古 11/18：gakki-kaitori-sagi・iwate・nagoya・rockin・shiga・yamanashi）。例示の reed-organ と、最古のうち公式だけで閉じる rockin を対象に
- reed-organ: ヤフオク落札済み「リードオルガン」13件・「足踏みオルガン」21件（UA 指定なし・1頁で全件）→ 重複除去28件 → 本体21件（除外7＝CD/書籍4・カワイのカタログ1・ハルモニウム1・手回しオルガン1）。落札日 6/28〜12/18。🆕 七号型 35,000・西川ベビー 66,000 が範囲外に、「大正期」山葉ベビーオルガン 1,000（11/30・タイトル末尾「ベビーオルガン」）が入った → 中央値 3,750→3,100円・5,000円以下 13→14件・ヤマハ（ベビー除く）11→10件 中央値 5,000→4,050・ベビー 6件 中央値 3,180（6件ともヤマハ）・型式つき35,000円 3→2件・引取限定 8件・ヤマハ 16件。title/h1/description/metadata の「落札22件」→21件。公式4（島村 /used/ の対象外に「オルガン」・イシバシ 店頭「お取り扱いできない物」に「オルガン」・楽器の買取屋さん オルガン8件 27,000〜270,000〈ハモンド5・カワイ・ローランド・ヤマハ〉リード/足踏み 0・ヤマハ歴史 1887年）は一致
- rockin: 公式9頁（/buy/・/buy/purchase/・/buy/nagoya_guitar/・shopinfo 6頁）を 12/19 curl＝6店の住所・時間・定休・取扱い・駐車場、店頭（現金・高額は振込・15分・身分証と印鑑）、出張（東海4県・最短即日・関東/関西の日帰り圏・高額ヴィンテージは全国・その場で代金なし）、宅配（5万以上 送料負担・10万以上 梱包材・住民票3か月以内原本・翌営業日振込・キャンセル送料）、委託（20%・6,600円〜・対象外品）、和楽器/民族楽器不可・18歳未満・古物番号 すべて一致。🆕 出張ページの「運転免許証のコピーをご用意ください」を出張の行に追加。ASOF・dateModified・sitemap 12-19
- build EXIT0（ロック 09:23・約35秒）・precheck（out 676）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。点検 12/19 C3 /author/ は運営方針の説明（「個人の執筆者や経歴ではなく」）・Person 0＝誤検知（未変更）

### 2026-12-20 朝ルーチン: 07:00 点検 piano-plaza-kaitori（12/02）＋10日超の最古群（11/18）から gakki-kaitori-sagi の取り直し（src f537d0c6 / deploy 51aaebbdf4）
- 点検ログは例1本のみ → deploy 済み out に daily-site-check と同じ日付抽出＝10日超 82頁（最古 11/18：gakki-kaitori-sagi・iwate・nagoya・shiga・yamanashi）。例示の piano-plaza と、最古のうち公式だけで閉じる sagi を対象に
- piano-plaza: 公式 /ppcorporation/・/buy/・/faq/・/buy-purchase/ とタケモト /kaitori/・三木 /purchase/（対象地域）・島村 /used/gakki/acoustic-piano/ を 12/20 curl（UA 指定なし・HTMLコメント/script 除外）＝会社概要・許可番号・買取条件・FAQ・配送料金表・他社3社の比較項目すべて一致。🆕 会社概要の事業所一覧（郡山出張所・梅郷サービスセンター〔ピアノセレクションセンター〕・「修理工場」の項の野田サービスセンター・サービスセンター浜松店・埼玉倉庫）を「支店・事業所」に追加。ASOF・dateModified 12-20
- sagi: 消費者庁 訪問購入（不招請勧誘・再勧誘・引渡しの拒絶）・施行令34条 具体例 PDF・国民生活センター 訪問購入（7/31 更新・8,623/7,909/7,523件・5/31 現在）・楽器の買取屋さん トップ（偽サイトの注意喚起なし・新着最新 7/16）・gakkikaitori.jp→.co.jp 301・古物番号＝一致。🆕 運営会社名はページ下部が「UNISOUND 株式会社」、会社概要が「UNI SOUND株式会社」→ 両方の表記を併記。確認日 11/8・11/18 → 12/20、dateModified・更新日 12-20。返送料3社（10/29 確認）は今回未照合
- build EXIT0（ロック 09:36・約35秒）・precheck（out 676）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。点検 12/20 C3 /author/ は「個人の執筆者や経歴ではなく」運営方針の説明・Person 0＝誤検知（未変更）

### 2026-12-21 朝ルーチン: 07:00 点検 biwa-kaitori（11/25）の再集計＋10日超の最古群（11/18）から iwate・yamanashi の取り直し（src f0b3fbe1 / deploy fc1797082b）
- 点検ログは例1本（biwa）のみ・抜き取り12本は state に残らない（random.sample）→ 残り2件は特定できないため、deploy 済み out に daily-site-check と同じ日付抽出＝10日超 85頁（最古 11/18：iwate・nagoya・shiga・yamanashi）から iwate・yamanashi を対象に
- biwa: ヤフオク closedsearch auccat=2084305875 を b=1..201 で 12/21 取得（UA 指定なし・3秒間隔・__NEXT_DATA__ の listing.items）＝186件（6/26〜12/20 終了）→ 本体110件 中央値 22,825（薩摩21件 49,500・筑前48件 22,275・表記なし/両方41件 17,500）。筑前五弦17件 40,000／四弦19件 16,980・桑11件 30,250・時代/骨董/古美術47件 23,499・撥の単品35件 11,500・中国琵琶/中国楽器9件 4,600（すべて2万円以下）。最高 550,000（石田琵琶店製 薩摩 五弦五柱）・10万超5件。除外＝撥/台/弦/ケース/教本の単品50・中国9・ジャンク13・正倉院2・月琴1・2点セット1。⚠️【古都京都】の出品はタイトル末尾に「築前琵琶・平家琵琶.薩摩琵琶」の定型文があるので種類判定の前に除く・「撥弦楽器」は撥の単品判定から除く。公式4社（おたからや ASK・ウリエル 和楽器の評価ポイント・楽器の買取屋さん 和楽器カテゴリ5種/事例7件・島村 型番「琵琶」0件）は一致。title/h1/description/metadata「落札114件」→110件
- iwate/yamanashi: ハードオフ店舗検索（3件/6件・出張受付）・店頭・島村（店舗一覧の買取受付/中古取扱・店舗ページ住所・出張対象地域）・楽器の買取屋さん /area/・クロサワ 出張エリア16都府県・イケベ 出張エリアは一致。🆕 中古楽器堂の店舗ページ（盛岡・甲府）から「出張買取時間 毎日9:00〜20:30」と甲府の「出張で店を空けるため来店前に電話で確認」が消えた（12/17 chuko-gakkido と同じ全店定型化）→ 表の行を「出張買取：対応（出張見積もりは無料）」・本文/FAQ を公式の現表記に。岩手の事例に 12/08 二戸市 CHAI YUKIHIRO 20,000 を追加・02/11 北上市 B.C.Rich は掲載外（12件のまま・2026年3〜12月）。⚠️ 同じ「9:00〜20:30」が fukuoka・ikebukuro・shibuya に残っている（未対応）
- build EXIT0（ロック 09:32・約34秒）・precheck（out 677）全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude=*.txt。点検 12/21 C3 /author/ は運営方針の説明・Person 0＝誤検知（未変更）

### 2026-12-21 追加（coordinator）: 中古楽器堂の旧表記を fukuoka・ikebukuro・shibuya から削除（src faa8d335 / deploy 92ded32c97）
- 中古楽器堂 店舗ページ 12/21 curl: 福岡博多（美野島2-27-13・電話 0120-979-576 受付9:00〜20:30・店頭【完全予約制】予約時間に準ずる・店頭のほか出張も）／池袋本店（店頭10:00〜19:00・電話24時間）／渋谷店（店頭「要予約」・電話24時間）。どの店舗ページにも「出張買取時間」の掲載はない
- fukuoka: 早見表・本文・h3 本文・FAQ 2か所の「出張買取専門」「出張買取 毎日9:00〜20:30」「店頭は振込」「電話での査定」を削除 → 店頭は完全予約制・出張も対応・電話受付9:00〜20:30・店舗買取は即金（公式の売却方法の案内）。ikebukuro: 出張時間 → 店頭10:00〜19:00・電話24時間。shibuya: 出張時間・「完全予約制」→ 公式の「要予約」。dateModified・更新日 12-21
- app/ 全体の「9:00〜20:30」は fukuoka の電話受付（公式どおり）とコメントだけ。build（ロック 10:24）・precheck 全項目OK・felmat 7,186=7,186・本番 10:26 反映（旧表記 0）・Indexing fukuoka 1本

### 2026-12-22 朝ルーチン: 07:00 点検 morris-guitar-kaitori（11/20）の取り直し＋10日超の最古群（11/18）から nagoya の再照合（src b749a2a6 / deploy eec04ce419＋空 9a5d70899f）
- 点検ログは例1本（morris）のみ → deploy 済み out に daily-site-check と同じ日付抽出＝10日超 83頁（最古 11/18：nagoya・shiga）。例示の morris と最古の nagoya を対象に
- morris: 島村 買取価格検索 cat=1×brand=120 を 12/22 curl（UA 指定なし・num=100 pg=1..6）＝509行（アコギ421・エレアコ86・マンドリン1・バンジョー1＝不変）。A 中央値 33,000・最低 10,000・B/C 比 81%/56%・M/F/MF/MD/SC/W は不変。🆕 5万〜10万 94→98・10万以上 122→118・S 中央値 104,000→103,500。「10型番以上のシリーズ」の表に R 18（69,000）・MG 17（31,000）・G 17（22,000）・MR 12（28,000）が漏れていた → 追加。ヤフオク closedsearch は /closedsearch/closedsearch/<語>?b=&n=50 へ 301 になった（curl -L）。「モーリス ギター」「Morris ギター」各4頁＝重複除去222件 → カタログ・ステッカー・カポ・チューナー・まとめ・ミニエレキ・セミアコ（エレキ）・500円未満2件を除き210件（12/10〜12/21）。中央値 7,150→6,737（中央2件 6,673・6,800 の平均）・W 2桁 67→79件 6,900・MD 23→27件 4,070・TF は TF-50SP 1件のみ（"TF MORRIS" は出品者の管理記号）→ TF 行を削除・上位3件 W-100D 125,000／W-100 72,611／S-92 58,000・ジャンク/現状 55件 5,000／他155件 7,700。title/h1/description/metadata「落札201件」→210件。メーカー公式3頁（会社概要 創業 昭和42年1月・ブランド列記／製品3区分・Sシリーズ2001年／塗装修理 11/9 再開・モリダイラ楽器）は一致。ASOF・dateModified 12-22
- nagoya: イシバシ栄（/kaitori/tentou/nagoya-sakae.html＋/kaitori/tentou/）・クロサワ名古屋（/sh_nagoya/＋/kaikuro/store.html）・ロッキン（/shopinfo/nagoya/＋/buy/nagoya_guitar/）・島村3店 /used/ を 12/22 curl＝住所・時間・定休・支払い一致。🆕 イシバシの「お取り扱いできない物」にクラシックギター（一部店舗を除く）→ 表に追加。コメ兵 Yext（cdn.yextapis.com/v2/accounts/me/search/vertical/query・api_key は index-*.js の公開キー・filters address.region=愛知県）＝52件・閉店4・c_storeType に「買取」要素あり45（⚠️「出張買取」を部分一致で数えると48になる）＝不変。ギターフロア 10:30〜19:00・大須3-25-31 5F 一致。確認日 11/18・11/19 → 12/22（5か所）・dateModified/更新日 12-22
- build（ロック 09:25・約35秒）・precheck 全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ → rsync --exclude CNAME/_not-found・.txt 削除。push 09:26 → CF 反映なし30分 → 空コミット 09:57 → 10:21 反映（旧値0）。Indexing 2本。点検 12/22 C3 /author/ は運営方針の説明（「個人の執筆者や経歴ではなく」）・Person 0＝誤検知（未変更）

### 2026-12-23 朝ルーチン: 07:00 点検 denshi-piano-kaitori-fukuoka（11/28）→ 県別の電子ピアノ頁15本をまとめて再照合＋最古 shiga-gakki-kaitori（11/18）（deploy 86a0286707）
- 県別頁は手書き TSX（生成器なし）だが出典は共通＝島村 /used/gakki/digital-piano/・高く売れるドットコム /flow/visit/＋実績3頁（denshi-piano・clavinova・roland）・楽器の買取屋さん /area/<県>/ と電子ピアノ事例一覧（/purchase/category/?big-cat=keyboard-instruments&small-cat=electronic-piano・page=1〜5・49件）。12/23 curl（UA 指定なし・全て200）。Yahoo! は未使用。対象：fukuoka osaka chiba gunma hiroshima ibaraki kanagawa kumamoto nara niigata oita okayama saitama tokyo shizuoka（kyoto 12/13・shiga 12/15 は取り直し済みのため未変更）
- 誤り訂正：shizuoka 静岡市 Roland 100,000円の日付 4/22→5/14（4/22 は長野市の件）・高く売れるドットコムの年式「記載なし」→「製造から5年ほどが目安」
- 実績の入替：tokyo 6件を差し替え（4,000〜23,000円・中央値 8,000円。旧 6,000〜30,000円・16,000円）。kanagawa RP401R 2,000円を追加し3件。saitama「事例なし」→ FP-90X 67,000円（11/26）。gunma 127,000・nara 52,000・kumamoto 15,000・chiba 市川市2件・shizuoka 藤枝市・ibaraki（2019年）を事例一覧から追加。掲載から外れた fukuoka PX-S1100・chiba CLP-280PE・niigata PA300 は確認日 11/28・11/29 を明記して残した
- 自治体14市区の公式も再照合＝手数料・区分は一致。更新日のみ 水戸市 3166（5/26→12/21）・横浜市（10/30→12/11）
- shiga-gakki-kaitori: ハードオフ3店・島村 草津店・買取屋さん事例12件・イケベ・クロサワは一致。中古楽器堂の滋賀県頁から「近隣に店舗が見つかりません」の表示が消え、店舗の掲載なし＋買取強化地域15市郡に変わったため本文を修正
- build（ロック 09:32・35秒）・precheck 全項目OK・felmat 7,186=7,186・dry の deleting は旧 buildId のみ。点検 12/23 C3 /author/ は運営方針の説明文＝誤検知（未変更）
- 次：furui-denshi-piano-kaitori の実績表は独自の確認日で未照合（掲載の入替が速いので次回）。10日超の次は 11/19 群（bookoff・dagakki・niko・snare-drum）

### 2026-12-24 朝ルーチン: 07:00 点検 hammond-organ-kaitori（12/02）の取り直し＋11/19 群から niko-kaitori（二胡）
- ヤフオクは curl（UA 指定なし・-L・n=50）で取得、429 なし。hammond＝3検索×3頁・重複除去211件 → 本体・レスリー 36→30件。SK 6件 99,001〜179,800（中央値150,000）／M-solo 60,500（行を追加）／XK 6件（XK-1・XK-3C・XK-5 単体を追加）／XB・XE・XM 7件 中央値25,000／家庭用 4件 中央値15,300／レスリー 4件（2101P 追加・312 は期間外）。HEK-3・SKX PRO・「SK PRO-73 220,000円」は期間外で削除。XB-2 の差「10倍以上」→ 7〜12倍。「一桁違います」→「大きく違います」
- niko＝「二胡」200件 → 新品・未使用・500円未満を除き 76→64件（title/h1/description/metadata も64件）。中央値 4,295→9,790円。「黒檀・檀木・唐木」10件の行を追加、老紅木は1件（198,000円）のみ。「弓なし」の出品は今回0件のため文を差し替え
- 公式（島村 /used/・買取価格検索、イシバシ、楽器の買取屋さん、鈴木楽器、ウリエル、ブックオフ）を 12/24 curl＝全て200・記載一致
- 次：11/19 群の残り bookoff・dagakki・snare-drum

### 2026-12-24 12:00 成長: 香川県・群馬県に持ち込み先の早見表、古い電子ピアノに年式別の答え表（nagoya の型）
- kagawa: h1直下に8店の早見表（各店の公式店舗ページを 12/24 curl・UA 指定なし・全て200）。訂正＝中古楽器堂 高松店の出張「毎日9:15〜20:30」は公式から消えたため削除（店頭 11:00〜18:30）、楽器の買取屋さん 高松店は水曜定休。下の店舗表2つは早見表に統合。楽器堂オーパス・トレリバ・たかまつ楽器は「このほか」に置き、件数（title/h1）には入れていない
- gunma: 13店の早見表＋桐生のFAQ。事例 12/15 みどり市 EDWARDS 17,000円を追加・2/23 館林市 Roland 102,000円は掲載外。クロサワ楽器の出張エリアに群馬県あり（追記）
- 年末年始: ハードオフ公式 /news/info/n5182/ の元日営業店舗の一覧に香川・群馬の店舗なし。高松桜町店の店舗ページのお知らせは曜日が前年（12/31 水）のため引用しない。**1月に入ったら両頁の「年末年始」と島村の年末キャンペーン（〜12/31）の行を外す**
- furui-denshi-piano: 実績 20→29件（11/28＋12/24 の合算・8年以上 11→15件・2,000〜25,000円・中央値 15,000→12,000）。三木楽器の標準買取価格一覧から40年前・50年前のアコースティックの目安表
- yamanashi は 12/21 に変更済みのため未着手

### 2026-12-24 16:00 遅れ挽回①: コルネット・ギブソン・高崎・横浜市港北区・フェンダー
- cornet: 島村楽器の掲示35型番（表は20型番・A/B/C）。出典の無い「学生用1万〜4万円」等を差し替え。ティファナの宅配停止を明記
- gibson: 出典の無い目安表2つを島村楽器の掲示17モデルに置換。⚠️ヴィンテージの年代別の目安表は出典が無いまま残っている（未検証）
- takasaki／yokohama-kohoku: h1直下に持ち込み3店／近くの4店の早見表。「楽器 買取 群馬」は gunma、「横浜」は横浜頁へ導線で役割分け。港北区の「すべて対応エリア」は誤記のため訂正。イシバシの支払い条件は 11/27 確認値（12/24 の公式ページでは現金の記載を見つけられず）
- fender: 島村の掲示を再確認。Player Jazz Bass（Maple）49,000/40,000/28,000→44,000/36,000/25,000円。title は変更なし
- **1月に入ったら高崎頁の「年末年始」の行を外す**

### 2026-12-25 朝ルーチン: 07:00 点検 hardoff-gakki-kaitori（12/13）の取り直し＋11/19 群から snare-drum-kaitori（deploy 387e103165）
- hardoff: 店舗検索 全15ページ（⚠️ページ送りは `?pg=N&a=00&w=&t1=on`。/page/N/ は404）＝442件・出張○228・上位10県・楽器館3店・古物表示39件・閉店済み2とも変化なし。/sell/ 系4頁・宅配3頁も一致。確認日のみ 12/25
- snare-drum: 島村 cat=12 全82頁 8,073→8,077行・スネア 2,914型番のまま（5万〜10万円 392→391・2万〜5万円 1,211→1,212）。ヤフオク「スネアドラム」200件（12/9〜12/24 落札）→ 本体 125→144件・中央値 25,501→22,000円。Ludwig 45,000・TAMA 34,000。LM400/LM402 は5件 44,000〜175,000円（最高は1966年製 LM402）＝「1970年代…4倍以上」→「2.5倍以上」。title/h1/description/metadata も144件。楽器の買取屋さん 86件・イシバシ・島村の振込のみ は一致
- 🚨 bookoff-gakki-kaitori は取り直し不可：件数の元の検索API（as.blue.asp.appirits.com）は robots.txt が `User-Agent: * Disallow: /`。11/19 の値のまま（扱いは判断待ち）
- 島村は www.shimamura.co.jp の robots に買取検索の拒否なし。ヤフオクは `Allow: /closedsearch/closedsearch`（n= を付けず ?b= だけで取得）
- 次：11/19 群の残り dagakki（島村のドラム内訳は 12/25 で シンバル3,784・スネア2,914・ハードウェア1,256・電子ドラム122・その他1）

### 2026-12-25 12:00 成長ルーチン①: ドラム・神戸・大阪ギター・カマカ・サイレントギター・ギブソン
- drum: h1直下に種類別の早見表。出典の無い目安額を、島村（ドラム8,077行）・イケベ買取実績・楽器の買取屋さん事例・ヤフオク「フロアタム」87件に置換
- kobe: 出典の無い相場8行→島村の掲示9モデル＋神戸市の買取事例8件。ハードオフ灘店は出張なし。島村のキャンペーンは3つ（エレキ・ベース・エフェクターボード）。Qsic の支払いは買取サイト https://www.gakkikaitori.com/ に記載
- guitar-osaka: 持ち込み6店の早見表と島村の掲示12モデルを追加。「店頭はその場で現金化」は島村に当てはまらない（振込のみ）ため訂正。「中央値の50〜70%」は根拠が無く削除
- kamaka: 基本型番の A/B/C とイケベ買取実績をh1直下に。ヤフオク155件・Kamaka 公式は 11/20 のまま
- silent: ヤフオク 139→145件。SLG200S の中央値 38,500→33,001円で、島村Aを「上回る」→「下回る」に訂正
- gibson: 年代別の目安表をヤフオク落札133本の年代別集計＋イケベ買取実績に置換
- components/KaitoriyasanInfo.tsx: 身分証コピー・住民票の送付は公式では宅配買取だけの条件（店頭は「本人確認書類・提示方法は店舗へ事前確認」）。横浜・川崎・神戸・川口の4頁を訂正し確認日 12/25。川口の事例は9件
- gibson: Epiphone の目安額→イケベ買取実績119件（cat=01_egt&rbid=10992）、純正ケース→ヤフオク単体42件。「業者間で5万円以上の差」は根拠が無く削除
- **1/1〜に島村のキャンペーン文（kobe）を見直す**

### 2026-12-25 16:00 遅れ挽回①: ユーフォニアム・ギブソン J-45・フェンダー ジャガー
- 3頁とも出典の無い目安額だけだった → 島村楽器の買取価格検索（12/25・curl・robots 拒否なし）の掲示額に置換し、title/h1/description/FAQ も更新
- euphonium: 「ユーフォニアム」48件＋「YEP」3件＝51型番（YEP の T/TS は掲示の表記が「ユ－フォニアム」で語では拾えない）。中央値 B/A 83%・C/A 67%
- gibson-j45: model=J-45 で203件（ギブソン170・エピフォン18・オービル2・ジェームス7・ティアーズ6）。ヴィンテージの落札額は gibson 頁の年代別集計（ヤフオク133本・12/25）から J-45 だけ
- fender-jaguar: model=Jaguar 83件→ベース等を除くギター64（フェンダー50・スクワイヤー14）。ジャグスタングは「Jagstang」「Jag-Stang」とも0件
- 3頁のティファナを「店頭（宅配は一時停止中）」に

### 2026-12-26 朝ルーチン: 07:00 点検 piano-shobun（12/01）の取り直し＋10日超の最古（触れるもの）dagakki-kaitori（11/19）
- 点検は「10日超 2/13件」だが出力は例の1件だけ＝もう1件はログから特定できない（抜き取りは毎朝ランダム）。同じ判定を deploy 全頁にかけると10日超は66頁。bookoff（判断待ち）を除く最古の dagakki を取り直した
- piano-shobun: 公式7頁（板橋・名古屋・広島・静岡・三木楽器・タケモト・ピアノの買取屋さん）を再取得＝全て一致（三木の「〜無料」13行・下見3,300円も）。確認日のみ 12/26
- dagakki: 島村 cat=12 全81頁 8,073→8,077行（シンバル 3,781→3,784・その他ドラム・パーカッション 1行追加）。ハンド/コンサート打楽器の掲示は0のまま。ヤフオク6種を取り直し＝ティンパニ35件 46,750円・ビブラフォン15件 70,400円・コンガ40件 13,354円・ジャンベ32件 12,430円・グロッケン55件 9,075円・ボンゴ6件 5,415円。⚠️11/19 の抽出コードは残っておらず除外語を組み直した（カタログ・ケース単体・1,000円未満も除外）ため、前回との差は相場変動だけではない
- 楽器の買取屋さん 68件・よくある質問・島村の対象外楽器・イシバシ・ティファナの品目は一致
- ヤフオクは ?p= だと 301 → /closedsearch/closedsearch/<語>?b=1 へ（curl は -L が要る）

### 2026-12-26 10時台: 🚨ティファナの宅配買取が再開 → 「一時停止中」の表示を全頁で書き直し
- 根拠（12/26 curl・200）: www.tifana.net/shipping/（12/23 11:07 更新）に停止の案内なし・「宅配買取を申し込む」あり、/shipping/flow/・/shipping/shippigkit/ も同様、online.tifana.net は 503→307
- 公式の宅配の取扱い一覧に楽器の明記がない（「120種類以上」の表記はあり）→「買い取れる品目は公式で確認」と添えた。再び止まったら git revert ではなく公式の文言で書き直す
- 朝の回で /music/ だけを見て「記載は一致」としていた。**ティファナの確認は /shipping/ も見る**
- ⚠️ 地域頁 230 の FAQPage は `\u` エスケープで本文と別に書かれている。文言の一括置換は両方に当て、**out/ の HTML で旧文言 0件**まで数える

### 2026-12-26 16:00 遅れ挽回: 商品頁の出典なし目安額を公式の掲示額に置換（9頁）
- 直した頁: gibson-lespaul-junior・steinway・martin・roland・sonor・bass・kawai（電子ピアノ）・mixer（PA卓）・ibanez（SR Standard の文字化け）。title/h1・共通部品・地域頁は触っていない
- 🚨誤記の訂正2件: Martin D-28 Standard の島村 A は 264,000 ではなく **211,000**（264,000 は D-28(AT) と左利き用の行）、Roland RD-2000 の島村 A は 105,000 ではなく **44,000**
- 出典（12/26 取得）: 島村 買取価格検索・イシバシ 買取価格検索（API 全48,529件）・ピアノワン（Steinway／電子ピアノ参考表）・未来ピアノガーデン。ヤフオクの落札はヴィンテージの参考だけに使い「買取額ではない」と明記
- 掲示が見つからず金額を外したもの: プリウォー D-28/D-45、Sonor のドラムセット、Roland GP、カワイ NOVUS、アップライトベース本体、Gibson EB-3、Fender 1960年代
- 変更なし: selmer（22型番）・epiphone-lespaul（10型番）・fender-precisionbass は今日の掲示と一致

### 2026-12-27 朝ルーチン: steinway-b211 の出典なし目安を公開額に／fagott 取り直し
- steinway-b211: 「数百万〜1,000万円超」「300万〜800万円前後」（出典なし）→ ピアノワン参考表（B型 2011年製 650万円・1989年製 500万円）と未来ピアノガーデン実績（B211 2003年製 680万円）。表・FAQ（本文と `\u` エスケープの FAQPage）・description。title は変更なし。「状態ランク別の比率」表は型番頁の共通の型で出典なしのまま（未対応）
- fagott: 島村 30行・楽器の買取屋さん 5件・ヤマハ現行品を 12/27 再取得＝全て 11/20 と一致。確認日を更新し、修理費の差し引き（島村の注記）を追記
- ヤフオクの落札検索：robots.txt は `/closedsearch/` を拒否するが `Allow: /closedsearch/closedsearch` があり、当サイトの取得URLはこちら＝取得してよい（12/27 親が確認し朝の「拒否」の記録を訂正）。週次スクリプトの UA はブラウザ偽装をやめ Python-urllib に変更。fagott のヤフオク集計（11/20 取得）は次回取り直せる

### 2026-12-27 12:00 成長①：出典なしの相場を店の掲示額に置き換え（13頁）
- denshi-piano・marshall・epiphone・squier・fender-jazzmaster・fender-deluxe-reverb・kougaku-satei-ranking の出典なしの相場を、島村楽器・イシバシ楽器の買取価格検索とピアノワンの電子ピアノ参考表の値に置き換えた。fender-precisionbass はイシバシの「確認できず」3行を埋め、ibanez は GIO の行だけ訂正。
- kawai-rx2 は掲載の消えた2006年製67万円とリンク切れを外し、zubat は一覧の表示社数を21→18社に、shield-cable は買取実績の表、denshi-piano-hakobu は27機種の重さの表を追加。
- 掲示の無い型番は金額を書かず「掲示なし（個別査定）」とした。title・h1・共通部品は変更なし。marshall の「状態別の査定額目安」表は判断待ちのため残した。
- 同日の続き：violin-kaitori の出典なしの相場を、島村楽器の掲示（バイオリン386・ビオラ29・チェロ231型番）と高く売れるドットコムの目安・実績に置き換えた。ibanez-kaitori は JEM・RG Standard・S・RGA・Prestige・SR の範囲を島村・イシバシの掲示の最低〜最高に訂正。suzuki-violin・viola の2頁も同日の3回目で島村の掲示（スズキ13・ビオラ29型番）と高く売れるドットコムの実績に置き換え済み。特製品・オールド・分数ビオラは掲示なし。

## 12-27 16:00 成長（遅れ挽回）：相場を店の掲示額に置き換え（17頁）
- conn・trombone・trumpet・horn・selmer・saxophone・cornet・gibson-explorer・gibson-flying-v・gretsch-6120・esp・kalimba・kemper・pearl・guitar-kaitori・souba-ichiran・guitar-kaitori-tokyo。出典なしの相場を島村楽器・イシバシ楽器の掲示額（ピアノはピアノワン、ドラムは楽器の買取屋さんとイケベの実績、カリンバはヤフオクの落札額）に置き換え、FAQ の表示と JSON-LD をそろえた。title・h1・共通部品は変更なし。
- 「島村楽器にコーンの管楽器の掲示がない」は誤りだった（ブランド検索で32型番）。掲示の有無は型番の語句だけでなくブランド検索でも確かめる。
- 未対応：BrandSpotPrices・GuitarSpotPrices の「中央値の概ね50〜70%」（出典なし・24頁に表示）と、trombone・trumpet の状態別比率表は判断待ち。

### 2026-12-28 朝ルーチン: dtm-kizai・fagott の取り直し
- dtm-kizai: 島村 cat=18 509→516行（インターフェース287・コントローラー196・その他33）。Apollo x16 Gen2 Ultimate 445,000→358,000円、Push 3 Standalone 107,000円→¥0表示。コントローラーに¥0表示が19行あり、中央値・ブランド別は値段のついた177行で集計（B/C 比率は行ごとの比率の中央値に変更）。イシバシ・島村の条件、楽器の買取屋さん 10件は一致。title/h1/metadata も516行
- fagott: ヤフオク「ファゴット」全569件（終了日 7/1〜12/27・`?p=ファゴット&b=1,51,…`・n= なし）→ 本体60件（中央値241,550円）・ボーカル単体21件。前回（11/20）の210件は一部のページだけだったため件数・中央値の差は相場の変動ではない。「ヤマハ ファゴット」42件はすべて569件に含まれる。島村30行・買取屋5件・ヤマハは一致。title/h1/metadata も60件

### 2026-12-28 12:00 成長: 出典なしの相場を2店の掲示額に置き換え（21頁）
- 対象（fender・gibson-sg・gibson-es335・rickenbacker-330・musicman-stingray・fender-jazzbass・fender-twinreverb・bach-stradivarius・yamaha-yas62・yamaha-c3・yamaha・piano・keyboard・microphone・audio-interface・cello・guitar ほか）: 出典の無い「◯万〜◯万」を、島村（/used/search.html）・イシバシ（reuse.ishibashi.co.jp）・ピアノワン（買取価格参考表）の掲示額に変更。FAQ の JSON-LD も同じ値。次に直すときも3つの出典を取り直し、表・FAQ・答え表・JSON-LD を一緒に替える
- miseinen-baikyaku: 「メルカリは18歳以上のみ」は誤り→包括的同意があれば未成年も可（規約）。Yahoo!オークションの出品は満18歳以上。この頁の FAQ は JSON-LD だけで画面には無い（従来どおり）
- 期限つき: gakki-line-satei のイシバシ年末年始は 1/2 以降、takemoto-piano の年末年始休業（12/29〜1/3）は 1/4 以降に外す
- 判断待ち: 「状態ランク別」「状態別の査定額目安」の比率表と、共通部品の「50〜70%」（どちらも出典なし・未変更）
### 2026-12-28 12:24 成長・2回目: 商品20頁に答え表を新設し、横断5頁をそろえた
- 20頁（yas875・yus5・bosendorfer・wadaiko・midi-keyboard・vox-ac30・vox・takamine・sennheiser・recorder・sabian・awo10・native-instruments・oboe・harp・selmer-series2・contrabass・ts9・u1・minilogue）: h1直下に id="kakaku" の表。値は島村・イシバシ・ピアノワンの掲示額（12/28 確認）。掲示の無いもの（和太鼓・リコーダー・ハープ・コントラバス・YUS5）は「掲示なし（個別査定）」
- 横断: korg・guitar-amp・grand-piano・kodomo-piano-yameta・selmer は該当の行だけ訂正。同じ表の他の行（Kross/Volca・Fender/Marshall のヴィンテージ・ディアパソン等）は出典なしのまま残っている
- 走査の注意: 「2026年12月時点の参考目安」の注記だけの頁を出典ありと数えない。店名・URL・確認日のどれかが近くにあるかで見る

### 2026-12-28 16:00 成長（遅れ挽回）: 商品の型番21頁・ブランド13頁ほかを掲示額にそろえた
- 新しく id="kakaku" の表: martin-d28・jc120・taylor-814ce・lespaul-standard/custom・telecaster・stratocaster・jcm800・clarinet・ds1・ts808・k300・mandolin・orange・starclassic・u3 と、prs・custom24・gretsch・rickenbacker・pioneer-dj・technics・nord・moog・sequential・mesaboogie・taylor・zildjian・jackson。値は島村・イシバシ・ピアノワン（12/28確認）
- 島村楽器はブランド名の検索だけでは全型番が返らない。「—」と書く前に型番でも検索する（今回 約40行がこれで埋まった）。Prophet・OB-6 はブランド名が「DaveSmithInstruments」（空白なし）
- 出典の無い「付属品で10〜30%アップ」は21頁から外した。「難あり 10〜30%」の状態ランク別の表は判断待ちのまま
- 続き（同日2回目）: 残っていた36頁と gakki-kaitori-vs-kojin-baibai・satei-yomikata も置き換え済み。掲示の無いもの（Klon Centaur・エレクトーン・ハーモニカ・琴）は Yahoo!オークションの落札額を「買取額ではない」と明記して掲載。ドラムセット（DW・Ludwig・TAMA・Mapex・Pearl）・JUPITER・アコースティックのアコーディオンは掲示なし＝個別査定
- 店の案内: 島村楽器は和楽器とオルガン、イシバシ楽器は和琴・大正琴・エレクトーンを扱わない（難しい）と公式に記載。「KSM-00」は KIWAYA ではなく KoAloha

### 2026-12-29 朝ルーチン: bookoff の店舗数を「2026年11月19日時点」と明記・shimane を全出典で再照合
- bookoff-gakki-kaitori: 店舗数（779店中137店・業態/都道府県/区分別）は検索API（as.blue.asp.appirits.com）が robots.txt で全面拒否のため取り直さず、集計日を導入・要約・見出し・集計方法・description・一覧に明記（title・h1 は変更なし）。買取対象外・支払い・出張は公式の買取ページ（www.bookoff.co.jp は robots.txt なし）で 12/29 に再確認し、出張は「店舗出張買取＝その場で査定・支払い」「出張買取センター＝品物を預かる」を分けて記載
- shimane-gakki-kaitori: 9出典を 12/29 curl（全て200）で照合＝値は一致。訂正1件＝松江・出雲以外の事例は「8件」ではなく7件（江津2・安来・浜田・雲南・大田・益田）
- 次：11/20 群の残り piccolo

### 2026-12-29 12:00 成長①: ギターケースの処分・ギターアンプの品目・クラビノーバ／ピアノワンの型番別の買取額
- guitar-sutekata: ケースだけの手数料（中央区200・府中市200・大田区300・板橋区400円、静岡市はソフト＝可燃・ハード＝不燃・粗大）の節 #case を追加。各区市の公式一覧で 12/29 確認
- guitar-amp-shobun: 「ギターアンプを明記した自治体は無い」を訂正（府中市は「ギターアンプ」500円）。中央区のスピーカーは「除外」ではなく別品目で200／600円
- yamaha-clavinova: #kakaku にピアノワンの参考額（2026年10月更新）、落札の表に 12/29 再集計の列（192件・`p=クラビノーバ&b=`）。題名の126件は 11/15 の集計のまま。🚨現行品は CLP-826・836（2026年10月発売）・845・875・885（825・835 は一覧から消えた）。denshi-piano-kaitori の同じ記述も訂正
- piano1-kaitori: #kakaku に型番別の買取実績（2026年5/25〜11/15 の75件）。題名の63件は 12/6 時点の集計のまま
- piano-kaitori-tokyo の「27件」は公式が30件に増えている（12/22 更新）。題名に件数があるため未変更
- mercari-vs-gyosha（12/29 2回目）: 「相場の7〜9割」「手取りはほぼ同じ」を削除。メルカリ公式（手数料10%・振込200円・らくらく160サイズ1,700円・たのメル便160サイズ3,400円）と American Professional II Stratocaster の実例（落札27件の中央値158,000円、`closedsearch?p=American Professional II Stratocaster`・部品/左/70周年/Roasted Pine/未使用新品を除く）に置き換え。表・本文・FAQ・JSON-LD に同じ値がある

### 2026-12-29 16:00 成長: 「ピアノ買取＋県名」で出ている電子ピアノの県別頁に、アップライト・グランドの買取実績の集計を追加
- denshi-piano-kaitori- saitama/fukuoka/nara/kanagawa/kyoto/osaka: h1の概要直下に `#acoustic`。ピアノワンの県別ページ（piano1.jp/<県>/）の買取実績を当サイトで集計（埼玉29・福岡22・奈良19・神奈川30・京都21・大阪30件）。埼玉・福岡・奈良はピアノの買取業者4社の表も。ページ下部の「ピックアップ参考買取価格」は実績ではないので数えない
- piano-kaitori-osaka: `#jisseki`（30件を製造年別・搬出方法別）。「ピアノの買取屋さんは府内の拠点の記載なし」は誤り→公式の店舗一覧に心斎橋店・門真店。ピアノワンの本社は枚方市。題名の「拠点がある2社」は未変更（判断待ち）
- piano911-kaitori: `#price`＝別会社ピアノワンの1都3県の実績108件の集計（911の買取額ではないと明記）。東京の C3LSTSN は公式で「アップライト」表記だがグランドなので除外
- guitar-kaitori-chiba/nagoya: `#shops`（千葉9店・名古屋7店）と `#price`（島村の掲示10モデル）。「店頭はその場で現金化」は島村楽器（振込のみ）に当てはまらないため訂正。イシバシ楽器は千葉県に店舗なし
- 県別頁の表は名前の列に min-w を付けないと、スマホで1文字ずつ縦に折れる

### 2026-12-30 朝ルーチン: piccolo-kaitori の全出典を取り直し（11/20→12/30）
- ヤフオク: 「ピッコロ」だけの検索は12,760件でほとんどが楽器以外＝使わない。「YAMAHA ピッコロ」157件・「ヤマハ ピッコロ」157件・「YPC ピッコロ」112件を最後のページまで取得（重複除去160件・`?p=…&b=1,51,…`・n= なし・UA は Python-urllib）→ 本体95件。前回の97件は対象が違うため、中央値の差（YPC-32 29,376→31,672円・YPC-81 149,000→172,700円 ほか）は相場の変動ではない。次回も同じ3語で取る
- 島村 80行（金管11行を除く69行）は全行 11/20 と一致。楽器の買取屋さんは全21件・金額の記載19件に訂正。ヤマハの希望小売価格に YPC-62R 324,500円・YPC-91 1,045,000円・YPC-92 1,078,000円を追加（「確認できなかった」は誤り。製品の個別頁に記載あり）
- robots-ok.py は closedsearch を NG と返す（Python の robotparser は先に書かれた行を優先するため）。robots.txt の末尾に `Allow: /closedsearch/closedsearch` があり、12/27・12/28 の決定どおりこの URL だけ取得した

### 2026-12-30 12:00 成長①: エピフォン レスポールの2店比較・ハモンドの掲示額・岐阜市の電子ピアノ・出典なしの2頁
- epiphone-lespaul: 島村 895件（Epiphone 197型番）を取り直し＝全項目一致。主な型番にイシバシの掲示額の列、`#japan` に LPS・LPC・LPSP・Elite の2店比較。島村の「Les Paul」検索には LPS・LPC が出ない＝型番で検索する。日本製はイシバシが2倍以上の型番が多いが、Elitist Custom・Elite Studio は島村のほうが高い
- organ: 2店とも「オルガン」は対象外と案内しつつ、ハモンド（SK・XK・M-solo ほか）は型番で掲示＝`#hammond` に13型番
- denshi-piano-sodaigomi: `#gifu`。岐阜市の一覧表（例）には「電子ピアノ」が無いが、規則 別表第2 に「エレクトーン・電子ピアノ」1,680円／直接搬入840円。5市区の表・題名は変更なし（5市区の値は 12/30 も一致）
- renshu-shinai-gakki・gakki-danshari: 「年率3〜10%下がる」「1畳あたり5,000〜10,000円」（出典なし）を外し、ピアノワン・島村・ブックオフ・自治体の値に置き換え。renshu の島村キャンペーンは 12/31 まで＝1/1 以降に差し替える
- 変更なし: bechstein（ピアノワン10件と一致）・fender（冒頭8型番が2店と一致）。イシバシの検索 API は searchText が効かない＝limit=60000 で全件（約105MB）を1回だけ取る

### 2026-12-30 16:00 成長①: 県別の電子ピアノ4頁と京都のピアノに買取実績の集計・12/29 の集計の訂正・出典なしの言い切り3頁
- denshi-piano-kaitori- gunma/kumamoto/shizuoka/chiba: `#acoustic`（ピアノワンの県別実績 27・21・21・27件＋買取業者の表）。piano-kaitori-kyoto: `#jisseki`（21件を機種別）
- 🚨ピアノワンの県別実績には「18,000（有料引取費用）円」「10,000（有料引取）円」＝利用者が支払う事例が混じる（千葉 U1G・京都 Ku10S・奈良 U1H）。`買取価格…([\d,]+)円` の正規表現だけで拾うと次の実績の金額を取り違える。12/29 の集計はこれで京都・奈良・piano911 の一部の行がずれていたため訂正した。「買取日」ごとに区切ってから読み、有料引取は除いて注記する
- 静岡の U30BL・UX は公式で「グランド」表示だがアップライトの型番＝アップライトに含めた。ページ下部の「ピックアップ参考買取価格」は実績ではないので数えない
- 出典なしの言い切り: yamaha「国内シェアNo.1」→ヤマハ公式の事業紹介「グローバル楽器市場でNo.1のシェア」、fender「世界で最も売れている」→削除（fender.com は403）、drum「世界最大級・最も売れた」→島村の掲示の型番数（pearl の公式は robots 403）
- 未変更で残る同種の文: selmer「プロ奏者の使用率が世界で最も高い」・guitar「世界で最も有名」・violin「世界で最も価値のある」「現存約600挺」

### 2026-12-31 朝ルーチン: 型番19頁から「状態ランク別の査定額の目安」の比率表を削除（12/30 宣言の既定案）
- 対象は `generate-phase6-models.py` の20頁のうち、12/11 に削除済みの selmer-markvi を除く19頁（判断待ちの記録では「21頁」と書いていたが、表があったのは19頁）: yamaha-u1/u3/yus5/yas62・kawai-k300・steinway-b211・gibson-lespaul-standard/custom/sg・fender-stratocaster/telecaster/jazzbass/twinreverb・selmer-series2・bach-stradivarius・marshall-jcm800・pearl-masters・boss-ds1・ibanez-ts9
- h3・導入文・比率表（新品同様 90〜100%〜難あり 10〜35%・出典なし）・注記を表ごと削除。title・description・FAQ・JSON-LD に表の値は無かった（dateModified だけ更新）。生成器のひな型からも削除
- 状態別の額が本文に残らない5頁（u1・u3・yus5・k300・pearl-masters）は、#souba の見出しと目次の「（年式・状態別の目安）」を中身に合わせて変更。ほかの頁は店の A／B／C・美品／良品／並品の掲示額があるため変更なし
- 未変更（判断待ち）: 「状態別の査定額目安」の表（査定額比率 80〜90% ほか・出典なし）がある33頁（marshall・trombone・trumpet を含む）と、共通部品の「50〜70%」

### 2026-12-31 12:00 成長①: 広島・新潟・滋賀の電子ピアノに買取実績の集計・出典なしの言い切り7頁
- denshi-piano-kaitori- hiroshima/niigata/shiga: `#acoustic`（ピアノワンの県別実績 21・22・21件＋買取業者の表・FAQ）。有料引取の事例は3県とも無し。三木楽器の対象地域は広島・滋賀が対象、新潟は対象外。ピアノの買取屋さんは新潟店があるのに出張対応エリアの一覧に新潟の記載がない
- 言い切りの置き換え: selmer（公式の年表）・violin（Museo del Violino、鈴木バイオリンの会社概要）・guitar（gibson.com）・martin（掲示額）・sonor（sonor.com と島村の掲示。FAQ・JSON-LD も）・cornet・gibson-explorer。ストラディバリウスの現存数は si.edu（robots 403）・smithsonianmag.com と britannica.com（本文403）が開けず、数字ごと削除
- 未変更で残る定型文: 「世界的に高い評価を持つメーカー」「新品以上の値段がつくことも」（bach・boss・korg など14頁）、「業者により査定額は数千〜数万円変わります」（17頁）、「新生活前（1〜3月）…需要のピーク」（78頁）、「最高峰」（selmer の title・h1、selmer-markvi・muramatsu・martin-d45 ほか）
- 変更なし: bechstein・prefla・kamaka（出典なしの相場・言い切りは見当たらない）

### 2026-12-31 16:00 成長①: 茨城・岡山・大分の電子ピアノに買取実績の集計・商品/業者頁の公式照合
- denshi-piano-kaitori- ibaraki/okayama/oita: `#acoustic`（ピアノワンの県別実績 28・21・20件＋買取業者の表・FAQ）。茨城は掲載29件のうち土浦市 U3M（2026/10/4・120,000円）が同一内容で2回載る＝1件として集計。「40000円」のようにカンマの無い表記もある。大分の YU1SZ は買取日が 2026/12/31 の表記。有料引取は3県とも無し。これで表示のある県別の電子ピアノ頁は全部に集計が入った
- behringer: 島村の掲示を取り直し。BMX 47,000→25,000・CAT 12,000→10,000・STEPS 6,000→5,000（A）。ほか34型番は一致。ヤフオクの集計は 11/25 のまま（10件＋178件＝188件で、全体189件と1件合わない＝未解決）
- studio-kizai: 島村 PA機器 866→867行で区分別・ブランド別を再計算、楽器の買取屋さんの公開事例 43→58件。title・h1 の「866行」は 11/25 の行数（本文に注記）
- yamaha-piano-service: ピアノワンの U1H 5→8件（金額の幅は同じ）
- 一致・変更なし: bechstein・piano-plaza・prefla・niko・shamisen-kawa-yabure・piano-omosa（重さ13機種とも一致。ヤマハの仕様ページは jp.yamaha.com/musical-instruments/ 配下へ301）

### 2027-01-01 朝ルーチン: 出典のない「買取額は相場の50〜70%」を全頁から削除・marshall／trombone／trumpet の状態別比率表を削除（12/31 宣言の既定案）
- 「50〜70%」: 共通部品5つ（PriceDisclaimer・ModelSpotPriceCard・GuitarSpotPrices・BrandSpotPrices・SellTimingSignal）と、都市別ギター10頁（本文・FAQ・FAQPage）・gakki-kaitori-osusume・author・souba-index・souba-ranking・gen-guitar-city.py。代わりに「中央値は落札価格で、買取店の提示額とは異なる」とだけ書いた。本番 HTML の該当 372頁→0
- 3頁の「状態別の査定額目安」は h2・導入文・表・目次を削除し、見出し番号を振り直した（trumpet は番号の抜けていた「真贋・査定のポイント」を 4 に）。導入文の「状態別の査定額」も削除。dateModified 2027-01-01
- 「付属品で10〜30%アップ」は 12/28 16時に本文・FAQ から削除済み。生成器2本（generate-phase2-instruments・add-breadcrumb-faq-schema）に残っていた同じ文も外した
- 未変更（判断待ち）: ほか約30頁の「状態別の査定額目安」の表、「新品以上の値段がつくことも」等の定型文。生成器 phase2／phase4 の比率表のひな型も残っている（再実行すると3頁に表が戻る）

### 2027-01-01 12:00 成長①: 商品6頁に島村楽器の型番別の買取掲示額
- martin-d45／martin-000／rickenbacker-4003／gibson-firebird／yamaha-ytr8335／buffet-r13 に `#kakaku`（島村楽器の中古買取検索の A・B・C 掲示額。1/1 取得）を `ModelSpotPriceCard` の前に追加。description・リードの「最高峰」「根強い需要」「定番」など出典のない言い切りは掲示額の事実に差し替え。FAQ 1問目にも掲示額。title は変えていない
- 県別の電子ピアノ頁は東京だけ集計なし（実績は piano-kaitori-tokyo と重なるので入れていない）
- 同じ型の候補（未着手）: moog-subsequent37・fender-mustang・warwick-thumb・mesaboogie-markv・ibanez-jem など約20頁

### 2027-01-02 朝ルーチン: bookoff の title から月表記を外す（1/1 宣言の既定案）・kangakki を4出典で再照合
- bookoff-gakki-kaitori: title・og:title の末尾の月表記を削除（ほかは変更なし）。月次の refresh-freshness-gakki.py が 1/1 に【2026年12月】→【2027年1月】へ書き換えていたため、外したのは【2027年1月】。表記が無いので次月以降は付かない
- kangakki-kaitori（確認日 11/14→1/2）: イケベの掲示4型番（YAS-62 160,000・SA-80II Jubilee 320,000・YTR-8335 100,000・180ML37/25 SP 200,000円）、山野楽器の管楽器対象外、ウリエルの対象は一致。ウリエルの買取方法「出張買取が中心」→公式の3方法「出張・店頭（持ち込み）・催事」、イケベに費用無料・18歳未満/高校生の条件・掲示額は「上限金額」の注記・キャンペーン特典の案内を追加
- 次の古い頁: yamaha-piano-seizou-bangou（11/14）・gakki-shobun-houhou／hikkoshi-gakki-shobun／piano-no-kaitoriyasan／qsic（11/15）・hardoff（11/16）。yamano-gakki-kaitori の支払い・店舗も同じ公式ページで見られる

### 2027-01-02 12:00 成長①: 商品5頁に島村楽器の掲示額・出典の更新月の誤記20頁を訂正
- fender-mustang／moog-subsequent37／warwick-thumb／mesaboogie-markv／ibanez-jem に `#kakaku`（島村の A・B・C 掲示額。1/2 取得）。リードの「人気モデル」「需要が高い」など出典のない文は差し替え。title は変えていない
- bechstein: 全出典を 1/2 に開き直して一致（価格10件も変更なし）。「besson 買取」でも着くため、概要の箱に管楽器のベッソンの掲示額と、ユーフォニアム・コルネットの記事への案内を追加
- 🚨月次の `refresh-freshness-gakki.py` が 1/1 に、出典の側の日付（ピアノワンの参考表「2026年10月更新」、ローランドの「2026年12月現在」、プリフラの従業員数「2024年9月時点」、高く売れるドットコムの「2026年8月時点」）を「2027年1月」に書き換えていた＝20頁49か所を元の月に戻した（1/2 に各公式で月を確認）。スクリプトは「現在」「時点」とバッジ以外の「更新」を対象から外した
- 未対応: 同じ実行で「各社公式の店舗情報から（2026年12月時点）」なども「2027年1月時点」になった頁がある（bouonshitsu・gakki-no-kaitoriyasan-hyoban・korg・kougaku-satei-ranking・ikebukuro／kawasaki／kobe／shibuya／shinjuku の地域頁）
