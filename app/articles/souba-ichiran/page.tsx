import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/souba-ichiran/' },
  title: "【2026年最新】楽器買取相場一覧｜ギター・ピアノ・管楽器・ドラムの相場まとめ",
  description:
    "楽器の買取相場を種類別の表で一覧にしました。フェンダー アメプロIIストラトは79,000〜140,000円、ヤマハYAS-62は96,000〜155,000円、ヤマハC3（1994〜1999年）は55万〜65万円（店の掲示額・2026年12月27日確認）。ギター・ピアノ・管楽器・ドラム・シンセの型番別の目安がわかります。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】楽器買取相場一覧｜全カテゴリの相場まとめ",
    description: "楽器の買取相場を全カテゴリ別に一覧で解説します。ギターからドラムまで、代表的なブランド・モデルの買取価格レンジを完全掲載しています。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "楽器買取相場一覧", href: "/articles/souba-ichiran/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">お持ちの楽器の買取価格を確認する</p>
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
      { "@type": "Question", name: "楽器の買取相場はどのように決まりますか？", acceptedAnswer: { "@type": "Answer", text: "楽器の買取相場は主に(1)ブランド・モデル、(2)楽器の状態、(3)付属品の有無、(4)市場の需要、(5)年式・希少性の5つの要因で決まります。同じモデルでも状態や付属品によって数万円の差が出ることがあります。" } },
      { "@type": "Question", name: "楽器を最も高く売る方法は何ですか？", acceptedAnswer: { "@type": "Answer", text: "楽器を最も高く売るには、複数の買取業者に査定を依頼して比較する「相見積もり」が最も効果的です。ヒカカク！のような一括査定サービスを利用すれば、一度の入力で複数業者の査定額を比較できます。" } },
      { "@type": "Question", name: "壊れた楽器や古い楽器でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、多くの買取業者は壊れた楽器や古い楽器でも査定可能です。特に有名ブランドの楽器は、修理可能な状態であれば値段がつくことがあります。ヴィンテージ楽器は古いほど価値が上がることもあるため、諦めずに査定に出してください。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】楽器買取相場一覧｜全カテゴリの相場まとめ",
    datePublished: "2026-04-18",
    dateModified: "2026-12-27",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】楽器買取相場一覧｜全カテゴリの買取価格を完全網羅\", \"item\": \"https://gakkikaitori-biyori.com/articles/souba-ichiran/\"}]}" }} />
    </>
  );
}

export default function SoubaIchiranPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-souba-ichiran.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-souba-ichiran-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">相場一覧</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】楽器買取相場一覧｜全カテゴリの買取価格を完全網羅
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            楽器を売りたいものの、自分の楽器がいくらで売れるのかわからない方へ。本記事では、ギター・ベース・ピアノ・電子ピアノ・管楽器（サックス・トランペット等）・弦楽器（バイオリン・チェロ等）・ドラム・キーボード/シンセサイザーの全カテゴリについて、代表的なブランド・モデルの買取価格レンジを一覧でまとめました。相場を左右する5つの要因も解説しているので、売却前の参考にしてください。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">楽器の買取相場 早見表（2026年12月27日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3"><strong>楽器の買取価格は、種類とモデルで数千円から100万円以上まで開きます。</strong>代表的な型番の掲示額をまとめました。お持ちの楽器に近い行から、下の詳しい表へ進んでください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">楽器</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">代表的なモデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額・公開額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="/articles/guitar-kaitori/" className="text-accent-dark underline">エレキギター</a></td><td className="px-3 py-2">フェンダー アメプロII ストラト</td><td className="px-3 py-2">79,000〜140,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="/articles/guitar-kaitori/" className="text-accent-dark underline">アコースティックギター</a></td><td className="px-3 py-2">マーティン D-28 スタンダード</td><td className="px-3 py-2">119,000〜215,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="/articles/bass-kaitori/" className="text-accent-dark underline">ベース</a></td><td className="px-3 py-2">ミュージックマン StingRay 4</td><td className="px-3 py-2">72,000〜140,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="/articles/piano-kaitori/" className="text-accent-dark underline">グランドピアノ</a></td><td className="px-3 py-2">ヤマハ C3（1994〜1999年）</td><td className="px-3 py-2">55万〜65万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="/articles/denshi-piano-kaitori/" className="text-accent-dark underline">電子ピアノ</a></td><td className="px-3 py-2">ローランド FP-30X</td><td className="px-3 py-2">20,000〜30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="/articles/saxophone-kaitori/" className="text-accent-dark underline">サックス</a></td><td className="px-3 py-2">ヤマハ YAS-62（2002〜2013年）</td><td className="px-3 py-2">96,000〜155,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="/articles/trumpet-kaitori/" className="text-accent-dark underline">トランペット</a></td><td className="px-3 py-2">バック 180ML37（銀メッキ）</td><td className="px-3 py-2">100,000〜157,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="/articles/violin-kaitori/" className="text-accent-dark underline">バイオリン</a></td><td className="px-3 py-2">スズキ No.500</td><td className="px-3 py-2">34,000円（新品同様）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="/articles/drum-kaitori/" className="text-accent-dark underline">電子ドラム</a></td><td className="px-3 py-2">ローランド TD-17KVX2-S</td><td className="px-3 py-2">36,000〜85,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="/articles/keyboard-kaitori/" className="text-accent-dark underline">シンセサイザー</a></td><td className="px-3 py-2">ヤマハ MONTAGE 6</td><td className="px-3 py-2">100,000〜161,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器</a>の買取価格検索、ピアノは<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン</a>の参考表（2026年12月27日確認）。幅は状態の悪い側から良い側までで、2社に掲示があるものは合わせた幅です。下の各表も、注記のないものは同じ2社の掲示です。掲示額は目安で、実際の査定額は現物で決まります。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#guitar" className="hover:underline">ギター買取相場</a></li>
            <li><a href="#bass" className="hover:underline">ベース買取相場</a></li>
            <li><a href="#piano" className="hover:underline">ピアノ買取相場</a></li>
            <li><a href="#denshi-piano" className="hover:underline">電子ピアノ買取相場</a></li>
            <li><a href="#wind" className="hover:underline">管楽器買取相場</a></li>
            <li><a href="#strings" className="hover:underline">弦楽器買取相場</a></li>
            <li><a href="#drum" className="hover:underline">ドラム買取相場</a></li>
            <li><a href="#keyboard" className="hover:underline">キーボード・シンセサイザー買取相場</a></li>
            <li><a href="#factors" className="hover:underline">相場を左右する5つの要因</a></li>
            <li><a href="#flow" className="hover:underline">正確な買取額を知る方法</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          {/* ギター */}
          <h2 id="guitar">ギター買取相場</h2>

          <p>ギターは楽器買取市場で最も取引量が多いカテゴリです。エレキギターとアコースティックギターに大別され、ブランドやモデルによって買取価格は数千円から数百万円まで幅広く変動します。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン Les Paul Standard 50s（2019年〜）</td><td className="px-3 py-2">155,000〜190,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ギブソン SG Standard（2018年）</td><td className="px-3 py-2">41,000〜88,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン ES-335（VEB／2020年〜）</td><td className="px-3 py-2">119,000〜211,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">フェンダー American Professional II Stratocaster</td><td className="px-3 py-2">79,000〜140,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フェンダー American Professional II Telecaster</td><td className="px-3 py-2">73,000〜130,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">PRS Custom 24</td><td className="px-3 py-2">172,000〜306,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">マーティン D-28 Standard</td><td className="px-3 py-2">119,000〜215,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">マーティン D-45 Standard</td><td className="px-3 py-2">457,000〜813,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ギブソン J-45 Standard（2016年〜）</td><td className="px-3 py-2">150,000〜190,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ LL16 ARE</td><td className="px-3 py-2">31,000〜56,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ FG800</td><td className="px-3 py-2">7,000〜11,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm"><Link href="/articles/guitar-kaitori/" className="text-accent hover:underline font-medium">→ ギター買取の詳細記事を読む</Link></p>

          {/* ベース */}
          <h2 id="bass">ベース買取相場</h2>

          <p>ベースはギターと比較すると流通量がやや少ないですが、Fender Jazz Bass、Musicman StingRayなどの定番モデルは安定した需要があります。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フェンダー American Professional II Jazz Bass</td><td className="px-3 py-2">100,000〜130,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ミュージックマン StingRay 4</td><td className="px-3 py-2">72,000〜140,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">リッケンバッカー 4003（ファイアグロー）</td><td className="px-3 py-2">160,000〜200,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ギブソン Thunderbird IV（1994〜2014年）</td><td className="px-3 py-2">120,000〜140,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ワーウィック Thumb ボルトオン 4弦（ドイツ製）</td><td className="px-3 py-2">100,000〜135,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ BB2024</td><td className="px-3 py-2">80,000〜143,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ BB734A</td><td className="px-3 py-2">27,000〜49,000円</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ BB234</td><td className="px-3 py-2">13,000〜23,000円</td><td className="px-3 py-2">島村楽器</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm"><Link href="/articles/bass-kaitori/" className="text-accent hover:underline font-medium">→ ベース買取の詳細記事を読む</Link></p>

          {/* ピアノ */}
          <h2 id="piano">ピアノ買取相場</h2>

          <p>アコースティックピアノ（グランドピアノ・アップライトピアノ）は、メーカー・モデル・年式・状態に加え、運搬費用も買取価格に影響します。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C3（1979〜1985年）</td><td className="px-3 py-2">18万〜26万円</td><td className="px-3 py-2">参考表</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ C3（1994〜1999年）</td><td className="px-3 py-2">55万〜65万円</td><td className="px-3 py-2">参考表</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C3X</td><td className="px-3 py-2">165万〜180万円</td><td className="px-3 py-2">参考表</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ RX-2</td><td className="px-3 py-2">50万〜65万円</td><td className="px-3 py-2">参考表</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ベーゼンドルファー 225</td><td className="px-3 py-2">270万〜300万円</td><td className="px-3 py-2">参考表</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U3H（アップライト）</td><td className="px-3 py-2">2万〜7万円</td><td className="px-3 py-2">買取実績</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U3A（アップライト）</td><td className="px-3 py-2">15万〜17万円</td><td className="px-3 py-2">買取実績</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YU3（アップライト）</td><td className="px-3 py-2">29万〜31万円</td><td className="px-3 py-2">買取実績</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ K300（アップライト）</td><td className="px-3 py-2">28万円</td><td className="px-3 py-2">買取実績</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：ピアノワンの<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">グランドピアノ</a>・<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">アップライトピアノ</a>の公開額（2026年12月27日確認。グランドの参考表は2026年7月更新）。スタインウェイは<a href="/articles/steinway-kaitori/" className="text-accent-dark underline">スタインウェイの買取相場</a>で型・年式別に確認できます。搬出の条件（階数・クレーンの要否）で変わります。</p>

          <p className="text-sm"><Link href="/articles/piano-kaitori/" className="text-accent hover:underline font-medium">→ ピアノ買取の詳細記事を読む</Link></p>

          {/* 電子ピアノ */}
          <h2 id="denshi-piano">電子ピアノ買取相場</h2>

          <p>電子ピアノは型落ちモデルの価格下落が早いため、売却を考えているなら早めの行動がおすすめです。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ローランド FP-30X</td><td className="px-3 py-2">20,000〜30,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド FP-10</td><td className="px-3 py-2">15,000〜20,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カシオ PX-S1100</td><td className="px-3 py-2">16,000〜23,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カシオ PX-S3100</td><td className="px-3 py-2">18,000〜28,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カシオ PX-S7000</td><td className="px-3 py-2">78,000〜110,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
              </tbody>
            </table>
          </div>
          <p>ヤマハのクラビノーバ（CLP）やアリウス（YDP）、カワイの CA・CN など据え置き型は、型番別の買取額を<a href="/articles/denshi-piano-kaitori/" className="text-accent-dark underline">電子ピアノの買取相場</a>にまとめています。</p>

          <p className="text-sm"><Link href="/articles/denshi-piano-kaitori/" className="text-accent hover:underline font-medium">→ 電子ピアノ買取の詳細記事を読む</Link></p>

          <CtaBox />

          {/* 管楽器 */}
          <h2 id="wind">管楽器買取相場</h2>

          <p>管楽器はメンテナンス状態が査定額に大きく影響するカテゴリです。タンポの状態やキーの動作が重要な査定ポイントとなります。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">セルマー Series III アルト（彫刻入り GL）</td><td className="px-3 py-2">130,000〜260,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">セルマー Series II アルト（彫刻入り GL）</td><td className="px-3 py-2">113,000〜285,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">セルマー Mark VI（ヴィンテージ）</td><td className="px-3 py-2">掲示なし（個別査定）</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YAS-62 アルト（2002〜2013年）</td><td className="px-3 py-2">96,000〜155,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤナギサワ A-WO1 アルト</td><td className="px-3 py-2">108,000〜156,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バック 180ML37 トランペット（銀メッキ）</td><td className="px-3 py-2">100,000〜157,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YTR-8335 トランペット（2013年〜）</td><td className="px-3 py-2">56,000〜135,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バック 42BO トロンボーン（GL）</td><td className="px-3 py-2">120,000〜202,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">コーン 88HR トロンボーン</td><td className="px-3 py-2">94,000〜190,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アレキサンダー 103MBL ホルン</td><td className="px-3 py-2">450,000〜879,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ムラマツ DS フルート（C足部管）</td><td className="px-3 py-2">183,000〜380,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ビュッフェ・クランポン R13 クラリネット（GL・1994年〜）</td><td className="px-3 py-2">113,000〜162,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
              </tbody>
            </table>
          </div>
          <p>詳しい型番別の表は、<a href="/articles/selmer-kaitori/" className="text-accent-dark underline">セルマー</a>・<a href="/articles/trumpet-kaitori/" className="text-accent-dark underline">トランペット</a>・<a href="/articles/trombone-kaitori/" className="text-accent-dark underline">トロンボーン</a>・<a href="/articles/horn-kaitori/" className="text-accent-dark underline">ホルン</a>・<a href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）</a>の各ページにあります。</p>

          <p className="text-sm"><Link href="/articles/saxophone-kaitori/" className="text-accent hover:underline font-medium">→ サックス・管楽器買取の詳細記事を読む</Link></p>

          {/* 弦楽器 */}
          <h2 id="strings">弦楽器買取相場</h2>

          <p>弦楽器は同じ種類でも、型番や工房で掲示額が大きく開きます。古い手工品は店の掲示がなく、鑑定書やラベルを見ながらの個別査定になります。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類・型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（Aランク＝新品同様）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バイオリン（386型番）</td><td className="px-3 py-2">4,000〜924,000円（中央値 89,000円）</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">スズキ バイオリン No.500</td><td className="px-3 py-2">34,000円</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スズキ バイオリン No.540</td><td className="px-3 py-2">47,000円</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ビオラ（29型番）</td><td className="px-3 py-2">23,000〜534,000円（中央値 207,000円）</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">チェロ（231型番）</td><td className="px-3 py-2">34,000〜1,188,000円（中央値 218,000円）</td><td className="px-3 py-2">島村楽器</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm"><Link href="/articles/violin-kaitori/" className="text-accent hover:underline font-medium">→ バイオリン・弦楽器買取の詳細記事を読む</Link></p>

          <CtaBox />

          {/* ドラム */}
          <h2 id="drum">ドラム買取相場</h2>

          <p>ドラムはセット・単品ともに買取可能です。大型で運搬が困難なため、出張買取の利用がおすすめです。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ローランド TD-50K2（MDS-GND2・KD-10 セット）</td><td className="px-3 py-2">110,000〜160,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド TD-17KVX2-S</td><td className="px-3 py-2">36,000〜85,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">パール ドラムセット（21件の実績）</td><td className="px-3 py-2">25,000〜150,000円（中間 40,000円）</td><td className="px-3 py-2">楽器の買取屋さん</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">DW Collector’s Birch 6点セット（実績）</td><td className="px-3 py-2">345,000円</td><td className="px-3 py-2">イケベ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ Absolute Hybrid Maple（実績）</td><td className="px-3 py-2">154,000円</td><td className="px-3 py-2">イケベ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">パール リファレンス スネア RF1450S/C</td><td className="px-3 py-2">17,000〜34,000円</td><td className="px-3 py-2">島村楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ラディック LM400 スープラフォニック スネア</td><td className="px-3 py-2">25,000〜35,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ジルジャン K Custom Hybrid 14インチ ハイハット（ペア）</td><td className="px-3 py-2">15,000〜23,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">実績の出典：<a href="https://gakkikaitori.co.jp/purchase/category/?maker=pearl" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さん</a>（2026年12月27日確認）、<a href="https://www.ikebe-gakki.com/Form/PurchaseResult/PurchaseResultList.aspx?cat=05_dru" target="_blank" rel="nofollow noopener" className="underline">イケベ楽器の買取実績</a>（2026年12月25日確認）。実績は1点ごとの状態で決まった金額です。</p>

          <p className="text-sm"><Link href="/articles/drum-kaitori/" className="text-accent hover:underline font-medium">→ ドラム買取の詳細記事を読む</Link></p>

          {/* キーボード */}
          <h2 id="keyboard">キーボード・シンセサイザー買取相場</h2>

          <p>キーボード・シンセサイザーは、現行デジタル機材からビンテージアナログシンセまで幅広い価格帯が存在します。ビンテージ機は状態の差がそのまま金額に出やすく、JUPITER-8 は美品60万円・並品10万円と6倍の開きがあります。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示額（状態の悪い側〜良い側）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">確認した店</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ノード Nord Stage 4 88</td><td className="px-3 py-2">270,000〜418,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コルグ KRONOS2 61</td><td className="px-3 py-2">56,000〜140,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ MONTAGE 6</td><td className="px-3 py-2">100,000〜161,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド FANTOM-6</td><td className="px-3 py-2">90,000〜185,000円</td><td className="px-3 py-2">島村楽器・イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">モーグ Minimoog Model D 復刻（2022年）</td><td className="px-3 py-2">262,000〜380,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド JUPITER-8（ビンテージ）</td><td className="px-3 py-2">100,000〜600,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">シーケンシャル Prophet-5 REV.2（ビンテージ）</td><td className="px-3 py-2">300,000〜500,000円</td><td className="px-3 py-2">イシバシ楽器</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm"><Link href="/articles/keyboard-kaitori/" className="text-accent hover:underline font-medium">→ キーボード・シンセサイザー買取の詳細記事を読む</Link></p>

          <CtaBox />

          {/* 相場を左右する5つの要因 */}
          <h2 id="factors">楽器買取相場を左右する5つの要因</h2>

          <p>楽器の買取相場は一律ではなく、さまざまな要因によって変動します。ここでは、買取価格を左右する主要な5つの要因を解説します。</p>

          <h3>要因1: ブランド・モデル（最も重要）</h3>

          <p>楽器の買取価格を最も大きく左右するのが、ブランドとモデルです。Gibson、Fender、YAMAHA、Selmer、Steinwayなどの有名ブランドは中古市場での需要が安定しており、<strong>店が型番ごとの買取価格を掲示しているのも、こうしたブランドが中心</strong>です。</p>

          <p>特に以下のブランドは「リセールバリュー（再販価値）」が高いことで知られています。</p>

          <ul>
            <li><strong>ギター:</strong> Gibson、Fender、PRS、Martin</li>
            <li><strong>ベース:</strong> Fender、Musicman、Rickenbacker</li>
            <li><strong>ピアノ:</strong> Steinway & Sons、YAMAHA、KAWAI</li>
            <li><strong>管楽器:</strong> Selmer、YAMAHA、Yanagisawa、Muramatsu</li>
            <li><strong>弦楽器:</strong> イタリア製手工品、ドイツ製工房品</li>
            <li><strong>ドラム:</strong> DW、TAMA、Pearl、Ludwig</li>
            <li><strong>キーボード:</strong> Nord、Moog、KORG、Roland</li>
          </ul>

          <h3>要因2: 楽器の状態</h3>

          <p>楽器の状態は買取価格に直結します。以下のポイントが特に重要です。</p>

          <ul>
            <li><strong>外観</strong>: 傷、打痕、塗装の剥がれ、変色の程度</li>
            <li><strong>演奏機能</strong>: 正常に音が出るか、操作系に異常がないか</li>
            <li><strong>構造的な問題</strong>: ネックの反り（ギター/ベース）、タンポの劣化（管楽器）、鍵盤の動作（ピアノ/キーボード）</li>
            <li><strong>メンテナンス履歴</strong>: 定期的にメンテナンスされていた楽器は高評価</li>
          </ul>

          <p>当サイトがイシバシ楽器の掲示（美品1万円以上の35,087件・2026年12月27日取得）を集計したところ、<strong>良品は美品の約88%、並品は約73%</strong>でした（いずれも中央値）。故障しているものはこの掲示の対象外で、個別の査定になります。</p>

          <h3>要因3: 付属品の有無</h3>

          <p>付属品の有無は想像以上に買取価格に影響します。以下の付属品が揃っていると査定額アップが期待できます。</p>

          <ul>
            <li><strong>ケース</strong>: 純正ハードケースは特に高評価（ギター/ベースで1万円以上のプラスになることも）</li>
            <li><strong>保証書・購入証明書</strong>: 正規品の証明になり信頼性向上</li>
            <li><strong>電源アダプター</strong>: キーボード/電子ドラムでは必須（ないと大幅減額）</li>
            <li><strong>鑑定書</strong>: バイオリンなど弦楽器では決定的に重要</li>
            <li><strong>純正パーツ</strong>: 交換した元のパーツがあれば加点</li>
          </ul>

          <h3>要因4: 市場の需要（季節変動）</h3>

          <p>楽器の買取価格は市場の需要によっても変動します。一般的に以下の時期は需要が高まり、買取価格も上がりやすい傾向があります。</p>

          <ul>
            <li><strong>2〜3月（新学期前）</strong>: 吹奏楽部や軽音楽部への入部で楽器需要増</li>
            <li><strong>6〜7月（夏のボーナス期）</strong>: 中古楽器の購入者増</li>
            <li><strong>12月（冬のボーナス期）</strong>: クリスマスプレゼント需要</li>
          </ul>

          <h3>要因5: 年式・希少性</h3>

          <p>楽器の年式は通常、新しいほど高く、古いほど安くなります。<strong>ただし例外があります。</strong>ビンテージ楽器やディスコンモデル（生産終了品）は、古いほど価値が上がることがあります。</p>

          <ul>
            <li><strong>値上がりする楽器</strong>: ビンテージギター（Gibson、Fenderの60〜70年代）、ビンテージシンセ（Moog、Roland等）、オールドバイオリン</li>
            <li><strong>値下がりする楽器</strong>: 電子ピアノ、電子ドラム、デジタルキーボード（新モデル発売で旧モデルの価値が下落）</li>
          </ul>

          <p>電子楽器は技術の進歩が早いため、<strong>売却を考えているなら早めの行動</strong>が高額売却のコツです。</p>

          <CtaBox />

          {/* 正確な買取額を知る方法 */}
          <h2 id="flow">正確な買取額を知る方法 ── 一括査定で相場を超える</h2>

          <p>上記の相場はあくまで目安です。同じモデルでも状態・年式・付属品の有無で実際の買取額は大きく変わります。<strong>正確な買取額を知るには、実際に複数の業者に査定を依頼する</strong>のが最も確実です。</p>

          <h3>一括査定が最も効率的な理由</h3>

          <ul>
            <li><strong>業者間の競争原理が働く</strong>: 複数社が同時に査定することで、各社が最大限の金額を提示する傾向がある</li>
            <li><strong>楽器ごとの得意分野が異なる</strong>: A社はギターが得意、B社は管楽器が得意、のように業者によって強みが異なる</li>
            <li><strong>在庫状況で差が出る</strong>: 同じモデルの在庫が少ない業者ほど高い査定額を出す傾向がある</li>
            <li><strong>手間が最小限</strong>: ヒカカク！なら1回の情報入力で複数社に査定依頼可能</li>
          </ul>

          <p>相場表を参考にしつつ、最終的には<Link href="/articles/kaitori-houhou-hikaku/" className="text-accent hover:underline font-medium">買取方法の比較</Link>を確認し、利用者に最適な売却方法を選んでください。</p>

          <CtaBox />

          {/* FAQ */}
          <h2 id="faq">楽器買取相場に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">楽器の買取相場はどのように決まりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                楽器の買取相場は主に(1)ブランド・モデル、(2)楽器の状態（外観・演奏機能）、(3)付属品の有無（ケース・保証書等）、(4)市場の需要（季節変動）、(5)年式・希少性の5つの要因で決まります。同じモデルでも状態や付属品によって数万円の差が出ることがあるため、正確な価格を知るには実際に査定に出すことが重要です。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">楽器を最も高く売る方法は何ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                楽器を最も高く売るには、複数の買取業者に査定を依頼して比較する「相見積もり」が最も効果的です。ヒカカク！のような一括査定サービスを利用すれば、一度の入力で複数業者の査定額を比較できます。加えて、付属品を揃える・クリーニングする・需要が高い時期に売る、という3つのポイントも意識してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れた楽器や古い楽器でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、多くの買取業者は壊れた楽器や古い楽器でも査定可能です。特にGibson、Fender、Selmerなどの有名ブランドは、修理可能な状態であれば値段がつくことがあります。ビンテージ楽器は古いほど価値が上がることもあるため、諦めずに査定に出してください。本記事で紹介している3社はすべて査定無料です。
              </div>
            </details>
          </div>

          <h2>まとめ：楽器の適正価格を知るには相見積もりが基本</h2>

          <p>楽器の買取価格は、ブランド・状態・付属品・市場需要・年式の5つの要因で決まります。同じ楽器でも業者によって査定額に大きな差が出るため、<strong>必ず複数の業者に査定を依頼して比較すること</strong>が最も重要です。</p>

          <p>楽器カテゴリ別の詳細な買取情報は、以下の個別記事もあわせてご覧ください。</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
            <Link href="/articles/guitar-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → ギター買取おすすめ3社比較
            </Link>
            <Link href="/articles/bass-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → ベース買取おすすめ3社比較
            </Link>
            <Link href="/articles/piano-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → ピアノ買取おすすめ3社比較
            </Link>
            <Link href="/articles/denshi-piano-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → 電子ピアノ買取おすすめ3社比較
            </Link>
            <Link href="/articles/saxophone-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → サックス・管楽器買取おすすめ3社比較
            </Link>
            <Link href="/articles/violin-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → バイオリン・弦楽器買取おすすめ3社比較
            </Link>
            <Link href="/articles/drum-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → ドラム買取おすすめ3社比較
            </Link>
            <Link href="/articles/keyboard-kaitori/" className="flex items-center gap-2 bg-white border border-warm-border rounded-lg px-4 py-3 hover:border-gold/40 hover:shadow-md transition-all text-sm font-medium text-accent">
              → キーボード・シンセ買取おすすめ3社比較
            </Link>
          </div>

          <p>今回紹介した3社の使い分けをまとめると以下のようになります。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで店頭/宅配買取</li>
            <li><strong>大型楽器を自宅で売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定は無料のため、まずは気軽にお手持ちの楽器の相場をご確認ください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="souba-ichiran"
          relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "takaku-uru-kotsu", "kougaku-satei-ranking", "satei-yomikata", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori"]}
        />
      </article>
    </>
  );
}
