import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/yamaha-kaitori/' },
  title: "【2026年12月 週次相場更新】YAMAHA(ヤマハ)楽器買取相場・おすすめ業者3選｜ピアノ・ギター・管楽器",
  description:
    "YAMAHA(ヤマハ)楽器の買取相場を解説します。公開されている額（2026年12月28日確認）は、ピアノのU3Aが150,000円、YAS-62（G1ネック）が美品155,000円。ピアノ・ギター・管楽器・シンセの型番別の額と高く売るコツも紹介します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年12月 週次相場更新】YAMAHA(ヤマハ)楽器買取相場・おすすめ業者3選",
    description: "ヤマハ楽器の買取相場をピアノ・ギター・管楽器別に解説します。人気シリーズの相場と高く売るコツを解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "YAMAHA楽器買取", href: "/articles/yamaha-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のYAMAHA楽器の買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "YAMAHAピアノの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "型番と年式で大きく変わります。ピアノワンの参考額（2026年12月28日確認）では、アップライトの U1H が7,000円、U3A が150,000円、UX30A が300,000円、グランドの C3 は1979〜1985年が180,000〜260,000円、1994〜1999年が550,000〜650,000円です。" } },
      { "@type": "Question", name: "YAMAHAギターの買取相場はどのくらい？", acceptedAnswer: { "@type": "Answer", text: "2026年12月28日時点の掲示額は、アコースティックギターの LL16 ARE が島村楽器で31,000〜56,000円（C〜Aランク）、イシバシ楽器で36,000〜45,000円（並品〜美品）、FG800 がイシバシ楽器で7,000〜11,000円です。エレキギターの PACIFICA 112V はイシバシ楽器で8,000〜12,000円です。" } },
      { "@type": "Question", name: "YAMAHA管楽器の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "2026年12月28日時点のイシバシ楽器の掲示額（並品〜美品）は、アルトサックス YAS-62（G1ネック）が113,000〜155,000円、テナーサックス YTS-62（2013年〜）が170,000〜230,000円、トランペット YTR-8335（2013年〜）が99,000〜135,000円、フルート YFL-312 が30,000〜43,000円です。" } },
      { "@type": "Question", name: "古いYAMAHA楽器でも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、YAMAHAは信頼性の高いブランドのため、古い楽器でも買取の対象となる場合が多くあります。特にアコースティックギターのL系やピアノのUシリーズは、年代物でも需要があります。状態によっては値段がつかない場合もありますが、まずは査定に出してみることをおすすめします。" } },
      { "@type": "Question", name: "YAMAHA楽器を最も高く売るには？", acceptedAnswer: { "@type": "Answer", text: "YAMAHA楽器を高く売るには、(1)ヒカカク！で複数業者に一括査定する、(2)純正ケース・マウスピース・付属品を揃える、(3)楽器をクリーニングする、(4)ピアノの場合は調律してから査定に出す、の4つがポイントです。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年12月 週次相場更新】YAMAHA(ヤマハ)楽器買取相場・おすすめ業者3選",
    datePublished: "2026-04-18",
    dateModified: "2026-12-30",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年12月 週次相場更新】YAMAHA(ヤマハ)楽器買取相場・おすすめ業者3選｜ピアノ・ギター・管楽器\", \"item\": \"https://gakkikaitori-biyori.com/articles/yamaha-kaitori/\"}]}" }} />
    </>
  );
}

export default function YamahaKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">YAMAHA買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年12月 週次相場更新】YAMAHA(ヤマハ)楽器買取相場・おすすめ業者3選｜ピアノ・ギター・管楽器
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            YAMAHA(ヤマハ)の楽器を売りたい方へ。本記事では、ピアノ・ギター・管楽器・電子ピアノ・ドラムなどYAMAHA製品の買取相場をジャンル別・シリーズ別に解説します。おすすめ買取業者3社の比較や、高く売るためのコツまで網羅しています。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月30日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ヤマハの主なモデルの買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している店の額です。ピアノはピアノワンの参考表、ほかは島村楽器とイシバシ楽器の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">公開されている額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アップライト</td><td className="px-3 py-2">U3A</td><td className="px-3 py-2">150,000円（ピアノワン）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">グランド</td><td className="px-3 py-2">C3（1994〜1999年）</td><td className="px-3 py-2">550,000〜650,000円（ピアノワン）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">電子ピアノ</td><td className="px-3 py-2">CLP735</td><td className="px-3 py-2">30,000円（ピアノワン）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アコギ</td><td className="px-3 py-2">LL16 ARE</td><td className="px-3 py-2">島村 ¥56,000／¥45,000／¥31,000<br />イシバシ ¥45,000／¥41,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">サックス</td><td className="px-3 py-2">YAS-62（G1ネック）</td><td className="px-3 py-2">島村 ¥110,000／¥99,000／¥88,000<br />イシバシ ¥155,000／¥143,000／¥113,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">シンセ</td><td className="px-3 py-2">MONTAGE6</td><td className="px-3 py-2">島村 ¥161,000／¥139,000／¥104,000<br />イシバシ ¥140,000／¥120,000／¥100,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：ピアノワンの買取価格参考表（<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">アップライト</a>・<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">グランド</a>・<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">電子</a>）、<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YAS-62&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>、<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAS-62&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（いずれも2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#piano" className="hover:underline">YAMAHAピアノの買取相場</a></li>
            <li><a href="#guitar" className="hover:underline">YAMAHAギターの買取相場</a></li>
            <li><a href="#wind" className="hover:underline">YAMAHA管楽器の買取相場</a></li>
            <li><a href="#other" className="hover:underline">電子ピアノ・ドラム・キーボードの相場</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ買取業者3社比較</a></li>
            <li><a href="#tips" className="hover:underline">YAMAHA楽器を高く売るコツ</a></li>
            <li><a href="#flow" className="hover:underline">YAMAHA楽器買取の流れ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/yamaha-c3-kaitori/" className="text-accent-dark underline">ヤマハ C3買取相場</a></li>
              <li><a href="/articles/yamaha-u1-kaitori/" className="text-accent-dark underline">ヤマハ U1の買取相場</a></li>
              <li><a href="/articles/yamaha-u3-kaitori/" className="text-accent-dark underline">ヤマハ U3の買取相場</a></li>
              <li><a href="/articles/yamaha-yas62-kaitori/" className="text-accent-dark underline">ヤマハ YAS-62の買取相場</a></li>
              <li><a href="/articles/yamaha-yas875-kaitori/" className="text-accent-dark underline">ヤマハ YAS-875買取相場</a></li>
              <li><a href="/articles/yamaha-ytr8335-kaitori/" className="text-accent-dark underline">ヤマハ YTR-8335の買取相場</a></li>
              <li><a href="/articles/yamaha-yus5-kaitori/" className="text-accent-dark underline">ヤマハ YUS5の買取相場</a></li>
            </ul>
          </div>

          <h2 id="piano">YAMAHAピアノの買取相場</h2>

          <p>YAMAHA(ヤマハ)は総合楽器メーカーで、楽器事業を「グローバル楽器市場でNo.1のシェアを持つ」中核事業と説明しています（<a href="https://www.yamaha.com/ja/about/business/" target="_blank" rel="noopener noreferrer" className="text-accent-dark underline">ヤマハ 事業紹介</a>・2026年12月30日確認）。買取額は型番と年式で大きく変わり、ピアノワンの参考表では<strong>同じ C3 でも1979〜1985年が180,000〜260,000円、2007〜2012年が1,000,000〜1,200,000円</strong>です。</p>

          <h3>アップライトピアノの買取相場</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">U1H</td><td className="px-3 py-2">7,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">U1A</td><td className="px-3 py-2">40,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">U3H</td><td className="px-3 py-2">60,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">U3M</td><td className="px-3 py-2">95,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">U3A</td><td className="px-3 py-2">150,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">U30A</td><td className="px-3 py-2">240,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">UX3</td><td className="px-3 py-2">180,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">UX30A</td><td className="px-3 py-2">300,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YU1</td><td className="px-3 py-2">185,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">b113</td><td className="px-3 py-2">130,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年1月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>

          <h3>グランドピアノの買取相場</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">年式</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C1X</td><td className="px-3 py-2">—</td><td className="px-3 py-2">1,100,000〜1,300,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C2</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3</td><td className="px-3 py-2">1979〜1985年</td><td className="px-3 py-2">180,000〜260,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3X</td><td className="px-3 py-2">—</td><td className="px-3 py-2">1,650,000〜1,800,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C5</td><td className="px-3 py-2">2007〜2012年</td><td className="px-3 py-2">1,000,000〜1,150,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C7</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">800,000〜1,000,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G2E</td><td className="px-3 py-2">1971〜1985年</td><td className="px-3 py-2">100,000〜170,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G3E</td><td className="px-3 py-2">1990〜1994年</td><td className="px-3 py-2">300,000〜400,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GB1K</td><td className="px-3 py-2">—</td><td className="px-3 py-2">330,000〜380,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CF</td><td className="px-3 py-2">—</td><td className="px-3 py-2">500,000〜1,000,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年7月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>

          <CtaBox />

          <h2 id="guitar">YAMAHAギターの買取相場</h2>

          <h3>アコースティックギター</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">LL6 ARE</td><td className="px-3 py-2">¥26,000／¥21,000／¥14,000</td><td className="px-3 py-2">¥24,000／¥22,000／¥19,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">LL16 ARE</td><td className="px-3 py-2">¥56,000／¥45,000／¥31,000</td><td className="px-3 py-2">¥45,000／¥41,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">LL26 ARE</td><td className="px-3 py-2">¥158,000／¥127,000／¥85,000</td><td className="px-3 py-2">¥130,000／¥110,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">LL36 ARE</td><td className="px-3 py-2">¥204,000／¥163,000／¥109,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">FG800</td><td className="px-3 py-2">¥14,000／¥11,000／¥8,000</td><td className="px-3 py-2">¥11,000／¥9,000／¥7,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">FG850</td><td className="px-3 py-2">¥23,000／¥19,000／¥13,000</td><td className="px-3 py-2">¥17,000／¥14,500／¥12,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">FG-850 Green Label（1970年代）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥100,000／¥90,000／¥80,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=ARE&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20LL16&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。同じ FG でも、1970年代のラベル品は現行品より高い額が掲示されています。</p>

          <h3>エレキギター</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">PACIFICA 112V</td><td className="px-3 py-2">¥18,000／¥14,000／¥10,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">REVSTAR RSE20</td><td className="px-3 py-2">¥26,000／¥21,000／¥14,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">REVSTAR RSP20</td><td className="px-3 py-2">¥107,000／¥86,000／¥60,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SG1820</td><td className="px-3 py-2">¥150,000／¥117,000／¥75,000</td><td className="px-3 py-2">¥125,000／¥111,400／¥96,500</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SG2000</td><td className="px-3 py-2">¥70,000／¥57,000／¥40,000</td><td className="px-3 py-2">¥140,000／¥125,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SG3000</td><td className="px-3 py-2">¥94,000／¥76,000／¥53,000</td><td className="px-3 py-2">¥240,000／¥220,000／¥190,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SA2200</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥115,000／¥103,000／¥88,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SG1820&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20SG&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="wind">YAMAHA管楽器の買取相場</h2>

          <p>YAMAHA管楽器は学校の吹奏楽部からプロまで幅広く使われており、中古市場でも安定した需要があります。特に<strong>Customシリーズや62シリーズは高額買取</strong>が期待できます。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルトサックス YAS-62（G1ネック）</td><td className="px-3 py-2">¥110,000／¥99,000／¥88,000</td><td className="px-3 py-2">¥155,000／¥143,000／¥113,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルトサックス YAS-875EX（G1ネック）</td><td className="px-3 py-2">¥185,000／¥166,500／¥148,000</td><td className="px-3 py-2">¥240,000／¥198,000／¥159,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナーサックス YTS-62（G1ネック）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥190,000／¥160,000／¥130,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナーサックス YTS-62（2013年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥230,000／¥200,000／¥170,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トランペット YTR-8335（2013年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥135,000／¥118,000／¥99,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">フルート YFL-312（2016年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥43,000／¥36,000／¥30,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フルート YFL-311（2002〜2016年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥38,000／¥29,000／¥20,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">フルート YFL-517（2013年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥80,000／¥70,000／¥60,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フルート YFL-617（2013年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥120,000／¥100,000／¥90,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YAS-875&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20YTS-62&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="other">電子ピアノ・ドラム・キーボードの買取相場</h2>

          <h3>電子ピアノ</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Clavinova CLP735</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Clavinova CLP675</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Clavinova CLP645R</td><td className="px-3 py-2">23,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Clavinova CLP545</td><td className="px-3 py-2">13,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ARIUS YDP165</td><td className="px-3 py-2">12,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ARIUS YDP143</td><td className="px-3 py-2">4,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AvantGrand N1X</td><td className="px-3 py-2">189,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AvantGrand NU1X</td><td className="px-3 py-2">70,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年10月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。ポータブルの P-125 は、イシバシ楽器の掲示額で14,000〜20,000円（並品〜美品）、P-225 は16,000〜23,000円です。</p>

          <h3>ドラム・キーボード・シンセサイザー</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">電子ドラム DTX6K2-XFS</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥65,000／¥55,000／¥45,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">電子ドラム DTX402KS</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥19,000／¥16,000／¥13,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">MONTAGE6</td><td className="px-3 py-2">¥161,000／¥139,000／¥104,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">MODX6</td><td className="px-3 py-2">¥54,000／¥46,000／¥34,000</td><td className="px-3 py-2">¥52,000／¥44,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">MOTIF XF6</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥80,000／¥68,000／¥56,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">CP88</td><td className="px-3 py-2">¥114,000／¥96,000／¥70,000</td><td className="px-3 py-2">¥105,000／¥90,000／¥72,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CP73</td><td className="px-3 py-2">¥94,000／¥80,000／¥58,000</td><td className="px-3 py-2">¥100,000／¥85,000／¥70,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=MONTAGE&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20DTX&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="comparison">YAMAHA楽器買取おすすめ3社を比較</h2>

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
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">ピアノ対応</td><td className="px-4 py-3">対応（運搬手配も）</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応（出張で搬出）</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">大型楽器も出張対応</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">ピアノ・大型楽器を売る人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定でYAMAHA楽器の最高値を発見</h3>
          <ServiceCapture id="hikakaku" />
          <p>YAMAHAはラインナップが広いため、楽器ジャンルごとに得意な業者が異なります。ヒカカク！で一括査定すれば、<strong>ピアノ専門、ギター専門など各ジャンルの専門業者の査定を一度に比較</strong>できます。</p>

          <h3>ティファナ ── エントリーモデルも気軽に査定</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>
          <p>ティファナは幅広いジャンルに対応しており、YAMAHAのエントリーモデル（FGシリーズ、Pacificaなど）も<strong>気軽に査定依頼できます</strong>。店頭に持ち込めば、その場で査定・現金化も可能です。</p>

          <h3>ウリエル ── ピアノやドラムの出張買取に最適</h3>
          <ServiceCapture id="uriel" />
          <p>ピアノやドラムセットなど大型のYAMAHA楽器は、ウリエルの出張買取が最適です。<strong>搬出作業も査定士が対応してくれる</strong>ため、自分で運ぶ必要がありません。</p>

          <CtaBox />

          <h2 id="tips">YAMAHA楽器を高く売るためのコツ</h2>

          <h3>コツ1: 型番を正確に把握する</h3>
          <p>YAMAHAは型番が多く、一桁違うだけで買取価格が大きく変わります。<strong>楽器本体やケースに記載されている型番を正確に確認</strong>してから査定に出してください。</p>

          <h3>コツ2: 付属品を揃える</h3>
          <ul>
            <li><strong>ピアノ</strong>: 椅子・取扱説明書・保証書</li>
            <li><strong>ギター</strong>: 純正ケース・六角レンチ・カポタスト</li>
            <li><strong>管楽器</strong>: 純正ケース・マウスピース・リード・スワブ</li>
            <li><strong>電子ピアノ</strong>: 電源アダプター・ペダル・譜面台</li>
          </ul>

          <h3>コツ3: クリーニングとメンテナンス</h3>
          <ul>
            <li><strong>ピアノ</strong>: 査定前に調律してもらうと印象アップ（費用対効果は要検討）</li>
            <li><strong>ギター</strong>: 弦交換・ボディ磨き・フレットボード保湿</li>
            <li><strong>管楽器</strong>: 水洗い・バルブオイル注油・タンポの状態確認</li>
          </ul>

          <h3>コツ4: 複数社に査定を依頼する</h3>
          <p>ヒカカク！で一括査定し、<strong>最低3社の見積もりを比較</strong>することで最高値を見つけられます。管楽器でも、YAS-62（G1ネック）の掲示額は島村楽器（Aランク）110,000円、イシバシ楽器（美品）155,000円と45,000円違います（2026年12月28日確認）。</p>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">YAMAHA楽器買取の流れ</h2>

          <p>YAMAHA楽器はジャンルが幅広いため、楽器の種類に合った買取方法を選ぶことがポイントです。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">型番の確認</h3><p className="text-sm text-warm-gray">YAMAHA製品は型番で正確な相場がわかります。ピアノなら内部のフレーム、ギターなら内部のラベル、管楽器ならベル部分で型番をご確認ください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">一括査定で複数社比較</h3><p className="text-sm text-warm-gray">ヒカカク！で一括査定。YAMAHA楽器は総合買取店でも扱っているため、楽器専門店と総合店の両方から見積もりを取るのが効果的です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">楽器に合った買取方法を選択</h3><p className="text-sm text-warm-gray">ピアノ・ドラム → 出張買取（ウリエル）。ギター・管楽器 → 宅配買取も可。複数のYAMAHA楽器をまとめて売る場合は出張買取がお得です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">実物確認後、正式な買取額を提示。YAMAHA楽器は中古需要が安定しているため、適正な査定額が出やすい傾向があります。</p></div>
            </div>
          </div>

          <CtaBox />

          <h2 id="faq">YAMAHA楽器買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">YAMAHAピアノの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                型番と年式で大きく変わります。ピアノワンの参考額（2026年12月28日確認）では、アップライトの U1H が7,000円、U3A が150,000円、UX30A が300,000円、グランドの C3 は1979〜1985年が180,000〜260,000円、1994〜1999年が550,000〜650,000円です。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">YAMAHAギターの買取相場はどのくらい？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                2026年12月28日時点の掲示額は、アコースティックギターの LL16 ARE が島村楽器で31,000〜56,000円（C〜Aランク）、イシバシ楽器で36,000〜45,000円（並品〜美品）、FG800 がイシバシ楽器で7,000〜11,000円です。エレキギターの PACIFICA 112V はイシバシ楽器で8,000〜12,000円です。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">YAMAHA管楽器の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                2026年12月28日時点のイシバシ楽器の掲示額（並品〜美品）は、アルトサックス YAS-62（G1ネック）が113,000〜155,000円、テナーサックス YTS-62（2013年〜）が170,000〜230,000円、トランペット YTR-8335（2013年〜）が99,000〜135,000円、フルート YFL-312 が30,000〜43,000円です。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いYAMAHA楽器でも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、YAMAHAは信頼性の高いブランドのため、古い楽器でも買取の対象となる場合が多くあります。特にアコースティックギターのL系やピアノのUシリーズは、年代物でも需要があります。まずは査定に出してみることをおすすめします。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">YAMAHA楽器を最も高く売るには？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                YAMAHA楽器を高く売るには、(1)ヒカカク！で複数業者に一括査定する、(2)純正ケース・マウスピース・付属品を揃える、(3)楽器をクリーニングする、(4)ピアノの場合は調律してから査定に出す、の4つがポイントです。
              </div>
            </details>
          </div>

          <h2>まとめ：YAMAHA楽器は型番確認と複数社比較が重要</h2>

          <p>YAMAHAは日本が誇る世界的楽器メーカーであり、中古市場でも安定した需要があります。ただし、型番によって買取価格が大きく異なるため、<strong>正確な型番を把握し、複数社に査定を依頼すること</strong>が高額売却の鍵です。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで店頭/宅配買取</li>
            <li><strong>ピアノ・大型楽器を売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定は無料のため、まずは気軽に試してください。</p>

          <CtaBox />
        </div>

        <BrandSpotPrices brand="yamaha" />

        <RelatedArticles
          currentSlug="yamaha-kaitori"
          relatedSlugs={["piano-kaitori", "yamaha-clavinova-kaitori", "guitar-kaitori", "saxophone-kaitori", "trumpet-kaitori", "denshi-piano-kaitori", "kawai-kaitori", "steinway-kaitori", "casio-kaitori", "roland-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]}
        />
      </article>
    </>
  );
}
