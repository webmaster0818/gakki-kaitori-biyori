import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/martin-kaitori/' },
  title: "Martin（マーティン/マーチン）買取｜D-28の買取価格・中古相場とおすすめ3社【2026年12月】",
  description:
    "Martin（マーティン/マーチン）D-28 Standardの掲示買取価格は島村楽器11.9万〜21.1万円・イシバシ楽器17万〜21.5万円（2026年12月26日確認）、ヤフオク落札の中古相場は中央値約25.4万円。D-45・000-28の価格とおすすめ3社も比較。",
  openGraph: { images: ["/og-image.png"], 
    title: "Martin（マーティン/マーチン）買取｜D-28の買取価格・中古相場とおすすめ3社【2026年12月】",
    description: "Martinアコギの買取相場の目安とおすすめ3社を比較します。モデル別相場から高く売るコツまで。",
  },
};

function Breadcrumb() {
  const items = [{ name: "ホーム", href: "/" }, { name: "Martin買取", href: "/articles/martin-kaitori/" }];
  return (<nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3"><ol className="flex flex-wrap items-center text-xs text-warm-gray">{items.map((item, i) => (<li key={item.href} className="flex items-center">{i > 0 && <span className="breadcrumb-sep" />}{i === items.length - 1 ? (<span className="text-foreground font-medium">{item.name}</span>) : (<Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>)}</li>))}</ol></nav>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のMartinギターの買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: "Martin D-28の買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "Martin D-28の買取相場は、現行のD-28 Standardで約12万〜21万円です（島村楽器 11.9万〜21.1万円・イシバシ楽器 17万〜21.5万円の掲示額、2026年12月26日確認）。1960年代のD-28は、Yahoo!オークションで63.1万〜69.5万円の落札例があります。年式・状態・ハカランダ（ブラジリアンローズウッド）の有無が価格を大きく左右します。" } },
    { "@type": "Question", name: "Martin D-28の中古相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "Yahoo!オークションの落札価格を2026年11月15日に集計すると、D-28 Standardは中央値約25.4万円（19件・20.6万〜32万円）、年式を問わないD-28は中央値約22.1万円（87件・12.5万〜31.8万円）でした。店の買取価格とは別の、中古で売買された価格です。" } },
    { "@type": "Question", name: "Martin D-45の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "Martin D-45はMartinの最高峰モデルで、現行のD-45 Standardで約46万〜81万円（島村楽器・イシバシ楽器の掲示額、2026年12月26日確認）です。ヴィンテージは、1971年製のD-45がYahoo!オークションで約220万円で落札された例があります。" } },
    { "@type": "Question", name: "Martinのギターを高く売るコツは？", acceptedAnswer: { "@type": "Answer", text: "複数業者に査定を依頼する、純正ハードケースを揃える、湿度管理の良さをアピールする、ネック反りがないか確認する、シリアルナンバーで年式を伝える、の5つがポイントです。Martinはケースの有無で大きく査定が変わります。" } },
    { "@type": "Question", name: "ヴィンテージMartinの価値はどのように判断しますか？", acceptedAnswer: { "@type": "Answer", text: "ヴィンテージMartinの価値は、年式（シリアルナンバーで特定）、使用木材（特にハカランダの有無）、オリジナルパーツの残存率、ネック状態、リペア歴で判断されます。1969年以前のハカランダモデルは特に高額です。" } },
    { "@type": "Question", name: "Martin以外のアコギブランドとの買取価格の違いは？", acceptedAnswer: { "@type": "Answer", text: "Martinはアコースティックギターのトップブランドであり、同クラスのTaylorやGibsonアコギと比較しても、中古市場での人気が高く安定した買取価格がつきます。特にD-28とD-45はアコギの定番として不動の地位を確立しています。" } },
  ]};
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年12月最新】Martin買取おすすめ3社比較｜アコギの王様の相場・高く売るコツ", datePublished: "2026-04-26", dateModified: "2026-12-26", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年12月最新】Martin買取おすすめ3社比較｜アコギの王様の相場と高く売るコツ\", \"item\": \"https://gakkikaitori-biyori.com/articles/martin-kaitori/\"}]}" }} /></>);
}

export default function MartinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-acoustic-guitar.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-acoustic-guitar-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Martin買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年12月最新】Martin買取おすすめ3社比較｜アコギの王様の相場と高く売るコツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Martin（マーティン/マーチン）のアコースティックギターを売りたい方へ。本記事では、Martin製アコギの買取に強い3社を比較し、D-28・D-45・000-28などモデル別の買取相場、ヴィンテージMartinの価値、高く売るコツまで詳しく解説します。1833年創業の老舗ブランドMartinは、アコースティックギターの世界で「王様」と称される存在です。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月26日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">Martin主要モデルの掲示買取価格（2026年12月26日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。店によって差があるので、売る前に比べてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 Standard</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥215,000／¥195,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HD-28 Standard</td><td className="px-3 py-2">¥301,000／¥244,000／¥169,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">000-28 Standard</td><td className="px-3 py-2">¥301,000／¥244,000／¥169,000</td><td className="px-3 py-2">¥260,000／¥235,000／¥210,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-45 Standard</td><td className="px-3 py-2">¥813,000／¥661,000／¥457,000</td><td className="px-3 py-2">¥700,000／¥620,000／¥540,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※2026年12月26日に<a href="https://www.shimamura.co.jp/used/search.html?cat=1&inst=&brand=112&model=D-28&num=20&pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>と<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Martin%20D-28&sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>で確認（税込）。両社とも目安で、買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、付属品の欠品は減額です。イシバシ楽器の表記はD-28が「Standard (2017-)」、ほかが「Standard (2018-)」のモデルです。島村楽器のD-28 Standardは、以前の掲載で別の行（D-28(AT)・左利き用）の ¥264,000／¥214,000／¥148,000 を載せていたため訂正しました。</p>
          <h3 id="chuko-souba" className="font-bold text-base mt-5 mb-2">Martin D-28の中古相場（ヤフオクの落札価格）</h3>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">「D-28 中古 相場」の目安として、Yahoo!オークションで落札済みの出品を当サイトが2026年11月15日に集計した値です。中古で売買された実際の価格で、上の買取価格（店が買い取る額）とは別物です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">検索語</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札価格の中央値</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">範囲</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">件数</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Martin D-28 Standard</td><td className="px-3 py-2">約25.4万円</td><td className="px-3 py-2">¥205,700〜¥320,000</td><td className="px-3 py-2">19件</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Martin D-28（年式を問わず）</td><td className="px-3 py-2">約22.1万円</td><td className="px-3 py-2">¥125,400〜¥318,000</td><td className="px-3 py-2">87件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=Martin+D-28+Standard" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場</a>（落札済みの検索結果・最大150件）から、同じ出品の重複と外れ値（四分位範囲の1.5倍の外側）を除いて集計（2026年11月15日）。出品タイトルによる部品・ケースのみ等の除外はしていません。年式・状態・付属品の違いは区別していません。販売店の中古販売価格ではありません。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#kakaku" className="hover:underline">主要モデルの掲示買取価格・D-28の中古相場</a></li>
            <li><a href="#about" className="hover:underline">Martinブランドの特徴</a></li>
            <li><a href="#dreadnought" className="hover:underline">ドレッドノートの買取相場</a></li>
            <li><a href="#other" className="hover:underline">その他モデルの買取相場</a></li>
            <li><a href="#vintage" className="hover:underline">ヴィンテージMartinの価値</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較</a></li>
            <li><a href="#tips" className="hover:underline">高く売るコツ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/martin-000-kaitori/" className="text-accent-dark underline">マーティン 000-28の買取相場</a></li>
              <li><a href="/articles/martin-d28-kaitori/" className="text-accent-dark underline">マーチン D-28買取相場</a></li>
              <li><a href="/articles/martin-d45-kaitori/" className="text-accent-dark underline">マーティン D-45の買取相場</a></li>
            </ul>
          </div>

          <h2 id="about">Martinブランドの特徴 ── アコースティックギターの原点</h2>
          <p>C.F. Martin & Company（マーティン）は1833年にドイツ移民のクリスチャン・フレデリック・マーティンがアメリカ・ペンシルベニア州で創業したアコースティックギターメーカーです。<strong>ドレッドノートボディの発明者</strong>として知られ、アコースティックギターの歴史そのものを作ってきたブランドです。</p>
          <p>Martinの特徴は、スプルーストップ＋ローズウッド（またはマホガニー）サイド＆バックの伝統的な構造と、長年の経験に裏打ちされた<strong>「鳴り」の良さ</strong>です。新品の時点から豊かな音量と深みのある音色を持ち、弾き込むほどに音が育っていくのがMartinギターの魅力です。</p>
          <p>中古市場では、Martinは<strong>アコースティックギターブランドの中で最も安定した買取価格</strong>を誇ります。特にD-28、D-45、000-28は中古でも非常に人気が高く、状態が良ければ高額買取が確実です。</p>

          <CtaBox />

          <h2 id="dreadnought">Martinドレッドノートシリーズの買取相場</h2>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 Standard</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥215,000／¥195,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HD-28 Standard</td><td className="px-3 py-2">¥301,000／¥244,000／¥169,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-45 Standard</td><td className="px-3 py-2">¥813,000／¥661,000／¥457,000</td><td className="px-3 py-2">¥700,000／¥620,000／¥540,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-35 Standard</td><td className="px-3 py-2">¥285,000／¥232,000／¥160,000</td><td className="px-3 py-2">¥220,000／¥200,000／¥180,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-18 Standard</td><td className="px-3 py-2">¥235,000／¥191,000／¥132,000</td><td className="px-3 py-2">¥170,000／¥155,000／¥135,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-16E</td><td className="px-3 py-2">¥146,000／¥119,000／¥82,000</td><td className="px-3 py-2">¥115,000／¥105,000／¥95,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-X2E</td><td className="px-3 py-2">¥50,000／¥41,000／¥28,000（D-X2E-01）</td><td className="px-3 py-2">¥53,000／¥48,000／¥43,000（D-X2E-01）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=D-18&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Martin%20D-18&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月26日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認できなかったものです。</p>

          <h2 id="other">その他モデルの買取相場</h2>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">000-28 Standard</td><td className="px-3 py-2">¥301,000／¥244,000／¥169,000</td><td className="px-3 py-2">¥260,000／¥235,000／¥210,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">OM-28 Standard</td><td className="px-3 py-2">¥285,000／¥232,000／¥160,000</td><td className="px-3 py-2">¥240,000／¥217,000／¥192,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">00-18</td><td className="px-3 py-2">¥235,000／¥191,000／¥132,000</td><td className="px-3 py-2">¥110,000／¥105,000／¥94,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GPC-16E Mahogany</td><td className="px-3 py-2">¥133,000／¥108,000／¥75,000</td><td className="px-3 py-2">¥120,000／¥110,000／¥95,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">LX1R（Little Martin）</td><td className="px-3 py-2">¥25,000／¥20,000／¥14,000</td><td className="px-3 py-2">¥26,000／¥23,000／¥20,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=OM-28&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Martin%2000-18&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月26日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認できなかったものです。</p>

          <h2 id="vintage">ヴィンテージMartinの価値</h2>
          <p>Martinギターの中古市場で最も注目されるのがヴィンテージモデルです。特に<strong>1969年以前のハカランダ（ブラジリアンローズウッド）を使用したモデル</strong>は、木材の希少性から非常に高額で取引されています。</p>
          <ul>
            <li><strong>1960年代のD-28（ハカランダ期）</strong>：1966年製 ¥631,000・1967年製 ¥694,925・1969年製 ¥649,088</li>
            <li><strong>1970年代のD-28（インディアンローズウッドに変更後）</strong>：¥173,000〜¥342,100（1970〜1979年製の8件）</li>
            <li><strong>1971年製のD-45</strong>：¥2,203,000</li>
            <li><strong>1948年製のD-18</strong>：¥881,101</li>
          </ul>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=Martin+D-28" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場</a>（2026年6月末〜12月の落札・2026年12月26日確認。年式は出品タイトルの記載）。売買された価格で、店の買取額ではありません。1930〜40年代のプリウォーD-28・D-45は、買取価格の掲示も落札例も見つからなかったため、金額を載せていません。</p>
          <p>ヴィンテージMartinを売る場合は、<strong>その価値を正しく評価できる専門業者に査定を依頼することが極めて重要</strong>です。一般的なリサイクルショップでは、ヴィンテージの価値が正しく査定されないリスクがあります。ヒカカク！で楽器専門の業者に査定を出してください。</p>

          <CtaBox />

          <h2 id="comparison">Martin買取おすすめ3社を比較</h2>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">項目</th><th className="px-4 py-3 text-left font-medium">ヒカカク！</th><th className="px-4 py-3 text-left font-medium">ティファナ</th><th className="px-4 py-3 text-left font-medium">ウリエル</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定（複数業者）</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取中心</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">Martin対応</td><td className="px-4 py-3 text-gold-dark font-bold">専門業者多数</td><td className="px-4 py-3">アコギを強化買取（マーチン等）</td><td className="px-4 py-3">マーチンの買取例あり</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい</td><td className="px-4 py-3">手軽に売りたい</td><td className="px-4 py-3">自宅で完結したい</td></tr>
              </tbody>
            </table>
          </div>
          <p>Martinギターは高額品が多いため、<strong>ヒカカク！の一括査定で複数の楽器専門業者から見積もりを取る</strong>のが最もおすすめです。業者間で競争が生まれるため、1社に出すより高い買取価格になりやすくなります。</p>

          <h2 id="tips">Martinギターを高く売る5つのコツ</h2>
          <h3>コツ1: 純正ハードケースは必須</h3>
          <p>Martinの純正ハードケースは、<strong>査定の対象になる付属品</strong>です。島村楽器は付属品の欠品を減額の対象としているため、必ずケース付きで査定に出してください。</p>
          <h3>コツ2: シリアルナンバーで年式を特定</h3>
          <p>Martinはヘッド裏やネックブロックにシリアルナンバーが刻印されています。年式によって使用木材や製造方法が異なるため、正確な年式情報は査定額に直結します。</p>
          <h3>コツ3: 湿度管理の良さをアピール</h3>
          <p>Martinギターは木材が非常にデリケートです。適切な湿度（45〜55%）で保管されていた場合、ネックの反りやボディの変形が少なく、高評価につながります。加湿器を使用していた場合はその旨を伝えてください。</p>
          <h3>コツ4: 複数業者に査定を依頼する</h3>
          <p>Martinの買取価格は業者によって大きく異なります。特にヴィンテージモデルは、業者の専門性によって査定額に差が出ます。必ずヒカカク！で複数社の見積もりを比較してください。</p>
          <h3>コツ5: リペア歴を正確に伝える</h3>
          <p>ネックリセットやブレイシング修理などのリペア歴は、隠さずに伝えてください。適切なリペアが施されている場合は、むしろプラス評価になることもあります。</p>

          <CtaBox />

          <h2 id="faq">Martin買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Martin D-28の買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">現行のD-28 Standardで約12万〜21万円です（島村楽器 11.9万〜21.1万円・イシバシ楽器 17万〜21.5万円の掲示額、2026年12月26日確認）。1960年代のD-28は、Yahoo!オークションで63.1万〜69.5万円の落札例があります。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Martin D-28の中古相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Yahoo!オークションの落札価格を2026年11月15日に集計すると、D-28 Standardは中央値約25.4万円（19件・20.6万〜32万円）、年式を問わないD-28は中央値約22.1万円（87件・12.5万〜31.8万円）でした。店の買取価格とは別の、中古で売買された価格です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Martin D-45の買取相場は？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">現行のD-45 Standardで約46万〜81万円（島村楽器・イシバシ楽器の掲示額、2026年12月26日確認）です。ヴィンテージは、1971年製のD-45がYahoo!オークションで約220万円で落札された例があります。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Martinのギターを高く売るコツは？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">純正ハードケースを揃える、シリアルナンバーで年式を特定する、複数業者に査定を依頼する、の3つが特に重要です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">ヴィンテージMartinの価値はどのように判断しますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">年式、使用木材（特にハカランダの有無）、オリジナルパーツの残存率、ネック状態、リペア歴で判断されます。1969年以前のハカランダモデルは特に高額です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Martin以外のアコギとの買取価格の違いは？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Martinはアコギのトップブランドで、同クラスのTaylorやGibsonアコギと比較しても安定した買取価格がつきます。特にD-28とD-45は定番として不動の人気です。</div></details>
          </div>

          <h2>まとめ：Martinギターは専門業者への査定が必須</h2>
          <p>Martinはアコースティックギターの王様であり、中古市場でも非常に高い価値を持ちます。特にヴィンテージモデルは、その価値を正しく評価できる専門業者に査定を依頼することが重要です。</p>
          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取</li>
            <li><strong>自宅で完結したい</strong> → ウリエルで出張買取</li>
          </ul>
          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="martin-kaitori"
          relatedSlugs={["guitar-kaitori", "gibson-kaitori", "fender-kaitori", "ibanez-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "saxophone-kaitori"]}
        />
      </article>
    </>
  );
}
