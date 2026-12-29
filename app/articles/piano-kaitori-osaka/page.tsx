import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-01 20時の回）「ピアノ 買取 大阪」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：府内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   大阪府＝タケモトピアノ（本社 堺市堺区・全国47都道府県）／三木楽器ピアノ買取センター（大阪・本町 開成館・対象地域に大阪府）
//   ＋ピアノの買取屋さん（出張対応エリアに大阪）＝3社。アコースティックピアノの出張買取・搬出・運送費に絞る。
//   電子ピアノは /articles/denshi-piano-kaitori-osaka/、楽器全般は /articles/osaka-gakki-kaitori/（書き直さない）。
// ⚠️ 事実はすべて公式（2026-12-01 取得）：
//   https://www.takemotopiano.com/company/profile.html ・ https://www.takemotopiano.com/kaitori/
//   https://piano.miki.co.jp/purchase/（対象地域・FAQ・標準買取価格一覧・お客様の声の地域と機種）
//   https://piano-kaitoriyasan.com/lp/ ／ 大阪市 粗大ごみ手数料 https://www.city.osaka.lg.jp/kankyo/page/0000384507.html
//   「お客様の声」20件中10件が大阪府内、は当サイトが数えたもの（声の本文は転載しない）。

const ASOF = "2026年12月1日";
const T_PROFILE = "https://www.takemotopiano.com/company/profile.html";
const T_KAITORI = "https://www.takemotopiano.com/kaitori/";
const MIKI = "https://piano.miki.co.jp/purchase/";
const YASAN = "https://piano-kaitoriyasan.com/lp/";
const OSAKA_CITY = "https://www.city.osaka.lg.jp/kankyo/page/0000384507.html";

const DEALERS: { name: string; base: string; area: string; cost: string; pay: string; url: string }[] = [
  {
    name: "タケモトピアノ",
    base: "本社 大阪府堺市堺区（南海本線 堺駅から徒歩約7分）",
    area: "全国47都道府県（一部地域・作業内容により断る場合あり）",
    cost: "査定・通常の運送は無料。大型重機などの特殊作業は別途",
    pay: "引き取り当日に現金",
    url: T_KAITORI,
  },
  {
    name: "三木楽器ピアノ買取センター",
    base: "大阪・本町のピアノ専門店「三木楽器 開成館」（1825年創業の三木楽器）",
    area: "近畿2府4県（大阪府を含む）・関東の一部・東海・中国・四国・福岡・佐賀（中国・四国・九州は離島を除く）",
    cost: "査定見積りは無料。依頼前の搬出下見は3,300円（依頼すれば同社負担）",
    pay: "引き取り時にピアノ専門運送業者がその場で支払いを代行（高額品は振込の相談あり）",
    url: MIKI,
  },
  {
    name: "ピアノの買取屋さん",
    base: "公式の店舗一覧に大阪心斎橋店（大阪市中央区）・大阪門真店（門真市）。運営は UNISOUND 株式会社（横浜市）",
    area: "出張対応エリア33都府県に大阪",
    cost: "出張・査定・搬出は基本無料。クレーン専用車などの特殊作業は別料金",
    pay: "搬出日にその場で現金",
    url: YASAN,
  },
];

const OSAKA_CASES: { place: string; model: string; price: string }[] = [
  { place: "大阪府高槻市", model: "ヤマハ UX3", price: "15万円程度（昭和57年〜）・16万円程度（昭和59年〜）" },
  { place: "大阪府", model: "ヤマハ UX30Bl", price: "18万円程度（昭和63年〜）" },
  { place: "大阪府和泉市", model: "ヤマハ YS10SB", price: "10万円程度（平成16年〜）" },
  { place: "大阪府", model: "ヤマハ YUX", price: "8万円程度（昭和55年〜）・9万円程度（昭和57年〜）" },
  { place: "大阪府", model: "ヤマハ U1H", price: "〜無料（昭和47年〜・昭和50年〜・昭和55年〜）" },
];

const FAQ = [
  {
    q: "大阪に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、本社が堺市堺区にあるタケモトピアノと、大阪・本町のピアノ専門店「開成館」を持つ三木楽器（ピアノ買取センター）の2社です（${ASOF}確認）。ほかに、ピアノワンの本社が枚方市にあり、横浜市の会社が運営するピアノの買取屋さんも店舗一覧に大阪心斎橋店・大阪門真店を載せています（2026年12月29日確認）。`,
  },
  {
    q: "大阪市でピアノを粗大ごみに出せますか？",
    a: "大阪市の粗大ごみ手数料一覧には「電子ピアノ 1,000円」が載っていますが、アップライト・グランドのピアノは品目として載っていません。アコースティックピアノを手放す場合は、買取業者や販売店に相談するのが現実的です。ほかの自治体の扱いはピアノの処分の記事で比べています。",
  },
  {
    q: "マンションの上の階からでも搬出してもらえますか？",
    a: "三木楽器ピアノ買取センターは、申込み時に設置階・エレベーターの有無・購入時の搬入方法を伝えるよう求めており、伝えていない場合は追加料金が発生する場合があるとしています。トラック備え付けの小型クレーンが使えない場合は、大型クレーンや人力での引き取りになり、事前の下見が必要としています。",
  },
  {
    q: "電子ピアノを大阪で売る場合は？",
    a: "電子ピアノは扱う業者も条件も異なります。大阪府に出張する電子ピアノ買取3社と大阪市の粗大ごみ手数料は、電子ピアノの大阪の記事にまとめています。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "大阪のピアノ買取", href: "/articles/piano-kaitori-osaka/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-osaka/" },
  title: "大阪でピアノを売るには？府内に拠点がある買取2社と出張3社の搬出費用・府内の買取機種【2026年12月】",
  description:
    "大阪府でアップライト・グランドピアノを売る場合に、府内に拠点があるタケモトピアノ（堺市）・三木楽器ピアノ買取センター（本町）とピアノの買取屋さんの対象地域・搬出費用・支払い方法を公式情報で比較。三木楽器の府内の利用例の機種と標準買取価格、大阪市の粗大ごみでの扱いも掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "大阪でピアノを売るには？府内に拠点がある買取2社と出張3社【2026年12月】",
    description: "対象地域・搬出費用・支払い方法と、府内の利用例の機種。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "大阪でピアノを売るには？府内に拠点がある買取2社と出張3社の搬出費用・府内の買取機種",
        datePublished: "2026-12-01",
        dateModified: "2026-12-29",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-osaka/",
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
          { "@type": "ListItem", position: 3, name: "大阪のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-osaka/" },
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
          大阪でピアノを売るには？府内に拠点がある買取2社と出張3社の搬出費用・府内の買取機種
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトと大阪市の公式ページを確認して記載しています。対象はアップライトピアノ・グランドピアノです（ピアノワンの実績と各社の府内の店舗は2026年12月29日に確認。電子ピアノは
          <Link href="/articles/denshi-piano-kaitori-osaka/" className="underline hover:text-accent">大阪の電子ピアノ買取</Link>
          、ギターなど楽器全般は
          <Link href="/articles/osaka-gakki-kaitori/" className="underline hover:text-accent">大阪の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            大阪府には、府内に拠点があるピアノ買取業者として<strong>タケモトピアノ（本社 堺市堺区）</strong>と<strong>三木楽器ピアノ買取センター（大阪・本町の三木楽器 開成館）</strong>があります。
            このほか、ピアノワンの本社が枚方市にあり、横浜市の会社が運営するピアノの買取屋さんも府内に2店（心斎橋・門真）を載せています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            タケモトピアノ・三木楽器・ピアノの買取屋さんは査定が無料で、通常の搬出に費用はかかりません。費用が発生するのは、クレーンなどの特殊作業が必要な場合です。
            ピアノワンが公開する府内の買取実績では、アップライト26件の中央値が<strong>70,000円</strong>でした（下の表）。
          </p>
        </div>

        <h2 id="jisseki" className="text-xl font-bold mt-12 mb-4">大阪府のピアノの買取実績30件の集計（ピアノワン公開分）</h2>
        <p className="text-sm leading-relaxed mb-4">
          枚方市に本社があるピアノワンは、府内の買取実績30件を機種・製造年・搬出方法つきで公開しています。当サイトで集計すると、ヤマハのアップライトは1979年以前の製造で中央値15,000円、2000年以降の製造で147,500円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">26件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">70,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜390,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1979年以前</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">7件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">15,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜70,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1980年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">105,000円</td>
                <td className="px-3 py-3 leading-relaxed">30,000〜170,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1990年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">9件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">95,000円</td>
                <td className="px-3 py-3 leading-relaxed">20,000〜390,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・2000年以降</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">147,500円</td>
                <td className="px-3 py-3 leading-relaxed">100,000〜390,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">戸建て1階・通常搬出</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">15件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">60,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜390,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">エレベーター搬出</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">95,000円</td>
                <td className="px-3 py-3 leading-relaxed">20,000〜390,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">戸建て2階・クレーン搬出</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">6件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">102,500円</td>
                <td className="px-3 py-3 leading-relaxed">55,000〜150,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">380,000円</td>
                <td className="px-3 py-3 leading-relaxed">160,000〜850,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/osaka/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 大阪府のピアノ買取実績</a>（買取日 2025年5月2日〜2026年11月22日・2026年12月29日取得）。公開された事例だけの集計で、相場そのものではありません。外階段から搬出した1件は搬出方法別に含めていません。件数の少ない区分は参考にとどめてください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          最高は守口市の UX30A（1993年製）と箕面市の YU11（2018年製）の390,000円です。U3H は守口市で70,000円、大阪市の2階からのクレーン搬出で55,000円、1967年製の U3E は2,000円でした。ピアノワンは搬出・運送費を計算済みの額を提示し、提示額がそのまま受取額になるとしています。引き取り後に現場で現金払い（基準額50万円を超える分は振込）、お客様都合のキャンセルは引き取り日の2日前16時まで無料です。本社へのピアノの持ち込みは受け付けていません。
        </p>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">大阪府でピアノを出張買取する3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">府内の拠点</th>
                <th className="text-left px-3 py-3 font-medium">対象地域</th>
                <th className="text-left px-3 py-3 font-medium">費用</th>
                <th className="text-left px-3 py-3 font-medium">支払い</th>
              </tr>
            </thead>
            <tbody>
              {DEALERS.map((d) => (
                <tr key={d.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {d.name}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.base}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.area}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.cost}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={T_PROFILE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ 企業情報</a>・
          <a href={T_KAITORI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 ピアノ買取</a>・
          <a href={MIKI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a>・
          <a href={YASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          府内に拠点があっても、査定の受付は電話かフォームで、実物を見るのは引き取り当日という流れは3社とも同じです。
          各社の会社情報は<Link href="/articles/takemoto-piano/" className="text-accent underline">タケモトピアノ</Link>・
          <Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器の買取</Link>・
          <Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さん</Link>の記事で整理しています。
        </p>

        <h2 id="cases" className="text-xl font-bold mt-12 mb-4">府内で買い取られた機種と標準買取価格</h2>
        <p className="text-sm leading-relaxed mb-4">
          三木楽器ピアノ買取センターの公式サイトには「お客様の声」が20件表示されており、当サイトで地域を数えたところ<strong>10件が大阪府内</strong>でした。
          このうちヤマハの5機種について、同じサイトの標準買取価格一覧の値を並べます（お客様の声には製造年の記載がないため、一覧の製造年ごとの値をそのまま載せています）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">地域</th>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">機種</th>
                <th className="text-left px-4 py-3 font-medium">標準買取価格（製造年の目安）</th>
              </tr>
            </thead>
            <tbody>
              {OSAKA_CASES.map((c) => (
                <tr key={c.model} className="border-t border-warm-200">
                  <td className="px-4 py-3 align-top whitespace-nowrap">{c.place}</td>
                  <td className="px-4 py-3 align-top whitespace-nowrap">{c.model}</td>
                  <td className="px-4 py-3 align-top leading-relaxed">{c.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-10">
          府内の残り5件は、カワイ XO1S・US6LE（富田林市）、FUKUYAMA &amp; SONS Model B（大阪市）、GERSHWIN G500C、MIKI M1H でした。
          同じヤマハでも、U1H は一覧で「〜無料」、UX30Bl は18万円程度と差が大きく、品番の末尾まで正確に伝えることが見積りの前提になります。
          一覧は「状態や市場動向により変動」する目安とされています。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">搬出と費用で確認しておくこと</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>設置階・エレベーターの有無・購入時の搬入方法（階段・エレベーター・クレーン）を申込み時に伝える。三木楽器は、伝えていない場合は追加料金が発生する場合があるとしています。</li>
          <li>下見：三木楽器は、引き取りを依頼した場合の下見は同社負担、依頼を決める前の下見は3,300円としています。</li>
          <li>特殊作業：タケモトピアノは大型重機、ピアノの買取屋さんはクレーン専用車を使う作業を、別途費用の例に挙げています。金額はどちらも公開されていません。</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          大阪市の
          <a href={OSAKA_CITY} target="_blank" rel="noopener noreferrer" className="text-accent underline">粗大ごみ手数料一覧</a>
          には「電子ピアノ 1,000円」はありますが、アップライト・グランドのピアノは品目として載っていません。
          売れなかった場合の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>、
          売る前の確認事項は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>をご覧ください。
        </p>
        <p className="mb-12">
          <Link
            href="/articles/gakki-kaitori-osusume/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            楽器買取おすすめ業者3社の比較を見る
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
          currentSlug="piano-kaitori-osaka"
          relatedSlugs={["piano-kaitori", "denshi-piano-kaitori-osaka", "osaka-gakki-kaitori", "takemoto-piano", "miki-gakki-kaitori", "piano-shobun", "piano-kaitori-kyoto"]}
        />
      </article>
    </>
  );
}
