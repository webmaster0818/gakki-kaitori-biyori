import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-06 深夜04時の回）「ピアノワン 買取」。競合 sellpiano-highprc.net の queue から（競合の文章・構成は見ていない）。
// 公式の会社情報・条件ガイドの型。口コミ・評価は載せない（公式の口コミ欄も転載しない）。
// ⚠️ 事実はすべて公式（2026-12-06 取得）：
//   会社概要 https://piano1.jp/company_info/（法人番号・創業 2022年4月・大阪府公安委員会 第62227R046045号・営業所7）
//   買取の流れ https://piano1.jp/flow/（当日〜翌日に査定結果・1週間前後で引取り・現金払い・50万円以上は振込の場合あり・減額時は無料キャンセル・搬出費 5,000〜30,000円）
//   キャンセル https://piano1.jp/cancel/（引取2日前16時まで無料）
//   型番別の表（#kakaku）は 2026-12-29 に同ページを取り直し、2026年の買取日がある75件を型番で集計（63件の集計は 12/6 時点のまま据え置き）
//   古いピアノ https://piano1.jp/item/old/（買取実績63件 2026/5/25〜10/3 を当サイトが集計。中央値・製造年別は当サイトの計算）
const ASOF = "2026年12月6日";
const FAQ = [
  {
    q: "ピアノワンはどこの会社ですか？",
    a: "株式会社ピアノ買取ピアノワン（大阪府枚方市・代表取締役 東 和樹・2022年4月創業）です。古物商許可は大阪府公安委員会 第62227R046045号と公式サイトに記載しています。"
  },
  {
    q: "古いピアノはいくらで売れますか？",
    a: "公式サイトの古いピアノの買取実績63件（2026年5月〜10月）を当サイトが集計すると、中央値は55,000円でした。1979年以前の製造は中央値30,000円、1980年以降は77,500円です。型番別では UX3 が130,000〜205,000円、U3H が25,000〜75,000円、U1H が2,000〜10,000円です（2026年12月29日確認の75件）。機種と状態で大きく変わるため、型番と製造番号を伝えて見積りを取ってください。"
  },
  {
    q: "引取日に減額されたら断れますか？",
    a: "公式サイトは、引取日に査定額が減額された場合は無料でキャンセルできると明記しています。申込み後に売るのをやめる場合は、引取日の2日前16時までの連絡で無料です。"
  },
  {
    q: "営業所にピアノを持ち込めますか？",
    a: "できません。公式サイトの会社概要に、営業所へ直接持ち込んでの引き取りは断っていると記載しています。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano1-kaitori/" },
  title: "ピアノワンの買取とは？古いピアノ63件の実績を集計・運営会社・キャンセル条件を公式情報で確認【2026年12月】",
  description: "株式会社ピアノ買取ピアノワンの会社概要・買取の流れ・キャンセル条件を公式サイトで確認。古いピアノの買取実績63件を当サイトが集計し、製造年で中央値が3万円と7.75万円に分かれることを整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノワンの買取とは？古いピアノ63件の実績を集計【2026年12月】",
    description: "運営会社・流れ・キャンセル条件と、公開実績の集計。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノワンの買取", href: "/articles/piano1-kaitori/" },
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

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノワンの買取とは？古いピアノ63件の公開実績と買取条件",
        datePublished: "2026-12-06",
        dateModified: "2026-12-29",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano1-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ピアノワンの買取", item: "https://gakkikaitori-biyori.com/articles/piano1-kaitori/" },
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
          ピアノワンの買取とは？古いピアノ63件の公開実績と買取条件
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に公式サイトを確認して記載しています（型番別の買取実績は2026年12月29日に確認）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ピアノワンは、大阪府枚方市に本社を置く株式会社ピアノ買取ピアノワン（創業 2022年4月）のピアノ買取サービスです（<a href="https://piano1.jp/company_info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 会社概要</a>）。東京・横浜・埼玉・名古屋・神戸・福岡に営業所があり、営業所への持ち込みは受け付けていません。</p>
          <p className="text-sm leading-relaxed mb-0">公式サイトが公開している古いピアノの買取実績63件（買取日 2026年5月〜10月3日）を当サイトが集計したところ、<strong>中央値は55,000円</strong>でした。1979年以前の製造31件の中央値は30,000円、1980年以降の製造32件は77,500円で、製造年によって大きな差があります。</p>
        </div>

        <h2 id="kakaku" className="text-xl font-bold mt-10 mb-4">型番別の買取実績（2026年5月〜11月の75件）</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノワンが公開している古いピアノの買取実績を、2件以上ある型番でまとめました。いちばん多い<strong>ヤマハ U3H は25,000〜75,000円</strong>、<strong>UX3 は130,000〜205,000円</strong>、<strong>U1H は2,000〜10,000円</strong>です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">型番</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">件数</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">中央値</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">買取価格の範囲</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">製造年</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ UX3</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">5件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">180,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">130,000〜205,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1983〜1984年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U3A</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">3件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">135,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">135,000〜185,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1983〜1984年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ YUX</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">120,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">100,000〜140,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1981〜1982年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U3M</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">4件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">105,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">100,000〜120,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1980〜1982年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ YUS</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">5件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">70,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">45,000〜75,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1981〜1982年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ UX</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">7件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">55,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">40,000〜65,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1976〜1980年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ W102</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">47,500円</td>
                <td className="px-3 py-3 align-top leading-relaxed">40,000〜55,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1977〜1978年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U3H</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">16件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">45,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">25,000〜75,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1973〜1980年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ W106</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">26,500円</td>
                <td className="px-3 py-3 align-top leading-relaxed">25,000〜28,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1977〜1978年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U1M</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">22,500円</td>
                <td className="px-3 py-3 align-top leading-relaxed">20,000〜25,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1981〜1982年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ W101</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">4件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">9,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">5,000〜18,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1975〜1978年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U1H</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">8件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">7,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">2,000〜10,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1972〜1979年</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">カワイ KU10S</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2件</td>
                <td className="px-3 py-3 align-top text-right whitespace-nowrap">2,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">2,000円</td>
                <td className="px-3 py-3 align-top leading-relaxed">1996〜1997年</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：<a href="https://piano1.jp/item/old/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 古いピアノ買取</a>（更新日 2026年12月28日・2026年12月29日確認）の買取実績のうち、買取日が2026年5月25日〜11月15日の75件（全体の中央値は45,000円）。中央値は当サイトの計算です。状態と搬出の条件で金額は変わります。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          反対に、値段がつかず<strong>有料の引き取り</strong>になる型番もあります。同じページの相場一覧（2025年10月1日付）では、ヤマハ U1F（1970年製）が20,000円〜、U1E（1970年製）が25,000円〜、カワイ BS20（1987年製）が13,000円〜、BL51（1975年製）が40,000円〜の引取費用とされています。
        </p>

        <h2 id="company" className="text-xl font-bold mt-12 mb-4">会社概要（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">会社名</td>
                <td className="px-3 py-3 leading-relaxed">株式会社ピアノ買取ピアノワン</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">法人番号</td>
                <td className="px-3 py-3 leading-relaxed">2120001245423</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">本社</td>
                <td className="px-3 py-3 leading-relaxed">大阪府枚方市岡東町13-22 ウィステリア枚方ビル6階</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">代表取締役</td>
                <td className="px-3 py-3 leading-relaxed">東 和樹</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">創業</td>
                <td className="px-3 py-3 leading-relaxed">2022年4月</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">事業内容</td>
                <td className="px-3 py-3 leading-relaxed">ピアノの買取、小売及び業者販売</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">古物商許可</td>
                <td className="px-3 py-3 leading-relaxed">大阪府公安委員会 第62227R046045号</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">営業所</td>
                <td className="px-3 py-3 leading-relaxed">大阪枚方本店・東京・神奈川横浜・埼玉・愛知名古屋・兵庫神戸・福岡（持ち込みは不可）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">出典：<a href="https://piano1.jp/company_info/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 会社概要</a>（更新日 2026年7月30日・{ASOF}取得）。同社は年間2,000台以上を買い取っていると記載しています。</p>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">製造年で見た63件の集計（2026年5月〜10月3日）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">区分</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">件数</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">中央値</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">全体</td>
                <td className="px-3 py-3 leading-relaxed">63件</td>
                <td className="px-3 py-3 leading-relaxed">55,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜205,000円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">1979年以前の製造</td>
                <td className="px-3 py-3 leading-relaxed">31件</td>
                <td className="px-3 py-3 leading-relaxed">30,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜120,000円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">1980年以降の製造</td>
                <td className="px-3 py-3 leading-relaxed">32件</td>
                <td className="px-3 py-3 leading-relaxed">77,500円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜205,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href="https://piano1.jp/item/old/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 古いピアノ買取</a>（更新日 2026年11月15日・{ASOF}取得）の買取実績63件（買取日 2026年5月25日〜10月3日・グランド1件を含む）。区分と中央値は当サイトが計算したものです。同社は「状態・搬出状況などにより金額は上下」「あくまでご参考」と記載しています。</p>
        <p className="text-sm leading-relaxed mb-4">同じ年代でも機種によって金額が大きく違います。ヤマハ UX3（1983〜1984年製）の5件は130,000〜205,000円でしたが、ヤマハ U1H（1972〜1978年製）の5件は2,000〜10,000円、カワイ KU10S（1996・1997年製）の2件はいずれも2,000円でした。新しいほど高いとは限らず、機種の人気が金額に表れています。</p>
        <p className="text-sm leading-relaxed mb-10">2階からクレーンで搬出した実績も5件あり、1984年製の UX3 は180,000円でした。搬出条件が厳しくても、機種によっては高い金額が付いています。</p>

        <h2 id="flow" className="text-xl font-bold mt-12 mb-4">買取の流れと費用</h2>
        <p className="text-sm leading-relaxed mb-4"><a href="https://piano1.jp/flow/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式の買取の流れ</a>では、電話・Web・LINE で申し込むと当日、遅くとも翌日までに査定結果を連絡し、申込みから1週間前後で引き取ります。代金は引取時に現金で支払い、50万円以上の場合は振込になることがあります。引取日にピアノを確認して減額になった場合は、無料でキャンセルできると明記しています。</p>
        <p className="text-sm leading-relaxed mb-4">搬出については、1階で外階段が5段以下の場合やエレベーターで運べる場合は査定額に影響しないとしています。2階以上でクレーンが必要な場合、階段が6段以上ある場合、トラックを近くに停められない場合などは、通常より5,000〜30,000円ほど費用がかかり、その分査定額が下がることがあります。</p>
        <p className="text-sm leading-relaxed mb-10">申込み後のキャンセルは、<a href="https://piano1.jp/cancel/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のキャンセル案内</a>で「引取り日の2日前16時まで」の連絡なら無料としています。大型クレーンなど特殊な車両が必要な場合は、期限が2日前とは限りません。</p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">対象メーカー</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">支払い</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">当日の減額</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano1.jp/flow/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">国産・輸入とも</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金（50万円以上は振込の場合あり）</td>
                <td className="px-3 py-3 leading-relaxed">減額の場合は無料キャンセル可</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.yamahapianoservice.co.jp/kaitori/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ヤマハピアノサービス</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ製のみ</td>
                <td className="px-3 py-3 leading-relaxed">引取後1週間〜10日で振込</td>
                <td className="px-3 py-3 leading-relaxed">事実と異なる申告等を除き査定額を保証</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano911.jp/usp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノ買取911</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ・カワイのみ</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金</td>
                <td className="px-3 py-3 leading-relaxed">実際と大きく異なる場合を除き保証</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">{ASOF}に各社の公式サイトを確認し、当サイトが同じ項目にそろえたものです。ピアノワンが公開している輸入ピアノの価格は<Link href="/articles/bechstein-piano-kaitori/" className="text-accent underline">ベヒシュタイン</Link>・<Link href="/articles/diapason-piano-kaitori/" className="text-accent underline">ディアパソン</Link>の記事で紹介しています。</p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ピアノの買取業者を比べる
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
          currentSlug="piano1-kaitori"
          relatedSlugs={["piano-kaitori", "bechstein-piano-kaitori", "diapason-piano-kaitori", "piano-no-kaitoriyasan", "piano-plaza-kaitori", "piano-uru-chuui", "yamaha-piano-seizou-bangou"]}
        />
      </article>
    </>
  );
}
