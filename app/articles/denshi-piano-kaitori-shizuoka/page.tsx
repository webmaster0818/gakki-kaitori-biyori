import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-30 深夜02時の回）「電子ピアノ 買取 静岡」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：静岡県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に静岡県・榛原郡吉田町／川根本町〔公式表記は「根本町」〕・賀茂郡の5町・下田市を除く）・
//     楽器の買取屋さん（静岡県全域が出張買取の対象・取扱いに電子ピアノ・県内に富士津田店）・高く売れるドットコム（出張買取の対応エリアの中部に静岡）の3社を確認（2026-11-30）。
// 楽器全般の店舗一覧は /articles/shizuoka-gakki-kaitori/・/articles/hamamatsu-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "静岡県は榛原郡吉田町・川根本町、賀茂郡東伊豆町・河津町・西伊豆町・松崎町・南伊豆町、下田市を除く地域でのみ実施（離島地域も対象外）",
    age: "製造から8年以上は買取不可",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の業者が自宅から引き上げ→現物確認完了後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「静岡県全域が出張買取の対象」。対象の市に下田市・伊東市・伊豆市なども掲載。県内に富士津田店（富士市津田町）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/shizuoka/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに中部（山梨・長野・岐阜・静岡・愛知）",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。部屋からの運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "静岡県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、島村楽器（静岡県の一部地域を除く）、楽器の買取屋さん（静岡県全域が出張買取の対象）、高く売れるドットコム（出張買取の対応エリアに静岡）の3社を確認しました。",
  },
  {
    q: "下田市や伊豆半島の南部でも電子ピアノの出張買取は頼めますか？",
    a: "島村楽器は下田市と賀茂郡の東伊豆町・河津町・西伊豆町・松崎町・南伊豆町、榛原郡の吉田町・川根本町を電子ピアノ出張買取の対象外としています。楽器の買取屋さんは静岡県全域を対象とし、下田市も対象の市に挙げています。申し込み前に各社へご確認ください。",
  },
  {
    q: "静岡市で電子ピアノは粗大ごみに出せますか？",
    a: "静岡市のごみの分け方早見表では、電子ピアノは葵区・駿河区・清水区とも「不燃・粗大ごみ」です。葵区（安倍6地区を除く）・駿河区・清水区は申し込み制の戸別収集で、申し込みは収集日の1週間前まで、1回7点までです。なお弦のある「ピアノ」は収集不可です。",
  },
  {
    q: "製造から10年以上たった電子ピアノでも静岡で売れますか？",
    a: "島村楽器は製造から8年以上の電子ピアノを買取できないとしています。高く売れるドットコムの買取実績には、静岡県で買い取った2011年製のクラビノーバ（訳あり）8,000円（2026年9月19日）が掲載されています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "静岡でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する静岡県の買取実績では、アップライト19件の中央値が130,000円（5,000〜300,000円）です。ヤマハ16件の中央値は137,500円、カワイ3件は20,000円でした（2026年12月30日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "静岡の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-shizuoka/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shizuoka/" },
  title: "静岡で電子ピアノを売るには？出張買取3社の対象地域（下田市・伊豆南部の扱い）と静岡市の粗大ごみ【2026年12月】",
  description:
    "静岡県で電子ピアノを出張買取する島村楽器・楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器は下田市・賀茂郡5町・吉田町などを対象外としています。静岡県での買取実績と、静岡市での電子ピアノの分別区分も掲載。アップライト・グランドピアノの県内の買取実績21件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "静岡で電子ピアノを売るには？出張買取3社の対応【2026年12月】",
    description: "静岡県に出張する3社の対象地域と、静岡市の電子ピアノの出し方。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "静岡で電子ピアノを売るには？出張買取3社の対象地域と静岡市の粗大ごみ",
        datePublished: "2026-11-30",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shizuoka/",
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
          { "@type": "ListItem", position: 3, name: "静岡の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shizuoka/" },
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
          静岡で電子ピアノを売るには？出張買取3社の対象地域と静岡市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月30日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            静岡県で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器・楽器の買取屋さん・高く売れるドットコムの3社を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ただし島村楽器は、<strong>下田市・賀茂郡の5町（東伊豆町・河津町・西伊豆町・松崎町・南伊豆町）・榛原郡の吉田町と川根本町を対象外</strong>としています（{ASOF}確認）。伊豆半島の南部にお住まいの場合は、楽器の買取屋さんか高く売れるドットコムが候補です。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを静岡県で売る場合（買取実績21件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する静岡県の買取実績21件では、<strong>ヤマハのアップライトは中央値137,500円</strong>、カワイは中央値20,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">19件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">130,000円</td>
                <td className="px-3 py-3 leading-relaxed">5,000〜300,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">16件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">137,500円</td>
                <td className="px-3 py-3 leading-relaxed">35,000〜300,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">20,000円</td>
                <td className="px-3 py-3 leading-relaxed">5,000〜100,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ G3E）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">130,000円・430,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/shizuoka/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 静岡県のピアノ買取実績</a>（買取日 2025年8月28日〜2026年11月17日・2026年12月30日取得）。公式で「グランドピアノ」と表示されている U30BL（焼津市・160,000円）と UX（藤枝市・50,000円）は、アップライトの型番のためアップライトに含めました。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          最高は静岡市の U300（1997年製）300,000円、次が同市の YS30SB（2004年製）270,000円です。浜松市は U30Bl 170,000円・U3A 135,000円・カワイ BS2A 5,000円の3件でした。伊豆半島では、伊豆の国市の U3M（1981年製）85,000円と熱海市のグランド G3E（1977年製）130,000円の実績があります。伊東市・下田市・賀茂郡の実績は掲載されていませんが、島村楽器が電子ピアノの出張買取の対象外にしている下田市と賀茂郡の5町も、ピアノワンは対応エリアに挙げています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">静岡県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/shizuoka/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内の市町村を対応エリアに掲載（下田市・賀茂郡の5町を含む）。初島（熱海市）は要問合せ。県内に営業所の記載はない</td>
                <td className="px-3 py-3 leading-relaxed">搬出・運送費は計算済みの額を提示。引き取り当日に現金（50万円以上は振込の場合あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに静岡。店舗一覧に富士津田店（富士市津田町）</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）。搬出日に現金</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月30日取得）。三木楽器ピアノ買取センターの東海の対象は愛知県・岐阜県・三重県で、静岡県は含まれません。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">静岡に出張する電子ピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">静岡県の対応</th>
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
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/shizuoka/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。島村楽器の対象外地域の「川根本町」は、公式ページでは「根本町」と表記されています。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>は静岡県を電子ピアノ出張買取の対象としつつ、伊豆半島南部の1市5町と榛原郡の2町を除いています。引き上げは島村楽器の指定業者が行い、代金は現物確認後に口座振込です。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の静岡県のページは、静岡市・浜松市・沼津市・富士市・下田市・伊東市など23市を対象の市に挙げています。県内の店舗は富士津田店で、近隣店舗として豊川店（愛知県）・厚木店（神奈川県）も掲載しています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は中部の5県を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">静岡県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの静岡県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。静岡県の電子ピアノの主な事例は次の3件です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">掲載元</th>
                <th className="text-left px-4 py-3 font-medium">商品</th>
                <th className="text-left px-4 py-3 font-medium">地域・日付</th>
                <th className="text-left px-4 py-3 font-medium">買取金額</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-4 py-3">楽器の買取屋さん</td>
                <td className="px-4 py-3">Roland 電子ピアノ（型番の記載なし）</td>
                <td className="px-4 py-3">静岡市・2026年5月14日</td>
                <td className="px-4 py-3">100,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-4 py-3">高く売れるドットコム</td>
                <td className="px-4 py-3">YAMAHA クラビノーバ CLP-470（2011年製・訳あり）</td>
                <td className="px-4 py-3">静岡県・2026年9月19日</td>
                <td className="px-4 py-3">8,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-4 py-3">楽器の買取屋さん</td>
                <td className="px-4 py-3">Roland 電子ピアノ（型番の記載なし）</td>
                <td className="px-4 py-3">藤枝市・2024年10月31日</td>
                <td className="px-4 py-3">22,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：<a href="https://gakkikaitori.co.jp/area/shizuoka/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん 静岡県</a>・<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline">同 電子ピアノの買取事例一覧</a>・<a href="https://www.takakuureru.com/gakki/denshi-piano/clavinova/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム クラビノーバ買取</a>。{ASOF}確認。過去の実績で、同じ金額を保証するものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          CLP-470 は製造から15年ほどたった機種で、島村楽器の基準（製造から8年以上は買取不可）では対象外になる年式です。高く売れるドットコムは製造から5年ほどを目安としつつ、それ以上の人気シリーズも相談可としています。年式の古い電子ピアノは、年数で一律に断らない業者にも査定を頼むと比べられます。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。静岡県内の楽器全般の買取店は<Link href="/articles/shizuoka-gakki-kaitori/" className="text-accent underline">静岡の楽器買取</Link>・<Link href="/articles/hamamatsu-gakki-kaitori/" className="text-accent underline">浜松の楽器買取</Link>をご覧ください。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：静岡市の不燃・粗大ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          静岡市の<a href="https://www.city.shizuoka.lg.jp/gomi/hinmoku/02616.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ごみの分け方早見表（電子ピアノ）</a>では、<strong>電子ピアノは葵区・駿河区・清水区とも「不燃・粗大ごみ」</strong>です。エレクトーンも同じ区分です。一方、弦のある<a href="https://www.city.shizuoka.lg.jp/gomi/hinmoku/03192.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ</a>は「収集不可」で、購入店・取扱店・製造メーカー等に相談するよう案内されています。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li><strong>出し方</strong>：葵区（安倍6地区を除く）・駿河区・清水区は申し込み制の<strong>戸別収集</strong>（自宅の敷地まで収集）。葵区の安倍6地区は集積所収集です。</li>
          <li><strong>申し込み</strong>：電話（不燃・粗大ごみ受付センター）またはインターネット。<strong>収集日の1週間前まで</strong>。1回に出せるのは<strong>7点まで</strong>で、1点ごとに「氏名」「不用」を表示します。</li>
          <li><strong>運び出し</strong>：屋外への運び出しが難しい高齢者のみの世帯などには「ふれあい収集」があります。</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">
          敷地まで出すには、据え置き型の電子ピアノは50kgを超える機種が多く、2人以上での運び出しが必要です。機種ごとの重さは<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">電子ピアノの運び方</Link>にまとめています。買取の出張なら、3社とも部屋からの運び出しを業者側が行います（島村楽器は階段作業等が有料オプション）。
        </p>
        <p className="text-xs text-warm-gray mb-10">
          出典：静岡市「<a href="https://www.city.shizuoka.lg.jp/gomi/s000679.html" target="_blank" rel="noopener noreferrer" className="underline">不燃・粗大ごみの出し方</a>」「ごみの分け方早見表」。{ASOF}確認。浜松市など静岡市以外にお住まいの場合は、お住まいの市町の案内をご確認ください。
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
          currentSlug="denshi-piano-kaitori-shizuoka"
          relatedSlugs={["shizuoka-gakki-kaitori", "hamamatsu-gakki-kaitori", "numazu-gakki-kaitori", "fuji-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-hakobu", "denshi-piano-kaitori-kanagawa", "yamaha-clavinova-kaitori", "roland-denshi-piano-kaitori", "shimamura-gakki-kaitori", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
