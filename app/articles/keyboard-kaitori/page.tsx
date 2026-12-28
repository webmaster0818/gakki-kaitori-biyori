import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/keyboard-kaitori/' },
  title: "【2026年最新】キーボード・シンセサイザー買取おすすめ3社比較｜相場ガイド",
  description:
    "キーボード・シンセサイザー買取のおすすめ業者3社を比較します。島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）はKORG KRONOS2 61鍵がAランク90,000円・美品140,000円。Nord・Roland・YAMAHA・Moogやビンテージの額も紹介します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】キーボード・シンセサイザー買取おすすめ3社比較｜相場ガイド",
    description: "キーボード・シンセサイザー買取のおすすめ業者3社を比較します。種類別・ブランド別の買取相場から高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "キーボード・シンセ買取おすすめ", href: "/articles/keyboard-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のキーボード・シンセの買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "キーボードとデジタルピアノの違いは何ですか？", acceptedAnswer: { "@type": "Answer", text: "キーボードは多種多様な音色を出せる電子楽器で、61鍵や76鍵のモデルが中心です。デジタルピアノ（電子ピアノ）はピアノの音色・タッチに特化した88鍵のモデルです。シンセサイザーは音作りに特化した電子楽器で、キーボードの一種です。買取では別カテゴリとして扱われるのが一般的です。" } },
      { "@type": "Question", name: "シンセサイザーの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "機種で変わります。2026年12月28日時点の掲示額（Aランク／美品）は、KORG KRONOS2 61鍵が島村楽器90,000円・イシバシ楽器140,000円、Roland FANTOM-6 が185,000円・150,000円、Moog Subsequent 37 が165,000円・150,000円です。ビンテージの Moog Minimoog は、イシバシ楽器の美品で400,000円です。" } },
      { "@type": "Question", name: "ビンテージシンセは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "動作と状態しだいで高く売れます。イシバシ楽器の掲示額（美品・2026年12月28日確認）は、Roland Jupiter-8 が600,000円、Sequential Prophet-5 Rev.2 が500,000円、Moog Minimoog が400,000円です。同じ Jupiter-8 でも並品は100,000円なので、全機能が動くかを確認してから査定に出してください。" } },
      { "@type": "Question", name: "キーボードの付属品は査定に影響しますか？", acceptedAnswer: { "@type": "Answer", text: "はい、付属品は査定額に大きく影響します。特に専用ケース（ソフトケース/ハードケース）、電源アダプター、サステインペダル、譜面台は重要です。電源アダプターがないと動作確認ができないため、大幅な減額になることがあります。" } },
      { "@type": "Question", name: "キーボード買取にかかる費用はありますか？", acceptedAnswer: { "@type": "Answer", text: "本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】キーボード・シンセサイザー買取おすすめ3社比較｜相場ガイド",
    datePublished: "2026-04-18",
    dateModified: "2026-12-28",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】キーボード・シンセサイザー買取おすすめ3社比較｜相場・ビンテージの価値を解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/keyboard-kaitori/\"}]}" }} />
    </>
  );
}

export default function KeyboardKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-keyboard.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-keyboard-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">キーボード買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">シンセサイザー</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】キーボード・シンセサイザー買取おすすめ3社比較｜相場・ビンテージの価値を解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            キーボードやシンセサイザーを売りたいものの、適正価格がわからない方へ。本記事では、キーボード・シンセサイザー買取の人気3サービスを比較し、ステージピアノ・ワークステーション・アナログシンセの買取相場、デジタルピアノとの違い、KORG・Roland・YAMAHA・Nord・Moogなどブランド別の相場目安、そしてビンテージシンセの驚くべき価値について詳しく解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">人気機種の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。機種によって、高い店が入れ替わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Stage 4 88</td><td className="px-3 py-2">¥418,000／¥362,000／¥279,000</td><td className="px-3 py-2">¥380,000／¥330,000／¥270,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KORG KRONOS2 61鍵</td><td className="px-3 py-2">¥90,000／¥76,000／¥56,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Roland FANTOM-6</td><td className="px-3 py-2">¥185,000／¥160,000／¥123,000</td><td className="px-3 py-2">¥150,000／¥120,000／¥90,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA MONTAGE6</td><td className="px-3 py-2">¥161,000／¥139,000／¥104,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA CP88</td><td className="px-3 py-2">¥114,000／¥96,000／¥70,000</td><td className="px-3 py-2">¥105,000／¥90,000／¥72,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Moog Subsequent 37</td><td className="px-3 py-2">¥165,000／¥143,000／¥110,000</td><td className="px-3 py-2">¥150,000／¥128,000／¥105,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KORG minilogue xd</td><td className="px-3 py-2">¥33,000／¥28,000／¥21,000</td><td className="px-3 py-2">¥33,000／¥27,500／¥22,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=KRONOS2&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Nord%20Stage&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。他の機種も同じ検索で型番を入れて確認できます。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#difference" className="hover:underline">キーボード・シンセとデジタルピアノの違い</a></li>
            <li><a href="#market-price" className="hover:underline">キーボード・シンセ買取相場（種類別）</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#brand-price" className="hover:underline">ブランド別買取相場</a></li>
            <li><a href="#vintage" className="hover:underline">ビンテージシンセの価値</a></li>
            <li><a href="#flow" className="hover:underline">キーボード買取の流れ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="difference">キーボード・シンセサイザーとデジタルピアノの違い</h2>

          <p>買取に出す前に、お手持ちの楽器がどのカテゴリに該当するかをご確認ください。買取市場では<strong>キーボード/シンセサイザーとデジタルピアノ（電子ピアノ）は別カテゴリ</strong>として扱われるのが一般的です。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">種類</th>
                  <th className="px-4 py-3 text-left font-medium">特徴</th>
                  <th className="px-4 py-3 text-left font-medium">鍵盤数</th>
                  <th className="px-4 py-3 text-left font-medium">代表製品</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">キーボード</td><td className="px-4 py-3">多彩な音色・伴奏機能</td><td className="px-4 py-3">61〜76鍵</td><td className="px-4 py-3 text-warm-gray">YAMAHA PSR、CASIO CTK</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">シンセサイザー</td><td className="px-4 py-3">音作り・音色合成に特化</td><td className="px-4 py-3">25〜88鍵</td><td className="px-4 py-3 text-warm-gray">KORG minilogue、Roland JUNO</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ワークステーション</td><td className="px-4 py-3">シンセ＋シーケンサー＋サンプラー</td><td className="px-4 py-3">61〜88鍵</td><td className="px-4 py-3 text-warm-gray">KORG KRONOS、YAMAHA MONTAGE</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">ステージピアノ</td><td className="px-4 py-3">ライブ向け高品質ピアノ音</td><td className="px-4 py-3">73〜88鍵</td><td className="px-4 py-3 text-warm-gray">Nord Stage、Roland RD</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">デジタルピアノ</td><td className="px-4 py-3">ピアノの代替に特化</td><td className="px-4 py-3">88鍵</td><td className="px-4 py-3 text-warm-gray">YAMAHA CLP、Roland HP</td></tr>
              </tbody>
            </table>
          </div>

          <p>デジタルピアノ（電子ピアノ）の買取については、<Link href="/articles/denshi-piano-kaitori/" className="text-accent hover:underline">電子ピアノ買取おすすめ</Link>の記事で詳しく解説しています。本記事ではキーボード・シンセサイザー・ワークステーション・ステージピアノに焦点を当てます。</p>

          <CtaBox />

          <h2 id="market-price">キーボード・シンセサイザー買取相場（種類別）</h2>

          <h3>ステージピアノの買取相場</h3>

          <p>ステージピアノはライブ演奏向けの高品質な鍵盤楽器で、ピアノ音色の質とタッチ感に優れています。特にNord StageシリーズとRoland RDシリーズは高い人気を誇り、安定した買取価格がつきます。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Stage 4 88</td><td className="px-3 py-2">¥418,000／¥362,000／¥279,000</td><td className="px-3 py-2">¥380,000／¥330,000／¥270,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Stage 3 88</td><td className="px-3 py-2">¥184,000／¥154,000／¥107,000</td><td className="px-3 py-2">¥200,000／¥170,000／¥140,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Piano 5 88</td><td className="px-3 py-2">¥307,000／¥271,000／¥217,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Roland RD-2000</td><td className="px-3 py-2">¥44,000／¥33,000／¥16,000</td><td className="px-3 py-2">¥95,000／¥81,000／¥67,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA CP88</td><td className="px-3 py-2">¥114,000／¥96,000／¥70,000</td><td className="px-3 py-2">¥105,000／¥90,000／¥72,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Nord&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Nord%20Stage&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h3>ワークステーション・シンセサイザーの買取相場</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KORG KRONOS2 61鍵</td><td className="px-3 py-2">¥90,000／¥76,000／¥56,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KORG NAUTILUS-61</td><td className="px-3 py-2">¥104,000／¥89,000／¥67,000</td><td className="px-3 py-2">¥75,000／¥64,000／¥53,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA MONTAGE6</td><td className="px-3 py-2">¥161,000／¥139,000／¥104,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA MODX6</td><td className="px-3 py-2">¥54,000／¥46,000／¥34,000</td><td className="px-3 py-2">¥52,000／¥44,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Roland FANTOM-6</td><td className="px-3 py-2">¥185,000／¥160,000／¥123,000</td><td className="px-3 py-2">¥150,000／¥120,000／¥90,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Roland JUNO-DS61</td><td className="px-3 py-2">¥40,000／¥35,000／¥27,000</td><td className="px-3 py-2">¥40,000／¥34,000／¥28,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KORG minilogue xd</td><td className="px-3 py-2">¥33,000／¥28,000／¥21,000</td><td className="px-3 py-2">¥33,000／¥27,500／¥22,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Roland JD-Xi</td><td className="px-3 py-2">¥21,000／¥17,000／¥12,000</td><td className="px-3 py-2">¥24,000／¥21,000／¥18,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=KRONOS2&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=MONTAGE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。現行の MONTAGE M・MODX M・FANTOM-6 EX は別の行で、額が違います。</p>

          <h3>アナログシンセサイザーの買取相場</h3>

          <p>アナログシンセサイザーは近年のアナログ復興ブームにより、中古市場での価値が急上昇しています。特にMoogやSequentialなどの名門ブランドの製品は高額買取が期待できます。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Moog Subsequent 37</td><td className="px-3 py-2">¥165,000／¥143,000／¥110,000</td><td className="px-3 py-2">¥150,000／¥128,000／¥105,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Moog Grandmother</td><td className="px-3 py-2">¥89,000／¥75,000／¥54,000</td><td className="px-3 py-2">¥70,000／¥60,000／¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Sequential Prophet-6</td><td className="px-3 py-2">¥232,000／¥196,000／¥142,000</td><td className="px-3 py-2">¥200,000／¥170,000／¥140,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Sequential Prophet Rev2 16V</td><td className="px-3 py-2">¥196,000／¥166,000／¥120,000</td><td className="px-3 py-2">¥170,000／¥100,000／¥80,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Lead 4</td><td className="px-3 py-2">¥50,000／¥40,000／¥25,000</td><td className="px-3 py-2">¥75,000／¥64,000／¥53,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Prophet&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Prophet&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="comparison">キーボード・シンセ買取おすすめ3社を比較</h2>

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
                <tr className="bg-white"><td className="px-4 py-3 font-medium">対応機種</td><td className="px-4 py-3">全般対応</td><td className="px-4 py-3">全般対応</td><td className="px-4 py-3">全般対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">ビンテージシンセを売りたい人</td><td className="px-4 py-3">コンパクト機材を手軽に売りたい人</td><td className="px-4 py-3">88鍵など大型機材を売りたい人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── ビンテージシンセの適正価格がわかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！では複数の買取業者に一括で査定依頼ができます。特にビンテージシンセや高額なワークステーションは、<strong>店によって掲示額が大きく違います</strong>。たとえば KRONOS2 61鍵（Aランク／美品）は、島村楽器が90,000円、イシバシ楽器が140,000円と、50,000円の差があります（2026年12月28日確認）。</p>

          <h3>ティファナ ── コンパクトな機材の宅配買取に便利</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>ティファナは出張・店頭・宅配の3方式に対応。25鍵〜61鍵のコンパクトなシンセサイザーやMIDIキーボードは、宅配買取で手軽に売却できます。梱包キットも無料で提供されるため、箱がなくても安心です。</p>

          <h3>ウリエル ── 88鍵ステージピアノも出張買取で楽々</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルの出張買取は、<strong>88鍵のステージピアノやワークステーションなど重量のある機材の売却に最適</strong>です。Nord Stage（約20kg）やKORG KRONOS（約25kg）など、持ち運びが困難な機材も自宅から売却できます。</p>

          <CtaBox />

          <h2 id="brand-price">主要ブランド別 キーボード・シンセ買取相場ガイド</h2>

          <h3>KORG（コルグ）の買取相場</h3>

          <p>KORGは日本を代表するシンセサイザーメーカーで、KRONOSシリーズを筆頭に幅広いラインナップを持ちます。近年はminilogue、prologue、wavestateなどアナログ・新世代シンセも好評です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KRONOS2 88鍵</td><td className="px-3 py-2">¥108,000／¥91,000／¥67,000</td><td className="px-3 py-2">¥120,000／¥100,000／¥80,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">NAUTILUS-88</td><td className="px-3 py-2">¥139,000／¥119,000／¥89,000</td><td className="px-3 py-2">¥100,000／¥85,000／¥70,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">prologue-16</td><td className="px-3 py-2">¥66,000／¥55,000／¥38,000</td><td className="px-3 py-2">¥85,000／¥73,000／¥60,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">wavestate</td><td className="px-3 py-2">¥25,000／¥21,000／¥15,000</td><td className="px-3 py-2">¥25,000／¥21,000／¥18,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Pa1000（アレンジャー）</td><td className="px-3 py-2">¥114,000／¥96,000／¥70,000</td><td className="px-3 py-2">¥100,000／¥90,000／¥80,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=NAUTILUS&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=NAUTILUS&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h3>Roland（ローランド）の買取相場</h3>

          <p>Rolandはシンセサイザーの歴史において最も影響力のあるブランドの一つです。FANTOM、JUNOシリーズなどの現行品から、Jupiter-8、Juno-106などのビンテージまで、幅広い需要があります。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">FANTOM-8（88鍵）</td><td className="px-3 py-2">¥217,000／¥188,000／¥144,000</td><td className="px-3 py-2">¥170,000／¥140,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RD-2000 EX</td><td className="px-3 py-2">¥155,000／¥135,000／¥103,000</td><td className="px-3 py-2">¥115,000／¥98,000／¥82,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">JUNO-DS88</td><td className="px-3 py-2">¥67,000／¥58,000／¥44,000</td><td className="px-3 py-2">¥65,000／¥55,000／¥46,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">JUPITER-X</td><td className="px-3 py-2">¥196,000／¥173,000／¥139,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SYSTEM-8</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥70,000／¥60,000／¥50,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=FANTOM&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=FANTOM&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h3>YAMAHA（ヤマハ）の買取相場</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">MONTAGE8（88鍵）</td><td className="px-3 py-2">¥194,000／¥166,000／¥124,000</td><td className="px-3 py-2">¥160,000／¥140,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">MONTAGE M6（2023年〜）</td><td className="px-3 py-2">¥271,000／¥237,000／¥186,000</td><td className="px-3 py-2">¥215,000／¥180,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">MODX8</td><td className="px-3 py-2">¥79,000／¥67,000／¥50,000</td><td className="px-3 py-2">¥75,000／¥63,000／¥52,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">MODX6+</td><td className="px-3 py-2">¥70,000／¥60,000／¥46,000</td><td className="px-3 py-2">¥65,000／¥55,000／¥46,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">reface CS</td><td className="px-3 py-2">¥23,000／¥20,000／¥17,000</td><td className="px-3 py-2">¥20,000／¥17,000／¥14,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">PSR-SX600（アレンジャー）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥33,000／¥28,000／¥23,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=MONTAGE&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=MONTAGE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h3>Nord（ノード）の買取相場</h3>

          <p>Nordはスウェーデンのメーカーで、赤いボディが特徴的なステージキーボードの最高峰ブランドです。<strong>リセールバリュー（再販価値）が非常に高い</strong>ことで知られ、数年使用しても高額買取が期待できます。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Stage 4 73</td><td className="px-3 py-2">¥380,000／¥330,000／¥254,000</td><td className="px-3 py-2">¥350,000／¥300,000／¥250,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Stage 3 Compact</td><td className="px-3 py-2">¥165,000／¥137,000／¥96,000</td><td className="px-3 py-2">¥175,000／¥150,000／¥125,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Piano 5 73</td><td className="px-3 py-2">¥298,000／¥263,000／¥210,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Electro 6D 73</td><td className="px-3 py-2">¥185,000／¥160,000／¥123,000</td><td className="px-3 py-2">¥165,000／¥140,000／¥115,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Nord&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Nord&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h3>Moog（モーグ）の買取相場</h3>

          <p>Moogはアナログシンセサイザーの代名詞とも言えるアメリカのブランドです。手作りの高品質なアナログ回路は唯一無二のサウンドを生み出し、中古市場でも非常に高い評価を受けています。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Moog One 16-voice</td><td className="px-3 py-2">¥1,063,000／¥945,000／¥768,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Matriarch</td><td className="px-3 py-2">¥190,000／¥165,000／¥126,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Subsequent 25</td><td className="px-3 py-2">¥97,000／¥84,000／¥64,000</td><td className="px-3 py-2">¥75,000／¥64,000／¥53,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Mother-32</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥48,000／¥42,000／¥35,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Minimoog Model D Reissue（2022年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥380,000／¥315,000／¥262,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Moog&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Moog&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="vintage">ビンテージシンセサイザーの価値</h2>

          <p>ビンテージシンセサイザーは、現代のデジタル技術では再現できない独特のサウンドキャラクターを持つことから、<strong>状態による差がとくに大きい</strong>カテゴリです。イシバシ楽器の Jupiter-8 の掲示額は、美品が600,000円、並品が100,000円です（2026年12月28日確認）。特に1970〜80年代のアナログシンセは、音楽プロデューサーやコレクターの間で非常に高い需要があります。</p>

          <h3>高額ビンテージシンセの例</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Moog Minimoog 前期型</td><td className="px-3 py-2">¥400,000／¥340,000／¥278,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Roland Jupiter-8</td><td className="px-3 py-2">¥600,000／¥300,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Sequential Prophet-5 Rev.2</td><td className="px-3 py-2">¥500,000／¥400,000／¥300,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Sequential Prophet-5 Rev.3.3（MIDI）</td><td className="px-3 py-2">¥400,000／¥330,000／¥260,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Oberheim OB-8（1983年〜）</td><td className="px-3 py-2">¥400,000／¥330,000／¥250,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Oberheim OB-Xa</td><td className="px-3 py-2">¥90,000／¥40,000／¥18,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Roland TB-303（1982〜1984年）</td><td className="px-3 py-2">¥170,000／¥145,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ARP Odyssey 後期型（Rev.3）</td><td className="px-3 py-2">¥170,000／¥120,000／¥99,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Roland Juno-106（1984年〜）</td><td className="px-3 py-2">¥75,000／¥63,000／¥51,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA DX7（1983年〜）</td><td className="px-3 py-2">¥28,000／¥24,000／¥20,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=VINTAGE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認。型番ごとに検索）。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。Roland TR-808 は掲示を確認していません。</p>

          <p><strong>ビンテージシンセを売る際の注意点：</strong></p>

          <ul>
            <li>全ての鍵盤・ノブ・スイッチ・スライダーが正常に動作するか確認</li>
            <li>電源が正常に入り、音が出るか（無音の場合は「ジャンク」扱いで大幅減額）</li>
            <li>オリジナルのパーツが残っているか（改造品は減額の可能性）</li>
            <li>ビンテージに詳しい専門業者に査定を依頼すること（一般的な買取業者では適正な評価ができない場合がある）</li>
          </ul>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">キーボード・シンセサイザー買取の流れ</h2>

          <p>キーボードやシンセサイザーの買取は、サイズや重量によって最適な方法が異なります。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">型番・状態の確認</h3><p className="text-sm text-warm-gray">本体背面のラベルで型番を確認。鍵盤数、音源方式（アナログ/デジタル/VA）、付属品（電源アダプター、ペダル、スタンド）の有無も重要です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">一括査定で相場を把握</h3><p className="text-sm text-warm-gray">ヒカカク！で複数業者に一括査定。ビンテージシンセは専門店と総合買取店で査定額が大きく異なるため、必ず比較してください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">買取方法の選択</h3><p className="text-sm text-warm-gray">61鍵以下のコンパクトモデルなら宅配買取も可能です。88鍵やワークステーションなど大型モデルは出張買取（ウリエル）がおすすめです。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">実物確認後、正式な買取額を提示。納得できれば成立、その場で現金または後日振込で支払われます。</p></div>
            </div>
          </div>

          <CtaBox />

          <h2 id="faq">キーボード・シンセサイザー買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">キーボードとデジタルピアノの違いは何ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                キーボードは多種多様な音色を出せる電子楽器で、61鍵や76鍵のモデルが中心です。デジタルピアノ（電子ピアノ）はピアノの音色・タッチに特化した88鍵のモデルです。シンセサイザーは音作りに特化した電子楽器です。買取では別カテゴリとして扱われることが多く、デジタルピアノの買取については別記事で詳しく解説しています。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">シンセサイザーの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                機種で変わります。2026年12月28日時点の掲示額（Aランク／美品）は、KORG KRONOS2 61鍵が島村楽器90,000円・イシバシ楽器140,000円、Roland FANTOM-6 が185,000円・150,000円、Moog Subsequent 37 が165,000円・150,000円です。ビンテージの Moog Minimoog は、イシバシ楽器の美品で400,000円です。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ビンテージシンセは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                動作と状態しだいで高く売れます。イシバシ楽器の掲示額（美品・2026年12月28日確認）は、Roland Jupiter-8 が600,000円、Sequential Prophet-5 Rev.2 が500,000円、Moog Minimoog が400,000円です。同じ Jupiter-8 でも並品は100,000円なので、全機能が動くかを確認してから査定に出してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">キーボードの付属品は査定に影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、付属品は査定額に大きく影響します。特に電源アダプターがないと動作確認ができないため大幅減額になることがあります。専用ケース、サステインペダル、譜面台、取扱説明書なども揃っていると査定額アップが期待できます。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">キーボード・シンセ買取にかかる費用はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。無料で利用できます。
              </div>
            </details>
          </div>

          <h2>まとめ：キーボード・シンセは型番と状態が査定の鍵</h2>

          <p>キーボード・シンセサイザーの買取は、<strong>モデル（型番）と動作状態</strong>が査定額を大きく左右します。特にビンテージアナログシンセは業者によって評価が大きく異なるため、必ず複数業者で比較してください。</p>

          <ul>
            <li><strong>ビンテージ・高額機材の最高値を知る</strong> → ヒカカク！で一括査定</li>
            <li><strong>コンパクトな機材を手軽に売る</strong> → ティファナで宅配買取</li>
            <li><strong>88鍵など重い機材を売る</strong> → ウリエルで出張買取</li>
          </ul>

          <p>電源アダプターと付属品を忘れず揃えてから査定に出してください。査定は無料です。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="keyboard-kaitori"
          relatedSlugs={["midi-keyboard-kaitori", "synthesizer-kaitori", "denshi-piano-kaitori", "casio-kaitori", "korg-kaitori", "roland-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "denshi-gakki-kaitori"]}
        />
      </article>
    </>
  );
}
