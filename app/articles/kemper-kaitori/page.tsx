import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-10 深夜02時の回）「Kemper 買取」。競合 trade-mania.com の queue から（競合の文章・構成は見ていない）。
// ブランド語の型（diapason・bechstein と同じく、掲載店の公式に買取の記載・価格があるものだけ）。
// ⚠️ 一次情報（2026-12-10 取得）：
//   島村楽器「買取価格検索」型番 PROFILER https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=PROFILER&num=100&pg=1
//     KEMPER 4件＝Profiler Power Head・Profiler Power Rack（A 95,000／B 71,000／C 39,000）、Profiler Head・Profiler Rack（A 74,000／B 56,000／C 31,000）。型番 KEMPER では0件。
//   Kemper 公式 https://www.kemper-amps.com/（PROFILER MK 2 シリーズ＝new PROFILER Head, Rack, Stage and Remote models／PROFILER Player MK 2-ready／PROFILER Native）
//   比較：同日の島村楽器の掲示で Epiphone レスポール197型番の B/A 中央値 81%・C/A 56%（/articles/epiphone-lespaul-kaitori/ と同じ当サイト集計）。
// 口コミ・順位は載せない。

const ASOF = "2026年12月10日";
const SRC = "https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=PROFILER&num=100&pg=1";

const MODELS: { model: string; a: number; b: number; c: number }[] = [
  { model: "Profiler Power Head", a: 95000, b: 71000, c: 39000 },
  { model: "Profiler Power Rack", a: 95000, b: 71000, c: 39000 },
  { model: "Profiler Head", a: 74000, b: 56000, c: 31000 },
  { model: "Profiler Rack", a: 74000, b: 56000, c: 31000 },
];

// 2026-12-27 追加：イシバシ楽器の買取価格検索（reuse.ishibashi.co.jp）。美品／良品／並品・正規輸入品の行
const ASOF_IS = "2026年12月27日";
const SRC_IS = "https://reuse.ishibashi.co.jp/ja/search?search_text=KEMPER&sort=desc";
const ISHIBASHI: { model: string; a: number; b: number; c: number }[] = [
  { model: "Profiler Stage", a: 80000, b: 68000, c: 56000 },
  { model: "Profiler Player", a: 55000, b: 46000, c: 40000 },
  { model: "Profiler Power Head", a: 80000, b: 68000, c: 56000 },
  { model: "Profiler Power Rack", a: 80000, b: 68000, c: 56000 },
  { model: "Profiler Head", a: 65000, b: 55000, c: 45000 },
  { model: "Profiler Rack", a: 55000, b: 47000, c: 40000 },
  { model: "Profiler Remote", a: 27000, b: 23000, c: 19000 },
  { model: "Kabinet", a: 25000, b: 22000, c: 18000 },
  { model: "Power Kabinet", a: 40000, b: 33000, c: 27000 },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const pct = (x: number, y: number) => `${Math.round((x / y) * 100)}%`;

const FAQ = [
  {
    q: "Kemper（ケンパー）の買取価格はいくらですか？",
    a: `島村楽器が掲示している買取価格（${ASOF}確認）では、パワーアンプ内蔵の Profiler Power Head／Power Rack がAランク95,000円、Profiler Head／Rack がAランク74,000円です。イシバシ楽器（${ASOF_IS}確認）では、Profiler Stage が56,000〜80,000円、Profiler Player が40,000〜55,000円で掲示されています。最終的な価格は現物確認のうえで決まります。`,
  },
  {
    q: "傷があるとどのくらい下がりますか？",
    a: "Kemper の4型番では、Bランク（多少の傷や汚れ）がAランクの75〜76%、Cランク（使用感があり傷や汚れが目立つ）が41〜42%でした。同じ島村楽器の掲示で、エピフォンのレスポール（B 81%・C 56%）よりも下がり幅が大きくなっています。",
  },
  {
    q: "Profiler Stage や Player も同じ価格ですか？",
    a: `いいえ。イシバシ楽器の掲示（${ASOF_IS}確認）では、Stage が美品80,000円・良品68,000円・並品56,000円、Player が美品55,000円・良品46,000円・並品40,000円です。島村楽器には Stage・Player の掲示がありません。MK 2 シリーズは2社とも掲示がなく、個別査定になります。`,
  },
  {
    q: "売る前にしておくことはありますか？",
    a: "本体に保存したリグ（音色）は、Kemper 公式の管理ソフト Rig Manager などで自分のパソコンに控えてから初期化すると安心です。電源ケーブルなどの付属品の欠品は、島村楽器の掲示では別途減額とされています。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "Kemperの買取", href: "/articles/kemper-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/kemper-kaitori/" },
  title: "Kemper（ケンパー）の買取価格｜Profiler 4型番の掲示価格とランク別の下がり幅【2026年12月】",
  description:
    "KEMPER Profiler の買取価格を2社の掲示で比較。島村楽器はPower Head/Power Rackが95,000円、Head/Rackが74,000円（Aランク）、イシバシ楽器はStageが80,000円、Playerが55,000円（美品）。状態で有利な店が入れ替わる点と、掲示のないMK 2の扱いも解説します。",
  openGraph: {
    images: ["/og-image.png"],
    title: "Kemper（ケンパー）の買取価格｜Profiler 4型番の掲示価格【2026年12月】",
    description: "島村楽器の掲示買取価格で、KEMPER Profiler の型番別・ランク別の価格を確認。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Kemper（ケンパー）の買取価格｜Profiler 4型番の掲示価格とランク別の下がり幅",
        datePublished: "2026-12-10",
        dateModified: "2026-12-27",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/kemper-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "Kemperの買取", item: "https://gakkikaitori-biyori.com/articles/kemper-kaitori/" },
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
          Kemper（ケンパー）の買取価格｜Profiler 4型番の掲示価格とランク別の下がり幅
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に島村楽器の「買取価格検索」と KEMPER の公式サイト、{ASOF_IS}にイシバシ楽器の買取価格検索を確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            島村楽器は KEMPER の Profiler を4型番掲示しています。パワーアンプ内蔵の<strong>Power Head／Power Rack はAランク95,000円</strong>、<strong>Head／Rack は74,000円</strong>です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            傷や使用感による下がり幅はギターより大きく、Cランクは<strong>Aランクの約4割</strong>になります。Stage と Player は島村楽器に掲示がありませんが、イシバシ楽器では<strong>Stage が美品80,000円、Player が美品55,000円</strong>です（{ASOF_IS}確認）。
          </p>
        </div>

        <h2 id="price" className="text-xl font-bold mt-12 mb-4">Profiler 4型番の掲示買取価格</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">型番（島村楽器の表記）</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">Aランク</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">Bランク（Aとの比）</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">Cランク（Aとの比）</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m) => (
                <tr key={m.model} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">KEMPER {m.model}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{yen(m.a)}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">
                    {yen(m.b)}（{pct(m.b, m.a)}）
                  </td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">
                    {yen(m.c)}（{pct(m.c, m.a)}）
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：<a href={SRC} target="_blank" rel="noopener noreferrer" className="underline">島村楽器「買取価格検索」型番 PROFILER</a>（{ASOF}取得・税込・目安の価格）。比率は当サイト計算。
          A＝新品同様で傷や汚れがなく機能に問題がない／B＝多少の傷や汚れがあるが機能に問題がない／C＝使用感があり傷や汚れが目立つが機能に問題がない（同ページの定義）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          ヘッド型とラック型は同じ価格で、価格の差はパワーアンプを内蔵しているかどうか（Power の有無）で付いています。Power 付きは21,000円高い掲示です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ランクによる下がり幅は、BランクでAの75〜76%、CランクでAの41〜42%でした。同じ日に島村楽器が掲示しているエピフォンのレスポール197型番では、Bが81%・Cが56%（いずれも中央値・当サイト集計）です。
          Kemper は外装の傷や使用感で価格が下がりやすいため、ケースやカバーに入れて保管してきた個体は、その状態を写真で伝えると査定が進めやすくなります。
        </p>

        <h2 id="ishibashi" className="text-xl font-bold mt-12 mb-4">
          イシバシ楽器の掲示額：Stage・Player・Remote も確認できる
        </h2>
        <div className="table-wrapper mb-3">
          <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
            <thead className="bg-accent-dark text-white">
              <tr>
                <th className="px-3 py-2 text-left font-medium">型番（正規輸入品）</th>
                <th className="px-3 py-2 text-left font-medium">美品</th>
                <th className="px-3 py-2 text-left font-medium">良品</th>
                <th className="px-3 py-2 text-left font-medium">並品</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-border">
              {ISHIBASHI.map((m) => (
                <tr key={m.model} className="bg-white">
                  <td className="px-3 py-2 font-medium">{m.model}</td>
                  <td className="px-3 py-2">{yen(m.a)}</td>
                  <td className="px-3 py-2">{yen(m.b)}</td>
                  <td className="px-3 py-2">{yen(m.c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray leading-relaxed mb-6">
          出典：<a href={SRC_IS} target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（{ASOF_IS}確認）。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          状態の良い Power Head／Power Rack は島村楽器（95,000円）のほうが15,000円高く、使用感のある個体では逆にイシバシ楽器（並品56,000円、島村楽器のCランクは39,000円）のほうが高くなります。傷の程度で有利な店が入れ替わるため、両方に見積もりを頼んでください。
        </p>

        <h2 id="mk2" className="text-xl font-bold mt-12 mb-4">島村楽器に掲示がない型番：Stage・Player・MK 2 シリーズ</h2>
        <p className="text-sm leading-relaxed mb-4">
          KEMPER の公式サイトは、現在の製品として PROFILER MK 2 シリーズ（新しい Head・Rack・Stage・Remote）、PROFILER Player、ソフトウェア版の PROFILER Native を案内しています。
          島村楽器の買取価格検索で型番「PROFILER」を検索した結果は上の4件だけで、Stage・Player・MK 2 の行はありませんでした（型番「KEMPER」では0件）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          掲示がない型番は、島村楽器では LINE査定や店頭での個別査定になります。旧型の Head／Rack と MK 2 の Head／Rack は名前が似ているため、本体の表記や購入時の書類で、どちらの世代かを確かめてから申し込んでください。
        </p>

        <h2 id="before" className="text-xl font-bold mt-12 mb-4">売る前に確認すること</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li>本体に保存したリグ（音色）を自分のパソコンに控えてから初期化する（公式の管理ソフト Rig Manager など）</li>
          <li>Remote（フットコントローラー）を一緒に売るかどうかを決め、点数を伝える</li>
          <li>電源ケーブル・取扱説明書・箱の有無を確認する（付属品の欠品は別途減額）</li>
          <li>入出力端子やつまみの動作を確かめ、不具合があれば申し込み時に伝える</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          島村楽器は、再販時に修理や調整が必要と判断した場合、その費用を買取価格から差し引くと記載しています。
          アンプ全般の売り方は<Link href="/articles/guitar-amp-kaitori/" className="text-accent underline">ギターアンプの買取</Link>、
          マルチエフェクターを含むエフェクターは<Link href="/articles/effector-kaitori/" className="text-accent underline">エフェクター買取</Link>で紹介しています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/guitar-amp-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ギターアンプの買取を見る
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
          currentSlug="kemper-kaitori"
          relatedSlugs={["guitar-amp-kaitori", "effector-kaitori", "boss-kaitori", "guitar-amp-shobun", "epiphone-lespaul-kaitori"]}
        />
      </article>
    </>
  );
}
