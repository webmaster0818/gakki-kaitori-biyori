import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gibson-kaitori/' },
  title: "Gibson（ギブソン）の買取価格一覧｜レスポール・SG・J-45など17モデルとおすすめ業者3社【2026年12月】",
  description:
    "ギブソンの買取価格を島村楽器の掲示で比較。レスポール・スタンダード（50s）は6.5万〜11.6万円、J-45 Standardは12.3万〜20.1万円、SG Standardは4.8万〜8.5万円（2026年12月24日確認）。17モデルの価格表と、おすすめ業者3社を紹介します。",
  openGraph: { images: ["/og-image.png"], 
    title: "Gibson（ギブソン）の買取価格一覧｜レスポール・SG・J-45など17モデルとおすすめ業者3社【2026年12月】",
    description: "ギブソンの買取価格を島村楽器の掲示で比較。レスポール・スタンダード（50s）は6.5万〜11.6万円、J-45 Standardは12.3万〜20.1万円、SG Standardは4.8万〜8.5万円（2026年12月24日確認）。17モデルの価格表と、おすすめ業者3社を紹介します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "ギター買取", href: "/articles/guitar-kaitori/" },
    { name: "Gibson買取", href: "/articles/gibson-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のGibsonの買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "Gibsonギターの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "Gibsonギターの買取相場はモデル・年式・状態により大きく異なります。島村楽器の掲示（2026年12月24日確認・状態の悪い方から良い方）では、50s Les Paul Standardが65,000〜116,000円、SG Standardが48,000〜85,000円、ES-335 Figuredが116,000〜206,000円、J-45 Standardが123,000〜201,000円です。" } },
      { "@type": "Question", name: "Gibsonのシリアルナンバーはどこにありますか？", acceptedAnswer: { "@type": "Answer", text: "Gibsonのシリアルナンバーは、ヘッド裏面に刻印されているのが一般的です。年式によって表記方法が異なり、1977年以降は8桁の数字で製造年・日・工場が特定できます。シリアルナンバーは査定時に必ず確認されるポイントです。" } },
      { "@type": "Question", name: "Gibson Epiphone（エピフォン）も高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "EpiphoneはGibson傘下のブランドで、本家Gibsonと比べると買取価格は低めです。イケベリユースが公開しているEpiphoneのエレキギターの買取実績119件は、中央値が24,000円（2,000〜240,000円）でした。Elitistシリーズは4件が106,000〜168,000円と高めです（税込・2026年12月25日確認）。" } },
      { "@type": "Question", name: "壊れたGibsonでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、Gibsonは壊れていても、多くの場合買取が可能です。特にヘッド折れ（ネック折れ）はGibsonの構造上よく起きる症状で、修理が可能なため、多くの場合は値段がつきます。パーツ単体でも価値があるため、まずは査定に出してみることをおすすめします。" } },
      { "@type": "Question", name: "Gibsonを最も高く売る方法は？", acceptedAnswer: { "@type": "Answer", text: "Gibsonを最も高く売るには、(1)ヒカカク！で複数業者に一括査定を依頼する、(2)純正ハードケース・保証書・COA（認定証）を揃える、(3)弦を張り替えボディをクリーニングする、(4)改造している場合は純正パーツに戻す、の4つがポイントです。査定額は業者によって変わるため、比べてから決めてください。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Gibson（ギブソン）の買取価格一覧｜レスポール・SG・J-45など17モデルとおすすめ業者3社【2026年12月】",
    datePublished: "2026-04-18",
    dateModified: "2026-12-25",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Gibson（ギブソン）の買取価格一覧｜レスポール・SG・J-45など17モデルとおすすめ業者3社【2026年12月】\", \"item\": \"https://gakkikaitori-biyori.com/articles/gibson-kaitori/\"}]}" }} />
    </>
  );
}

export default function GibsonKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* Title */}
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-singlecut.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-singlecut-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Gibson買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            Gibson（ギブソン）の買取価格一覧｜レスポール・SG・J-45など17モデルとおすすめ業者3社【2026年12月】
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            Gibson(ギブソン)のギターを売りたいとお考えの方へ。本記事では、Les Paul・SG・ES-335などGibsonの人気モデル別の買取相場を詳しく解説し、おすすめの買取業者3社を比較します。ヴィンテージGibsonの査定ポイントや、少しでも高く売るためのコツまで網羅しています。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月25日</p>
        </header>

        {/* Table of Contents */}
        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#market-price" className="hover:underline">Gibsonのモデル別 買取価格</a></li>
            <li><a href="#vintage" className="hover:underline">ヴィンテージGibsonの査定ポイント</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ買取業者3社比較</a></li>
            <li><a href="#tips" className="hover:underline">Gibsonを高く売る5つのコツ</a></li>
            <li><a href="#serial" className="hover:underline">シリアルナンバーの読み方</a></li>
            <li><a href="#flow" className="hover:underline">Gibson買取の流れ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          {/* Section 1: モデル別買取相場 */}

          <h2 id="market-price">Gibsonのモデル別 買取価格（2026年12月24日確認）</h2>
          <p><strong>レスポール・スタンダード（50s）は状態に応じて65,000〜116,000円、J-45 Standard は123,000〜201,000円</strong>が島村楽器の掲示買取価格です。A／B／C は「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」の状態ランクです。</p>

          <h3>エレキギター</h3>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">代表的な型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A ／ B ／ C</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示件数・Aの中央値</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Standard</td><td className="px-3 py-2">50s Les Paul Standard (EB)</td><td className="px-3 py-2">¥116,000 ／ ¥94,000 ／ ¥65,000</td><td className="px-3 py-2">215件・143,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Standard</td><td className="px-3 py-2">60s Les Paul Standard (LB)</td><td className="px-3 py-2">¥120,000 ／ ¥97,000 ／ ¥67,000</td><td className="px-3 py-2">215件・143,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Custom</td><td className="px-3 py-2">1957 Les Paul Custom Black Beauty (EB)</td><td className="px-3 py-2">¥200,000 ／ ¥163,000 ／ ¥113,000</td><td className="px-3 py-2">51件・193,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Classic</td><td className="px-3 py-2">Les Paul Classic (EB)</td><td className="px-3 py-2">¥117,000 ／ ¥95,000 ／ ¥65,000</td><td className="px-3 py-2">49件・114,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Studio</td><td className="px-3 py-2">Les Paul Studio (WR)</td><td className="px-3 py-2">¥74,000 ／ ¥61,000 ／ ¥42,000</td><td className="px-3 py-2">79件・69,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Junior</td><td className="px-3 py-2">Les Paul Junior (EB)</td><td className="px-3 py-2">¥97,000 ／ ¥79,000 ／ ¥55,000</td><td className="px-3 py-2">35件・68,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Special</td><td className="px-3 py-2">Les Paul Special (VC)</td><td className="px-3 py-2">¥108,000 ／ ¥88,000 ／ ¥61,000</td><td className="px-3 py-2">46件・104,500円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SG Standard</td><td className="px-3 py-2">SG Standard (EB)</td><td className="px-3 py-2">¥85,000 ／ ¥69,000 ／ ¥48,000</td><td className="px-3 py-2">56件・107,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335</td><td className="px-3 py-2">ES-335 Figured (TBL)</td><td className="px-3 py-2">¥206,000 ／ ¥167,000 ／ ¥116,000</td><td className="px-3 py-2">97件・176,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ES-339</td><td className="px-3 py-2">ES-339 (ANR)</td><td className="px-3 py-2">¥112,000 ／ ¥91,000 ／ ¥63,000</td><td className="px-3 py-2">13件・112,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Flying V</td><td className="px-3 py-2">Flying V (AN)</td><td className="px-3 py-2">¥85,000 ／ ¥68,000 ／ ¥47,000</td><td className="px-3 py-2">51件・85,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Explorer</td><td className="px-3 py-2">Explorer (AN)</td><td className="px-3 py-2">¥85,000 ／ ¥68,000 ／ ¥47,000</td><td className="px-3 py-2">44件・79,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Firebird</td><td className="px-3 py-2">Firebird 2019 (VS)</td><td className="px-3 py-2">¥100,000 ／ ¥81,000 ／ ¥56,000</td><td className="px-3 py-2">48件・100,000円</td></tr>
                </tbody>
            </table>
          </div>

          <h3>アコースティックギター</h3>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">代表的な型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A ／ B ／ C</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示件数・Aの中央値</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">J-45</td><td className="px-3 py-2">J-45 Standard</td><td className="px-3 py-2">¥201,000 ／ ¥167,000 ／ ¥123,000</td><td className="px-3 py-2">172件・156,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Hummingbird</td><td className="px-3 py-2">Hummingbird Standard(VCS)</td><td className="px-3 py-2">¥285,000 ／ ¥238,000 ／ ¥174,000</td><td className="px-3 py-2">94件・182,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Dove</td><td className="px-3 py-2">Dove Original</td><td className="px-3 py-2">¥359,000 ／ ¥299,000 ／ ¥219,000</td><td className="px-3 py-2">31件・207,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SJ-200</td><td className="px-3 py-2">SJ-200 Standard Maple</td><td className="px-3 py-2">¥391,000 ／ ¥326,000 ／ ¥239,000</td><td className="px-3 py-2">26件・253,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">L-00</td><td className="px-3 py-2">L-00 Standard</td><td className="px-3 py-2">¥118,000 ／ ¥98,000 ／ ¥72,000</td><td className="px-3 py-2">34件・140,000円</td></tr>
                </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=4&inst=&brand=&model=Les%20Paul%20Standard&num=100&pg=1" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 買取価格検索</a>（2026年12月24日確認・モデル名で検索した Gibson の全件を当サイトで集計）。件数には復刻版・限定モデル・左用も含むため、中央値は代表的な型番の価格と差があります。掲示額は税込の目安で、買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。</p>
          <p>同じモデル名でも、カスタムショップ製の復刻版は価格帯が変わります。たとえば「1959 Les Paul Standard Vintage Original Spec」の掲示はAランクで456,000円です。モデル名・年式・カラーが分かる状態で、複数社に査定を依頼してください。</p>

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/gibson-es335-kaitori/" className="text-accent-dark underline">ギブソン ES-335買取相場</a></li>
              <li><a href="/articles/gibson-explorer-kaitori/" className="text-accent-dark underline">ギブソン エクスプローラーの買取相場</a></li>
              <li><a href="/articles/gibson-firebird-kaitori/" className="text-accent-dark underline">ギブソン ファイアーバードの買取相場</a></li>
              <li><a href="/articles/gibson-flying-v-kaitori/" className="text-accent-dark underline">ギブソン フライングV買取相場</a></li>
              <li><a href="/articles/gibson-flyingv-kaitori/" className="text-accent-dark underline">ギブソン フライングVの買取相場</a></li>
              <li><a href="/articles/gibson-j45-kaitori/" className="text-accent-dark underline">ギブソン J-45買取相場</a></li>
              <li><a href="/articles/gibson-lespaul-custom-kaitori/" className="text-accent-dark underline">ギブソン レスポール カスタムの買取相場</a></li>
              <li><a href="/articles/gibson-lespaul-junior-kaitori/" className="text-accent-dark underline">ギブソン レスポール ジュニア買取相場</a></li>
              <li><a href="/articles/gibson-lespaul-standard-kaitori/" className="text-accent-dark underline">ギブソン レスポール スタンダードの買取相場</a></li>
              <li><a href="/articles/gibson-sg-kaitori/" className="text-accent-dark underline">ギブソン SGの買取相場</a></li>
            </ul>
          </div>

          <CtaBox />

          {/* Section 2: ヴィンテージ */}
          <h2 id="vintage">ヴィンテージGibsonの査定ポイント</h2>

          <p>Gibsonのヴィンテージは年代だけでなく、モデル・塗装や部品がオリジナルかどうかで価格が大きく変わります。年代ごとに公開された買取価格の一覧は見つからなかったため、ヤフオクで実際に落札された価格を製造年代別に集計しました。</p>

          <h3>年代別の落札価格（ヤフオク133本・当サイト集計）</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">製造年代</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">本数</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">中央値</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">範囲</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札の例</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">1950年代</td><td className="px-3 py-2">13</td><td className="px-3 py-2">¥498,000</td><td className="px-3 py-2">¥191,400〜¥920,700</td><td className="px-3 py-2">ES-175（1954年）¥920,700／J-45（1952年）¥880,000・¥704,000／LG-1（1956年）¥258,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">1960年代</td><td className="px-3 py-2">39</td><td className="px-3 py-2">¥369,000</td><td className="px-3 py-2">¥125,400〜¥1,270,500</td><td className="px-3 py-2">ES-335（1966年）¥998,000／SG Special（1965年）¥598,000／J-45（1963年）¥425,000／LG-0（1967年）¥200,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">1970年代</td><td className="px-3 py-2">41</td><td className="px-3 py-2">¥311,300</td><td className="px-3 py-2">¥89,000〜¥680,000</td><td className="px-3 py-2">Les Paul Custom（1978年）¥552,200・¥470,000／ES-335TD（1978年）¥437,800／J-45/50（1976年）¥137,666</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">1980年代</td><td className="px-3 py-2">40</td><td className="px-3 py-2">¥335,000</td><td className="px-3 py-2">¥75,900〜¥1,028,190</td><td className="px-3 py-2">Les Paul Custom（1988年）¥458,000／Les Paul Deluxe（1980年）¥398,000／SG（1981年）¥268,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-4">集計方法：ヤフオクの落札済み検索（「Gibson 1950年製」〜「Gibson 1989年製」「Gibson ヴィンテージ ギター」など・2026年12月25日取得、落札日 2026年6月28日〜12月25日）のうち、タイトルに製造年が書かれた Gibson のギター。復刻モデル・ベース・部品・ジャンク品は除き、塗り直しや改造のある個体は含めています。製造年は出品者の記載です。<strong>落札価格は販売価格で、買取店の査定額ではありません</strong>（<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=Gibson+%E3%83%B4%E3%82%A3%E3%83%B3%E3%83%86%E3%83%BC%E3%82%B8+%E3%82%AE%E3%82%BF%E3%83%BC" target="_blank" rel="nofollow noopener" className="underline">ヤフオクの落札済み検索</a>）。</p>

          <p>買取店が実際に支払った額としては、イケベリユースが 1962年の L-50 を110,000円、1987年の Les Paul Junior Double Cut を55,000円（いずれも状態B）、1990年代の ES-335 Dot を231,000円（状態C）で買い取った例を公開しています（<a href="https://www.ikebe-gakki.com/Form/PurchaseResult/PurchaseResultList.aspx?cat=01_egt&rbid=11207" target="_blank" rel="nofollow noopener" className="underline">エレキギター Gibson</a>・<a href="https://www.ikebe-gakki.com/Form/PurchaseResult/PurchaseResultList.aspx?cat=02_agt&rbid=11207" target="_blank" rel="nofollow noopener" className="underline">アコースティックギター Gibson</a>の買取実績・税込・2026年12月25日確認。買取日の記載なし）。</p>

          <h3>査定で重視されるポイント</h3>

          <ul>
            <li><strong>オリジナルパーツの有無</strong>: ピックアップ、ペグ、ブリッジ等が純正かどうか</li>
            <li><strong>リフィニッシュの有無</strong>: オリジナル塗装かどうかで価値が大幅に変わる</li>
            <li><strong>ネックの状態</strong>: 反り、ねじれ、フレットの減り具合</li>
            <li><strong>ケース・付属品</strong>: 純正ハードケース（特にブラウンケース、ピンクライニング）</li>
            <li><strong>COA（Certificate of Authenticity）</strong>: Custom Shop製品の認定証</li>
          </ul>

          <CtaBox />

          {/* Section 3: 3社比較 */}
          <h2 id="comparison">Gibson買取おすすめ3社を比較</h2>

          <p>Gibsonのギターは高額になるケースが多いため、買取業者選びが特に重要です。ここでは、Gibson買取に強いおすすめ3社を比較します。</p>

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
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">Gibson対応</td><td className="px-4 py-3">全モデル対応</td><td className="px-4 py-3">全モデル対応</td><td className="px-4 py-3">全モデル対応</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">査定スピード</td><td className="px-4 py-3">最短即日（複数社）</td><td className="px-4 py-3">最短即日</td><td className="px-4 py-3">最短即日</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">業者間競争で最高値</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">運搬が面倒な人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定でGibsonの最高値が見つかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>Gibsonのように高額なギターこそ、複数業者の査定を比較することが重要です。ヒカカク！なら一度の入力で複数の専門業者から査定額が届くため、<strong>業者間の競争原理で最高値を引き出せます</strong>。</p>

          <h3>ティファナ ── 状態を問わず査定対応</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>注意：</strong>ティファナの宅配買取は、公式サイトのお知らせによると「リニューアルのため一時停止」しています（2026年12月15日確認・再開時期の記載なし）。宅配で売る場合は、申し込む前に公式サイトで受付状況を確認してください。</p>

          <p>ティファナは出張・店頭・宅配の3方式に対応しています。Gibsonのヘッド折れや塗装の剥がれなど、<strong>状態が良くないギターでも査定してくれる</strong>のが強みです。「値段がつくかわからない」というGibsonをお持ちなら、まずティファナに相談してください。</p>

          <h3>ウリエル ── 出張買取でGibsonを安全に売却</h3>
          <ServiceCapture id="uriel" />

          <p>Gibsonのギターは高額になるため、宅配時の破損リスクが気になる方も少なくありません。ウリエルなら査定士が自宅に来てくれるため、<strong>梱包・発送の手間も破損リスクもありません</strong>。複数本のGibsonやアンプなどまとめて売りたい場合にも最適です。</p>

          <CtaBox />

          {/* Section 4: 高く売るコツ */}
          <h2 id="tips">Gibsonを高く売るための5つのコツ</h2>

          <h3>コツ1: 必ず複数社に査定を依頼する</h3>

          <p>Gibsonは業者によって得意なモデルが異なるため、査定額に大きな差が出ます。ヒカカク！を使えば一度の入力で複数社に依頼できるので、<strong>最低でも3社以上の査定額を比較</strong>してください。</p>

          <h3>コツ2: 純正ケース・COA・保証書を揃える</h3>

          <p>Gibsonの純正ハードケースは、ケースだけでも売買されています。<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=Gibson+%E7%B4%94%E6%AD%A3+%E3%83%8F%E3%83%BC%E3%83%89%E3%82%B1%E3%83%BC%E3%82%B9" target="_blank" rel="nofollow noopener" className="underline">ヤフオクの落札</a>では、ケース単体42件の中央値が19,900円（9,250〜50,000円）でした（2026年6月28日〜12月23日の落札を当サイトで集計・販売価格であり買取の加算額ではありません）。ケースが残っていれば、必ずギターと一緒に出してください。Custom Shop製品のCOA（認定証）も必ず一緒に出してください。</p>

          <h3>コツ3: シリアルナンバーを事前に調べておく</h3>

          <p>Gibsonのシリアルナンバーから製造年・工場が特定できます。査定前に自分のギターの正確な情報を把握しておくと、<strong>不当に安い査定を見抜くことができます</strong>。</p>

          <h3>コツ4: クリーニングして第一印象を良くする</h3>

          <ul>
            <li><strong>ボディ</strong>: ラッカー塗装対応のポリッシュで拭き上げる（ニトロセルロースラッカーには専用品を使用）</li>
            <li><strong>フレットボード</strong>: ローズウッド/エボニー指板はレモンオイルで保湿</li>
            <li><strong>金属パーツ</strong>: ペグ、ブリッジ、テールピースを磨く</li>
            <li><strong>弦</strong>: 錆びた弦は新品に交換</li>
          </ul>

          <h3>コツ5: 改造パーツは純正に戻す</h3>

          <p>Gibsonはオリジナルの状態が最も高く評価されます。ピックアップやペグを交換している場合は、<strong>純正パーツに戻してから査定に出す</strong>のがベストです。純正パーツがない場合は、交換したパーツのブランド・型番を伝えてください。</p>

          <CtaBox />

          {/* Section 5: シリアルナンバー */}
          <h2 id="serial">Gibsonシリアルナンバーの読み方</h2>

          <p>Gibsonのシリアルナンバーは、製造年や工場を特定するための重要な手がかりです。査定時にも必ず確認されるポイントのため、事前に自分のギターの情報を把握しておいてください。</p>

          <h3>1977年以降のシリアルナンバー（8桁）</h3>

          <p>1977年以降のGibsonは、8桁のシリアルナンバーが採用されています。読み方は以下の通りです。</p>

          <ul>
            <li><strong>1桁目・5桁目</strong>: 製造年（例: 「9」と「2」→ 1992年製）</li>
            <li><strong>2〜4桁目</strong>: その年の製造日（001〜365）</li>
            <li><strong>6〜8桁目</strong>: 製造順番号（奇数=Nashville工場、偶数=Memphis工場）</li>
          </ul>

          <h3>2014年以降のシリアルナンバー</h3>

          <p>2014年以降は新しい体系に変更されています。先頭の数字が製造年を直接示すようになり、より分かりやすくなっています。正確な情報はGibson公式サイトで確認できます。</p>

          <p>シリアルナンバーの読み方がわからない場合は、買取査定時に業者に確認してもらえるので心配はいりません。ただし、<strong>事前に製造年を把握しておくことで、適正な査定額かどうかを判断しやすくなります</strong>。</p>

          {/* 買取の流れ */}
          <h2 id="flow">Gibson買取の流れ</h2>

          <p>大切なGibsonギターを適正価格で売るための流れをご確認ください。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">シリアルナンバー・モデル名を確認</h3><p className="text-sm text-warm-gray">ヘッド裏のシリアルナンバーで製造年を特定。Les Paul Standard、Custom、Studio等のグレード確認も重要です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">一括査定で複数社比較</h3><p className="text-sm text-warm-gray">Gibsonは業者によって得意不得意が大きく、同じモデルでも数万円の差が出ます。ヒカカク！で必ず複数社の見積もりを取ってください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定（実物確認）</h3><p className="text-sm text-warm-gray">ネックの反り、フレットの減り、塗装のクラック、ピックアップの動作など、Gibsonならではのチェックポイントを査定士が確認します。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">金額に同意すれば即日現金化。純正ハードケース・保証書・COA（Certificate of Authenticity）があれば査定額アップが期待できます。</p></div>
            </div>
          </div>

          <CtaBox />

          {/* Section 6: FAQ */}
          <h2 id="faq">Gibson買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Gibsonギターの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                Gibsonギターの買取相場はモデル・年式・状態により大きく異なります。島村楽器の掲示（2026年12月24日確認・状態の悪い方から良い方）では、50s Les Paul Standardが65,000〜116,000円、SG Standardが48,000〜85,000円、ES-335 Figuredが116,000〜206,000円、J-45 Standardが123,000〜201,000円です。正確な買取価格は複数業者に査定依頼して比較してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Gibsonのシリアルナンバーはどこにありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                Gibsonのシリアルナンバーは、ヘッド裏面に刻印されているのが一般的です。年式によって表記方法が異なり、1977年以降は8桁の数字で製造年・日・工場が特定できます。シリアルナンバーは査定時に必ず確認されるポイントです。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Gibson Epiphone（エピフォン）も高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                EpiphoneはGibson傘下のブランドで、本家Gibsonと比べると買取価格は低めです。イケベリユースが公開しているEpiphoneのエレキギターの買取実績119件は、中央値が24,000円（2,000〜240,000円）でした。Elitistシリーズは4件が106,000〜168,000円と高めです（税込・2026年12月25日確認）。出典：<a href="https://www.ikebe-gakki.com/Form/PurchaseResult/PurchaseResultList.aspx?cat=01_egt&rbid=10992" target="_blank" rel="nofollow noopener" className="underline">イケベリユース 買取実績</a>
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れたGibsonでも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、Gibsonは壊れていても、多くの場合買取が可能です。特にヘッド折れ（ネック折れ）はGibsonの構造上よく起きる症状で、修理が可能なため、多くの場合は値段がつきます。パーツ単体でも価値があるため、まずは査定に出してみることをおすすめします。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Gibsonを最も高く売る方法は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                Gibsonを最も高く売るには、(1)ヒカカク！で複数業者に一括査定を依頼する、(2)純正ハードケース・保証書・COA（認定証）を揃える、(3)弦を張り替えボディをクリーニングする、(4)改造している場合は純正パーツに戻す、の4つがポイントです。査定額は業者によって変わるため、比べてから決めてください。
              </div>
            </details>
          </div>

          {/* まとめ */}
          <h2>まとめ：Gibson買取は複数社比較が必須</h2>

          <p>Gibsonは中古市場で安定した需要があり、モデルや年式によっては非常に高額な買取が期待できるブランドです。しかし、<strong>業者によって査定額に大きな差が出る</strong>のもGibsonの特徴です。</p>

          <p>大切なGibsonを適正価格で売却するためのポイントをまとめると以下の通りです。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>状態が悪いGibsonを売りたい</strong> → ティファナで相談</li>
            <li><strong>自宅で安全に売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>まずはヒカカク！で複数社の査定額を比較し、ご自身のGibsonの本当の価値をご確認ください。査定は無料です。</p>

          <CtaBox />
        </div>

        {/* Related Articles */}
        <BrandSpotPrices brand="gibson" />
        <RelatedArticles
          currentSlug="gibson-kaitori"
          relatedSlugs={["guitar-kaitori", "fender-kaitori", "ibanez-kaitori", "martin-kaitori", "marshall-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori"]}
        />
      </article>
    </>
  );
}
