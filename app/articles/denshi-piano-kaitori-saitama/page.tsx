import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 深夜04時の回）「電子ピアノ 買取 埼玉」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：埼玉県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に埼玉県・注記なし）・楽器の買取屋さん（埼玉県全域が出張買取の対象・取扱いに電子ピアノ・大宮店）・高く売れるドットコム（出張買取の対応エリアに埼玉・リユースセンター埼玉）の3社を確認（2026-11-29）。
// 楽器全般の店舗一覧は /articles/saitama-ken-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "出張買取の対象地域に埼玉県（県内の除外地域の注記なし。離島地域は全国で対象外）",
    age: "製造から8年以上は買取不可（本体ラベルの製造年・年単位）",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の引き上げ業者が自宅から引き上げ→現物確認後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「埼玉県全域が出張買取の対象」。県内の店舗は大宮店（さいたま市大宮区桜木町）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/saitama/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに関東（茨城・栃木・群馬・埼玉・千葉・東京・神奈川）。リユースセンターの一覧に埼玉",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "埼玉県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、島村楽器（出張買取の対象地域に埼玉県）、楽器の買取屋さん（埼玉県全域が出張買取の対象・大宮店）、高く売れるドットコム（出張買取の対応エリアに埼玉）の3社を確認しました。",
  },
  {
    q: "その場で現金で受け取れますか？",
    a: "楽器の買取屋さんと高く売れるドットコムは、訪問査定のうえ原則その場で現金で支払うとしています（高く売れるドットコムは高額品は振込の場合あり）。島村楽器は現物確認後、1週間を目安に口座振込です。",
  },
  {
    q: "さいたま市で電子ピアノを粗大ごみに出せますか？",
    a: "出せます。ただし、さいたま市の家庭ごみの出し方マニュアルでは、鍵盤が2段までの大人2人で運べるものに限るとし、それより大きいものは販売店に処理を依頼するよう案内しています。戸別収集は1品550円です。",
  },
  {
    q: "古い電子ピアノでも埼玉で売れますか？",
    a: "島村楽器は製造から8年以上の電子ピアノを買取できないとしています。高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可とし、楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "埼玉でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する埼玉県の買取実績では、アップライト25件の中央値が25,000円（1,000〜280,000円）です。ヤマハ17件の中央値は60,000円、カワイ8件は6,000円でした（2026年12月29日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "埼玉の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-saitama/" },
  ];
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center">
            {i > 0 && <span className="breadcrumb-sep" />}
            {i === items.length - 1 ? (
              <span className="text-foreground font-medium">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-accent transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-saitama/" },
  title: "埼玉で電子ピアノを売るには？出張買取3社の比較と、さいたま市の粗大ごみ（大人2人で運べるものに限る）【2026年12月】",
  description:
    "埼玉県で電子ピアノを出張買取する島村楽器・楽器の買取屋さん・高く売れるドットコムを公式情報で比較。年式の基準・出張費・支払い方法の違いと、さいたま市で電子ピアノを粗大ごみに出せる条件（鍵盤2段まで・大人2人で運べるもの）・手数料を掲載。アップライト・グランドピアノの県内の買取実績29件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "埼玉で電子ピアノを売るには？出張買取3社の比較【2026年12月】",
    description: "埼玉県に出張する3社の条件と、さいたま市の粗大ごみの条件。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "埼玉で電子ピアノを売るには？出張買取3社の比較とさいたま市の粗大ごみ",
        datePublished: "2026-11-29",
        dateModified: "2027-01-01",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-saitama/",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
          { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
          { "@type": "ListItem", position: 3, name: "埼玉の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-saitama/" },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumb />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <h1 className="text-2xl md:text-3xl font-bold leading-relaxed mb-4">
          埼玉で電子ピアノを売るには？出張買取3社の比較とさいたま市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月29日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            埼玉県で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器・楽器の買取屋さん・高く売れるドットコムの3社を公式サイトで確認しました。3社とも埼玉県を出張の対象としており、県内の除外地域の記載はありません。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            違いが出るのは<strong>年式の基準と支払い方法</strong>です。島村楽器は製造から8年以上を買取不可とし、支払いは現物確認後の口座振込です。楽器の買取屋さんと高く売れるドットコムは訪問時に査定し、原則その場で現金で支払うとしています。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを埼玉県で売る場合（買取実績29件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する埼玉県の買取実績29件では、<strong>ヤマハのアップライトは中央値60,000円、カワイは6,000円</strong>でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">区分</th>
                <th className="text-left px-3 py-3 font-medium">件数</th>
                <th className="text-left px-3 py-3 font-medium">中央値</th>
                <th className="text-left px-3 py-3 font-medium">範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">アップライト全体</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">25件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">25,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜280,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">17件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">60,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜280,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">8件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">6,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜25,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">670,000円</td>
                <td className="px-3 py-3 leading-relaxed">190,000〜950,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/saitama/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 埼玉県のピアノ買取実績</a>（買取日 2025年5月30日〜2026年11月26日・2026年12月29日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          最高は川越市の UX10A（1992年製・戸建て2階からクレーン搬出）280,000円、次が上尾市の U30A（1993年製）240,000円です。川越市ではほかに U3H（1977年製）70,000円、MC301（1987年製）25,000円があります。同じヤマハでも、1971年製の U1G は2,000円、U3F は10,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">埼玉県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/saitama/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">埼玉営業所（さいたま市大宮区宮町・持ち込みは不可）。県内の市町村を対応エリアに掲載</td>
                <td className="px-3 py-3 leading-relaxed">搬出・運送費を差し引いた額を提示し、後からの請求なし。引き取り当日に現金（50万円以上は振込）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに埼玉。店舗一覧に大宮店（さいたま市大宮区桜木町）</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano.miki.co.jp/purchase/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a></td>
                <td className="px-3 py-3 leading-relaxed">対象地域に埼玉県</td>
                <td className="px-3 py-3 leading-relaxed">査定見積りは無料。引き取り時に運送業者がその場で支払いを代行（高額品は振込の相談あり）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月29日取得）。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">埼玉に出張する電子ピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">埼玉県の対応</th>
                <th className="text-left px-4 py-3 font-medium">年式の基準</th>
                <th className="text-left px-4 py-3 font-medium">出張・搬出の費用</th>
                <th className="text-left px-4 py-3 font-medium">流れ・支払い</th>
              </tr>
            </thead>
            <tbody>
              {SHOPS.map((s) => (
                <tr key={s.name} className="border-t border-warm-200 align-top">
                  <td className="px-4 py-3 font-medium">
                    <a href={s.src} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                      {s.name}
                    </a>
                  </td>
                  <td className="px-4 py-3 leading-relaxed">{s.area}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.age}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.cost}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/saitama/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>は引き上げを当社指定の業者が行い、島村楽器のスタッフは訪問しないと記載しています。査定額は現物確認後に確定します。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の埼玉県のページは、さいたま市・川口市・川越市・所沢市・秩父市など40市を対象の市に挙げています。近隣店舗は大宮店のほか、池袋店・上野店（東京都）です。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は、事前査定の金額に納得した後に出張の予約をする流れです。年式は5年ほどが目安と記載しています。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">埼玉県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページと、楽器の買取屋さんの埼玉県のページの買取事例を確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          高く売れるドットコムの<a href="https://www.takakuureru.com/gakki/denshi-piano/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">電子ピアノの買取実績</a>に、埼玉県で買い取った Roland FP-90X（2021年製・美品）<strong>67,000円</strong>（2026年11月26日）が掲載されています。また、<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">楽器の買取屋さん 電子ピアノの買取事例一覧</a>に春日部市のヤマハの電子ピアノ20,000円（2024年9月11日・型番の記載なし）があります。いずれも過去の実績で、同じ金額を保証するものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：さいたま市の粗大ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          さいたま市の<a href="https://www.city.saitama.lg.jp/001/006/010/003/p005300_d/fil/r8_jp_gomimanual.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">家庭ごみの出し方マニュアル（令和8年度版）</a>では、電子ピアノは<strong>粗大ごみ（直接持込みまたは戸別収集）</strong>です。ただし注記があり、<strong>「鍵盤が2段までの大人2人で運べるものに限ります。それより大きいものは販売店に処理を依頼してください」</strong>としています（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          手数料は、戸別収集が最大の一辺90cm以上2m未満のごみ<strong>1品550円</strong>（納付券）、処理施設への持込みが<strong>10kgあたり240円（2027年1月から。2026年12月までは180円）</strong>で、10kg以下は無料です。持込みの手数料には別途10%の消費税相当額が加算されます。重い電子ピアノは「大人2人で運べるもの」の条件に当たるかを先に確かめてください。質量の目安は<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">電子ピアノの運び方（機種別の重さ）</Link>、県内の楽器買取店（店頭）は<Link href="/articles/saitama-ken-gakki-kaitori/" className="text-accent underline">埼玉の楽器買取</Link>をご覧ください。
        </p>

        <p className="mb-12">
          <Link
            href="/articles/denshi-piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            電子ピアノの機種別の買取相場を見る
          </Link>
        </p>

        <h2 id="faq" className="text-xl font-bold mt-12 mb-4">よくある質問</h2>
        <div className="space-y-4 mb-12">
          {FAQ.map((f) => (
            <div key={f.q} className="bg-white border border-warm-200 p-5">
              <p className="text-sm font-medium mb-2">Q. {f.q}</p>
              <p className="text-sm text-warm-gray leading-relaxed">A. {f.a}</p>
            </div>
          ))}
        </div>

        <RelatedArticles
          currentSlug="denshi-piano-kaitori-saitama"
          relatedSlugs={["saitama-ken-gakki-kaitori", "omiya-gakki-kaitori", "kawaguchi-gakki-kaitori", "kawagoe-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-hakobu", "denshi-piano-kaitori-tokyo", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
