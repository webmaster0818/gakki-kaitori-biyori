import type { Metadata } from "next";
import Link from "next/link";
import ModelHubChips from "@/components/ModelHubChips";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/acoustic-guitar-kaitori/' },
  title: "【2026年最新】アコースティックギター買取おすすめ3社比較｜相場・ブランド別の価値",
  description: "アコースティックギターの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。ヤマハ FG830（2016年〜）は島村で10,000〜19,000円、Martin D-28 Standard（2017年〜）は島村で119,000〜211,000円。査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">アコギ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "アコギの買取相場はどれくらいですか？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、ヤマハ FG830（2016年〜）が島村楽器で10,000〜19,000円（C〜Aランク）、イシバシ楽器で8,000〜12,000円（並品〜美品）、Martin D-28 Standard（2017年〜）が島村楽器で119,000〜211,000円、イシバシ楽器で170,000〜215,000円です。掲示が無いモデルは個別査定になります。" } },
      { "@type": "Question", name: "傷や弦の劣化があっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。多少の傷や弦の劣化は買取可能です。ただしトップの割れ・ネックの大きな反り・ブリッジ剥がれは減額要因になります。状態を正確に伝え、複数社で査定するのがおすすめです。" } },
      { "@type": "Question", name: "ケースがなくても買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。ただし純正のハードケースが付属すると査定額が上がる傾向があります。especially高級機種は専用ケースの有無が評価に影響します。" } },
      { "@type": "Question", name: "どのブランドが高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "Martin・Taylor・Gibson・Collings などの海外高級ブランド、国産ではYAMAHA上位機種・Takamine・Headway などが安定した需要があります。" } },
      { "@type": "Question", name: "買取に費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "本記事掲載の3社（ヒカカク！・ティファナ・ウリエル）は査定料・出張料・送料・キャンセル料すべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】アコースティックギター買取おすすめ3社比較｜相場・ブランド別の価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】アコースティックギター買取おすすめ3社比較｜相場・ブランド別の価値", item: "https://gakkikaitori-biyori.com/articles/acoustic-guitar-kaitori/" },
  ] };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumb) }} />
  </>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">お持ちの楽器の買取価格を確認する</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

export default function AcousticGuitarKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-acoustic-guitar.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-acoustic-guitar-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">アコギ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】アコースティックギター買取おすすめ3社比較｜相場・ブランド別の価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">アコースティックギター（アコギ）を売りたい方へ。本記事ではアコギ買取の相場感、Martin・Taylor・Gibson・YAMAHA・Takamineといったブランド別の価値の違い、状態やトップ材による査定差、そして高く売るための業者選びを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">アコースティックギターの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。入門用のヤマハ FG から Martin・Gibson まで、ブランドと型番で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ FG830（2016年〜）</td><td className="px-3 py-2">¥19,000／¥15,000／¥10,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ LL16 ARE（2014年〜）</td><td className="px-3 py-2">¥56,000／¥45,000／¥31,000</td><td className="px-3 py-2">¥45,000／¥41,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">タカミネ PTU121C</td><td className="px-3 py-2">¥39,000／¥32,000／¥22,000</td><td className="px-3 py-2">¥32,000／¥28,500／¥25,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Taylor GS Mini Mahogany</td><td className="px-3 py-2">¥39,000／¥32,000／¥22,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Taylor 214ce ES2（2015年〜）</td><td className="px-3 py-2">¥73,000／¥59,000／¥41,000</td><td className="px-3 py-2">¥65,000／¥58,000／¥50,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Martin D-28 Standard（2017年〜）</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥215,000／¥195,000／¥170,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson J-45 Standard（ローズウッド・バースト）</td><td className="px-3 py-2">¥258,000／¥215,000／¥157,000</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=FG&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20FG&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ FG800</td><td className="px-3 py-2">¥14,000／¥11,000／¥8,000</td><td className="px-3 py-2">¥11,000／¥9,000／¥7,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ FG850（2016年〜）</td><td className="px-3 py-2">¥23,000／¥19,000／¥13,000</td><td className="px-3 py-2">¥17,000／¥14,500／¥12,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ FG-180（赤ラベル）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥30,000／¥27,000／¥24,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Martin D-18 Standard（2012年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥170,000／¥155,000／¥135,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Martin 000-28 Standard（2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥260,000／¥235,000／¥210,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson Hummingbird Standard（2016年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥240,000／¥220,000／¥190,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson J-45 Studio（ローズウッド・ANT）</td><td className="px-3 py-2">¥160,000／¥133,000／¥98,000</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=FG&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA%20FG&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <p>型番ごとの額は、<a href="/articles/martin-d28-kaitori/" className="text-accent-dark underline">Martin D-28</a>・<a href="/articles/taylor-kaitori/" className="text-accent-dark underline">Taylor</a>・<a href="/articles/takamine-kaitori/" className="text-accent-dark underline">タカミネ</a>の各ページでも確認できます。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>アコギを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>ブランドとモデル（Martin・Taylor・Gibsonなどは高評価）</li>
            <li>単板（ソリッド）か合板か、トップ材の質</li>
            <li>ネックの反り・フレットの減り・トップの割れの有無</li>
            <li>製造年・ヴィンテージ性（特にMartin・Gibsonの古い個体）</li>
            <li>純正ケース・保証書など付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>アコギの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば ヤマハ FG830（2016年〜）は、島村楽器のAランクが19,000円、イシバシ楽器の美品が12,000円と、掲示額が7,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

        <ModelHubChips heading={"アコースティックギターの人気ブランド・モデル別 買取相場ページ"} intro={"Martin・Taylorなどブランド/モデルが決まっている方は、専用ページで相場と高く売るコツを確認できます。"} items={[{ slug: "martin-d28-kaitori", label: "Martin D-28" }, { slug: "martin-kaitori", label: "Martin（マーチン）" }, { slug: "taylor-814ce-kaitori", label: "Taylor 814ce" }, { slug: "taylor-kaitori", label: "Taylor（テイラー）" }, { slug: "takamine-kaitori", label: "Takamine（タカミネ）" }, { slug: "gibson-j45-kaitori", label: "Gibson J-45" }]} />
          <h2 id="faq">アコギ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">アコギの買取相場はどれくらいですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、ヤマハ FG830（2016年〜）が島村楽器で10,000〜19,000円（C〜Aランク）、イシバシ楽器で8,000〜12,000円（並品〜美品）、Martin D-28 Standard（2017年〜）が島村楽器で119,000〜211,000円、イシバシ楽器で170,000〜215,000円です。掲示が無いモデルは個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">傷や弦の劣化があっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。多少の傷や弦の劣化は買取可能です。ただしトップの割れ・ネックの大きな反り・ブリッジ剥がれは減額要因になります。状態を正確に伝え、複数社で査定するのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ケースがなくても買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。ただし純正のハードケースが付属すると査定額が上がる傾向があります。especially高級機種は専用ケースの有無が評価に影響します。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">どのブランドが高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Martin・Taylor・Gibson・Collings などの海外高級ブランド、国産ではYAMAHA上位機種・Takamine・Headway などが安定した需要があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">買取に費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">本記事掲載の3社（ヒカカク！・ティファナ・ウリエル）は査定料・出張料・送料・キャンセル料すべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="acoustic-guitar-kaitori" relatedSlugs={["guitar-kaitori", "martin-kaitori", "gibson-kaitori", "takaku-uru-kotsu", "souba-ichiran", "morris-guitar-kaitori", "silent-guitar-kaitori"]} />
      </article>
    </>
  );
}
