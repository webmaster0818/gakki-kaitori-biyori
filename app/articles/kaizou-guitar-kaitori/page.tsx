import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-07 深夜02時の回）「改造ギター 買取」。競合 treasure-market.net の queue から（競合の文章・構成は見ていない）。
// 売り方ガイドの型（guitar-pickup-kaitori・gakki-line-satei と同じ howto）。
// ⚠️ 事実の出典（2026-12-07 取得）：
//   楽器の買取屋さん よくある質問 https://gakkikaitori.co.jp/faq/（カスタマイズされた楽器も高価買取が可能・大手リサイクルショップでは純正以外のパーツや改造品は査定が下がる傾向）
//   クロサワ楽器店 KAIKURO 買取規約 https://www.kurosawagakki.com/kaikuro/kiyaku.html（宅配買取：改造やそれに準じる行為を行った品で価格がつかない場合は買取不可・着払い返却）
//   ピックアップ単体の落札中央値は当サイト guitar-pickup-kaitori（2026-12-06 集計・ヤフオク296件）。
//   GSC：「改造ギター 買取 おすすめ」が guitar-kaitori に3回表示（51位）＝guitar-kaitori のコツ5 からこの記事へリンクを足して書き分け。
const ASOF = "2026年12月7日";
const FAQ = [
  {
    q: "改造したギターは買い取ってもらえますか？",
    a: "買い取ってもらえる場合はありますが、扱いは店によって分かれます。楽器の買取屋さんはカスタマイズされた楽器も査定すると公式に書いています。一方、クロサワ楽器店の宅配買取の規約には、改造やそれに準じる行為を行った品で価格がつかない場合は買取できないことがあると書かれています。"
  },
  {
    q: "純正パーツに戻してから売るべきですか？",
    a: "純正パーツが手元にあるなら、戻すか、同梱して査定に出すのが基本です。戻す作業に自信がない場合は無理に戻さず、純正パーツを付けたまま査定に出し、交換した内容を伝えてください。"
  },
  {
    q: "外した純正ピックアップだけでも売れますか？",
    a: "売れる場合があります。当サイトがヤフオクのピックアップ単体の落札296件を集計したところ、中央値は10,000円、ギブソンは17,500円でした。落札価格は買取価格とは性質が異なるため、目安として見てください。"
  },
  {
    q: "宅配買取で改造ギターを送っても大丈夫ですか？",
    a: "送る前に、改造の内容を申込み時に伝えておくと安心です。クロサワ楽器店の規約では、価格がつかず買取不成立になった品は着払いで返却されます。往復の手間を減らすため、先にLINE査定や写真査定で可否を聞く方法もあります。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/kaizou-guitar-kaitori/" },
  title: "改造ギターは買取できる？店ごとの扱いの違いと純正パーツの残し方【2026年12月】",
  description: "改造したギターの買取の扱いを、楽器の買取屋さんのFAQとクロサワ楽器店の買取規約で比較。純正パーツを戻すか同梱するか、外したピックアップの落札相場（当サイト集計）、査定で伝える内容を整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "改造ギターは買取できる？店ごとの扱いの違い【2026年12月】",
    description: "カスタム品を評価する店と、宅配で価格がつかない場合がある店。純正パーツの扱いも。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "改造ギターの買取", href: "/articles/kaizou-guitar-kaitori/" },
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
        headline: "改造ギターは買取できる？店ごとの扱いの違いと純正パーツの残し方",
        datePublished: "2026-12-07",
        dateModified: "2026-12-07",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/kaizou-guitar-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "改造ギターの買取", item: "https://gakkikaitori-biyori.com/articles/kaizou-guitar-kaitori/" },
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
          改造ギターは買取できる？店ごとの扱いの違いと純正パーツの残し方
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各店の公式ページ・買取規約を確認して記載しています。買取価格を保証するものではありません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ピックアップ・ペグ・ブリッジなどを交換したギターも、買い取ってもらえる場合はあります。ただし、<strong>改造品の扱いは店によって分かれます</strong>。カスタマイズされた楽器も評価すると明記する店がある一方で、宅配買取の規約で「改造品で価格がつかない場合は買取できない」と定めている店もあります。</p>
          <p className="text-sm leading-relaxed mb-0">売る前にできることは、純正パーツを探して戻すか同梱すること、交換した内容をメモして伝えること、宅配に出す前に写真やLINEで可否を聞くことの3つです。</p>
        </div>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">改造品の扱い：公式に書かれていること</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">店</th>
                <th className="text-left px-3 py-3 font-medium">改造品についての記載</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">出典</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">楽器の買取屋さん</td>
                <td className="px-3 py-3 leading-relaxed">特定のメーカーとのしがらみがないため、マイナーなメーカーやカスタマイズされた楽器でも高価買取が可能としています。あわせて、大手のリサイクルショップでは純正以外のパーツを使った楽器や改造品は査定が下がる傾向がある、と説明しています。自社にリペアチームがあることも理由に挙げています。</td>
                <td className="px-3 py-3 align-top"><a href="https://gakkikaitori.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a></td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">クロサワ楽器店（KAIKURO）</td>
                <td className="px-3 py-3 leading-relaxed">宅配買取の規約で、査定品が故障している・動作チェックができない・改造やそれに準じる行為を行った品であるなどで価格がつかない場合は、買取できなくても異存がないことを申込みの条件にしています。不成立の品は代金着払いで返却されます。</td>
                <td className="px-3 py-3 align-top"><a href="https://www.kurosawagakki.com/kaikuro/kiyaku.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">買取規約</a></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各店の公式ページを確認し、当サイトが同じ項目にそろえたものです。クロサワ楽器店の規約は「価格がつかない場合」の取り扱いで、改造品をすべて断るという意味ではありません。</p>
        <p className="text-sm leading-relaxed mb-10">2店の記載を並べると、改造品は「評価してくれる店を選ぶ」ことが大切だとわかります。リペア体制を持つ専門店はパーツ交換を前提に査定しやすく、規約で改造品の不成立を想定している店では、送る前に可否を聞いておくと往復の手間を減らせます。島村楽器・イシバシ楽器の買取ページには、改造品の扱いについての記載は見当たりませんでした。</p>

        <h2 id="parts" className="text-xl font-bold mt-12 mb-4">純正パーツは戻すか、同梱する</h2>
        <p className="text-sm leading-relaxed mb-4">上の説明のとおり、店によっては純正以外のパーツで査定が下がります。どの店に出しても不利にならないよう、外した純正パーツが残っているなら、次のどちらかにします。</p>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li><strong>戻す</strong>：ペグ・ノブ・ピックガードのように、ネジだけで戻せるものは戻しておく</li>
          <li><strong>同梱する</strong>：ピックアップの配線やナットの交換など、はんだ付けや調整が要るものは無理に戻さず、純正パーツを袋に入れて一緒に出す</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">戻す作業で新しい傷やトラブルを作ると、かえって査定が下がることがあります。作業に慣れていない場合は、改造したまま出して「純正パーツあり」と伝えるほうが安全です。ギター全体の査定の考え方は<Link href="/articles/guitar-kaitori/" className="text-accent underline">ギター買取の基本</Link>の「高く売るコツ」もご覧ください。</p>

        <h2 id="pickup" className="text-xl font-bold mt-12 mb-4">外したピックアップの相場（当サイト集計）</h2>
        <p className="text-sm leading-relaxed mb-4">ピックアップを交換した場合は、外した純正ピックアップをどうするかが問題になります。当サイトがヤフオクのピックアップ単体の落札を集計した結果（2026年12月6日取得・主要5ブランド296件）は次のとおりです。</p>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>全体の中央値：10,000円（296件中136件が1万円未満）</li>
          <li>ギブソン：中央値17,500円（49件）。製造年代がわかる表記のある9件は中央値50,000円</li>
          <li>EMG 10,500円・ディマジオ 10,000円・セイモアダンカン 9,500円・フェンダー 8,000円</li>
          <li>フロント・リアなど2個以上のセット：中央値18,800円（61件）</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">純正ピックアップ、とくに年代もののギブソンは単体でも値段がつくため、捨てずに残しておく価値があります。交換後の社外ピックアップも、ブランド名と型番を伝えれば査定の材料になります。集計の詳しい条件は<Link href="/articles/guitar-pickup-kaitori/" className="text-accent underline">ギターピックアップの買取相場</Link>にまとめています。落札価格は個人間の取引の価格で、買取価格とは性質が異なります。</p>

        <h2 id="tell" className="text-xl font-bold mt-12 mb-4">査定に出すときに伝えること</h2>
        <ol className="list-decimal pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>交換したパーツの場所と、交換後のブランド・型番（例：リアピックアップをセイモアダンカン製に交換）</li>
          <li>純正パーツが残っているか、同梱するか</li>
          <li>配線の変更・ザグリ（ボディの削り）・リフィニッシュ（塗り直し）など、元に戻せない加工の有無</li>
          <li>交換した時期と、作業を店に頼んだか自分でしたか</li>
        </ol>
        <p className="text-sm leading-relaxed mb-10">ザグリやリフィニッシュのような加工は、純正パーツを付け直しても元の状態には戻らないため、申込みの段階で必ず伝えてください。まず写真で見てもらう場合は、<Link href="/articles/gakki-line-satei/" className="text-accent underline">楽器のLINE査定</Link>で、交換部分のアップと純正パーツの写真を一緒に送ると伝わりやすくなります。</p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/guitar-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ギターの買取業者を比べる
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
          currentSlug="kaizou-guitar-kaitori"
          relatedSlugs={["guitar-kaitori", "guitar-pickup-kaitori", "gakki-line-satei", "satei-yomikata", "effector-kaitori", "gakki-takuhai-kaitori"]}
        />
      </article>
    </>
  );
}
