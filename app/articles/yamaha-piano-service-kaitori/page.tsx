import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-06 深夜04時の回）「ヤマハピアノサービス 買取」。競合 sellpiano-highprc.net の queue から（競合の文章・構成は見ていない）。
// 公式の会社情報・条件ガイドの型。公式の「お客様の声」は転載しない。
// ⚠️ 事実はすべて公式（2026-12-06 取得）：
//   ピアノ買取 https://www.yamahapianoservice.co.jp/kaitori/（査定金額100%保証・有効期限1か月・運搬費込み・買受契約書・ヤマハ製のみ・電子ピアノ不可・振込 1週間〜10日・北海道/沖縄/一部離島は運送費割高・下見は有料）
//   買取可能ピアノ一覧 https://www.yamahapianoservice.co.jp/kaitori/piano/・U シリーズ https://www.yamahapianoservice.co.jp/kaitori/piano/upright-piano-u.html（U1 製番6〜10万から U3A 400万台まで。U シリーズの行数は当サイトが数えた）
//   比較の相手：ピアノワン https://piano1.jp/item/old/（U1H 2026-12-31 に取り直し 8件 2,000〜10,000円）・ピアノ買取911 https://piano911.jp/usp/
const ASOF = "2026年12月6日";
const FAQ = [
  {
    q: "ヤマハピアノサービスはカワイのピアノも買い取りますか？",
    a: "買い取りません。公式サイトは、引き取れるのはヤマハ製ピアノのみで、他社製のピアノは引き受けられないと記載しています。"
  },
  {
    q: "電子ピアノやエレクトーンは売れますか？",
    a: "売れません。公式サイトは、電子ピアノの引き取りは行っていないと明記し、電子ピアノ・キーボード・エレクトーン・オルガンを対象外にしています。"
  },
  {
    q: "代金はいつ振り込まれますか？",
    a: "記入・捺印した契約書の返送が済んでいることを前提に、引取り後1週間〜10日で振り込むと案内しています。"
  },
  {
    q: "査定額は後から下がりますか？",
    a: "公式サイトは、事実と異なる申告等を除き、査定金額の100%を保証するとしています。査定の有効期限は1か月で、過ぎると再査定になります。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/yamaha-piano-service-kaitori/" },
  title: "ヤマハピアノサービスの買取とは？査定額の保証・振込までの日数・買取できるピアノを公式情報で確認【2026年12月】",
  description: "ヤマハグループのヤマハピアノサービスのピアノ買取を公式サイトで確認。ヤマハ製のみ・査定額100%保証（有効期限1か月）・運搬費込みの総額表示・引取後1週間〜10日で振込。他社との条件の違いも整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ヤマハピアノサービスの買取とは？査定額の保証・振込までの日数【2026年12月】",
    description: "ヤマハ公式の買取条件と、他社との違いを公式情報で確認。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ヤマハピアノサービスの買取", href: "/articles/yamaha-piano-service-kaitori/" },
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
        headline: "ヤマハピアノサービスの買取とは？査定額の保証と買取できるピアノ",
        datePublished: "2026-12-06",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/yamaha-piano-service-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ヤマハピアノサービスの買取", item: "https://gakkikaitori-biyori.com/articles/yamaha-piano-service-kaitori/" },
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
          ヤマハピアノサービスの買取とは？査定額の保証と買取できるピアノ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ヤマハピアノサービス株式会社は、ピアノの買取・調律・修理と、買い取ったピアノを再生した「ヤマハリニューアルピアノ」の販売を行うヤマハグループの会社です（<a href="https://www.yamahapianoservice.co.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式サイト</a>）。</p>
          <p className="text-sm leading-relaxed mb-0">ピアノ買取の対象は<strong>ヤマハ製のアップライトピアノ・グランドピアノだけ</strong>で、電子ピアノは引き取りません。査定額には一般的な運搬費用が含まれ、事前に買受契約書を交わし、引取後1週間〜10日で代金を振り込みます。引取時の現金払いはありません。</p>
        </div>

        <h2 id="terms" className="text-xl font-bold mt-12 mb-4">ピアノ買取の条件（公式サイトの記載）</h2>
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
                <td className="px-3 py-3 align-top whitespace-nowrap">対象</td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ製のアップライトピアノ・グランドピアノのみ（他社製は不可）。30年以上前のピアノも相談可</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">対象外</td>
                <td className="px-3 py-3 leading-relaxed">電子ピアノ、キーボード、エレクトーン、オルガン</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">査定額の保証</td>
                <td className="px-3 py-3 leading-relaxed">事実と異なる申告等を除き、査定金額の100%を保証。査定の有効期限は1か月（過ぎると再査定）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">費用</td>
                <td className="px-3 py-3 leading-relaxed">査定額に一般的な運搬費用を含む総額表示。品番によってはマイナス査定（引取費用が必要）の場合あり</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">契約</td>
                <td className="px-3 py-3 leading-relaxed">事前に買受契約書を交わし、契約書の金額で買い取る</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">支払い</td>
                <td className="px-3 py-3 leading-relaxed">契約書の返送後、引取りから1週間〜10日で銀行振込</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">地域</td>
                <td className="px-3 py-3 leading-relaxed">全国。北海道・沖縄・一部離島も買取可能だが運送費用が割高。一部地域は買取できない場合あり</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">下見</td>
                <td className="px-3 py-3 leading-relaxed">搬出に不安がある場合、有料で運送会社が下見</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href="https://www.yamahapianoservice.co.jp/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ヤマハピアノサービス ピアノを売りたい（ピアノ買取）</a>（{ASOF}取得）。受付は電話（平日10:00〜17:00）と査定フォームです。</p>
        <p className="text-sm leading-relaxed mb-10">引取りの当日は運送会社がピアノ本体を運び出すだけで、ピアノの上の物や搬出の妨げになる家具は、事前に自分で移動しておく必要があります。振込は、指定倉庫で品番・製造番号を確かめてから手続きすると案内しています。</p>

        <h2 id="models" className="text-xl font-bold mt-12 mb-4">買取できるピアノの一覧と、古い U シリーズの扱い</h2>
        <p className="text-sm leading-relaxed mb-4"><a href="https://www.yamahapianoservice.co.jp/kaitori/piano/" target="_blank" rel="noopener noreferrer" className="text-accent underline">買取可能ピアノ一覧</a>は、アップライトの U・W・Y・b-T、グランドの C・G・No./A-Z の7区分で品番と製造番号の範囲を掲載しています。<a href="https://www.yamahapianoservice.co.jp/kaitori/piano/upright-piano-u.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">U シリーズのページ</a>には、製造番号6万〜10万番台の U1・U2A・U3 から、400万番台の U1A・U2A・U3A まで載っています。</p>
        <p className="text-sm leading-relaxed mb-4">ただし各表には「諸条件によっては買取りが難しくお引取り費用を頂戴する場合がございます」と添えられており、一覧に載っていることは値段が付くことを意味しません。</p>
        <p className="text-sm leading-relaxed mb-10">参考として、価格を公開している<Link href="/articles/piano1-kaitori/" className="text-accent underline">ピアノワン</Link>の買取実績では、ヤマハ U1H（1972〜1979年製）の8件が2,000〜10,000円でした（2026年12月31日に確認）。古い U1H は、業者によっては値段がほとんど付かない機種です。製造番号の確かめ方は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハの製造番号</Link>にまとめています。</p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">対象メーカー</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">支払い</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">査定額の扱い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.yamahapianoservice.co.jp/kaitori/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ヤマハピアノサービス</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ製のみ</td>
                <td className="px-3 py-3 leading-relaxed">引取後1週間〜10日で振込</td>
                <td className="px-3 py-3 leading-relaxed">査定額100%保証（有効期限1か月）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano911.jp/usp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノ買取911</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ・カワイのみ</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金</td>
                <td className="px-3 py-3 leading-relaxed">電話査定の額を保証</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano1.jp/flow/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">国産・輸入とも</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金（50万円以上は振込の場合あり）</td>
                <td className="px-3 py-3 leading-relaxed">当日の減額時は無料キャンセル可</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各社の公式サイトを確認し、当サイトが同じ項目にそろえたものです。</p>
        <p className="text-sm leading-relaxed mb-10">ヤマハピアノサービスは、契約書を交わしてから引き取る点と、代金が振込である点がほかの2社と違います。その場で現金を受け取りたい場合は向きません。一方、査定額の有効期限が1か月と明記されているため、ほかの業者の見積りと比べる時間を取れます。比べ方は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>を参考にしてください。</p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/yamaha-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ヤマハの楽器の買取を見る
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
          currentSlug="yamaha-piano-service-kaitori"
          relatedSlugs={["yamaha-kaitori", "yamaha-piano-seizou-bangou", "piano-kaitori", "piano911-kaitori", "piano1-kaitori", "piano-shitadori", "piano-uru-chuui"]}
        />
      </article>
    </>
  );
}
