import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-06 深夜04時の回）「ピアノ 椅子 買取」。競合 sellpiano-highprc.net の queue から（競合の文章・構成は見ていない）。
// /articles/piano-shobun/（ピアノ本体の処分）と重ならないよう、椅子だけを手放す場合に絞る。
// ⚠️ 事実はすべて公式（2026-12-06 取得）：
//   ピアノワン https://piano1.jp/chair/（ピアノ椅子は買取価格が付かない場合が多い・本体売却時は無料で引取り）
//   三木楽器ピアノ買取センター https://piano.miki.co.jp/purchase/（椅子・足台・補助ペダル等は無償引取り・査定額の上乗せなし）
//   新宿区 https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html（椅子〈ソファ除く〉400円）／船橋市 https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html（いす 1人用2脚まで 370円）／広島市 https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html（いす〈その他〉1人用 250円）
const ASOF = "2026年12月6日";
const FAQ = [
  {
    q: "ピアノの椅子だけを買い取ってもらえますか？",
    a: "ピアノ買取業者では難しいことが多いです。ピアノワンは、ほとんどの買取業者でピアノの椅子の買取は行っていないと説明しています。"
  },
  {
    q: "ピアノと一緒に椅子も引き取ってもらえますか？",
    a: "ピアノワンと三木楽器ピアノ買取センターは、ピアノ本体と一緒なら椅子を無料で引き取ると公式サイトに記載しています。三木楽器は、椅子があっても査定額は上乗せしないとしています。"
  },
  {
    q: "ピアノ椅子は粗大ごみでいくらですか？",
    a: "一般の椅子の区分で出すと、新宿区400円・船橋市370円（1人用2脚まで）・広島市250円（1人用）です。手数料は自治体ごとに違います。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-isu-kaitori/" },
  title: "ピアノの椅子は買取できる？買取業者2社の扱いと粗大ごみ手数料（3市）を公式情報で比較【2026年12月】",
  description: "ピアノ椅子を売る・処分する方法を公式情報で整理。買取業者は本体と一緒なら無料で引き取るが椅子だけの買取価格は付かないことが多い。椅子だけを粗大ごみに出す場合の手数料（250〜400円）を3市で比較。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノの椅子は買取できる？業者の扱いと粗大ごみ手数料【2026年12月】",
    description: "買取業者2社の扱いと、自治体3市の手数料を比較。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノ椅子の買取・処分", href: "/articles/piano-isu-kaitori/" },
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
        headline: "ピアノの椅子は買取できる？業者の扱いと粗大ごみ手数料",
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-isu-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ピアノ椅子の買取・処分", item: "https://gakkikaitori-biyori.com/articles/piano-isu-kaitori/" },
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
          ピアノの椅子は買取できる？業者の扱いと粗大ごみ手数料
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ピアノ買取業者は、ピアノ本体と一緒なら椅子を無料で引き取りますが、<strong>椅子に買取価格は付かないことが多い</strong>と公式サイトで案内しています。査定額の上乗せはないと明記している業者もあります。</p>
          <p className="text-sm leading-relaxed mb-0">椅子だけを手放す場合、粗大ごみの手数料は新宿区400円・船橋市370円・広島市250円です（いずれも1人用の椅子として出した場合）。高さ調節のできる椅子など状態のよいものは、フリマ・オークションで売る方法もあります。</p>
        </div>

        <h2 id="buyers" className="text-xl font-bold mt-12 mb-4">ピアノ買取業者の椅子の扱い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano1.jp/chair/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">ピアノ買取業者ではピアノ椅子に買取価格が付かないケースが多い。ピアノ本体を売る人は、椅子も無料で引取り可能</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano.miki.co.jp/purchase/" target="_blank" rel="noopener noreferrer" className="text-accent underline">三木楽器ピアノ買取センター</a></td>
                <td className="px-3 py-3 leading-relaxed">ピアノ椅子・自動演奏のフロッピーディスク・足台・補助ペダル・インシュレーターは無償で引取り可能。査定見積り額の上乗せはなし。ピアノカバー・メトロノーム・乾燥剤・防虫剤・楽譜類は自分で処分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各社の公式サイトを確認し、当サイトが同じ項目にそろえたものです。</p>
        <p className="text-sm leading-relaxed mb-4">2社とも、椅子は「本体と一緒なら無料で引き取る」扱いで、椅子の分を買取額に足すとは書いていません。ピアノを売る予定がある場合は、申込み時に椅子も引き取ってほしいと伝えると、別に処分する手間が省けます。業者によって扱いが違うため、カバーや楽譜など椅子以外の付属品をどうするかも、あわせて確かめてください。</p>
        <p className="text-sm leading-relaxed mb-10">ピアノ本体の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分</Link>、業者ごとの条件は<Link href="/articles/piano1-kaitori/" className="text-accent underline">ピアノワンの買取</Link>・<Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器の買取</Link>にまとめています。</p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">椅子だけを粗大ごみに出す場合の手数料</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">品目</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">手数料</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">新宿区</a></td>
                <td className="px-3 py-3 leading-relaxed">椅子（ソファ除く）</td>
                <td className="px-3 py-3 leading-relaxed">400円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">船橋市</a></td>
                <td className="px-3 py-3 leading-relaxed">いす（いす、座椅子、ベンチ等）1人用・2脚まで</td>
                <td className="px-3 py-3 leading-relaxed">370円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">広島市</a></td>
                <td className="px-3 py-3 leading-relaxed">いす（その他のもの）1人用</td>
                <td className="px-3 py-3 leading-relaxed">250円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各自治体の公式サイトで粗大ごみの品目一覧を確認しました。ピアノ椅子という品目はどの市にもないため、一般の椅子の区分を載せています。</p>
        <p className="text-sm leading-relaxed mb-10">3市とも、ピアノ椅子は一般の椅子と同じ区分で出せます。船橋市は1人用の椅子2脚までを370円で1点として扱っており、ピアノ椅子と別の椅子をまとめて出せます。広島市では2人用は500円になり、横長の連弾用の椅子は2人用に当たる場合があります。出す前にお住まいの自治体の品目一覧で確かめてください。</p>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">椅子だけを売る場合</h2>
        <p className="text-sm leading-relaxed mb-4">ピアノワンは、ピアノの椅子には1万円以下のものから10万円以上のものまであり、状態がよければ現金化も可能としています。椅子だけを売る方法として、フリマ・オークションでの個人間売買、リサイクル店・不用品回収業者を挙げています。</p>
        <p className="text-sm leading-relaxed mb-10">個人間で売る場合は、手続きや梱包を自分で行う必要があります。リサイクル店では価格が付かない場合もあり、不用品回収業者は椅子1点では来てもらえないことがあります。粗大ごみの手数料が250〜400円であることを踏まえ、売る手間と比べて選んでください。</p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/piano-shobun/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ピアノの処分方法を見る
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
          currentSlug="piano-isu-kaitori"
          relatedSlugs={["piano-shobun", "piano-kaitori", "piano1-kaitori", "miki-gakki-kaitori", "gakki-shobun-houhou", "piano-uru-chuui", "piano-omosa"]}
        />
      </article>
    </>
  );
}
