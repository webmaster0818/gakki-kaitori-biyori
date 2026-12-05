import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 深夜02時の回）「ディアパソン ピアノ」。競合 sellpiano-highprc.net の queue から。
// 買取の話に絞る（ブランドの歴史・音色の解説はしない）。口コミ・評価は載せない（ピアノワンの「お客様の声」も転載しない）。
// ⚠️ 事実はすべて各社公式（2026-12-06 取得）：
//   ピアノワン https://piano1.jp/brand/diapason/（買取相場一覧 2025/10/1 の3行・FAQ。ページ更新日 2026.06.09）
//   ぴあの屋ドットコム https://www.pianoya.com/kaitori（買取できる国産ブランド・特にこんなピアノを探しています）
//   島村楽器 https://www.shimamura.co.jp/used/gakki/acoustic-piano（買取取扱ブランド）
//   グランドギャラリー https://www.grandg.com/ggblog/ggpianokaitori/（強化買取ブランド）
//   河合楽器製作所 製品サービスサイト ニュース「DIAPASONブランドのラインナップ一新 新製品発売」（2019年03月01日）
// 「125・126・132 は有料引取」（ピアノワン）と「125型・132型を探しています」（ぴあの屋）は業者で扱いが逆＝そのまま並べる。

const ASOF = "2026年12月6日";
const P1 = "https://piano1.jp/brand/diapason/";
const PIANOYA = "https://www.pianoya.com/kaitori";
const SHIMAMURA = "https://www.shimamura.co.jp/used/gakki/acoustic-piano";
const GG = "https://www.grandg.com/ggblog/ggpianokaitori/";
const KAWAI_NEWS = "https://www.kawai.jp/diapason/";

const P1_PRICES: { model: string; price: string }[] = [
  { model: "ディアパソン 183E", price: "15,000円" },
  { model: "ディアパソン D164F", price: "300,000円" },
  { model: "ディアパソン 125・126・132", price: "40,000円（有料引取費用）〜" },
];

const COMPARE: { name: string; href: string; v: string }[] = [
  {
    name: "ピアノ買取ピアノワン",
    href: P1,
    v: "ディアパソン専用ページあり。2025年10月1日付の相場一覧3行（上の表）。古いタイプは価格が付きにくく、125・126・132シリーズは価格が付かず有料引取と回答",
  },
  {
    name: "ぴあの屋ドットコム",
    href: PIANOYA,
    v: "国産で買取できるブランドの1つにディアパソンを明記（ほかの国産ブランドは一部を除き買取不可）。「特にこんなピアノを探しています」にディアパソンのグランド11機種・アップライトDRシリーズ・125/126cm中型（製造番号1万台以降）、125型と132型",
  },
  {
    name: "島村楽器（ピアノ買取センター）",
    href: SHIMAMURA,
    v: "アップライト・グランドの買取取扱ブランドに DIAPASON（ディアパソン）を掲載",
  },
  {
    name: "グランドギャラリー",
    href: GG,
    v: "強化買取ブランドに DIAPASON（ディアパソン）を掲載",
  },
];

const PIANOYA_MODELS = "170E、183E、210E、183G、183H、D171BG、DR5BG、DR164F、DR164R、DR300、DR500";

const FAQ = [
  {
    q: "ディアパソンはどこのメーカーのピアノですか？",
    a: `ディアパソン（DIAPASON）は、河合楽器製作所が展開するピアノのブランドです。同社の製品サービスサイトには、2019年3月1日付で「DIAPASONブランドのラインナップ一新 新製品発売」のお知らせが掲載されています（${ASOF}確認）。`,
  },
  {
    q: "ディアパソンのピアノは買取してもらえますか？",
    a: "当サイトが確認した4社（ピアノワン・ぴあの屋ドットコム・島村楽器・グランドギャラリー）は、いずれも公式サイトでディアパソンを買取対象のブランドとして掲載しています。ただし機種によって扱いが分かれるため、機種名と製造番号を伝えて複数の業者に見積りを取ることをおすすめします。",
  },
  {
    q: "古いディアパソン（125・132など）は値段が付きますか？",
    a: "業者によって扱いが異なります。ピアノワンは125・126・132シリーズは価格が付かず有料での引き取りと回答しています。一方、ぴあの屋ドットコムは「特にこんなピアノを探しています」の欄にディアパソンの125型と132型、125/126cmの中型モデル（製造番号1万台以降）を挙げています。1社で値段が付かなくても、ほかの業者に確認する価値があります。",
  },
  {
    q: "ピアノワンの相場表の金額で売れますか？",
    a: "ピアノワンは、ピアノの状態や搬出状況で金額が上下し、掲載の買取価格は参考と記載しています。同社は搬出・運送・出張費用を差し引いた総支払額を提示する方式です。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ディアパソンのピアノ買取", href: "/articles/diapason-piano-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/diapason-piano-kaitori/" },
  title: "ディアパソンのピアノは売れる？買取4社の扱いと機種別の買取価格を公式情報で確認【2026年12月】",
  description:
    "河合楽器製作所のブランド「ディアパソン」のピアノを売るときに、ピアノワン・ぴあの屋ドットコム・島村楽器・グランドギャラリーの公式サイトで買取の扱いを比較。125・132型など古いモデルで業者の扱いが分かれる点も整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ディアパソンのピアノは売れる？買取4社の扱いと機種別の買取価格【2026年12月】",
    description: "公式サイトに記載の買取対象・買取価格と、古いモデルでの業者ごとの違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ディアパソンのピアノは売れる？買取4社の扱いと機種別の買取価格を公式情報で確認",
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/diapason-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ディアパソンのピアノ買取", item: "https://gakkikaitori-biyori.com/articles/diapason-piano-kaitori/" },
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
          ディアパソンのピアノは売れる？買取4社の扱いと機種別の買取価格を公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ディアパソン（DIAPASON）は河合楽器製作所が展開するピアノのブランドです。
            当サイトが確認したピアノ買取4社は、いずれも公式サイトでディアパソンを買取対象のブランドとして掲載しています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ただし、<strong>125・126・132といった古いアップライトの扱いは業者で正反対</strong>です。
            ピアノワンは「価格が付かず有料引取」と回答し、ぴあの屋ドットコムは「特にこんなピアノを探しています」の欄に125型と132型を挙げています。
            古いディアパソンほど、1社の回答で決めずに複数の業者へ見積りを依頼してください。
          </p>
        </div>

        <h2 id="price" className="text-xl font-bold mt-12 mb-4">公開されている買取価格（ピアノワン）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">日付</th>
                <th className="text-left px-3 py-3 font-medium">機種</th>
                <th className="text-left px-3 py-3 font-medium">買取相場</th>
              </tr>
            </thead>
            <tbody>
              {P1_PRICES.map((p) => (
                <tr key={p.model} className="border-t border-warm-200">
                  <td className="px-3 py-3 whitespace-nowrap">2025年10月1日</td>
                  <td className="px-3 py-3">{p.model}</td>
                  <td className="px-3 py-3">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={P1} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取ピアノワン ディアパソン</a>
          （ページの更新日 2026年6月9日・{ASOF}取得）。同社は「ピアノの状態・搬出状況などにより金額は上下」「買取価格はあくまで参考」と記載しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          3行のうち、値段が大きいのはグランドピアノの D164F（30万円）です。同じグランドでも 183E は15,000円で、機種と年式で大きく差が出ることが分かります。
          125・126・132は金額ではなく「有料引取費用」として40,000円からと記載されており、売るのではなく引き取りに費用がかかる扱いです。
          ピアノワンの提示額は、搬出・運送・出張費用を差し引いた後の総支払額です。
        </p>

        <h2 id="compare" className="text-xl font-bold mt-12 mb-4">買取業者4社のディアパソンの扱い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {c.name}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          {ASOF}に各社公式サイトを確認し、当サイトが同じ項目にそろえたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          ぴあの屋ドットコム（京都市伏見区）が「特にこんなピアノを探しています」に挙げるディアパソンの機種は、{PIANOYA_MODELS}です。
          同社は「グランドピアノは特に高価査定」とし、ヤマハ・カワイ・ボストン・アポロと並べてディアパソンを挙げています。
          写真・メールでの査定が中心で、査定の有効期限は1週間です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          島村楽器は Web・LINE で査定を申し込む方式（輸入ピアノは事前に訪問査定をする場合あり）で、代金は引き取りの1週間後を目安に口座振込です。階段作業などの特殊作業の代金は買取金額から差し引かれます。
          各社の詳細は<Link href="/articles/piano-kaitori-kyoto/" className="text-accent underline">京都のピアノ買取（ぴあの屋ドットコム）</Link>・
          <Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリーの買取</Link>・
          <Link href="/articles/piano-kaitori-tokyo/" className="text-accent underline">東京のピアノ買取（ピアノワン）</Link>の記事にまとめています。
        </p>

        <h2 id="before" className="text-xl font-bold mt-12 mb-4">見積りの前に確認すること</h2>
        <p className="text-sm leading-relaxed mb-4">
          ディアパソンは同じ「125」「132」などの数字でも、製造時期でシリーズや記号が異なります。ぴあの屋ドットコムが「製造番号1万台以降」と条件を付けているように、製造番号は査定に直接関わります。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>機種名（鍵盤蓋や屋根の内側の表記）と製造番号</li>
          <li>アップライトは高さ（ぴあの屋は120cm以下・120cm以上・130cm以上の区分で尋ねています）、グランドは奥行</li>
          <li>外装の色・ペダルの数・設置階・1階までの段差</li>
          <li>ピアノ全体の写真（写真査定の業者に送るため）</li>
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
        <p className="text-xs text-warm-gray mb-10">
          河合楽器製作所のお知らせ：
          <a href={KAWAI_NEWS} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">DIAPASONブランドのラインナップ一新 新製品発売（2019年3月1日）</a>
        </p>

        <RelatedArticles
          currentSlug="diapason-piano-kaitori"
          relatedSlugs={["piano-kaitori", "kawai-piano-kaitori", "grand-piano-kaitori", "piano-kaitori-kyoto", "grand-gallery-kaitori", "piano-uru-chuui", "piano-omosa"]}
        />
      </article>
    </>
  );
}
