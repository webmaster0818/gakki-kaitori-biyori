import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-01 20時の回）「ピアノ 処分」。競合 pianocenter.jp の queue から。
// ⚠️ 本文の事実は自治体の公式ページと業者の公式サイト（2026-12-01 取得・2026-12-26 に全7ページを再取得して一致を確認）だけから。
//   板橋区 粗大ごみFAQ https://www.city.itabashi.tokyo.jp/faq/tetsuduki/gomi/1044412/1044414.html
//   名古屋市 粗大ごみ手数料 https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1012185.html
//   広島市 市で収集しないごみ https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026099/1026100/1003170.html
//   静岡市 ごみの分け方早見表「ピアノ」 https://www.city.shizuoka.lg.jp/gomi/hinmoku/03192.html
//   三木楽器ピアノ買取センター https://piano.miki.co.jp/purchase/（標準買取価格一覧の「〜無料」13行は当サイトが数えたもの）
//   タケモトピアノ https://www.takemotopiano.com/kaitori/ ／ ピアノの買取屋さん https://piano-kaitoriyasan.com/lp/
//   電子ピアノの粗大ごみは /articles/denshi-piano-sodaigomi/、子どもが辞めた場合の判断は /articles/kodomo-piano-yameta/ に分けている（意図を重ねない）。

const ASOF = "2026年12月26日";
const ITABASHI = "https://www.city.itabashi.tokyo.jp/faq/tetsuduki/gomi/1044412/1044414.html";
const NAGOYA = "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1012185.html";
const HIROSHIMA = "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026099/1026100/1003170.html";
const SHIZUOKA = "https://www.city.shizuoka.lg.jp/gomi/hinmoku/03192.html";
const MIKI = "https://piano.miki.co.jp/purchase/";
const TAKEMOTO = "https://www.takemotopiano.com/kaitori/";
const KAITORIYASAN = "https://piano-kaitoriyasan.com/lp/";

const CITIES: { city: string; rule: string; where: string; url: string }[] = [
  {
    city: "東京都板橋区",
    rule: "「適正処理困難物とみなされるもので申込できない品目」にピアノを掲載",
    where: "購入した販売店か、管轄の清掃事務所に相談",
    url: ITABASHI,
  },
  {
    city: "名古屋市",
    rule: "「従来から排出禁止になっている物」にピアノを掲載し、収集しないと明記",
    where: "（ページ内に相談先の記載なし）",
    url: NAGOYA,
  },
  {
    city: "広島市",
    rule: "市で収集しないごみに「ピアノ（電子ピアノを除く）」を掲載",
    where: "販売店に引き取ってもらうか、専門の処理業者へ依頼。分からないときは環境局業務部業務第一課",
    url: HIROSHIMA,
  },
  {
    city: "静岡市",
    rule: "ごみの分け方早見表で、葵区・駿河区・清水区とも「収集不可」",
    where: "購入店、取扱店、製造メーカー等に相談",
    url: SHIZUOKA,
  },
];

const DEALERS: { name: string; cost: string; extra: string; url: string }[] = [
  {
    name: "タケモトピアノ",
    cost: "査定や通常の運送で料金はかからない",
    extra: "搬出で大型重機などの特殊作業が発生する場合は別途費用",
    url: TAKEMOTO,
  },
  {
    name: "ピアノの買取屋さん",
    cost: "出張・査定・搬出は基本無料",
    extra: "クレーン専用車を使う作業などの特殊作業料金。メーカー・モデル・状態により引き取りに費用が発生する場合がある（事前に提示）",
    url: KAITORIYASAN,
  },
  {
    name: "三木楽器ピアノ買取センター",
    cost: "査定見積りは無料。引き取りを依頼した場合の搬出下見は同社負担",
    extra: "依頼を決める前の搬出下見は3,300円。階段・エレベーターを申込み時に伝えていない場合は追加料金の可能性",
    url: MIKI,
  },
];

const FAQ = [
  {
    q: "ピアノは粗大ごみに出せますか？",
    a: `当サイトが確認した4市区（板橋区・名古屋市・広島市・静岡市）では、いずれもアップライト・グランドのピアノを粗大ごみとして収集していません（${ASOF}確認）。相談先として、販売店・メーカー・専門の処理業者が案内されています。お住まいの自治体の分別ページで「ピアノ」の項目を確認してください。`,
  },
  {
    q: "電子ピアノも同じ扱いですか？",
    a: "広島市は「ピアノ（電子ピアノを除く）」と書き分けています。名古屋市の粗大ごみ手数料表には「電子ピアノ（脚付きのもの）2,000円」が載っており、電子ピアノは粗大ごみとして出せる自治体があります。電子ピアノの手数料は別の記事で5市区を比べています。",
  },
  {
    q: "古いピアノは処分にお金がかかりますか？",
    a: "三木楽器ピアノ買取センターの標準買取価格一覧では、昭和47年以降のヤマハ U1H など13行が「〜無料」と表記されており、値段は付かなくても無料で引き取る目安とされています。費用がかかるかどうかは、メーカー・モデル・状態と搬出条件で変わるため、見積もりの段階で確認してください。",
  },
  {
    q: "ピアノ椅子や楽譜も一緒に引き取ってもらえますか？",
    a: "三木楽器ピアノ買取センターは、ピアノ椅子・足台・補助ペダル・インシュレーターなどは無償で引き取れるとし、ピアノカバー・メトロノーム・乾燥剤・楽譜類は自分で処分するよう案内しています。業者によって扱いが異なるため、申込み時に伝えてください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノの処分", href: "/articles/piano-shobun/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-shobun/" },
  title: "ピアノの処分方法と費用｜粗大ごみに出せない4市区の案内と、無料で引き取られる条件【2026年12月】",
  description:
    "ピアノ（アップライト・グランド）を粗大ごみとして収集しない4市区（板橋区・名古屋市・広島市・静岡市）の公式案内と相談先、買取業者3社の搬出費用の条件、標準買取価格一覧で「〜無料」とされる機種を整理しました。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノの処分方法と費用｜粗大ごみに出せない4市区の案内【2026年12月】",
    description: "自治体の公式案内と、買取業者3社の搬出費用の条件。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノの処分方法と費用｜粗大ごみに出せない4市区の案内と、無料で引き取られる条件",
        datePublished: "2026-12-01",
        dateModified: "2026-12-26",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-shobun/",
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
          { "@type": "ListItem", position: 3, name: "ピアノの処分", item: "https://gakkikaitori-biyori.com/articles/piano-shobun/" },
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
          ピアノの処分方法と費用｜粗大ごみに出せない4市区の案内と、無料で引き取られる条件
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に4市区の公式ページと、ピアノ買取業者3社の公式サイトを確認して記載しています。対象はアップライトピアノ・グランドピアノです（電子ピアノは
          <Link href="/articles/denshi-piano-sodaigomi/" className="underline hover:text-accent">電子ピアノの粗大ごみ</Link>
          で扱っています）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            当サイトが確認した4市区では、<strong>ピアノは粗大ごみとして収集していません</strong>。各市区の案内する相談先は、販売店・メーカー・専門の処理業者です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノ買取業者3社は、いずれも<strong>査定と通常の搬出を無料</strong>としています。費用がかかるのは、クレーンなどの特殊作業が必要な場合や、メーカー・モデル・状態によって引き取りに費用が発生する場合です。
            値段が付かない古いピアノでも、「〜無料」（無料で引き取る目安）とされる機種があります。
          </p>
        </div>

        <h2 id="city" className="text-xl font-bold mt-12 mb-4">自治体はピアノを収集しない：4市区の公式案内</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノの扱いを、4市区の公式ページで確認しました。いずれも粗大ごみの対象外で、相談先の書き方だけが異なります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">市区</th>
                <th className="text-left px-4 py-3 font-medium">ピアノの扱い</th>
                <th className="text-left px-4 py-3 font-medium">案内されている相談先</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((c) => (
                <tr key={c.city} className="border-t border-warm-200">
                  <td className="px-4 py-3 align-top whitespace-nowrap">
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {c.city}
                    </a>
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed">{c.rule}</td>
                  <td className="px-4 py-3 align-top leading-relaxed">{c.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-10">
          電子ピアノは扱いが異なります。広島市は「ピアノ（電子ピアノを除く）」と書き分けており、名古屋市の粗大ごみ手数料表には「電子ピアノ（脚付きのもの）2,000円」が載っています。
          処分を考えているピアノが電子ピアノかどうかで、手続きが変わる点にご注意ください。
        </p>

        <h2 id="cost" className="text-xl font-bold mt-12 mb-4">買取業者に引き取ってもらう場合の費用</h2>
        <p className="text-sm leading-relaxed mb-4">
          自治体が販売店や専門業者を案内している以上、実際の処分先はピアノの買取業者か販売店になることが多くなります。
          ピアノの出張買取を行う3社の費用の条件を、公式サイトの記載どおりに並べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-4 py-3 font-medium">無料の範囲</th>
                <th className="text-left px-4 py-3 font-medium">費用がかかる場合</th>
              </tr>
            </thead>
            <tbody>
              {DEALERS.map((d) => (
                <tr key={d.name} className="border-t border-warm-200">
                  <td className="px-4 py-3 align-top whitespace-nowrap">
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {d.name}
                    </a>
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed">{d.cost}</td>
                  <td className="px-4 py-3 align-top leading-relaxed">{d.extra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-10">
          3社とも、費用がかかる場合の金額表は公開していません（三木楽器の搬出下見3,300円を除く）。
          2階以上からの搬出、エレベーターのない建物、購入時にクレーンで搬入した場合は、申込みの段階で伝えて、費用の有無を見積もりで確認してください。
          三木楽器は、窓に柵を増設した場合の柵の撤去は行わないとしています。
        </p>

        <h2 id="free" className="text-xl font-bold mt-12 mb-4">値段が付かないピアノはどうなるか</h2>
        <p className="text-sm leading-relaxed mb-4">
          三木楽器ピアノ買取センターは、機種と製造年ごとの「標準買取価格一覧」を公開しています。{ASOF}時点の一覧を当サイトで数えたところ、
          <strong>「〜無料」と表記された行が13行</strong>ありました。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-1 mb-4">
          <li>ヤマハ U1H（昭和47年〜・昭和50年〜・昭和55年〜の3行）</li>
          <li>ヤマハ U2M（昭和55年〜）</li>
          <li>ヤマハ MC シリーズ（MC101・MC108C・MC108W・MC201・MC202・MC203・MC204・MC301）</li>
          <li>カワイ XO-2（平成5年〜）</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">
          同じ U1 系でも、同じ一覧の U1M（昭和55年〜）は2万円程度、U1A（昭和59年〜）は4万円程度です。製造年と型番で結果が分かれるため、処分を決める前に
          <Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年</Link>
          を調べておくと判断しやすくなります。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          「〜無料」は、買取価格は付かないものの、費用を請求せずに引き取る目安と読めます。ただし、一覧は「状態や市場動向により変動」する目安とされているため、実際の扱いは見積もりで確認してください。
        </p>

        <h2 id="items" className="text-xl font-bold mt-12 mb-4">付属品の扱い</h2>
        <p className="text-sm leading-relaxed mb-10">
          三木楽器ピアノ買取センターは、ピアノ椅子・自動演奏のフロッピーディスク・足台・補助ペダル・インシュレーターは無償で引き取れるとしています。
          一方で、ピアノカバー・メトロノーム・乾燥剤・防虫剤・楽譜類は自分で処分するよう案内しています。これらは自治体の通常のごみ区分に従って処分してください。
        </p>

        <h2 id="next" className="text-xl font-bold mt-12 mb-4">処分の前に決めておくこと</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-8">
          <li>売るか、無料で引き取ってもらうか：まず買取の見積もりを取り、値段が付くかを確かめます。業者の選び方は<Link href="/articles/piano-kaitori/" className="text-accent underline">ピアノ買取の記事</Link>にまとめています。</li>
          <li>家族の判断：子どもが弾かなくなったピアノの場合の考え方は<Link href="/articles/kodomo-piano-yameta/" className="text-accent underline">子どもがピアノを辞めた時の処分方法</Link>をご覧ください。</li>
          <li>ピアノ以外の楽器もまとめて手放す場合は<Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>が参考になります。</li>
        </ul>
        <p className="mb-12">
          <Link
            href="/articles/gakki-kaitori-osusume/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            楽器買取おすすめ業者3社の比較を見る
          </Link>
        </p>

        <h2 id="faq" className="text-xl font-bold mt-12 mb-4">よくある質問</h2>
        <div className="space-y-4 mb-8">
          {FAQ.map((f) => (
            <div key={f.q} className="bg-white border border-warm-200 p-5">
              <p className="text-sm font-medium mb-2">Q. {f.q}</p>
              <p className="text-sm text-warm-gray leading-relaxed">A. {f.a}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-warm-gray mb-12">
          出典：各市区の公式ページ（表内のリンク）、
          <a href={MIKI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a>・
          <a href={TAKEMOTO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ ピアノ買取</a>・
          <a href={KAITORIYASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>
          （いずれも{ASOF}取得）。「〜無料」の行数は当サイトが一覧を数えたものです。条件は変更されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>

        <RelatedArticles
          currentSlug="piano-shobun"
          relatedSlugs={["piano-kaitori", "kodomo-piano-yameta", "denshi-piano-sodaigomi", "gakki-shobun-houhou", "yamaha-piano-seizou-bangou", "miki-gakki-kaitori", "piano-omosa", "piano-isu-kaitori", "epco-piano-kaitori"]}
        />
      </article>
    </>
  );
}
