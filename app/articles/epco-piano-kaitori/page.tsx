import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-06 深夜04時の回）「エプコ ピアノ 買取」。競合 sellpiano-highprc.net の queue から（競合の文章・構成は見ていない）。
// 公式の会社情報・条件ガイドの型。口コミ・評価（公式の総合評価・お客様の声）は載せない。
// ⚠️ 事実はすべて公式（2026-12-06 取得）：
//   会社概要 https://epco-inc.co.jp/company/（設立 2018年3月6日・古物商 第431310037151号・産廃収集運搬 埼玉/東京/千葉・拠点）
//   事業内容 https://epco-inc.co.jp/business/（ピアノ・電子ピアノの買取/無料処分・輸出）
//   ピアノ買取 https://epco-inc.co.jp/pianokaitori/（対象エリア・減額なし・その場で現金・実績16件）／電子ピアノ買取 https://epco-inc.co.jp/piano-kaitori/（実績）
//   ⚠️ ピアノ買取ページの対象エリアは本文で「北海道・香川・徳島・愛媛・高知・沖縄を除く」、地図で四国を表示＝食い違うため本文の記載に合わせた
//   「他社買取相場」はエプコ自身の記載。当サイトは検証していないため数値の比較には使わない
const ASOF = "2026年12月6日";
const FAQ = [
  {
    q: "エプコはどこの会社ですか？",
    a: "EPCO株式会社（埼玉県八潮市・2018年3月6日設立・代表者 中村 良太）です。古物商許可 第431310037151号のほか、埼玉県・東京都・千葉県の産業廃棄物収集運搬業許可を公式サイトに掲載しています。"
  },
  {
    q: "エプコのピアノ買取はどの地域で利用できますか？",
    a: "公式サイトの本文では、北海道・香川県・徳島県・愛媛県・高知県・沖縄県を除く地域です。同じページの地図に四国が表示されているため、四国の方は申込み時に確認してください。"
  },
  {
    q: "引取日に減額されることはありますか？",
    a: "公式サイトのよくある質問では、引取前にやり取りをするため、引取時に状態不良などで査定価格を下げることはないと回答しています。"
  },
  {
    q: "値段が付かないピアノも引き取ってもらえますか？",
    a: "公式の事業内容では、買取が難しい場合も引取運送料0円で引き取ると案内しています。クレーン作業などの特殊作業は別扱いです。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/epco-piano-kaitori/" },
  title: "エプコ（EPCO）のピアノ買取とは？運営会社・対象エリア・公開実績16件を公式情報で確認【2026年12月】",
  description: "埼玉県八潮市のEPCO株式会社のピアノ買取を公式サイトで確認。古物商許可・対象エリア（北海道・四国・沖縄を除く）・査定後の減額なし・その場で現金払いと、公開されている実績16件を整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "エプコ（EPCO）のピアノ買取とは？運営会社・対象エリア・実績【2026年12月】",
    description: "会社概要・買取条件・公開実績を公式情報で確認。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "エプコのピアノ買取", href: "/articles/epco-piano-kaitori/" },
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
        headline: "エプコ（EPCO）のピアノ買取とは？運営会社・対象エリア・公開実績",
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/epco-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "エプコのピアノ買取", item: "https://gakkikaitori-biyori.com/articles/epco-piano-kaitori/" },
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
          エプコ（EPCO）のピアノ買取とは？運営会社・対象エリア・公開実績
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">EPCO株式会社（エプコ）は、埼玉県八潮市に本社を置く中古ピアノ・中古電子ピアノのリユース会社です（<a href="https://epco-inc.co.jp/company/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 会社概要</a>）。社名は ECO・PIANO・CONNECT を合わせた造語で、代表者は中古ピアノの輸出事業に15年携わってきたと紹介しています。</p>
          <p className="text-sm leading-relaxed mb-0">ピアノ買取の対象は北海道・四国4県・沖縄を除く地域で、<strong>最初に伝えた査定額から減額しない</strong>、<strong>引取時にその場で現金払い</strong>と案内しています。公開されているアップライトピアノの実績16件は22,000〜165,000円です。</p>
        </div>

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
                <td className="px-3 py-3 align-top whitespace-nowrap">社名</td>
                <td className="px-3 py-3 leading-relaxed">EPCO株式会社（エプコ株式会社）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">設立</td>
                <td className="px-3 py-3 leading-relaxed">2018年3月6日</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">代表者</td>
                <td className="px-3 py-3 leading-relaxed">中村 良太</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">事業内容</td>
                <td className="px-3 py-3 leading-relaxed">中古ピアノ事業・中古電子ピアノ事業・中古マッサージチェア事業・家財整理事業</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">許可等</td>
                <td className="px-3 py-3 leading-relaxed">古物商許可 第431310037151号、管理医療機器販売業、産業廃棄物収集運搬業許可（埼玉県・東京都・千葉県）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">拠点</td>
                <td className="px-3 py-3 leading-relaxed">本社・ショールーム（埼玉県八潮市）、八潮営業所（修理工房）、八潮第2・深谷・大阪（摂津市）・名古屋（港区）・福岡（東区）の各営業所</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">主要取引国</td>
                <td className="px-3 py-3 leading-relaxed">ベトナム・中国・韓国・フィリピン・ケニア・スリランカ・イギリス・オーストラリア</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">出典：<a href="https://epco-inc.co.jp/company/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">EPCO株式会社 会社概要</a>（{ASOF}取得）。</p>

        <h2 id="terms" className="text-xl font-bold mt-12 mb-4">ピアノ買取の条件</h2>
        <p className="text-sm leading-relaxed mb-4"><a href="https://epco-inc.co.jp/pianokaitori/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のピアノ買取ページ</a>では、申込みから2〜3日後の引き取りも可能とし、流れを「申込み→引取日時の打ち合わせ→専門スタッフが引き取り→その場で現金払い」と案内しています。よくある質問では、引取時に傷などを理由に買取価格を下げることは「いっさいございません」と回答し、40年・50年前のピアノにも買取実績があるとしています。</p>
        <p className="text-sm leading-relaxed mb-4">対象エリアの本文は、東北・関東・中部・近畿・中国・九州の各県を挙げ、「北海道、香川県、徳島県、愛媛県、高知県、沖縄県は除きます」と記載しています。同じページの地図には四国も表示されているため、四国にお住まいの場合は申込み前に対象かどうかを確かめてください。特殊作業・クレーン作業は別扱いで、特殊な大型ピアノ・キーボード型・スタンドタイプは対象外です。</p>
        <p className="text-sm leading-relaxed mb-10"><a href="https://epco-inc.co.jp/business/" target="_blank" rel="noopener noreferrer" className="text-accent underline">事業内容</a>によると、買い取ったピアノは再生工場で整備し、海外に輸出して現地の業者に販売を委託しています。買取が難しいピアノも引取運送料0円で引き取るとしており、値段が付かない場合の処分先にもなります。</p>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">公開されている買取実績（アップライトピアノ16件）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">機種</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">件数</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">買取価格</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ UX・MC10A・W102BW・YM5S</td>
                <td className="px-3 py-3 leading-relaxed">5件</td>
                <td className="px-3 py-3 leading-relaxed">102,000〜165,000円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ヤマハ U3H・U1H・U1M・U3E</td>
                <td className="px-3 py-3 leading-relaxed">6件</td>
                <td className="px-3 py-3 leading-relaxed">38,000〜103,000円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">カワイ KL705・KS2F・NS15・BL51</td>
                <td className="px-3 py-3 leading-relaxed">4件</td>
                <td className="px-3 py-3 leading-relaxed">22,000〜85,000円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">ディアパソン 170G</td>
                <td className="px-3 py-3 leading-relaxed">1件</td>
                <td className="px-3 py-3 leading-relaxed">62,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href="https://epco-inc.co.jp/pianokaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">EPCO ピアノ買取</a>（{ASOF}取得）の実績16件（引取日 2023年1月〜2026年2月）を、当サイトが機種ごとにまとめたものです。各実績に添えられた「他社買取相場」はエプコの記載で、当サイトは確認していないため掲載していません。</p>
        <p className="text-sm leading-relaxed mb-4">16件のうち15件は2023年の実績で、2026年の実績は1件（ヤマハ U3H・89,000円）だけです。同じ U3H でも2023年の実績は85,000円と100,000円で、時期による差はあまり見られません。件数が少ないため、当サイトは中央値を出していません。</p>
        <p className="text-sm leading-relaxed mb-10">電子ピアノの買取ページにも実績が載っており、2026年9〜11月の8件は3,000〜65,000円です（<a href="https://epco-inc.co.jp/piano-kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">EPCO 電子ピアノ買取</a>）。電子ピアノの売り方は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取</Link>にまとめています。</p>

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
          currentSlug="epco-piano-kaitori"
          relatedSlugs={["piano-kaitori", "piano-shobun", "denshi-piano-kaitori", "piano-no-kaitoriyasan", "piano-plaza-kaitori", "diapason-piano-kaitori", "piano-uru-chuui"]}
        />
      </article>
    </>
  );
}
