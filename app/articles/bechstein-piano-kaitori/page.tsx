import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 深夜02時の回）「ベヒシュタイン ピアノ」。競合 sellpiano-highprc.net の queue から。
// 買取の話に絞る（音色・歴史の解説はブランド公式の範囲だけ）。口コミ・評価は載せない（ピアノワンの Google 口コミ欄は転載しない）。
// ⚠️ 事実はすべて公式（2026-12-06 取得・2027-01-02 に全出典を開き直して一致を確認）：
//   ベヒシュタイン・ジャパン https://www.bechstein.co.jp/（製品ライン）・/bechstein/history（1853年ベルリン）
//   ピアノワン https://piano1.jp/brand/bechstein/（買取実績3件・買取価格参考表 2026年10月更新 7行。ページ更新日 2026.12.02）
//   島村楽器 https://www.shimamura.co.jp/used/gakki/acoustic-piano（買取取扱ブランド BECHSTEIN・Hoffmann／輸入ピアノの事前訪問査定）
//   グランドギャラリー https://www.grandg.com/ggblog/ggpianokaitori/（強化買取ブランド C.BECHSTEIN）
// 価格表の並べ替え・年式との対応の読み取りは当サイトによるもの（件数が少ないため中央値は出さない）。

const ASOF = "2027年1月2日";
const BJ = "https://www.bechstein.co.jp/";
const BJ_HIST = "https://www.bechstein.co.jp/bechstein/history";
const P1 = "https://piano1.jp/brand/bechstein/";
const SHIMAMURA = "https://www.shimamura.co.jp/used/gakki/acoustic-piano";
// 管楽器のベッソン（BESSON）を探す人も着くため、島村楽器の掲示額（A ランク・2027-01-02 取得）を1段落で案内する。
const GG = "https://www.grandg.com/ggblog/ggpianokaitori/";

const GRAND: { model: string; year: string; price: number; note: string }[] = [
  { model: "B190", year: "2013年製", price: 2500000, note: "参考表" },
  { model: "A160", year: "2007年製", price: 2200000, note: "参考表" },
  { model: "A190", year: "記載なし", price: 2000000, note: "買取実績 2025年5月15日" },
  { model: "L", year: "1975年製", price: 1000000, note: "参考表" },
  { model: "V", year: "1889年製", price: 700000, note: "参考表" },
];

const UPRIGHT: { model: string; year: string; price: number; note: string }[] = [
  { model: "classic118", year: "2008年製", price: 1200000, note: "参考表" },
  { model: "classic118", year: "記載なし", price: 1200000, note: "買取実績 2025年6月7日" },
  { model: "classic118", year: "記載なし", price: 1000000, note: "買取実績 2025年5月10日" },
  { model: "12n", year: "1980年製", price: 750000, note: "参考表" },
  { model: "A3", year: "2007年製", price: 650000, note: "参考表" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const FAQ = [
  {
    q: "ベヒシュタインのピアノはいくらで売れますか？",
    a: `ピアノ買取ピアノワンが公開する価格（参考表 2026年10月更新と買取実績）では、グランドピアノが70万〜250万円、アップライトピアノが65万〜120万円です（${ASOF}確認）。同社は状態や搬出状況で金額が上下し、掲載は参考と記載しています。`,
  },
  {
    q: "古いベヒシュタインでも値段は付きますか？",
    a: "ピアノワンの参考表には、1889年製のグランド「V」が70万円、1975年製の「L」が100万円、1980年製のアップライト「12n」が75万円と載っています。年式が新しいほど高い傾向はありますが、100年以上前のピアノにも価格が付いています。",
  },
  {
    q: "W.ホフマンもベヒシュタインとして買い取ってもらえますか？",
    a: "ベヒシュタイン・ジャパンの公式サイトは、C.ベヒシュタインと並べて W.ホフマンの製品ラインを掲載しています。島村楽器の買取取扱ブランドには BECHSTEIN と Hoffmann が別々に載っています。見積りでは鍵盤蓋のブランド名をそのまま伝えてください。",
  },
  {
    q: "査定の前に訪問がありますか？",
    a: "島村楽器は、スタインウェイ・ベヒシュタイン・ベーゼンドルファーなどの輸入ピアノについて、事前に訪問査定（有料／無料）をする場合があると案内しています。国産ピアノのように Web・LINE の情報だけで金額が決まらないことがあります。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ベヒシュタインのピアノ買取", href: "/articles/bechstein-piano-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/bechstein-piano-kaitori/" },
  title: "ベヒシュタインのピアノ買取価格は？グランド70万〜250万円・アップライト65万〜120万円の公開例【2027年1月】",
  description:
    "C.ベヒシュタインのピアノを売るときの買取価格を、買取業者が公開する10件（グランド5・アップライト5）を機種・年式別に整理。島村楽器・グランドギャラリーの扱い、W.ホフマンの見分け方、輸入ピアノの訪問査定も公式情報で確認。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ベヒシュタインのピアノ買取価格は？公開例10件を機種・年式別に【2027年1月】",
    description: "買取業者の公開価格と、輸入ピアノならではの査定の流れ。",
  },
};

function PriceTable({ rows }: { rows: { model: string; year: string; price: number; note: string }[] }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border border-warm-200">
        <thead className="bg-warm-50">
          <tr>
            <th className="text-left px-3 py-3 font-medium">機種</th>
            <th className="text-left px-3 py-3 font-medium">製造年</th>
            <th className="text-right px-3 py-3 font-medium">買取価格</th>
            <th className="text-left px-3 py-3 font-medium">掲載欄</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.model + r.note} className="border-t border-warm-200">
              <td className="px-3 py-3">{r.model}</td>
              <td className="px-3 py-3">{r.year}</td>
              <td className="px-3 py-3 text-right whitespace-nowrap">{yen(r.price)}</td>
              <td className="px-3 py-3">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ベヒシュタインのピアノ買取価格は？グランド70万〜250万円・アップライト65万〜120万円の公開例",
        datePublished: "2026-12-06",
        dateModified: "2027-01-02",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/bechstein-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ベヒシュタインのピアノ買取", item: "https://gakkikaitori-biyori.com/articles/bechstein-piano-kaitori/" },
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
          ベヒシュタインのピアノ買取価格は？グランド70万〜250万円・アップライト65万〜120万円の公開例
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            C.ベヒシュタインは、1853年にカール・ベヒシュタインがベルリンで創業したドイツのピアノメーカーです（
            <a href={BJ_HIST} target="_blank" rel="noopener noreferrer" className="text-accent underline">ベヒシュタイン・ジャパン ブランドヒストリー</a>
            ）。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            買取業者のピアノワンが公開している価格は、<strong>グランドピアノ5件が70万〜250万円、アップライトピアノ5件が65万〜120万円</strong>です。
            島村楽器・グランドギャラリーも公式サイトでベヒシュタインを買取対象のブランドとして掲載しています。
            輸入ピアノは事前に訪問査定が入る場合があるため、国産ピアノより見積りに時間がかかることがあります。
          </p>
          <p id="besson" className="text-sm leading-relaxed mt-3 mb-0">
            <strong>管楽器のベッソン（BESSON）を売りたい方へ</strong>：ベヒシュタインとは別のブランドです。島村楽器が公開しているベッソンの買取価格（Aランク＝新品同様・税込）は、ユーフォニアムが125,000〜586,000円、コルネットが41,000〜244,000円です（{ASOF}確認）。型番別の金額は
            <Link href="/articles/euphonium-kaitori/" className="text-accent underline">ユーフォニアムの買取相場</Link>と
            <Link href="/articles/cornet-kaitori/" className="text-accent underline">コルネットの買取相場</Link>に載せています。
          </p>
        </div>

        <h2 id="price" className="text-xl font-bold mt-12 mb-4">公開されている買取価格（ピアノワン）</h2>
        <h3 className="text-base font-bold mt-6 mb-3">グランドピアノ</h3>
        <PriceTable rows={GRAND} />
        <h3 className="text-base font-bold mt-6 mb-3">アップライトピアノ</h3>
        <PriceTable rows={UPRIGHT} />
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={P1} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取ピアノワン C.ベヒシュタイン買取</a>
          （ページの更新日 2026年12月2日・{ASOF}取得）。「買取実績」3件と「買取価格参考表 2026年10月更新」7行を、当サイトが種類別・金額順に並べました。同社は「状態・搬出状況などにより金額は上下」「あくまでご参考」と記載しています。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          グランドピアノでは、2007年製の A160（220万円）・2013年製の B190（250万円）と買取実績の A190（200万円）が200万〜250万円で、1975年製の L（100万円）、1889年製の V（70万円）と比べて2倍以上の差があります。
          一方、130年以上前の V にも70万円の価格が付いており、古さだけで値段が付かなくなるわけではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          アップライトピアノは classic118 が3件そろって100万〜120万円です。2007年製の A3 は65万円で、2008年製の classic118（120万円）とは製造年が1年しか違わないのに約2倍の差があり、年式より機種による差が大きくなっています。
          件数が少ないため、当サイトは平均値・中央値を出していません。実際の金額は、機種名・製造番号・状態・設置場所を伝えて見積りを取ってください。
        </p>

        <h2 id="buyers" className="text-xl font-bold mt-12 mb-4">ベヒシュタインを扱う買取業者</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">
                  <a href={P1} target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノ買取ピアノワン</a>
                </td>
                <td className="px-3 py-3 leading-relaxed">ベヒシュタイン専用ページあり。査定は総支払額で提示（運送費等を後から請求しない）。高額買取のピアノに限り前払いの相談可。事前情報と状態が違って金額が変わる場合は無料キャンセル可</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">
                  <a href={SHIMAMURA} target="_blank" rel="noopener noreferrer" className="text-accent underline">島村楽器</a>
                </td>
                <td className="px-3 py-3 leading-relaxed">買取取扱ブランドに BECHSTEIN（ベヒシュタイン）と Hoffmann（ホフマン）。輸入ピアノは事前に訪問査定（有料／無料）をする場合あり。代金は引き取りの1週間後を目安に口座振込</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">
                  <a href={GG} target="_blank" rel="noopener noreferrer" className="text-accent underline">グランドギャラリー</a>
                </td>
                <td className="px-3 py-3 leading-relaxed">強化買取ブランドに C.BECHSTEIN。拠点と査定の流れは下の「グランドギャラリーの買取」に記載</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          {ASOF}に各社公式サイトを確認し、当サイトが同じ項目にそろえたものです。各社の条件は
          <Link href="/articles/grand-gallery-kaitori/" className="underline hover:text-accent">グランドギャラリーの買取</Link>・
          <Link href="/articles/piano-kaitori-tokyo/" className="underline hover:text-accent">東京のピアノ買取</Link>でも比較しています。
        </p>

        <h2 id="brand" className="text-xl font-bold mt-12 mb-4">C.ベヒシュタインと W.ホフマンの違い</h2>
        <p className="text-sm leading-relaxed mb-10">
          <a href={BJ} target="_blank" rel="noopener noreferrer" className="text-accent underline">ベヒシュタイン・ジャパンの公式サイト</a>
          は、C.ベヒシュタインの「コンサート」「レジデンス」「アカデミー」と、W.ホフマンの「プロフェッショナル」「トラディション」「ヴィジョン」の製品ラインを掲載しています。
          買取業者の価格表で「ベヒシュタイン」とされているのは C.ベヒシュタインの機種です。島村楽器の取扱ブランドでも BECHSTEIN と Hoffmann は別々に載っているため、
          鍵盤蓋のブランド名を確かめて、そのまま業者に伝えてください。同社の公式サイトには製造番号のページもあります。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/grand-piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            グランドピアノの買取を見る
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
          currentSlug="bechstein-piano-kaitori"
          relatedSlugs={["grand-piano-kaitori", "piano-kaitori", "grand-gallery-kaitori", "piano-kaitori-tokyo", "diapason-piano-kaitori", "piano-uru-chuui", "piano-omosa", "piano1-kaitori"]}
        />
      </article>
    </>
  );
}
