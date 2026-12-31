import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import ModelHubChips from "@/components/ModelHubChips";
import GuitarSpotPrices from "@/components/GuitarSpotPrices";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/guitar-kaitori/' },
  title: "【2026年最新】ギター買取おすすめ3社比較｜相場・高く売るコツ",
  description:
    "ギターの買取価格は、ギブソン レスポール・スタンダード50sが155,000〜190,000円、フェンダー アメプロIIストラトが79,000〜140,000円、マーティンD-28スタンダードが119,000〜215,000円（店の掲示額・2026年12月27日確認）。型番別の比較表とおすすめ3社を解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】ギター買取おすすめ3社比較｜相場・高く売るコツ",
    description: "ギター買取のおすすめ業者3社を比較します。エレキ・アコギの買取相場からブランド別相場、高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "ギター買取おすすめ", href: "/articles/guitar-kaitori/" },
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
              <Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のギターの買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">
          一括査定で最高値を調べる
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">
          出張買取を申し込む
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">
          近くの店舗を探す
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "ギターの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ギブソン レスポール・スタンダード 50s が155,000〜190,000円、フェンダー アメリカン・プロフェッショナルII ストラトキャスターが79,000〜140,000円、PRS カスタム24 が172,000〜306,000円、マーティン D-28 スタンダードが119,000〜215,000円、ヤマハ FG800 が7,000〜11,000円です。状態で金額が変わります。" } },
      { "@type": "Question", name: "壊れたギターでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、多くの買取業者は壊れたギターでも査定可能です。特にGibsonやFenderなどの有名ブランドは、修理可能な状態であれば値段がつくことがあります。ネック折れやボディ割れがあっても、まずは査定に出してみることをおすすめします。" } },
      { "@type": "Question", name: "ギターを高く売るコツはありますか？", acceptedAnswer: { "@type": "Answer", text: "ギターを高く売るには、(1)複数業者に査定依頼する、(2)純正ケース・保証書など付属品を揃える、(3)弦を張り替えボディをクリーニングする、(4)需要が高い時期（新学期前の2〜3月）に売る、(5)改造パーツを元に戻す、の5つがポイントです。" } },
      { "@type": "Question", name: "ギターの出張買取と宅配買取、どちらがおすすめ？", acceptedAnswer: { "@type": "Answer", text: "高額ギター（10万円以上が期待できるもの）は対面で交渉できる出張買取がおすすめです。一般的なギターは手軽な宅配買取でも問題ありません。複数本まとめて売る場合は出張買取が便利です。" } },
      { "@type": "Question", name: "ギター買取にかかる費用はありますか？", acceptedAnswer: { "@type": "Answer", text: "本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】ギター買取おすすめ3社比較｜相場・高く売るコツ",
    datePublished: "2026-04-18",
    dateModified: "2026-12-31",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】ギター買取おすすめ3社比較｜相場・高く売るコツを解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/guitar-kaitori/\"}]}" }} />
    </>
  );
}

export default function GuitarKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* Title */}
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-guitar.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-guitar-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ギター買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】ギター買取おすすめ3社比較｜相場・高く売るコツを解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            ギターを売りたいものの、どの買取業者を選べばよいかわからない方へ。本記事では、ギター買取の人気3サービスを比較し、エレキギター・アコースティックギターの買取相場、ブランド別の相場目安、そして少しでも高く売るためのコツを詳しく解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月31日</p>
        </header>

        {/* Table of Contents */}
        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#market-price" className="hover:underline">ギター買取相場（エレキ・アコギ別）</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#flow" className="hover:underline">ギター買取の流れ</a></li>
            <li><a href="#choose" className="hover:underline">業者選びの3つのポイント</a></li>
            <li><a href="#tips" className="hover:underline">ギターを高く売る5つのコツ</a></li>
            <li><a href="#brand-price" className="hover:underline">ブランド別買取相場</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          {/* Section 1: 買取相場 */}

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/guitar-amp-kaitori/" className="text-accent-dark underline">ギターアンプ買取相場ガイド</a></li>
            </ul>
          </div>

          <h2 id="market-price">ギター買取相場（エレキギター・アコースティックギター別）</h2>

          <p><strong>ギターの買取価格は、ギブソン レスポール・スタンダード 50s が155,000〜190,000円、フェンダー アメリカン・プロフェッショナルII ストラトキャスターが79,000〜140,000円、マーティン D-28 スタンダードが119,000〜215,000円</strong>です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認。状態の悪い側から良い側まで）。入門モデルのヤマハ FG800 は7,000〜11,000円で、同じギターでもモデルで大きく変わります。</p>

          <h3>エレキギターの買取相場</h3>

          <p>エレキギターは、ブランドとモデルによって買取価格に大きな差があります。特にGibsonとFenderの2大ブランドは中古市場でも人気が高く、状態が良ければ高額買取が期待できます。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン レスポール・スタンダード 50s（2019年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥190,000／¥175,000／¥155,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ギブソン SG スタンダード（2018年）</td><td className="px-3 py-2">¥73,000／¥59,000／¥41,000</td><td className="px-3 py-2">¥88,000／¥80,000／¥70,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン ES-335</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000（VEB）</td><td className="px-3 py-2">¥210,000／¥190,000／¥170,000（2020年〜）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">フェンダー アメリカン・プロフェッショナルII ストラトキャスター</td><td className="px-3 py-2">¥140,000／¥113,000／¥79,000</td><td className="px-3 py-2">¥130,000／¥118,000／¥105,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フェンダー アメリカン・プロフェッショナルII テレキャスター</td><td className="px-3 py-2">¥130,000／¥106,000／¥73,000</td><td className="px-3 py-2">¥130,000／¥118,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">フェンダー プレイヤーII ストラトキャスター（メキシコ製）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥58,000／¥53,000／¥47,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">PRS カスタム24</td><td className="px-3 py-2">¥306,000／¥248,000／¥172,000</td><td className="px-3 py-2">¥280,000／¥260,000／¥240,000（2020年〜）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">PRS SE カスタム24</td><td className="px-3 py-2">¥62,000／¥50,000／¥35,000</td><td className="px-3 py-2">¥50,000／¥45,000／¥40,000（2021年〜）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">エピフォン カジノ（中国製）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥40,000／¥36,000／¥31,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アイバニーズ RG370AHMZ</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥33,000／¥29,000／¥25,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ パシフィカ PAC112V／PAC112</td><td className="px-3 py-2">¥18,000／¥14,000／¥10,000（112V）</td><td className="px-3 py-2">¥6,000／¥5,000／¥4,000（112）</td></tr>
              </tbody>
            </table>
          </div>

          <p>上記はあくまで目安であり、実際の買取価格は楽器の状態やその時の市場需要によって変動します。<strong>正確な買取価格を知るには、複数の業者に査定を依頼することが重要です。</strong></p>

          <h3>アコースティックギターの買取相場</h3>

          <p>アコースティックギターは、トップ材の種類（単板か合板か）、ブランド、そして何よりも「鳴り」の良さが買取価格を左右します。MartinやGibsonのアコースティックギターは特に人気が高く、ヴィンテージ品は驚くほどの高額になることもあります。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">マーティン D-28 スタンダード</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥215,000／¥195,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">マーティン D-18 スタンダード</td><td className="px-3 py-2">¥235,000／¥191,000／¥132,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">マーティン D-45 スタンダード</td><td className="px-3 py-2">¥813,000／¥661,000／¥457,000</td><td className="px-3 py-2">¥700,000／¥620,000／¥540,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ギブソン J-45 スタンダード（2016年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥190,000／¥170,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン 50s J-45 オリジナル（エボニー）</td><td className="px-3 py-2">¥228,000／¥190,000／¥139,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ギブソン ハミングバード オリジナル（2019年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥260,000／¥235,000／¥210,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テイラー 314ce</td><td className="px-3 py-2">¥153,000／¥125,000／¥86,000</td><td className="px-3 py-2">¥130,000／¥120,000／¥110,000（V-Class 2018年〜）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ LL16 ARE</td><td className="px-3 py-2">¥56,000／¥45,000／¥31,000</td><td className="px-3 py-2">¥45,000／¥41,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ FG800</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥11,000／¥9,000／¥7,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は同じ型番の掲示を確認していないものです。</p>

          <p>アコースティックギターは保管環境も査定に影響します。直射日光や高温多湿を避け、適切な湿度（45〜55%）で保管されていたギターは、ネックの反りやボディの変形が少なく、高額査定につながります。</p>

          <CtaBox />

          {/* Section 2: 3社比較 */}
          <h2 id="comparison">ギター買取おすすめ3社を比較</h2>

          <p>ギターの買取業者は数多くありますが、ここでは特におすすめの3社を、買取方法・対応楽器・スピード・特徴の面から比較します。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">項目</th>
                  <th className="px-4 py-3 text-left font-medium">ヒカカク！</th>
                  <th className="px-4 py-3 text-left font-medium">ティファナ</th>
                  <th className="px-4 py-3 text-left font-medium">ウリエル</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定（複数業者）</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取中心</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">対応地域</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国主要都市</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">査定スピード</td><td className="px-4 py-3">最短即日（複数社）</td><td className="px-4 py-3">最短即日</td><td className="px-4 py-3">最短即日</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ギター対応</td><td className="px-4 py-3">エレキ/アコギ/ベース</td><td className="px-4 py-3">エレキ/アコギ/ベース</td><td className="px-4 py-3">エレキ/アコギ/ベース</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">運搬が面倒な人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定で最高値が見つかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！は、複数の買取業者に一括で査定依頼できるサービスです。ギター1本の情報を入力するだけで、複数の専門業者から査定額が届きます。業者間の競争が生まれるため、<strong>1社だけに査定を出すよりも高い買取価格になりやすい</strong>のが最大のメリットです。</p>

          <p>特に、Gibson・Fender・PRSなどの高額ギターを売る際は、店によって額が変わります。たとえば Fender American Ultra Stratocaster の掲示額（Aランク／美品）は、島村楽器が125,000円、イシバシ楽器が167,000円です（2026年12月28日確認）。まずはヒカカク！で相場を把握してから、他の方法を検討するのが賢い売り方です。</p>

          <h3>ティファナ ── 3つの方法から選べる総合買取</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>ティファナは、出張買取・店頭買取・宅配買取の3つの方法に対応した総合買取サービスです。楽器に限らず幅広いジャンルに対応しています。</p>

          <p>ギター買取では、状態が悪いものや古いモデルでも査定してくれるのがポイントです。「売れるかどうかわからない」というギターがある場合は、まずティファナに相談してみることをおすすめします。店舗が近くにあれば、その場で現金化できる店頭買取も便利です。</p>

          <h3>ウリエル ── 出張買取で自宅から一歩も出ずに売却</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルは出張買取を専門とするサービスで、自宅にいながらギターの査定から買取まで完結します。エレキギター1本はもちろん、アンプやエフェクターなど複数の機材をまとめて売りたい場合にも便利です。</p>

          <p>査定士が自宅に来てくれるため、<strong>大型のアコースティックギターや複数本のギターを梱包・発送する手間が省けます</strong>。買取が成立すればその場で現金支払いも可能です。「引っ越し前に機材を一気に処分したい」というケースにも最適です。</p>

          <CtaBox />

          {/* Section: 買取の流れ */}
          <h2 id="flow">ギター買取の流れ ── 申し込みから入金まで</h2>

          <p>初めてギターを売る方のために、買取の一般的な流れを解説します。どの業者でもおおむね以下のステップで進みます。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">Web・電話で申し込み</h3><p className="text-sm text-warm-gray">ヒカカク！なら一括査定フォームに楽器情報を入力するだけ。ティファナ・ウリエルは電話またはWebフォームから申し込めます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">仮査定（概算見積もり）</h3><p className="text-sm text-warm-gray">ブランド・モデル名・状態をもとに概算の買取額が提示されます。写真を送るとより正確な金額が出ます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定（実物確認）</h3><p className="text-sm text-warm-gray">出張買取なら自宅で、宅配買取なら楽器を発送して、店頭買取なら持ち込みで実物を査定。正式な買取額が決まります。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・現金受け取り</h3><p className="text-sm text-warm-gray">金額に納得したら買取成立。出張・店頭ならその場で現金、宅配なら1〜3営業日で銀行振込されます。</p></div>
            </div>
          </div>

          <p>どの業者も<strong>査定・見積もりは無料</strong>です。金額に納得できなければキャンセルも無料のため、まずは気軽に申し込んでください。</p>

          {/* Section: 業者選びのポイント */}
          <h2 id="choose">ギター買取業者選びの3つのポイント</h2>

          <p>数ある買取業者の中から最適な1社を見つけるために、チェックすべきポイントを3つご紹介します。</p>

          <h3>ポイント1: 楽器専門の査定士がいるか</h3>
          <p>総合リサイクルショップよりも、楽器専門の査定士がいる業者の方が適正価格で買い取ってくれる傾向があります。ギターのコンディション（ネックの反り、フレットの減り、トラスロッドの余裕）を正しく評価できる知識があるかどうかが重要です。</p>

          <h3>ポイント2: 複数の買取方法に対応しているか</h3>
          <p>出張・宅配・店頭など、複数の買取方法を用意している業者は柔軟性が高く便利です。エレキギター1本なら宅配でも良いですが、アンプやエフェクターもまとめて売るなら出張買取がおすすめです。</p>

          <h3>ポイント3: キャンセル料・送料が無料か</h3>
          <p>査定後にキャンセルした場合の返送料や、宅配買取の送料が無料かどうかをご確認ください。本記事で紹介している3社はすべて<strong>査定料・出張料・送料・キャンセル料が無料</strong>です。</p>

          <CtaBox />

          {/* Section 3: 高く売るコツ */}
          <h2 id="tips">ギターを高く売るための5つのコツ</h2>

          <p>同じギターでも、売り方次第で買取価格が大きく変わります。ここでは、ギターを少しでも高く売るための5つの実践的なコツをご紹介します。</p>

          <h3>コツ1: 複数の業者に査定を依頼する（相見積もり）</h3>

          <p>これが最も重要なポイントです。買取業者によって得意なブランドや在庫状況が異なるため、同じギターでも査定額が変わります。</p>

          <p>ヒカカク！を使えば、一度の入力で複数業者に査定依頼できるので、手間をかけずに最高値を見つけられます。最低でも3社以上の査定を比較することをおすすめします。</p>

          <h3>コツ2: 付属品をすべて揃える</h3>

          <p>ギターの買取価格は、付属品の有無で大きく変わります。以下の付属品は、あれば必ず一緒に査定に出してください。</p>

          <ul>
            <li><strong>純正ハードケース/ギグバッグ</strong>: 購入時に付いていたものを一緒に出す</li>
            <li><strong>保証書・購入証明書</strong>: 正規品の証明になり、信頼性が上がる</li>
            <li><strong>取扱説明書</strong>: なくても大きな減額にはなりませんが、あればベター</li>
            <li><strong>純正のトレモロアーム・レンチ類</strong>: 細かい付属品も忘れずに</li>
            <li><strong>元の弦（交換済みの場合）</strong>: ヴィンテージギターの場合は元の弦も価値あり</li>
          </ul>

          <h3>コツ3: クリーニングして見た目を整える</h3>

          <p>査定士も人間です。第一印象がきれいなギターは、それだけで好印象を持たれます。査定前に以下のクリーニングを行ってください。</p>

          <ul>
            <li><strong>ボディ</strong>: 専用のポリッシュで拭き上げる（ラッカー塗装のギターは対応製品を使用）</li>
            <li><strong>フレットボード</strong>: レモンオイルで保湿・クリーニング</li>
            <li><strong>弦</strong>: 錆びた弦は張り替える（新品の弦だと「大切にされている」印象に）</li>
            <li><strong>金属パーツ</strong>: ペグ、ブリッジ、ピックアップカバーなどを磨く</li>
            <li><strong>ケースの中</strong>: ケース内部のホコリやゴミも除去</li>
          </ul>

          <h3>コツ4: 売却のタイミングを見極める</h3>

          <p>ギターの需要は時期によって変動します。以下のタイミングは買取価格が上がりやすい傾向があります。</p>

          <ul>
            <li><strong>2〜3月（新学期前）</strong>: 新入生が楽器を始める時期で需要増</li>
            <li><strong>ボーナス時期（6〜7月、12月）</strong>: 中古ギターの購入者が増える</li>
            <li><strong>新モデル発売直前</strong>: 旧モデルの中古需要が一時的に上がることも</li>
          </ul>

          <p>逆に、年末年始やお盆は買取業者の繁忙期で対応が遅れることがあるため、避けた方が無難です。</p>

          <h3>コツ5: 改造パーツは純正に戻す</h3>

          <p>ピックアップやペグ、ブリッジなどを交換している場合、<strong>可能であれば純正パーツに戻してから査定に出す</strong>のがベストです。改造ギターは「個人の好み」が反映されているため、中古市場では敬遠されがちです。</p>

          <p>ただし、純正パーツを処分してしまった場合は、改造パーツのままでも問題ありません。その場合は、使用している改造パーツのブランド名や型番を伝えると、査定額に反映してもらえることがあります（高品質なパーツの場合）。店ごとの改造品の扱いの違いは<Link href="/articles/kaizou-guitar-kaitori/">改造ギターの買取</Link>にまとめています。</p>

          <CtaBox />

          {/* Section 4: ブランド別相場 */}
          <h2 id="brand-price">主要ブランド別 ギター買取相場ガイド</h2>

          <p>ここでは、特に人気の高い4つのギターブランドについて、モデルごとの買取相場をより詳しく解説します。</p>

          <h3>Gibson（ギブソン）の買取相場</h3>

          <p>Gibsonは1894年創業のアメリカのギターメーカーです（<a href="https://www.gibson.com/pages/gibson-leadership" target="_blank" rel="nofollow noopener" className="underline">Gibson公式サイト</a>・2026年12月31日確認）。同じGibsonでも、SG Standard（2018年）の41,000円からLes Paul Customの400,000円まで、モデルと状態で掲示額が大きく変わります。</p>

          <ul>
            <li><strong>Les Paul Standard 50s（2019年〜）</strong>: 155,000〜190,000円（イシバシ楽器）</li>
            <li><strong>Les Paul Custom（2019年〜）</strong>: 320,000〜400,000円（イシバシ楽器）</li>
            <li><strong>SG Standard（2018年）</strong>: 41,000〜88,000円</li>
            <li><strong>ES-335（VEB／2020年〜）</strong>: 119,000〜211,000円</li>
            <li><strong>Flying V・Explorer</strong>: 型番で差が大きいため、<a href="/articles/gibson-flying-v-kaitori/" className="text-accent-dark underline">フライングV</a>・<a href="/articles/gibson-explorer-kaitori/" className="text-accent-dark underline">エクスプローラー</a>の各ページへ</li>
            <li><strong>1950〜1960年代のヴィンテージ</strong>: 1本ごとの個別査定です</li>
          </ul>

          <p>Gibsonギターを売る際のポイントは、<strong>シリアルナンバーの確認</strong>です。製造年や工場の特定ができるため、査定額に直結します。</p>

          <h3>Fender（フェンダー）の買取相場</h3>

          <p>Fenderはストラトキャスターとテレキャスターで知られるアメリカの老舗ブランドです。特にUSA製（American Professionalシリーズなど）は安定した人気を誇ります。</p>

          <ul>
            <li><strong>American Professional II Stratocaster</strong>: 79,000〜140,000円</li>
            <li><strong>American Professional II Telecaster</strong>: 73,000〜130,000円</li>
            <li><strong>American Ultra Stratocaster</strong>: 136,000〜167,000円（イシバシ楽器）</li>
            <li><strong>Player II Stratocaster（メキシコ製）</strong>: 47,000〜58,000円（イシバシ楽器）</li>
            <li><strong>Custom Shop製品</strong>: 年代と仕様で分かれ、1960 ストラトキャスター（1990〜1998年）は218,000〜270,000円（イシバシ楽器）</li>
            <li><strong>日本製（Traditional II 60s ストラトキャスター・2020年）</strong>: 40,000〜50,000円（イシバシ楽器）</li>
          </ul>

          <p>Fenderギターは、USA製・メキシコ製・日本製でランクが明確に分かれるため、製造国を確認してから査定に出してください。ヘッドのロゴやシリアルナンバーで判別できます。</p>

          <h3>YAMAHA（ヤマハ）の買取相場</h3>

          <p>YAMAHAは日本を代表する楽器メーカーで、アコースティックギターからエレキギターまで幅広いラインナップがあります。エントリーモデルは買取価格が低めですが、上位モデルは安定した需要があります。</p>

          <ul>
            <li><strong>LL16 ARE</strong>: 31,000〜56,000円</li>
            <li><strong>LL26 ARE</strong>: 100,000〜130,000円（イシバシ楽器）</li>
            <li><strong>FG800・FG830</strong>: 7,000〜12,000円（イシバシ楽器）</li>
            <li><strong>APX1000（エレアコ）</strong>: 25,000〜32,000円（イシバシ楽器）</li>
            <li><strong>Pacifica PAC112V</strong>: 10,000〜18,000円（島村楽器）</li>
            <li><strong>SG1000（1976〜2010年）</strong>: 62,000〜82,000円（イシバシ楽器）</li>
            <li><strong>REVSTAR RSS20</strong>: 30,000〜40,000円（イシバシ楽器）</li>
          </ul>

          <p>YAMAHAギターは信頼性が高く、特にアコースティックギターのLシリーズは海外でも評価が高いため、状態が良ければ思った以上の金額がつくことがあります。</p>

          <h3>PRS（ポール・リード・スミス）の買取相場</h3>

          <p>PRSは美しいルックスと高い演奏性で人気のアメリカンブランドです。特にCore（USAメイド）ラインは高額買取が期待できます。</p>

          <ul>
            <li><strong>Custom 24（Core）</strong>: 172,000〜306,000円</li>
            <li><strong>Custom 22 Bird（2013年〜）</strong>: 185,000〜230,000円（イシバシ楽器）</li>
            <li><strong>McCarty 594</strong>: 176,000〜313,000円</li>
            <li><strong>Silver Sky（2018年〜）</strong>: 160,000〜200,000円（イシバシ楽器）</li>
            <li><strong>SE Custom 24</strong>: 35,000〜62,000円</li>
            <li><strong>S2 Custom 24（2020年〜）</strong>: 120,000〜140,000円（イシバシ楽器）</li>
            <li><strong>Private Stock</strong>: 1本ごとに仕様が違い、個別査定が基本です</li>
          </ul>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は同じ型番の掲示を確認していないものです。店名のない行は、2社の掲示額を合わせた幅です。</p>

          <p>PRSギターはトップ材の杢目（フレイムメイプルやキルテッドメイプル）の美しさも査定に影響します。10トップなどの美しい杢目は、通常モデルより高く評価されます。</p>

          <CtaBox />

          {/* Section 5: FAQ */}
          <h2>都市別のギター買取ガイド</h2>
          <p>お住まいの都市でのギターの売り方（出張・店頭・宅配）とおすすめ3社は、都市別の専用ガイドで解説しています。主要モデルの週次相場表つきです。</p>
          <div className="flex flex-wrap gap-2 my-4">
            <Link href="/articles/guitar-kaitori-nagoya/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">名古屋</Link>
            <Link href="/articles/guitar-kaitori-fukuoka/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">福岡</Link>
            <Link href="/articles/guitar-kaitori-kobe/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">神戸</Link>
            <Link href="/articles/guitar-kaitori-kyoto/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">京都</Link>
            <Link href="/articles/guitar-kaitori-sendai/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">仙台</Link>
            <Link href="/articles/guitar-kaitori-chiba/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">千葉</Link>
            <Link href="/articles/guitar-kaitori-osaka/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">大阪</Link>
            <Link href="/articles/guitar-kaitori-hiroshima/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">広島</Link>
            <Link href="/articles/guitar-kaitori-tokyo/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">東京</Link>
            <Link href="/articles/guitar-kaitori-yokohama/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">横浜</Link>
            <Link href="/articles/guitar-kaitori-sapporo/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">札幌</Link>
            <Link href="/articles/guitar-kaitori-aichi/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">愛知</Link>
          </div>

        <GuitarSpotPrices />
        <ModelHubChips heading={"エレキギターの人気モデル別 買取相場ページ"} intro={"モデルが決まっている方は、各モデルの買取相場・高く売るコツをまとめた専用ページもご覧ください。"} items={[{ slug: "fender-stratocaster-kaitori", label: "Fender ストラトキャスター" }, { slug: "fender-telecaster-kaitori", label: "Fender テレキャスター" }, { slug: "gibson-lespaul-standard-kaitori", label: "Gibson レスポール スタンダード" }, { slug: "gibson-lespaul-custom-kaitori", label: "Gibson レスポール カスタム" }, { slug: "gibson-sg-kaitori", label: "Gibson SG" }, { slug: "gibson-es335-kaitori", label: "Gibson ES-335" }, { slug: "ibanez-rg-kaitori", label: "Ibanez RG" }, { slug: "jackson-kaitori", label: "Jackson" }]} />
          <h2 id="faq">ギター買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ギターの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ギブソン レスポール・スタンダード 50s が155,000〜190,000円、フェンダー アメリカン・プロフェッショナルII ストラトキャスターが79,000〜140,000円、PRS カスタム24 が172,000〜306,000円、マーティン D-28 スタンダードが119,000〜215,000円、ヤマハ FG800 が7,000〜11,000円です。状態で金額が変わります。正確な買取価格は複数業者に査定依頼して比較してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れたギターでも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、多くの買取業者は壊れたギターでも査定可能です。特にGibsonやFenderなどの有名ブランドは、修理可能な状態であれば値段がつくことがあります。ネック折れやボディ割れがあっても、パーツ取りとしての価値がある場合もあるため、まずは査定に出してみることをおすすめします。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ギターを高く売るコツはありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                ギターを高く売るには、(1)複数業者に査定依頼する（ヒカカク！で一括査定がおすすめ）、(2)純正ケース・保証書など付属品を揃える、(3)弦を張り替えボディをクリーニングする、(4)需要が高い時期（新学期前の2〜3月）に売る、(5)改造パーツを元に戻す、の5つがポイントです。特に相見積もりは、店によって額が変わるため必ず取ってください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ギターの出張買取と宅配買取、どちらがおすすめ？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                高額ギター（10万円以上が期待できるもの）は、対面で交渉できる出張買取がおすすめです。査定士と直接話しながら、付属品やギターの状態をアピールできます。一般的なギターは手軽な宅配買取でも問題ありません。複数本まとめて売る場合や、大型のアコースティックギターの場合は出張買取（ウリエル）が便利です。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ギター買取にかかる費用はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。無料で利用できます。
              </div>
            </details>
          </div>

          {/* まとめ */}
          <h2>まとめ：ギター買取は相見積もりが基本</h2>

          <p>ギターの買取価格は、同じモデルでも業者によって変わります。大切なギターを適正価格で売却するためには、<strong>必ず複数の業者に査定を依頼し、比較検討すること</strong>が最も重要です。</p>

          <p>今回紹介した3社の使い分けをまとめると以下のようになります。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで店頭/宅配買取</li>
            <li><strong>自宅で完結したい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>まずはヒカカク！で相場を把握し、その後で最適な売却方法を選ぶのが、後悔しないギター売却のコツです。査定は無料のため、ご利用ください。</p>

          <CtaBox />
        </div>

        {/* Related Articles */}
        <RelatedArticles
          currentSlug="guitar-kaitori"
          relatedSlugs={["ikebe-gakki-kaitori", "yamano-gakki-kaitori", "bass-kaitori", "guitar-amp-kaitori", "effector-kaitori", "yamaha-kaitori", "fender-kaitori", "gibson-kaitori", "martin-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "guitar-sutekata", "kaizou-guitar-kaitori"]}
        />
      </article>
    </>
  );
}
