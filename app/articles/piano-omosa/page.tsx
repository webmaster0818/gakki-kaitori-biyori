import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 深夜02時の回）「ピアノ 重さ」。競合 sellpiano-highprc.net の queue から。
// 電子ピアノの重さは /articles/denshi-piano-hakobu/ にある＝本ページはアコースティックピアノ（アップライト・グランド）だけ。
// ⚠️ 重さはすべてメーカー公式の仕様表（2026-12-06 取得）：
//   ヤマハ jp.yamaha.com …/upright_pianos/b_series/specs.html・…/upright_pianos/yus_series/specs.html・…/grand_pianos/cx_series/specs.html
//   カワイ www.kawai.jp/product/k-300/・/product/gl-10/
// 運搬費は ピアノプラザ /buy-purchase/（販売時の配送料金表）、階段作業の扱いは 島村楽器 /used/gakki/acoustic-piano（同日取得）。
// 自治体の収集可否は既存 /articles/piano-shobun/ の4市区表に任せ、本ページでは繰り返さない。

const ASOF = "2026年12月6日";
const Y_B = "https://jp.yamaha.com/products/musical_instruments/pianos/upright_pianos/b_series/specs.html";
const Y_YUS = "https://jp.yamaha.com/products/musical_instruments/pianos/upright_pianos/yus_series/specs.html";
const Y_CX = "https://jp.yamaha.com/products/musical_instruments/pianos/grand_pianos/cx_series/specs.html";
const K_K300 = "https://www.kawai.jp/product/k-300/";
const K_GL10 = "https://www.kawai.jp/product/gl-10/";
const PP_FEE = "https://www.pianoplaza.co.jp/buy-purchase/";
const SHIMAMURA = "https://www.shimamura.co.jp/used/gakki/acoustic-piano";

type Row = { maker: string; model: string; type: string; h: string; kg: number; src: string };

const ROWS: Row[] = [
  { maker: "ヤマハ", model: "b113", type: "アップライト", h: "高さ113cm", kg: 194, src: Y_B },
  { maker: "カワイ", model: "K-300", type: "アップライト", h: "高さ122cm", kg: 227, src: K_K300 },
  { maker: "ヤマハ", model: "YUS1", type: "アップライト", h: "高さ121cm", kg: 229, src: Y_YUS },
  { maker: "ヤマハ", model: "b121", type: "アップライト", h: "高さ121cm", kg: 237, src: Y_B },
  { maker: "ヤマハ", model: "YUS3", type: "アップライト", h: "高さ131cm", kg: 247, src: Y_YUS },
  { maker: "ヤマハ", model: "YUS5", type: "アップライト", h: "高さ131cm", kg: 253, src: Y_YUS },
  { maker: "カワイ", model: "GL-10", type: "グランド", h: "奥行153cm", kg: 282, src: K_GL10 },
  { maker: "ヤマハ", model: "C1X", type: "グランド", h: "奥行161cm", kg: 290, src: Y_CX },
  { maker: "ヤマハ", model: "C2X", type: "グランド", h: "奥行173cm", kg: 305, src: Y_CX },
  { maker: "ヤマハ", model: "C3X", type: "グランド", h: "奥行186cm", kg: 320, src: Y_CX },
  { maker: "ヤマハ", model: "C5X", type: "グランド", h: "奥行200cm", kg: 350, src: Y_CX },
  { maker: "ヤマハ", model: "C6X", type: "グランド", h: "奥行212cm", kg: 405, src: Y_CX },
  { maker: "ヤマハ", model: "C7X", type: "グランド", h: "奥行227cm", kg: 415, src: Y_CX },
];

const FEES: { k: string; up: string; gp: string }[] = [
  { k: "基本料金（関東）", up: "22,000円", gp: "33,000円" },
  { k: "基本料金（九州・四国）", up: "55,000円", gp: "66,000円" },
  { k: "基本料金（沖縄）", up: "110,000円", gp: "121,000円" },
  { k: "階段作業 2階", up: "11,000円", gp: "16,500円" },
  { k: "階段作業 3階以降", up: "1階ごとに5,500円加算", gp: "1階ごとに11,000円加算" },
  { k: "クレーン（3階まで）", up: "11,000円", gp: "11,000円" },
];

const FAQ = [
  {
    q: "アップライトピアノの重さはどのくらいですか？",
    a: `メーカー公式の仕様表では、ヤマハ b113 が194kg、b121 が237kg、YUS5 が253kg、カワイ K-300 が227kgです（${ASOF}確認）。当ページで確認した現行のアップライト6機種は194〜253kgで、背が高いモデルほど重くなっています。`,
  },
  {
    q: "グランドピアノの重さはどのくらいですか？",
    a: "ヤマハ CXシリーズは奥行161cmの C1X が290kg、奥行227cmの C7X が415kgです。カワイ GL-10（奥行153cm）は282kgです。奥行が長いほど重く、C1X と C7X では125kgの差があります。",
  },
  {
    q: "古いピアノの重さはどう調べればよいですか？",
    a: "当ページの表は現行モデルの公式仕様です。古いモデルは、まず屋根の内側などにある機種名と製造番号を控え、メーカーまたは買取業者に伝えて確認するのが確実です。高さ（床から天板まで）をメジャーで測っておくと、同じ高さの現行モデルの重さが目安になります。",
  },
  {
    q: "ピアノを売る場合、重さで費用は変わりますか？",
    a: "買取業者の多くは、運送費を差し引いた金額を提示するか、運送費を自社負担とします。ただし島村楽器は階段作業などの特殊作業を有料とし、その代金を買取金額から差し引くと案内しています。2階以上の設置や吊り作業が必要な場合は、見積りの段階で伝えてください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノの重さ", href: "/articles/piano-omosa/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-omosa/" },
  title: "ピアノの重さは何kg？アップライト194〜253kg・グランド282〜415kgをメーカー仕様で比較【2026年12月】",
  description:
    "ヤマハ・カワイの公式仕様から、アップライトピアノ6機種とグランドピアノ7機種の重さを一覧に。売る・処分するときに重さが運送費や階段作業費にどう関わるかを、業者の公式料金表で整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノの重さは何kg？アップライト・グランド13機種の公式仕様【2026年12月】",
    description: "メーカー公式の仕様表で確認した重さと、搬出・運送にかかる費用の目安。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノの重さは何kg？アップライト194〜253kg・グランド282〜415kgをメーカー仕様で比較",
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-omosa/",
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
          { "@type": "ListItem", position: 3, name: "ピアノの重さ", item: "https://gakkikaitori-biyori.com/articles/piano-omosa/" },
        ],
      },
    ],
  };

  const up = ROWS.filter((r) => r.type === "アップライト");
  const gp = ROWS.filter((r) => r.type === "グランド");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumb />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <h1 className="text-2xl md:text-3xl font-bold leading-relaxed mb-4">
          ピアノの重さは何kg？アップライト194〜253kg・グランド282〜415kgをメーカー仕様で比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}にヤマハ・カワイの公式サイトの仕様表を確認して記載しています。電子ピアノの重さは
          <Link href="/articles/denshi-piano-hakobu/" className="underline hover:text-accent">電子ピアノの運び方と重さ</Link>
          をご覧ください。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            メーカー公式の仕様表で確認した現行モデルの重さは、<strong>アップライトピアノが194〜{Math.max(...up.map((r) => r.kg))}kg</strong>（{up.length}機種）、
            <strong>グランドピアノが{Math.min(...gp.map((r) => r.kg))}〜{Math.max(...gp.map((r) => r.kg))}kg</strong>（{gp.length}機種）です。
            アップライトは背が高いほど、グランドは奥行が長いほど重くなります。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            どの機種も一般の家庭で動かせる重さではなく、売る・処分するときは専門の運送業者が運び出します。
            設置階や階段・クレーン作業の有無で費用が変わるため、買取の見積りでは「機種名・製造番号」とあわせて「設置階・エレベーターの有無」を伝えることが大切です。
          </p>
        </div>

        <h2 id="list" className="text-xl font-bold mt-12 mb-4">機種別の重さ（メーカー公式の仕様）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">メーカー</th>
                <th className="text-left px-3 py-3 font-medium">機種</th>
                <th className="text-left px-3 py-3 font-medium">種類</th>
                <th className="text-left px-3 py-3 font-medium">大きさ</th>
                <th className="text-right px-3 py-3 font-medium">重さ</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.model} className="border-t border-warm-200">
                  <td className="px-3 py-3">{r.maker}</td>
                  <td className="px-3 py-3">
                    <a href={r.src} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {r.model}
                    </a>
                  </td>
                  <td className="px-3 py-3">{r.type}</td>
                  <td className="px-3 py-3">{r.h}</td>
                  <td className="px-3 py-3 text-right whitespace-nowrap">{r.kg}kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：ヤマハ
          <a href={Y_B} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">bシリーズ 仕様</a>・
          <a href={Y_YUS} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">YUSシリーズ 仕様</a>・
          <a href={Y_CX} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">CXシリーズ 仕様</a>、カワイ
          <a href={K_K300} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">K-300</a>・
          <a href={K_GL10} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">GL-10</a>
          （{ASOF}取得）。ヤマハは「質量」、カワイは「重量」と表記しています。表は当サイトが重さの順に並べたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          同じヤマハのアップライトでも、高さ113cmの b113（194kg）と高さ131cmの YUS5（253kg）では59kgの差があります。
          高さ121cmの3機種（b121・YUS1・カワイ K-300 は122cm）は227〜237kgで、ほぼ同じ重さです。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ヤマハのグランドピアノ CXシリーズでは、奥行が12〜15cm長くなるごとに10〜55kg重くなります。C5X（奥行200cm・350kg）から C6X（212cm・405kg）への差が55kgと最も大きくなっています。
          自宅のピアノが古いモデルの場合は、高さや奥行が同じくらいの現行モデルが目安になりますが、正確な重さは機種名と製造番号でメーカーに確認してください。
          ヤマハの製造番号の調べ方は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハピアノの製造番号と製造年</Link>にまとめています。
        </p>

        <h2 id="cost" className="text-xl font-bold mt-12 mb-4">重さと運び出しの費用</h2>
        <p className="text-sm leading-relaxed mb-4">
          200kgを超えるピアノは、2階からの階段作業や窓からのクレーン作業が必要になると費用が加算されます。
          中古ピアノを販売するピアノプラザ（千葉県野田市）は、配送料金表を公開しています。買取の費用ではありませんが、ピアノ1台を運ぶ費用の目安になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">項目</th>
                <th className="text-left px-3 py-3 font-medium">アップライト</th>
                <th className="text-left px-3 py-3 font-medium">グランド</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((f) => (
                <tr key={f.k} className="border-t border-warm-200">
                  <td className="px-3 py-3">{f.k}</td>
                  <td className="px-3 py-3">{f.up}</td>
                  <td className="px-3 py-3">{f.gp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={PP_FEE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノプラザ 商品の購入について（送料・配送）</a>
          （{ASOF}取得・税込）。4階以上のクレーン作業や段差が多い場合は別途見積りと記載されています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          グランドピアノは基本料金も階段作業もアップライトより高く設定されています。
          売る場合、ピアノプラザは運搬費用を同社負担としていますが、
          <a href={SHIMAMURA} target="_blank" rel="noopener noreferrer" className="text-accent underline">島村楽器</a>
          は「階段作業などの特殊作業は有料」で、その代金を買取金額から差し引くと案内しています（{ASOF}確認）。
          業者ごとの扱いの違いは<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>、
          ごみとして出せるかどうかは<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法</Link>で自治体ごとに確認できます。
        </p>

        <h2 id="before" className="text-xl font-bold mt-12 mb-4">見積りの前に控えておくこと</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>メーカー名と機種名、製造番号（アップライトは屋根を開けた内部に記載されていることが多い）</li>
          <li>アップライトは床から天板までの高さ、グランドは奥行（重さの目安になります）</li>
          <li>設置している階、エレベーターの有無、玄関や階段の幅、トラックを止められる場所</li>
          <li>ペダルの数・外装の色・目立つ傷（業者の査定フォームで尋ねられる項目です）</li>
        </ul>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ピアノ買取の業者と相場を見る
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
          currentSlug="piano-omosa"
          relatedSlugs={["piano-kaitori", "piano-shobun", "piano-uru-chuui", "denshi-piano-hakobu", "grand-piano-kaitori", "yamaha-piano-seizou-bangou", "piano-plaza-kaitori"]}
        />
      </article>
    </>
  );
}
