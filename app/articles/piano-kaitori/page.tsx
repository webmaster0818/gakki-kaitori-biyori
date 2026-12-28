import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import UrielVisitBanner from "@/components/UrielVisitBanner";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/piano-kaitori/' },
  title: "【2026年最新】ピアノ買取おすすめ3社比較｜グランド・アップライト相場",
  description:
    "ピアノ買取のおすすめ業者3社を比較します。公開されている参考額（2026年12月28日確認）はヤマハ U3Aが150,000円、C3（1994〜99年）が550,000〜650,000円。グランド・アップライト・電子の型番別の額と高く売るコツも紹介します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】ピアノ買取おすすめ3社比較｜グランド・アップライト相場",
    description: "ピアノ買取のおすすめ業者3社を比較します。グランド・アップライトの買取相場からブランド別相場、高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "ピアノ買取おすすめ", href: "/articles/piano-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のピアノの買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "ピアノの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "型番と年式で大きく変わります。ピアノワンが公開している参考額（2026年12月28日確認）では、アップライトがヤマハ U1H 7,000円・U3A 150,000円・カワイ K500 350,000円、グランドがヤマハ C3（1994〜1999年）550,000〜650,000円、電子ピアノがヤマハ CLP735 30,000円です。状態と搬出の状況で上下します。" } },
      { "@type": "Question", name: "古いピアノでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、30年以上前のピアノでも買取に対応する業者は多くあります。特にYAMAHAやKAWAIのピアノは耐久性が高く、古いモデルでも需要があります。ただし、40年以上経過したピアノは状態次第で値段がつかないこともあるため、まずは無料査定で確認することをおすすめします。" } },
      { "@type": "Question", name: "ピアノの搬出・運搬費用は誰が負担しますか？", acceptedAnswer: { "@type": "Answer", text: "多くの買取業者では、搬出・運搬費用は業者負担（無料）です。ただし、2階以上でエレベーターがない場合やクレーン搬出が必要な場合は、別途費用がかかることがあります。事前に搬出環境を伝えて見積もりを取ってください。" } },
      { "@type": "Question", name: "電子ピアノとアコースティックピアノ、どちらが高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "一般的にはアコースティックピアノ（グランド・アップライト）の方が高く売れます。電子ピアノは技術の進化が早いため、古いモデルの価値が下がりやすい傾向があります。ただし、Roland・YAMAHAの上位モデル（CLP-700シリーズ等）は高額買取が期待できます。" } },
      { "@type": "Question", name: "ピアノの調律をしてから売った方が高くなりますか？", acceptedAnswer: { "@type": "Answer", text: "買取前に調律する必要はありません。買取業者は自社で調律を行うため、調律済みかどうかは査定額にほとんど影響しません。ただし、定期的に調律していた記録（調律師のカード等）があれば、ピアノの管理状態の良さを証明できるため、査定にプラスになることがあります。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】ピアノ買取おすすめ3社比較｜グランド・アップライト相場",
    datePublished: "2026-04-18",
    dateModified: "2026-12-28",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】ピアノ買取おすすめ3社比較｜グランド・アップライト・電子の相場を解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/piano-kaitori/\"}]}" }} />
    </>
  );
}

export default function PianoKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ピアノ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】ピアノ買取おすすめ3社比較｜グランド・アップライト・電子の相場を解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            ピアノを売りたいものの、大きくて運べない、相場がわからない、どこに頼めばよいかわからない。そんな悩みを解決します。本記事では、ピアノ買取の人気3サービスを比較し、グランドピアノ・アップライトピアノ・電子ピアノそれぞれの買取相場から高く売るコツまで解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ピアノの買取価格の目安（公開されている参考額）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格の参考表を公開しているピアノワンの額です。同じ型番でも、年式で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番・年式</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アップライト</td><td className="px-3 py-2">ヤマハ U1H</td><td className="px-3 py-2">7,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アップライト</td><td className="px-3 py-2">ヤマハ U3A</td><td className="px-3 py-2">150,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アップライト</td><td className="px-3 py-2">ヤマハ YU1</td><td className="px-3 py-2">185,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アップライト</td><td className="px-3 py-2">カワイ K500</td><td className="px-3 py-2">350,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">グランド</td><td className="px-3 py-2">ヤマハ C3（1979〜1985年）</td><td className="px-3 py-2">180,000〜260,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">グランド</td><td className="px-3 py-2">ヤマハ C3（1994〜1999年）</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">グランド</td><td className="px-3 py-2">カワイ RX-2</td><td className="px-3 py-2">500,000〜650,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">電子</td><td className="px-3 py-2">ヤマハ CLP735</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">電子</td><td className="px-3 py-2">ローランド HP704</td><td className="px-3 py-2">30,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：ピアノ買取ピアノワンの買取価格参考表（<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">アップライト・2026年1月更新</a>／<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">グランド・2026年7月更新</a>／<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">電子・2026年10月更新</a>。いずれも2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#market-price" className="hover:underline">ピアノ買取相場</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較</a></li>
            <li><a href="#flow" className="hover:underline">ピアノ買取の流れ</a></li>
            <li><a href="#types" className="hover:underline">アップライト・グランド・電子ピアノの違い</a></li>
            <li><a href="#tips" className="hover:underline">ピアノを高く売るコツ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="market-price">ピアノ買取相場（2026年最新版）</h2>

          <p>ピアノの買取相場は、タイプ（グランド・アップライト・電子）、ブランド、年式、状態によって大きく異なります。まずは全体像を把握してください。</p>

          <h3>アップライトピアノの買取相場</h3>

          <p>アップライトピアノは日本の家庭で最も普及しているタイプです。YAMAHAとKAWAIが圧倒的なシェアを持ち、中古市場でも安定した需要があります。特にYAMAHA Uシリーズは海外への輸出需要も高く、古いモデルでも値段がつきやすいのが特徴です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U1H</td><td className="px-3 py-2">7,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U1A</td><td className="px-3 py-2">40,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U3H</td><td className="px-3 py-2">60,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U3A</td><td className="px-3 py-2">150,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YU1</td><td className="px-3 py-2">185,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ UX3</td><td className="px-3 py-2">180,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ UX30A</td><td className="px-3 py-2">300,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ b113</td><td className="px-3 py-2">130,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ K500</td><td className="px-3 py-2">350,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ K400</td><td className="px-3 py-2">380,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ US7X</td><td className="px-3 py-2">115,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ US5X</td><td className="px-3 py-2">70,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年1月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>

          <p><strong>注意点:</strong> アップライトピアノの買取価格には、搬出環境が影響します。1階でトラック横付け可能な場合と、2階以上でクレーン搬出が必要な場合では、運搬コストの差が買取価格に反映されることがあります。</p>

          <h3>グランドピアノの買取相場</h3>

          <p>グランドピアノはアップライトと比べて買取価格が高くなる傾向があります。ただし年式の差が大きく、同じヤマハ C3 でも1967〜1970年は10,000〜40,000円、2007〜2012年は1,000,000〜1,200,000円です（下の参考表と同じ出典）。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">年式</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C1</td><td className="px-3 py-2">1999〜2007年</td><td className="px-3 py-2">450,000〜550,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ C2</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C3</td><td className="px-3 py-2">1979〜1985年</td><td className="px-3 py-2">180,000〜260,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ C3</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C3</td><td className="px-3 py-2">2007〜2012年</td><td className="px-3 py-2">1,000,000〜1,200,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ C5</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">550,000〜680,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ C7</td><td className="px-3 py-2">1994〜1999年</td><td className="px-3 py-2">800,000〜1,000,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ C3X</td><td className="px-3 py-2">—</td><td className="px-3 py-2">1,650,000〜1,800,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ CF</td><td className="px-3 py-2">—</td><td className="px-3 py-2">500,000〜1,000,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ RX-2</td><td className="px-3 py-2">—</td><td className="px-3 py-2">500,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ SK-2</td><td className="px-3 py-2">—</td><td className="px-3 py-2">1,800,000〜2,000,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">スタインウェイ B</td><td className="px-3 py-2">1989年製</td><td className="px-3 py-2">5,000,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スタインウェイ D</td><td className="px-3 py-2">1969年製</td><td className="px-3 py-2">2,500,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ベーゼンドルファー Model 200</td><td className="px-3 py-2">2002年製</td><td className="px-3 py-2">3,750,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年7月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。1954〜1967年のヤマハ G2A のように、参考額がマイナス（引き取りに費用がかかる）の型番もあります。</p>

          <p>グランドピアノは<strong>サイズ（奥行き）が大きいほど買取価格が高い</strong>傾向にあります。これは音域の広さや音量が大きさに比例するためです。ただし、搬出が困難な場合は費用が差し引かれることもあります。</p>

          <h3>電子ピアノの買取相場</h3>

          <p>電子ピアノは技術の進化が早いため、アコースティックピアノに比べて中古価値の下落が早い傾向があります。ピアノワンの参考表でも、ヤマハ CLP735 が30,000円、2世代前の CLP545 が13,000円です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ CLP735</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ CLP675</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ CLP645R</td><td className="px-3 py-2">23,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YDP165</td><td className="px-3 py-2">12,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ローランド HP704</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド LX705GP</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ローランド LX708GP</td><td className="px-3 py-2">66,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ CA79A</td><td className="px-3 py-2">53,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ CN201</td><td className="px-3 py-2">11,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カシオ GP310BK</td><td className="px-3 py-2">50,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カシオ GP1000</td><td className="px-3 py-2">68,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノ買取ピアノワンの買取価格参考表</a>（2026年10月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>

          <p>電子ピアノは<strong>製造から5年以内</strong>のモデルが最も高く売れます。5年を超えると大幅に価値が下がる傾向があるため、使わなくなったら早めに売却することをおすすめします。詳しくは<Link href="/articles/denshi-piano-kaitori/" className="text-accent hover:underline">電子ピアノ買取ガイド</Link>をご覧ください。</p>

          <CtaBox />

          <UrielVisitBanner />


          <h2 id="comparison">ピアノ買取おすすめ3社を比較</h2>

          <p>ピアノ買取は、ギターなどの小型楽器と比べて「搬出・運搬」が大きなポイントになります。ここではピアノ買取に対応した3社の特徴を比較します。</p>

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
                <tr className="bg-white"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">ピアノ搬出</td><td className="px-4 py-3">業者による</td><td className="px-4 py-3">出張は首都圏の一部地域のみ</td><td className="px-4 py-3">査定士が運び出し（沖縄・東北・北海道等は対象外）</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">搬出費用</td><td className="px-4 py-3">業者による</td><td className="px-4 py-3">出張料・査定料無料（搬出費の記載なし）</td><td className="px-4 py-3">出張料・査定料・手数料無料</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">グランドピアノ</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">電子ピアノ</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3 text-gold-dark font-bold">最高値を比較</td><td className="px-4 py-3 text-gold-dark font-bold">首都圏で出張</td><td className="px-4 py-3 text-gold-dark font-bold">大型でも自宅完結</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── ピアノ専門業者を含む一括査定</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！では、ピアノ専門の買取業者を含む複数社に一括で査定依頼が可能です。ピアノのメーカー・型番・年式・状態を入力するだけで、各業者から見積もりが届きます。</p>

          <p><strong>ピアノ買取で最も重要なのは「相見積もり」です。</strong>同じ型番でも業者で額が変わります。これは各業者の販売ルート（国内中古市場・海外輸出）や在庫状況が異なるためです。まずはヒカカク！で相場をご確認ください。</p>

          <h3>ティファナ ── 首都圏ならピアノも出張買取</h3>
          <ServiceCapture id="tifana" />

          <p>ティファナは楽器の買取品目にピアノを挙げている総合リサイクルショップです。出張買取は東京・埼玉・神奈川・千葉の一部地域が対象で、出張料・査定料・キャンセル料は無料です（公式）。搬出に特殊作業が必要な場合の扱いは公式に記載がないため、申込時にご確認ください。</p>

          <p>家電・家具・洋服なども扱う総合リサイクルショップのため、引っ越しや片付けでピアノ以外の品と一緒に出張査定を頼めるのが便利なポイントです。</p>

          <h3>ウリエル ── 大型ピアノでも出張買取で安心</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルは出張買取を中心とするサービスで、グランドピアノのような大型楽器でも自宅で査定・買取が完結します。専門のスタッフが搬出まで行ってくれるため、自分で運ぶ必要は一切ありません。</p>

          <p>特に<strong>グランドピアノやアップライトピアノは重量があるため、出張買取が最も合理的な選択肢</strong>です。査定結果に納得できればその場で買取、現金支払いも可能です。</p>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">ピアノ買取の流れ ── 査定申し込みから搬出まで</h2>

          <p>ピアノは大型楽器のため、買取の流れは他の楽器と異なる部分があります。特に搬出の準備が重要です。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">Web・電話で査定申し込み</h3><p className="text-sm text-warm-gray">ブランド名・型番・製造年（ピアノ内部のフレームに記載）・外観の状態を伝えます。設置場所（階数・エレベーターの有無）も重要な情報です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">仮査定（概算見積もり）</h3><p className="text-sm text-warm-gray">型番と状態から概算の買取額が提示されます。搬出に特殊作業（クレーン等）が必要な場合は、搬出費の見積もりも含まれます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">訪問・本査定</h3><p className="text-sm text-warm-gray">査定士が自宅を訪問し、実物を確認。鍵盤の動作、ペダル、外装の状態をチェックして正式な買取額を提示します。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・搬出</h3><p className="text-sm text-warm-gray">金額に同意したら買取成立。専門の運搬スタッフがピアノを搬出します。現金またはお振込みで支払いが完了します。</p></div>
            </div>
          </div>

          <p><strong>搬出費用が無料の業者を選ぶのがポイント</strong>です。2階以上でエレベーターがない場合、クレーン搬出が必要になることがありますが、対応可能な業者を選べば追加費用を抑えられます。</p>

          <CtaBox />

          <h2 id="types">アップライト・グランド・電子ピアノの違いと買取のポイント</h2>

          <p>ピアノには大きく分けて3つのタイプがあり、それぞれ買取の際に注意すべきポイントが異なります。</p>

          <h3>アップライトピアノ</h3>

          <p>アップライトピアノは縦型で省スペースなため、日本の家庭で最も普及しているタイプです。中古市場でも需要が安定しており、状態が良ければ確実に値段がつきます。</p>

          <p><strong>買取のポイント:</strong></p>
          <ul>
            <li>製造年（シリアルナンバーで確認可能）が重要。30年以内のモデルが好まれる</li>
            <li>外装（塗装の状態、キズ、変色）は見た目の印象に直結</li>
            <li>鍵盤の動作、ペダルの状態を確認</li>
            <li>搬出環境（何階か、エレベーターの有無）を事前に伝える</li>
            <li>消音ユニット付きはプラス査定になることが多い</li>
          </ul>

          <h3>グランドピアノ</h3>

          <p>グランドピアノは買取価格が高い一方で、搬出にコストがかかるため、買取価格から搬出費用が差し引かれることがあります。事前に搬出環境を正確に伝えることが重要です。</p>

          <p><strong>買取のポイント:</strong></p>
          <ul>
            <li>サイズ（奥行き）が大きいほど高額。C3（186cm）以上が特に人気</li>
            <li>ブランドが最も重要。YAMAHA・KAWAI・Steinway・Bosendorferは高額</li>
            <li>響板の割れ、弦の錆び、ハンマーの状態が査定に大きく影響</li>
            <li>搬出経路（ドアの幅、階段の有無）を事前確認</li>
            <li>定期調律の記録があればプラス査定</li>
          </ul>

          <h3>電子ピアノ</h3>

          <p>電子ピアノは技術進化が早く、5年で価値が半減することも珍しくありません。使わなくなったら早めの売却がおすすめです。</p>

          <p><strong>買取のポイント:</strong></p>
          <ul>
            <li>製造から5年以内が高額買取の目安</li>
            <li>鍵盤タイプ（木製鍵盤か樹脂鍵盤か）で価格差が大きい</li>
            <li>付属品（専用スタンド、ペダル、ヘッドホン、説明書）を揃える</li>
            <li>動作確認（全鍵盤の音が出るか、液晶表示は正常か）</li>
            <li>組み立て式の場合、分解して搬出できるため送料が安い</li>
          </ul>

          <CtaBox />

          <h2 id="tips">ピアノを高く売るための5つのコツ</h2>

          <h3>コツ1: 複数業者に査定を依頼する</h3>
          <p>ピアノの買取価格は業者によって大きく異なります。ヒカカク！で一括査定を行い、最低3社以上の見積もりを比較してください。同じヤマハのU1系でも、参考額は U1H が7,000円、U1A が40,000円と型番で変わるので、型番を正確に伝えて比べてください。</p>

          <h3>コツ2: メーカー・型番・製造年を正確に把握する</h3>
          <p>ピアノの天板を開けると、フレーム（金色の部分）にメーカー名と型番が刻印されています。製造年はシリアルナンバーから調べられます。YAMAHAの場合はYAMAHA公式サイトでシリアルナンバーから製造年を確認できます。</p>

          <h3>コツ3: 搬出環境を事前に確認・伝える</h3>
          <p>ピアノの搬出は買取のコストに直結します。以下の情報を事前に確認し、査定時に正確に伝えてください。</p>
          <ul>
            <li>ピアノの設置階（1階・2階・それ以上）</li>
            <li>エレベーターの有無とサイズ</li>
            <li>搬出経路の幅（廊下、ドア、階段の幅）</li>
            <li>トラック横付けの可否</li>
            <li>クレーン搬出の必要性</li>
          </ul>

          <h3>コツ4: 外装をきれいにする</h3>
          <p>ピアノの塗装面を柔らかい布で拭き、ホコリを除去してください。鍵盤は中性洗剤を薄めた液で拭き取ると、見た目がぐっときれいになります。ただし、ラッカー塗装のピアノには研磨剤入りのクリーナーを使わないように注意してください。</p>

          <h3>コツ5: 付属品・書類を揃える</h3>
          <p>以下の付属品・書類があれば、必ず一緒に査定に出してください。</p>
          <ul>
            <li>椅子（純正品であれば特にプラス）</li>
            <li>メトロノーム、ピアノカバー</li>
            <li>購入時の保証書、領収書</li>
            <li>調律記録（調律師のカード・履歴）</li>
            <li>取扱説明書</li>
          </ul>

          <CtaBox />

          <h2 id="by-type">種類・ブランド別のピアノ買取ガイド</h2>
          <p>ピアノの種類（グランド・電子）やブランド・モデルが決まっている場合は、専用ガイドで査定ポイントを詳しく解説しています。</p>
          <div className="flex flex-wrap gap-2 my-4">
            <Link href="/articles/grand-piano-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">グランドピアノ買取</Link>
            <Link href="/articles/denshi-piano-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">電子ピアノ買取</Link>
            <Link href="/articles/roland-denshi-piano-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">ローランド電子ピアノ買取</Link>
            <Link href="/articles/kawai-piano-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">カワイピアノ買取</Link>
            <Link href="/articles/kawai-rx2-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">カワイ RX-2</Link>
            <Link href="/articles/yamaha-c3-kaitori/" className="bg-cream border border-warm-border rounded-full px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent transition-colors">ヤマハ C3</Link>
          </div>

          <h2 id="faq">ピアノ買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            {[
              { q: "ピアノの買取相場はいくらですか？", a: "型番と年式で大きく変わります。ピアノワンが公開している参考額（2026年12月28日確認）では、アップライトがヤマハ U1H 7,000円・U3A 150,000円・カワイ K500 350,000円、グランドがヤマハ C3（1994〜1999年）550,000〜650,000円、電子ピアノがヤマハ CLP735 30,000円です。状態と搬出の状況で上下します。正確な価格は必ず複数業者の査定でご確認ください。" },
              { q: "古いピアノでも買い取ってもらえますか？", a: "はい、30年以上前のピアノでも買取に対応する業者は多くあります。特にYAMAHAやKAWAIのピアノは耐久性が高く、海外需要もあるため古いモデルでも値段がつきます。ただし、響板の割れ、弦の大量の錆び、虫害がある場合は値段がつかないこともあります。まずは無料査定でご確認ください。" },
              { q: "ピアノの搬出・運搬費用は誰が負担しますか？", a: "多くの買取業者では搬出・運搬費用は業者負担（無料）です。ただし、2階以上でエレベーターがない場合やクレーン搬出が必要な場合は別途費用がかかることがあります。ウリエルは出張料・査定料・手数料などお客様が支払う料金はないとしており、ティファナも出張料・査定料・キャンセル料は無料です（各社公式）。特殊な搬出が必要な場合の扱いは申込時にご確認ください。" },
              { q: "電子ピアノとアコースティックピアノ、どちらが高く売れますか？", a: "一般的にアコースティックピアノ（グランド・アップライト）の方が高く売れます。電子ピアノは技術の進化が早く、5年で価値が半減することもあります。ただし、Roland LXシリーズやYAMAHA CLP上位モデルは高額買取が期待できます。" },
              { q: "ピアノの調律をしてから売った方が高くなりますか？", a: "買取前に調律する必要はありません。買取業者は自社で調律を行うため、調律済みかどうかは査定額にほとんど影響しません。ただし、定期的に調律していた記録があれば管理状態の良さを証明でき、プラスになることがあります。" },
            ].map((faq) => (
              <details key={faq.q} className="bg-white rounded-xl border border-warm-border overflow-hidden">
                <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                  <span className="pr-4">{faq.q}</span>
                  <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <h2>まとめ：ピアノ買取は搬出環境の確認と相見積もりが鍵</h2>

          <p>ピアノ買取で最も重要なのは、<strong>搬出環境を正確に把握した上で、複数の業者に査定を依頼すること</strong>です。搬出費用は業者によって大きく異なるため、見積もり時に搬出費込みの金額をご確認ください。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>首都圏で出張を頼みたい</strong> → ティファナで出張買取</li>
            <li><strong>大型ピアノを自宅から</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定は無料で、キャンセル料もかかりません。まずは気軽に査定を依頼してください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="piano-kaitori"
          relatedSlugs={["piano-no-kaitoriyasan", "yamaha-piano-seizou-bangou", "roland-denshi-piano-kaitori", "kawai-piano-kaitori", "grand-piano-kaitori", "denshi-piano-kaitori", "keyboard-kaitori", "yamaha-kaitori", "kawai-kaitori", "steinway-kaitori", "bosendorfer-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "bouonshitsu-kaitori", "piano-uru-chuui", "piano-shobun", "takemoto-piano", "piano-kaitori-osaka", "piano-plaza-kaitori", "grand-gallery-kaitori", "piano-kaitori-tokyo", "piano-kaitori-kanagawa", "piano-kaitori-aichi", "piano-kaitori-kyoto", "piano-kaitori-gunma", "piano-omosa", "piano-shitadori", "diapason-piano-kaitori", "bechstein-piano-kaitori", "piano1-kaitori", "piano911-kaitori", "epco-piano-kaitori", "yamaha-piano-service-kaitori", "piano-isu-kaitori", "hikkoshi-zamurai-piano-kaitori", "zubat-piano-kaitori", "kaitori-zamurai-piano", "prefla-piano-kaitori"]}
        />
      </article>
    </>
  );
}
