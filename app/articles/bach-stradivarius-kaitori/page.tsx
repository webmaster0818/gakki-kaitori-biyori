import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  title: "【2026年最新】バック ストラディバリの買取相場｜高く売るコツ・おすすめ業者",
  description: "バック ストラディバリの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）で型番・仕上げ別にまとめました。180ML37/25 SPは島村楽器で100,000〜157,000円、イシバシ楽器で110,000〜157,000円。C管やLボアの額も紹介します。",
  keywords: "バック ストラディバリ,Bach Stradivarius 買取,バック トランペット 買取,180ML 相場",
  alternates: { canonical: "/articles/bach-stradivarius-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】バック ストラディバリの買取相場｜高く売るコツ・おすすめ業者",
    description: "バック ストラディバリの買取相場・特徴・高く売るコツ・おすすめ業者を解説します。",
    url: "/articles/bach-stradivarius-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306e\u8cb7\u53d6\u76f8\u5834\u306f\u3044\u304f\u3089\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u578b\u756a\u3068\u4ed5\u4e0a\u3052\u3067\u5909\u308f\u308a\u307e\u3059\u30022026\u5e7412\u670828\u65e5\u6642\u70b9\u306e 180ML37/25 SP\uff08\u9280\u30e1\u30c3\u30ad\uff09\u306e\u63b2\u793a\u984d\u306f\u3001\u5cf6\u6751\u697d\u5668\u304c100,000\u301c157,000\u5186\uff08C\u301cA\u30e9\u30f3\u30af\uff09\u3001\u30a4\u30b7\u30d0\u30b7\u697d\u5668\u304c110,000\u301c157,000\u5186\uff08\u4e26\u54c1\u301c\u7f8e\u54c1\uff09\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u53e4\u3044\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u3067\u3082\u8cb7\u3044\u53d6\u3063\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u9700\u8981\u304c\u3042\u308b\u305f\u3081\u3001\u5e74\u5f0f\u304c\u53e4\u304f\u3066\u3082\u72b6\u614b\u6b21\u7b2c\u3067\u8cb7\u53d6\u306e\u5bfe\u8c61\u3068\u306a\u308b\u5834\u5408\u304c\u591a\u304f\u3042\u308a\u307e\u3059\u3002\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u4fa1\u5024\u304c\u8a55\u4fa1\u3055\u308c\u308b\u500b\u4f53\u3082\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u306b\u51fa\u3057\u3066\u307f\u308b\u3053\u3068\u3092\u304a\u3059\u3059\u3081\u3057\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u3092\u9ad8\u304f\u58f2\u308b\u306b\u306f\u3069\u3046\u3059\u308c\u3070\u3088\u3044\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"(1)\u8907\u6570\u696d\u8005\u306b\u4e00\u62ec\u67fb\u5b9a\u3057\u3066\u76f8\u898b\u7a4d\u3082\u308a\u3092\u53d6\u308b\u3001(2)\u7d14\u6b63\u30b1\u30fc\u30b9\u30fb\u4ed8\u5c5e\u54c1\u30fb\u4fdd\u8a3c\u66f8\u3092\u63c3\u3048\u308b\u3001(3)\u8efd\u3044\u6e05\u6383\u3067\u898b\u305f\u76ee\u3092\u6574\u3048\u308b\u3001(4)\u9700\u8981\u304c\u9ad8\u307e\u308b\u6642\u671f\u306b\u58f2\u308b\u3001\u306e4\u70b9\u304c\u57fa\u672c\u3067\u3059\u3002\u6df1\u3044\u4fee\u7406\u30fb\u6539\u9020\u306f\u81ea\u5206\u3067\u884c\u308f\u305a\u696d\u8005\u306b\u4efb\u305b\u3066\u304f\u3060\u3055\u3044\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u304f\u3066\u3082\u67fb\u5b9a\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u67fb\u5b9a\u30fb\u8cb7\u53d6\u306f\u53ef\u80fd\u3067\u3059\u304c\u3001\u7d14\u6b63\u30b1\u30fc\u30b9\u3084\u4ed8\u5c5e\u54c1\u304c\u63c3\u3063\u3066\u3044\u308b\u3068\u67fb\u5b9a\u984d\u304c\u4e0a\u304c\u308b\u50be\u5411\u304c\u3042\u308a\u307e\u3059\u3002\u53ef\u80fd\u306a\u7bc4\u56f2\u3067\u63c3\u3048\u3066\u304b\u3089\u67fb\u5b9a\u306b\u51fa\u3059\u306e\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306e\u6b63\u78ba\u306a\u67fb\u5b9a\u984d\u306f\u3069\u3053\u3067\u5206\u304b\u308a\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u76f8\u5834\u306f\u3042\u304f\u307e\u3067\u76ee\u5b89\u3067\u3059\u3002\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306e\u72b6\u614b\u306f\u500b\u4f53\u3054\u3068\u306b\u7570\u306a\u308b\u305f\u3081\u3001\u6b63\u78ba\u306a\u91d1\u984d\u306f\u30c8\u30e9\u30f3\u30da\u30c3\u30c8\u8cb7\u53d6\u30fbBach\u306b\u5bfe\u5fdc\u3057\u305f\u8cb7\u53d6\u696d\u8005\u306e\u7121\u6599\u67fb\u5b9a\u3067\u78ba\u8a8d\u3059\u308b\u306e\u304c\u78ba\u5b9f\u3067\u3059\u3002\u4e00\u62ec\u67fb\u5b9a\u306a\u3089\u8907\u6570\u793e\u306e\u91d1\u984d\u3092\u6bd4\u8f03\u3067\u304d\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u306e\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-28\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u30c8\u30e9\u30f3\u30da\u30c3\u30c8\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/trumpet-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Bach\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/bach-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"\u30d0\u30c3\u30af \u30b9\u30c8\u30e9\u30c7\u30a3\u30d0\u30ea\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/bach-stradivarius-kaitori/\"}]}" }} />
    </>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/trumpet-kaitori/" className="hover:text-accent transition-colors">トランペット買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/bach-kaitori/" className="hover:text-accent transition-colors">Bach買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">バック ストラディバリ買取</span></li>
      </ol>
    </nav>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-trumpet.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-trumpet-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Bach Strad買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">バック ストラディバリの買取相場と高く売るコツガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">バック（Bach）ストラディバリ（Stradivarius）は、プロ用トランペットの世界的スタンダードとして君臨する名器です。180ML37をはじめ多彩な仕様があり、中古買取でも高い人気と安定した需要があります。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">バック 180シリーズの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。ベルの型番（37・43・72）と仕上げで変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">180ML37/25 SP（銀メッキ）</td><td className="px-3 py-2">¥157,000／¥128,000／¥100,000</td><td className="px-3 py-2">¥157,000／¥134,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">180ML37/25 GL（ラッカー）</td><td className="px-3 py-2">¥170,000／¥139,000／¥108,000</td><td className="px-3 py-2">¥132,000／¥108,000／¥86,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">180ML43/25 SP</td><td className="px-3 py-2">¥172,000／¥140,000／¥109,000</td><td className="px-3 py-2">¥160,000／¥132,000／¥108,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">180MLV72 SP</td><td className="px-3 py-2">¥214,000／¥175,000／¥136,000</td><td className="px-3 py-2">¥220,000／¥183,000／¥147,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=180ML&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=180ML&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。イシバシ楽器は 43/25 と 72/25、MLV の 72 と 43 を1つの行で掲示しています。</p>
        </section>

        <ModelSpotPriceCard slug="bach-stradivarius-kaitori" modelName="Bach Stradivarius" />


        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#souba" className="hover:underline">バック ストラディバリの買取相場（年式・状態別の目安）</a></li>
            <li><a href="#spec" className="hover:underline">バック ストラディバリの特徴と人気の理由</a></li>
            <li><a href="#factors" className="hover:underline">買取価格を左右するポイント</a></li>
            <li><a href="#tips" className="hover:underline">バック ストラディバリを高く売るコツ</a></li>
            <li><a href="#vendors" className="hover:underline">おすすめ買取業者</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="souba">バック ストラディバリの買取相場（年式・状態別の目安）</h2>
          <p>ページ上部の表に無い仕様の掲示額です。同じ180でも、Lボアの 180L は定番の ML37 より低く、C管の C180ML は高い掲示額です。Mt. Vernon など古い年代の個体は2社の検索で掲示を確認できず、現物査定になります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">LT180ML37 SP（ライトウェイト）</td><td className="px-3 py-2">¥184,000／¥150,000／¥117,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">180ML37 GP（金メッキ）</td><td className="px-3 py-2">¥210,000／¥172,000／¥134,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C180ML239/25C SP（C管）</td><td className="px-3 py-2">¥244,000／¥200,000／¥155,000</td><td className="px-3 py-2">¥225,000／¥190,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C180L239/25C SP（C管）</td><td className="px-3 py-2">¥200,000／¥164,000／¥128,000</td><td className="px-3 py-2">¥190,000／¥160,000／¥135,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">180L 25/25 SP（Lボア）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥99,000／¥89,000／¥79,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">New York 7 SP</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥99,000／¥89,000／¥84,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=180ML&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=180ML&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">バック ストラディバリの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

          <h2 id="spec">バック ストラディバリの特徴と人気の理由</h2>
          <p>ストラディバリはアメリカ・バック社のプロ用ライン。豊かな響きと幅広い表現力で、オーケストラからジャズまで多くの奏者に使われます。</p>
          <p><strong>ベルの番号（37／72等）とボアサイズ（ML等）、仕上げ（ラッカー／銀メッキ）</strong>で仕様が分かれ、定番の180ML37が最も流通します。</p>
          <p>Mt Vernon期など古いヴィンテージは特に高評価。シリアルで製造年代が判別でき、状態とオリジナル度が査定を左右します。</p>

          <h2 id="factors">買取価格を左右するポイント（年式・製造国・カスタム・付属品）</h2>
          <p>バック ストラディバリの査定額は、次のようなポイントで変動します。査定前にチェックしておくと、適正価格での売却につながります。</p>
          <ul>
            <li><strong>仕様（ベル番号・ボア・仕上げ）</strong>: 人気仕様は加点。</li>
            <li><strong>製造年・シリアル</strong>: ヴィンテージは高評価。</li>
            <li><strong>外観・メッキ／ラッカーの状態</strong>: 摩耗・剥がれ。</li>
            <li><strong>へこみ・修理歴</strong>: バルブの動作とオリジナル度。</li>
            <li><strong>付属品</strong>: 純正ケース・マウスピース。</li>
          </ul>

          <h3>状態ランク別の査定額の目安</h3>
          <p>多くの買取業者は、外観・動作・付属品などを総合して状態ランクを判定します。同じバック ストラディバリでも、状態によって査定額は次のように差が出やすい傾向があります（あくまで一般的な目安です）。</p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">状態ランク</th><th className="px-4 py-3 text-left font-medium">目安となる評価比率</th><th className="px-4 py-3 text-left font-medium">主な状態</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">新品同様</td><td className="px-4 py-3 text-gold-dark font-bold">90〜100%</td><td className="px-4 py-3 text-warm-gray">使用感がほぼなく付属品も完備</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">非常に良い</td><td className="px-4 py-3 text-gold-dark font-bold">75〜90%</td><td className="px-4 py-3 text-warm-gray">わずかな使用感のみ。動作良好</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">良い</td><td className="px-4 py-3 text-gold-dark font-bold">55〜75%</td><td className="px-4 py-3 text-warm-gray">通常使用の傷あり。実用上問題なし</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">並</td><td className="px-4 py-3 text-gold-dark font-bold">35〜55%</td><td className="px-4 py-3 text-warm-gray">目立つ傷や経年劣化が見られる</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">難あり</td><td className="px-4 py-3 text-gold-dark font-bold">10〜35%</td><td className="px-4 py-3 text-warm-gray">要修理・付属品欠品など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※比率は同型同年式を基準とした一般的な目安で、バック ストラディバリの実際の査定額を示すものではありません。最終的な金額は実物確認で決まります。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">バック ストラディバリの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h2 id="tips">バック ストラディバリを高く売るコツ</h2>
          <ol>
            <li><strong>複数業者で相見積もりを取る</strong>: 1社だけで決めず、一括査定で最高値を比較してください。</li>
            <li><strong>純正ケース・付属品・保証書を揃える</strong>: オリジナルの付属品が揃うほど査定はプラスに働きます。</li>
            <li><strong>軽い清掃で見た目を整える</strong>: ほこり・指紋を拭き取る程度に。深い修理や改造は自分で行わず業者に任せます。</li>
            <li><strong>正確な型番・製造番号を伝える</strong>: バック ストラディバリは仕様・年式で価格が変わるため、製造番号やシリアルを確認しておいてください。</li>
            <li><strong>需要が高まる時期に売る</strong>: 新生活前（1〜3月）や文化祭シーズン（9〜10月）は中古需要が高まりやすい傾向があります。</li>
          </ol>

          <h2 id="vendors">バック ストラディバリのおすすめ買取業者</h2>
          <p>バック ストラディバリを売るなら、楽器の専門知識を持つ業者を選ぶことが大切です。以下の3社は手数料無料で査定でき、当サイトでも案内している買取サービスです。</p>

        <h3>ヒカカク！ ── 一括査定で最高値を見つける</h3>
        <ServiceCapture id="hikakaku" />
        <p>ヒカカク！は複数の買取業者に一度に査定を依頼できる一括査定サービスです。バック ストラディバリは専門業者ごとに評価が分かれるため、相見積もりで最高値を引き出せます。</p>
        <h3>ウリエル ── 大型・繊細な楽器も出張買取</h3>
        <ServiceCapture id="uriel" />
        <p>ウリエルは出張買取に対応しており、ピアノ・アンプ・ドラムなど運搬が難しい楽器も自宅で査定・搬出してもらえます。</p>
        <h3>ティファナ ── 店頭・宅配で手軽に現金化</h3>
        <ServiceCapture id="tifana" />
        <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>
        <p>ティファナの店舗は東京都と埼玉県だけで、公式の「店舗一覧」では19店舗（東京都16・埼玉県3）です。このうち店頭買取ができるのは公式の「買取店舗一覧」（店頭買取ページ）の17店舗（東京都15・埼玉県2〔川口店・イオンモール上尾店〕。Reuse&amp;Vintage 豪徳寺店とイオンモール川口前川店は販売のみ。2026年10月24日確認）で、予約不要・その場で現金払い。店頭・宅配での査定に対応しています。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">バック ストラディバリの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h3>バック ストラディバリ買取の基本的な流れ</h3>
          <p>バック ストラディバリを売却するときは、次のステップで進めるとスムーズです。</p>
          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h4 className="font-bold text-sm mb-1">型番・製造番号と状態を確認</h4><p className="text-sm text-warm-gray">バック ストラディバリは仕様・年式で評価が変わります。本体の型番や製造番号、傷・動作の状態、付属品の有無を整理しておいてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h4 className="font-bold text-sm mb-1">一括査定で複数社に依頼</h4><p className="text-sm text-warm-gray">ヒカカク！などで複数業者に一括査定を依頼し、概算額を比較します。1社だけの提示額で判断しないことが大切です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h4 className="font-bold text-sm mb-1">買取方法を選ぶ（出張・店頭・宅配）</h4><p className="text-sm text-warm-gray">大型・繊細な楽器は出張買取、手軽さ重視なら店頭・宅配など、バック ストラディバリに合った方法を選びます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h4 className="font-bold text-sm mb-1">実物査定・買取成立</h4><p className="text-sm text-warm-gray">実物確認の上で正式な査定額が提示されます。金額に納得できれば買取成立。複数社の最高値を基準に交渉するのがおすすめです。</p></div>
            </div>
          </div>

          <h2 id="faq">バック ストラディバリ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">バック ストラディバリの買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">型番と仕上げで変わります。2026年12月28日時点の 180ML37/25 SP（銀メッキ）の掲示額は、島村楽器が100,000〜157,000円（C〜Aランク）、イシバシ楽器が110,000〜157,000円（並品〜美品）です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">古いバック ストラディバリでも買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、バック ストラディバリは中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。まずは無料査定に出してみることをおすすめします。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">バック ストラディバリを高く売るにはどうすればよいですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">(1)複数業者に一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">バック ストラディバリの付属品がなくても査定してもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">本体のみでも査定・買取は可能ですが、純正ケースや付属品が揃っていると査定額が上がる傾向があります。可能な範囲で揃えてから査定に出すのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">バック ストラディバリの正確な査定額はどこで分かりますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">相場はあくまで目安です。バック ストラディバリの状態は個体ごとに異なるため、正確な金額はトランペット買取・Bachに対応した買取業者の無料査定で確認するのが確実です。一括査定なら複数社の金額を比較できます。</div>
            </details>
          </div>

          <h2>まとめ：バック ストラディバリは相場の把握と複数社比較が高額売却の鍵</h2>
          <p>バック ストラディバリは中古市場でも需要があり、年式・状態・付属品の条件が揃えば手堅い査定が期待できます。ただし掲載した相場はあくまで目安です。正確な金額は無料査定で確認し、複数社を比較して最高値を狙ってください。</p>
          <p>より広い視点での相場や売り方は、親カテゴリの<Link href="/articles/trumpet-kaitori/" className="text-accent hover:underline">トランペット買取ガイド</Link>と、メーカー別の<Link href="/articles/bach-kaitori/" className="text-accent hover:underline">Bach買取相場ガイド</Link>もあわせてご覧ください。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">バック ストラディバリの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>
        </div>

        <RelatedArticles currentSlug="bach-stradivarius-kaitori" relatedSlugs={["trumpet-kaitori", "bach-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "satei-yomikata", "gakki-kaitori-sagi"]} />
      </article>
    </>
  );
}
