import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import ModelHubChips from "@/components/ModelHubChips";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/bass-kaitori/' },
  title: "ベース買取はどこがいい？おすすめ3社と実勢相場・高く売るコツ【2026年12月】",
  description:
    "アコースティックベースの掲示買取価格はFender Kingman Bass SCEが島村楽器で1.2万〜2.7万円、イシバシ楽器で2.5万〜3.2万円（2026年11月18日確認）。エレキ・アップライトの相場、ブランド別の目安、おすすめ3社の比較、高く売るコツまで解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】ベース買取おすすめ3社比較｜相場・高く売るコツ",
    description: "アコースティックベースの掲示買取価格はFender Kingman Bass SCEが島村楽器で1.2万〜2.7万円、イシバシ楽器で2.5万〜3.2万円（2026年11月18日確認）。エレキ・アップライトの相場、ブランド別の目安、おすすめ3社の比較、高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "ベース買取おすすめ", href: "/articles/bass-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のベースの買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "ベースの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "ベースの買取相場はブランド・モデル・状態により異なります。掲示額の例は、Fender American Professional II Jazz Bass（島村楽器 8.4万〜14.9万円・イシバシ楽器 10万〜13万円）、Musicman StingRay（同 6.8万〜12.2万円・12万〜14万円）、Rickenbacker 4003（同 8.8万〜15.5万円・16万〜20万円）です（2026年12月26日確認）。Squier Affinity Jazz Bass などの入門モデルは0.8万〜1.5万円です。" } },
      { "@type": "Question", name: "壊れたベースでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、多くの買取業者は壊れたベースでも査定可能です。特にFenderやGibsonなどの有名ブランドは、修理可能な状態であれば値段がつくことがあります。ネック折れやジャック不良があっても、まずは査定に出してください。" } },
      { "@type": "Question", name: "ベースとギターではどちらが買取相場が高いですか？", acceptedAnswer: { "@type": "Answer", text: "一般的に、同ブランド・同グレードで比較するとギターの方が中古市場の需要が大きく、買取相場もやや高い傾向があります。ただし、Musicman StingRayやRickenbacker 4003など人気モデルはベースでも高額買取が期待できます。" } },
      { "@type": "Question", name: "ベースのアンプやエフェクターも一緒に売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、ほとんどの買取業者はベース本体だけでなくアンプやエフェクターも買取対象です。まとめて売ると買取額がアップするキャンペーンを行っている業者もあります。特に出張買取なら重い機材もまとめて売却できて便利です。" } },
      { "@type": "Question", name: "ベース買取にかかる費用はありますか？", acceptedAnswer: { "@type": "Answer", text: "本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】ベース買取おすすめ3社比較｜相場・高く売るコツ",
    datePublished: "2026-04-18",
    dateModified: "2026-12-26",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】ベース買取おすすめ3社比較｜相場・高く売るコツを解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/bass-kaitori/\"}]}" }} />
    </>
  );
}

export default function BassKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* Title */}
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-bass.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-bass-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ベース買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】ベース買取おすすめ3社比較｜相場・高く売るコツを解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            エレキベースやアコースティックベースを売りたいものの、どの買取業者を選べばよいかわからない方へ。本記事では、ベース買取の人気3サービスを比較し、エレキベース・アコースティックベース・アップライトベースの買取相場、ブランド別の相場目安、そして少しでも高く売るためのコツを詳しく解説します。ベースはギターと比べて中古市場の流通量が少ないため、業者選びが買取価格を大きく左右します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月26日</p>
        </header>

        <section id="acoustic-kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">アコースティックベースの掲示買取価格（2026年11月18日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。同じモデルでも店で大きく差が出ることがあるので、売る前に比べてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender Kingman Bass SCE</td><td className="px-3 py-2">¥27,000／¥20,000／¥12,000</td><td className="px-3 py-2">¥32,000／¥28,500／¥25,000（-2011）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender Kingman Bass V2</td><td className="px-3 py-2">¥26,000／¥20,000／¥12,000</td><td className="px-3 py-2">¥36,500／¥33,000／¥29,000（SCE V2・2012-）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Taylor GS Mini-e Bass</td><td className="px-3 py-2">¥34,000／¥25,000／¥14,000 ※</td><td className="px-3 py-2">¥40,000／¥36,000／¥32,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Ibanez AEB10E</td><td className="px-3 py-2">¥23,000／¥19,000／¥13,000</td><td className="px-3 py-2">¥11,000／¥10,000／¥7,200</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Ibanez AEGB24E</td><td className="px-3 py-2">¥26,000／¥21,000／¥14,000</td><td className="px-3 py-2">¥20,000／¥18,000／¥16,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※2026年11月18日に<a href="https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=Kingman&num=100&pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>と<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Kingman%20Bass&sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>で確認。掲示額は目安で、実際の査定額は状態と時期で変わります。</p>
          <p className="text-xs text-warm-gray leading-relaxed mt-2">※ 島村楽器の Taylor GS Mini-e Bass は、カテゴリ「その他エレキベース」の行の値です。カテゴリ「エレアコギター」の同名の行は ¥65,000／¥53,000／¥37,000 です。イシバシ楽器には GS Mini-e Maple Bass（¥42,000／¥38,000／¥33,000）の掲示もあります。島村楽器の Fender Kingman Bass Walnut は ¥44,000／¥36,000／¥25,000 です。</p>
        </section>

        {/* Table of Contents */}
        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#acoustic-kakaku" className="hover:underline">アコースティックベースの掲示買取価格</a></li>
            <li><a href="#market-price" className="hover:underline">ベース買取相場（種類別）</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#brand-price" className="hover:underline">ブランド別買取相場</a></li>
            <li><a href="#flow" className="hover:underline">ベース買取の流れ</a></li>
            <li><a href="#tips" className="hover:underline">ベースを高く売る3つのコツ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          {/* Section 1: 買取相場 */}
          <h2 id="market-price">ベース買取相場（エレキベース・アコースティックベース・アップライトベース別）</h2>

          <p>ベースの買取価格は、種類・メーカー・モデル・年式・状態によって大きく異なります。ベースはギターと比較すると中古市場での流通量がやや少ないため、人気モデルは安定した需要があり、状態が良ければ高額買取が期待できます。ここでは、2026年現在の一般的な買取相場を種類別にご紹介します。</p>

          <h3>エレキベースの買取相場</h3>

          <p>エレキベースは、ベース買取市場で最も取引量が多いカテゴリです。Fender Jazz BassやPrecision Bassは定番中の定番で、USA製であれば安定した買取価格がつきます。近年はアクティブベースの人気も高まっており、Musicman StingRayやWarwickなどのモデルも高額買取の対象です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender American Professional II Jazz Bass</td><td className="px-3 py-2">¥149,000／¥121,000／¥84,000</td><td className="px-3 py-2">¥130,000／¥115,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender American Professional II Precision Bass</td><td className="px-3 py-2">¥140,000／¥113,000／¥79,000</td><td className="px-3 py-2">¥120,000／¥110,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender Player II Jazz Bass（メキシコ製）</td><td className="px-3 py-2">¥53,000／¥43,000／¥29,000</td><td className="px-3 py-2">¥58,000／¥53,000／¥47,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Musicman StingRay</td><td className="px-3 py-2">¥122,000／¥99,000／¥68,000</td><td className="px-3 py-2">¥140,000／¥130,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson Thunderbird Bass</td><td className="px-3 py-2">¥105,000／¥85,000／¥59,000</td><td className="px-3 py-2">¥140,000／¥130,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson SG Standard Bass</td><td className="px-3 py-2">¥109,000／¥89,000／¥62,000</td><td className="px-3 py-2">¥110,000／¥100,000／¥90,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Rickenbacker 4003</td><td className="px-3 py-2">¥155,000／¥125,000／¥88,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Warwick Thumb Bass 4</td><td className="px-3 py-2">¥181,000／¥147,000／¥102,000</td><td className="px-3 py-2">¥180,000／¥160,000／¥140,000（1990〜2000年代）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Warwick Streamer LX 4</td><td className="px-3 py-2">¥107,000／¥87,000／¥60,000</td><td className="px-3 py-2">¥90,000／¥80,000／¥70,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA BB734A</td><td className="px-3 py-2">¥49,000／¥40,000／¥27,000</td><td className="px-3 py-2">¥42,000／¥38,000／¥33,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Squier Affinity Jazz Bass</td><td className="px-3 py-2">¥15,000／¥12,000／¥8,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Squier Classic Vibe 70s Jazz Bass</td><td className="px-3 py-2">¥31,000／¥25,000／¥17,000</td><td className="px-3 py-2">¥23,000／¥21,000／¥18,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Jazz%20Bass&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Jazz%20Bass&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月26日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認できなかったものです。イシバシ楽器は、StingRay が2017年までのモデル、4003 が Fireglo の額です。</p>

          <p>エレキベースの買取では、<strong>ネックの状態（反り・ねじれ）が特に重視されます</strong>。ベースはギターよりネックが長いため、保管状態が悪いと反りが出やすく、大きな減額要因となります。トラスロッドの調整余地があるかどうかも査定ポイントです。</p>

          <h3>アコースティックベースの買取相場</h3>

          <p>アコースティックベース（アコベ）は市場の流通量が少なく、需要と供給のバランスによって買取価格が大きく変動するカテゴリです。ブランドやモデルによっては思わぬ高額がつくこともあります。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">モデル</th>
                  <th className="px-4 py-3 text-left font-medium">買取相場</th>
                  <th className="px-4 py-3 text-left font-medium">備考</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">Taylor GS Mini-e Bass</td><td className="px-4 py-3 text-gold-dark font-bold">1.4万〜6.5万円</td><td className="px-4 py-3 text-warm-gray">コンパクトで人気</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Fender Kingman Bass</td><td className="px-4 py-3 text-gold-dark font-bold">1.2万〜4.4万円</td><td className="px-4 py-3 text-warm-gray">Fenderブランドの安心感</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">Ibanez AEB/AEBFLシリーズ</td><td className="px-4 py-3 text-gold-dark font-bold">0.7万〜3万円</td><td className="px-4 py-3 text-warm-gray">フレットレスモデルもあり</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Tacoma Thunderchief（CB10）</td><td className="px-4 py-3 text-gold-dark font-bold">1.5万〜5.6万円</td><td className="px-4 py-3 text-warm-gray">生産終了。島村楽器の掲示（CB10 ¥42,000／¥30,000／¥15,000 など・2026年12月26日確認）</td></tr>
              </tbody>
            </table>
          </div>

          <h3>アップライトベース（ウッドベース）の買取相場</h3>

          <p>アップライトベース（コントラバス/ウッドベース）は、ジャズやクラシックで使用される大型の弦楽器です。サイズが大きいため、出張買取の利用がおすすめです。楽器の材質や製作者によって価格帯は非常に幅広くなります。</p>

          <p>アップライトベース本体の買取価格の掲示は、島村楽器とイシバシ楽器の検索では見つかりませんでした（2026年12月26日確認）。メーカー・製造国・単板か合板か・駒や弦の状態で額が変わるため、写真を添えて弦楽器を扱う店に査定を頼んでください。詳しくは<a href="/articles/contrabass-kaitori/" className="text-accent-dark font-medium underline">コントラバスの買取</a>で説明しています。</p>
          <p>エレクトリックアップライトは、イシバシ楽器に NS Design の NXT4a-DB が ¥70,000／¥63,000／¥55,000 で掲示されています（<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=NS%20Design&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>・2026年12月26日確認）。</p>

          <p>アップライトベースは特に<strong>運搬が大変な楽器</strong>のため、ウリエルなどの出張買取サービスの利用が最適です。自宅で査定から買取まで完結するため、運搬中の破損リスクもありません。</p>

          <CtaBox />

          {/* Section 2: 3社比較 */}
          <h2 id="comparison">ベース買取おすすめ3社を比較</h2>

          <p>ベースの買取業者は数多くありますが、ここでは特におすすめの3社を、買取方法・対応楽器・スピード・特徴の面から比較します。ベースはギターほど取り扱い業者が多くないため、楽器専門の査定力を持つ業者を選ぶことが重要です。</p>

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
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ベース対応</td><td className="px-4 py-3">エレキ/アコベ/アップライト</td><td className="px-4 py-3">エレキ/アコベ/アップライト</td><td className="px-4 py-3">エレキ/アコベ/アップライト</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">大型ベースを売りたい人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定で最高値が見つかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！は、複数の買取業者に一括で査定依頼できるサービスです。ベース1本の情報を入力するだけで、複数の専門業者から査定額が届きます。ベースはギターに比べて業者ごとの査定額のばらつきが大きい傾向にあるため、<strong>一括査定で比較することが特に重要</strong>です。</p>

          <p>Rickenbacker 4003 は、島村楽器の掲示が最大 ¥155,000、イシバシ楽器の掲示（Fireglo）が最大 ¥200,000 で、4.5万円の差があります（2026年12月26日確認）。まずはヒカカク！で相場を把握してから判断するのが賢明です。</p>

          <h3>ティファナ ── 3つの方法から選べる総合買取</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>ティファナは、出張買取・店頭買取・宅配買取の3つの方法に対応した総合買取サービスです。ベースに限らず楽器全般の買取に強みがあります。特にエレキベースは宅配買取でも安全に送れるサイズ感のため、梱包キットを利用した宅配買取がお手軽です。</p>

          <p>状態が悪いベースや古いモデルでも査定可能のため、「売れるかどうかわからない」というベースがある場合にも安心です。</p>

          <h3>ウリエル ── 出張買取で自宅から一歩も出ずに売却</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルは出張買取を専門とするサービスで、自宅にいながらベースの査定から買取まで完結します。特に<strong>アップライトベース（ウッドベース）のように大型で運搬が困難な楽器</strong>を売る際には、出張買取が最適な選択肢です。</p>

          <p>ベース本体に加えて、アンプやエフェクターなど周辺機材もまとめて査定してもらえます。引っ越しやバンド解散で機材一式を処分したい場合にもおすすめです。</p>

          <CtaBox />

          {/* Section 3: ブランド別相場 */}
          <h2 id="brand-price">主要ブランド別 ベース買取相場ガイド</h2>

          <p>ここでは、特に人気の高い5つのベースブランドについて、モデルごとの買取価格をまとめます。金額は島村楽器（A／B／Cランク）とイシバシ楽器（美品／良品／並品）の掲示額で、2026年12月26日に確認しました。掲示額は目安で、実際の査定額は状態と時期で変わります。</p>

          <h3>Fender（フェンダー）の買取相場</h3>

          <p>Fenderはベース市場で最も影響力のあるブランドです。Jazz BassとPrecision Bassは、あらゆるジャンルの音楽で使用されており、中古市場でも圧倒的な人気を誇ります。特にUSA製は安定して高額買取が期待できます。</p>

          <ul>
            <li><strong>American Professional II Jazz Bass</strong>：島村楽器 ¥149,000／¥121,000／¥84,000、イシバシ楽器 ¥130,000／¥115,000／¥100,000</li>
            <li><strong>American Professional II Precision Bass</strong>：島村楽器 ¥140,000／¥113,000／¥79,000、イシバシ楽器 ¥120,000／¥110,000／¥100,000</li>
            <li><strong>American Ultra Jazz Bass（メイプル）</strong>：島村楽器 ¥161,000／¥131,000／¥91,000（American Ultra II は ¥190,000／¥154,000／¥107,000）</li>
            <li><strong>Player Jazz Bass（メキシコ製）</strong>：島村楽器 ¥44,000／¥36,000／¥25,000、イシバシ楽器 ¥48,000／¥43,000／¥38,000</li>
            <li><strong>Made in Japan Traditional 60s Jazz Bass（ソニックブルー）</strong>：島村楽器 ¥73,000／¥59,000／¥41,000</li>
            <li><strong>Custom Shop の Custom Classic Jazz Bass（アルダー）</strong>：イシバシ楽器 ¥180,000／¥165,000／¥145,000</li>
            <li><strong>1960年代のヴィンテージ</strong>：島村楽器の検索に掲示が見つからず、個別の査定になります</li>
          </ul>

          <p>Fenderベースは<strong>製造国（USA/メキシコ/日本/インドネシア）で価格帯が明確に分かれる</strong>ため、ヘッドのロゴやシリアルナンバーで確認しておいてください。</p>

          <h3>Gibson（ギブソン）の買取相場</h3>

          <p>Gibsonのベースはギターほど種類が多くありませんが、ThunderbirdやSG Bassなど個性的なモデルがあり、特にロック系のプレイヤーに人気です。</p>

          <ul>
            <li><strong>Thunderbird Bass</strong>：島村楽器 ¥105,000／¥85,000／¥59,000、イシバシ楽器 ¥140,000／¥130,000／¥120,000</li>
            <li><strong>SG Standard Bass</strong>：島村楽器 ¥109,000／¥89,000／¥62,000、イシバシ楽器 ¥110,000／¥100,000／¥90,000</li>
            <li><strong>Les Paul Standard Bass</strong>：島村楽器 ¥87,000／¥71,000／¥49,000、イシバシ楽器 ¥145,000／¥130,000／¥115,000</li>
            <li><strong>Epiphone Thunderbird 64</strong>：島村楽器 ¥35,000／¥26,000／¥14,000、イシバシ楽器 ¥40,000／¥35,000／¥30,000</li>
            <li><strong>EB-3（ヴィンテージ）</strong>：Gibson の EB-3 の掲示は見つからず、個別の査定になります</li>
          </ul>

          <h3>Musicman（ミュージックマン）の買取相場</h3>

          <p>Musicmanは、アクティブベースの先駆者として知られるブランドです。StingRayは世界中のベーシストに愛用されており、中古市場でも非常に人気があります。スラップ奏法に最適なサウンドが特徴です。</p>

          <ul>
            <li><strong>StingRay</strong>：島村楽器 ¥122,000／¥99,000／¥68,000、イシバシ楽器 ¥140,000／¥130,000／¥120,000</li>
            <li><strong>StingRay Special</strong>：島村楽器 ¥175,000／¥140,000／¥94,000、イシバシ楽器 ¥180,000／¥160,000／¥140,000</li>
            <li><strong>Bongo 4 HH</strong>：島村楽器 ¥120,000／¥98,000／¥68,000、イシバシ楽器 ¥110,000／¥98,200／¥85,300</li>
            <li><strong>Sterling（USAライン）</strong>：島村楽器 ¥109,000／¥89,000／¥61,000、イシバシ楽器 ¥110,000／¥100,000／¥90,000</li>
            <li><strong>Sterling by Musicman RAY34</strong>：島村楽器 ¥32,000／¥26,000／¥18,000、イシバシ楽器 ¥50,000／¥45,000／¥40,000</li>
          </ul>

          <h3>Rickenbacker（リッケンバッカー）の買取相場</h3>

          <p>Rickenbackerは独特のジャリジャリとしたトーンで知られるアメリカのブランドです。生産数が限られているため、中古市場での希少価値が高く、安定した高額買取が期待できます。ビートルズのポール・マッカートニーが使用したことでも有名です。</p>

          <ul>
            <li><strong>4003</strong>：島村楽器 ¥155,000／¥125,000／¥88,000、イシバシ楽器 ¥200,000／¥180,000／¥160,000</li>
            <li><strong>4003S</strong>：島村楽器 ¥126,000／¥102,000／¥72,000、イシバシ楽器 ¥200,000／¥180,000／¥160,000</li>
            <li><strong>4001</strong>：島村楽器 ¥135,000／¥109,000／¥78,000（1973年製 ¥112,000／¥91,000／¥64,000、1974年製 ¥120,000／¥97,000／¥68,000）</li>
          </ul>

          <h3>YAMAHA（ヤマハ）の買取相場</h3>

          <p>YAMAHAはコストパフォーマンスに優れたベースを多数ラインナップしています。BBシリーズはプロにも愛用者が多く、特にBB734Aなどの上位モデルは安定した買取価格がつきます。TRBシリーズの6弦ベースなども根強い需要があります。</p>

          <ul>
            <li><strong>BB734A</strong>：島村楽器 ¥49,000／¥40,000／¥27,000、イシバシ楽器 ¥42,000／¥38,000／¥33,000</li>
            <li><strong>BB434</strong>：島村楽器 ¥34,000／¥28,000／¥19,000、イシバシ楽器 ¥28,000／¥25,000／¥22,000</li>
            <li><strong>BB2024</strong>：島村楽器 ¥143,000／¥116,000／¥80,000、イシバシ楽器 ¥110,000／¥100,000／¥90,000</li>
            <li><strong>TRB1004J</strong>：島村楽器 ¥58,000／¥47,000／¥32,000、イシバシ楽器 ¥36,000／¥32,200／¥28,100</li>
            <li><strong>TRBX304</strong>：島村楽器 ¥23,000／¥19,000／¥13,000、イシバシ楽器 ¥16,000／¥14,000／¥12,000</li>
            <li><strong>TRBX504</strong>：島村楽器 ¥35,000／¥28,000／¥19,000、イシバシ楽器 ¥18,000／¥16,000／¥14,000</li>
          </ul>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">ベース買取の流れ ── 申し込みから入金まで</h2>

          <p>ベースを売るのが初めての方でも安心。買取の一般的な流れを4ステップで解説します。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">Web・電話で査定申し込み</h3><p className="text-sm text-warm-gray">ブランド名・モデル名・年式・状態を伝えます。ヒカカク！なら一括査定フォームから複数社に同時に依頼可能です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">仮査定（概算見積もり）</h3><p className="text-sm text-warm-gray">写真や情報をもとに概算額が提示されます。複数社の見積もりを比較して、最も高い業者を選んでください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定（実物確認）</h3><p className="text-sm text-warm-gray">出張・宅配・店頭のいずれかで実物を査定。ネックの反り、フレットの状態、電装系の動作を確認し、正式な買取額が決まります。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・現金受け取り</h3><p className="text-sm text-warm-gray">金額に納得したら買取成立。出張・店頭ならその場で現金、宅配なら1〜3営業日で銀行振込されます。</p></div>
            </div>
          </div>

          <CtaBox />

          {/* Section 4: 高く売るコツ */}
          <h2 id="tips">ベースを高く売るための3つのコツ</h2>

          <p>同じベースでも、売り方次第で買取価格が大きく変わります。以下の3つのコツを実践して、少しでも高く売却してください。</p>

          <h3>コツ1: 複数の業者に査定を依頼する（相見積もり）</h3>

          <p>最も効果的な方法です。ベースはギターと比べて買取業者ごとの査定額にばらつきが出やすい傾向にあります。たとえば YAMAHA BB2024 は、島村楽器の掲示が最大 ¥143,000、イシバシ楽器の掲示が最大 ¥110,000 です（2026年12月26日確認）。</p>

          <p>ヒカカク！を使えば、一度の入力で複数業者に一括査定ができます。<strong>最低でも3社以上の査定額を比較すること</strong>をおすすめします。特にRickenbackerやWarwickなど、やや特殊なブランドは業者によって評価が大きく分かれるため、相見積もりの効果が大きくなります。</p>

          <h3>コツ2: 付属品・ケースをすべて揃えて査定に出す</h3>

          <p>ベースの買取価格は付属品の有無で大きく変わります。以下のものが揃っていると買取額アップが期待できます。</p>

          <ul>
            <li><strong>純正ハードケース/ギグバッグ</strong>: 欠品は減額の対象になるため、購入時のものを揃える</li>
            <li><strong>保証書・購入証明書</strong>: 正規品の証明になり信頼性が上がる</li>
            <li><strong>トラスロッドレンチ・六角レンチ</strong>: 細かい付属品もポイント</li>
            <li><strong>純正ストラップ</strong>: ブランド純正のものは特に加点対象</li>
            <li><strong>元のピックアップ（交換済みの場合）</strong>: 純正パーツは取っておく</li>
          </ul>

          <p>特にベースは<strong>ハードケースの有無で査定額に大きな差</strong>が出ます。純正ケースがある場合は必ず一緒に査定に出してください。</p>

          <h3>コツ3: ネック調整・クリーニングで状態を整える</h3>

          <p>査定前のメンテナンスは買取額アップに直結します。特にベースはネックが長いため、反りの有無が査定の大きなポイントになります。</p>

          <ul>
            <li><strong>ネックの反り</strong>: トラスロッドで調整可能であれば調整してから査定へ</li>
            <li><strong>弦の張り替え</strong>: 錆びた弦は印象が悪い。新品の弦に交換</li>
            <li><strong>ボディ・指板のクリーニング</strong>: ポリッシュとレモンオイルで手入れ</li>
            <li><strong>ジャック・ポット</strong>: ガリが出る場合は接点洗浄剤で清掃</li>
            <li><strong>フレット</strong>: フレット磨き用のクロスで磨く</li>
          </ul>

          <p>ジャックのガリ（ノイズ）やポットの接触不良は<strong>「故障品」として大幅減額される原因</strong>になるため、市販の接点洗浄剤でメンテナンスしておいてください。数百円のケアで査定額が数千〜数万円変わることがあります。</p>

          <CtaBox />

          {/* Section 5: FAQ */}
        <ModelHubChips heading={"ベースの人気モデル別 買取相場ページ"} intro={"モデルが決まっている方は、各モデルの買取相場・高く売るコツをまとめた専用ページもご覧ください。"} items={[{ slug: "fender-jazzbass-kaitori", label: "Fender ジャズベース" }, { slug: "fender-precisionbass-kaitori", label: "Fender プレシジョンベース" }, { slug: "musicman-stingray-kaitori", label: "Musicman StingRay" }, { slug: "rickenbacker-330-kaitori", label: "Rickenbacker 330" }, { slug: "rickenbacker-kaitori", label: "Rickenbacker" }, { slug: "contrabass-kaitori", label: "コントラバス" }]} />
          <h2 id="faq">ベース買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ベースの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                ベースの買取相場はブランド・モデル・状態により異なります。掲示額の例は、Fender American Professional II Jazz Bass（島村楽器 8.4万〜14.9万円・イシバシ楽器 10万〜13万円）、Musicman StingRay（同 6.8万〜12.2万円・12万〜14万円）、Rickenbacker 4003（同 8.8万〜15.5万円・16万〜20万円）です（2026年12月26日確認）。Squier Affinity Jazz Bass などの入門モデルは0.8万〜1.5万円です。正確な買取価格は複数業者に査定依頼して比較してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れたベースでも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、多くの買取業者は壊れたベースでも査定可能です。特にFenderやRickenbackerなどの有名ブランドは、修理可能な状態であれば値段がつくことがあります。ネック折れやジャック不良があっても、パーツ取りとしての価値がある場合もあるため、まずは査定に出してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ベースとギターではどちらが買取相場が高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                一般的に、同ブランド・同グレードで比較するとギターの方が中古市場の需要が大きいため、買取相場もやや高い傾向があります。ただし、Musicman StingRayやRickenbacker 4003など人気モデルはベースでも高額買取が期待できます。また、ヴィンテージベースはギターに匹敵する価値がつくことも珍しくありません。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ベースのアンプやエフェクターも一緒に売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、ほとんどの買取業者はベース本体だけでなくアンプやエフェクターも買取対象です。まとめて売ると買取額がアップするキャンペーンを行っている業者もあります。特にウリエルの出張買取なら、重いアンプヘッドやキャビネットもまとめて自宅から売却できて便利です。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ベース買取にかかる費用はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。無料で利用できます。
              </div>
            </details>
          </div>

          {/* まとめ */}
          <h2>まとめ：ベース買取は相見積もりで最高値を狙おう</h2>

          <p>ベースの買取価格は、同じモデルでも業者によって大きな差が出ます。特にベースはギターに比べて取り扱い業者ごとの評価基準にばらつきがあるため、<strong>複数の業者に査定を依頼して比較すること</strong>が高額売却の基本です。</p>

          <p>今回紹介した3社の使い分けをまとめると以下のようになります。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで店頭/宅配買取</li>
            <li><strong>大型ベース・機材一式を売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>まずはヒカカク！で相場を把握し、その後で最適な売却方法を選ぶのが、後悔しないベース売却のコツです。査定は無料のため、ご利用ください。</p>

          <CtaBox />
        </div>

        {/* Related Articles */}
        <ModelSpotPriceCard slug="fender-jazzbass-kaitori" />

        <RelatedArticles
          currentSlug="bass-kaitori"
          relatedSlugs={["guitar-kaitori", "guitar-amp-kaitori", "fender-kaitori", "ibanez-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "saxophone-kaitori"]}
        />
      </article>
    </>
  );
}
