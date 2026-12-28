import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/ukulele-kaitori/' },
  title: "【2026年最新】ウクレレ買取おすすめ3社比較｜ブランド別の相場と価値",
  description: "ウクレレの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。KAMAKA HF-1L（ソプラノロングネック）は島村で36,000〜64,000円、KAMAKA HF-3（テナー）は島村で45,000〜80,000円。査定のポイントとおすすめ業者3社も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ウクレレ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ウクレレの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、KAMAKA HF-1L（ソプラノロングネック）が島村楽器で36,000〜64,000円（C〜Aランク）、イシバシ楽器で19,500〜40,000円（並品〜美品）、KAMAKA HF-3（テナー）が島村楽器で45,000〜80,000円、イシバシ楽器で50,000〜70,000円です。掲示が無いモデルは個別査定になります。" } },
      { "@type": "Question", name: "合板のウクレレでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ただしコア無垢材のモデルと比べると評価は低めです。ブランドと状態次第で値がつきます。" } },
      { "@type": "Question", name: "KAMAKAは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。KAMAKAはハワイ製の名門で中古需要が高く、状態が良ければ高価買取が期待できます。" } },
      { "@type": "Question", name: "古いウクレレでも価値がありますか？", acceptedAnswer: { "@type": "Answer", text: "ヴィンテージMartinなど、古くても希少価値の高い個体があります。状態とブランドで判断されます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ウクレレ買取おすすめ3社比較｜ブランド別の相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ウクレレ買取おすすめ3社比較｜ブランド別の相場と価値", item: "https://gakkikaitori-biyori.com/articles/ukulele-kaitori/" },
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

export default function UkuleleKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-ukulele.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-ukulele-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ウクレレ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ウクレレ買取おすすめ3社比較｜ブランド別の相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ウクレレを売りたい方へ。KAMAKA・Martin・KoAloha などハワイ製高級ブランドから国産・量産品まで、ブランド別の価値、コアウッドのグレード、状態による査定差、高く売るコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ウクレレの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。KAMAKA など、ブランドと型番で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KAMAKA HF-1（ソプラノ）</td><td className="px-3 py-2">¥56,000／¥45,000／¥31,000</td><td className="px-3 py-2">¥45,000／¥38,000／¥31,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KAMAKA HF-1L（ソプラノロングネック）</td><td className="px-3 py-2">¥64,000／¥52,000／¥36,000</td><td className="px-3 py-2">¥40,000／¥26,500／¥19,500</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KAMAKA HF-2（コンサート）</td><td className="px-3 py-2">¥68,000／¥55,000／¥38,000</td><td className="px-3 py-2">¥65,000／¥58,000／¥50,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KAMAKA HF-3（テナー）</td><td className="px-3 py-2">¥80,000／¥64,000／¥45,000</td><td className="px-3 py-2">¥70,000／¥60,000／¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KoAloha KSM-00</td><td className="px-3 py-2">¥54,000／¥41,000／¥22,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Famous FS-5G</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥11,000／¥9,200／¥7,600</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Famous FS-1G（2010年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥7,500／¥6,300／¥5,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=HF-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=KAMAKA&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KAMAKA HF-2L</td><td className="px-3 py-2">¥87,000／¥71,000／¥49,000</td><td className="px-3 py-2">¥90,000／¥80,000／¥70,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KAMAKA HF-4（バリトン）</td><td className="px-3 py-2">¥89,000／¥72,000／¥50,000</td><td className="px-3 py-2">¥90,000／¥80,000／¥70,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KAMAKA HF-36</td><td className="px-3 py-2">¥85,000／¥69,000／¥48,000</td><td className="px-3 py-2">¥50,000／¥42,000／¥34,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Martin 0X2MAE（2017年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥42,000／¥38,000／¥34,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Famous FS-4PG</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥10,000／¥8,400／¥6,800</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Famous FS-3</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥4,000／¥2,000／¥1,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=HF-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=KAMAKA&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ウクレレを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>ブランド（KAMAKA・Martin・KoAloha等のハワイ製は高評価）</li>
            <li>材（ハワイアンコア無垢は高評価、合板は低め）</li>
            <li>サイズ（ソプラノ/コンサート/テナー/バリトン）</li>
            <li>割れ・ネックの状態・ペグの動作</li>
            <li>純正ケース・保証書の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ウクレレの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば KAMAKA HF-1（ソプラノ）は、島村楽器のAランクが56,000円、イシバシ楽器の美品が45,000円と、掲示額が11,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ウクレレ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ウクレレの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、KAMAKA HF-1L（ソプラノロングネック）が島村楽器で36,000〜64,000円（C〜Aランク）、イシバシ楽器で19,500〜40,000円（並品〜美品）、KAMAKA HF-3（テナー）が島村楽器で45,000〜80,000円、イシバシ楽器で50,000〜70,000円です。掲示が無いモデルは個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">合板のウクレレでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ただしコア無垢材のモデルと比べると評価は低めです。ブランドと状態次第で値がつきます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">KAMAKAは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。KAMAKAはハワイ製の名門で中古需要が高く、状態が良ければ高価買取が期待できます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いウクレレでも価値がありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ヴィンテージMartinなど、古くても希少価値の高い個体があります。状態とブランドで判断されます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲載3社は査定・出張・送料・キャンセルすべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="ukulele-kaitori" relatedSlugs={["guitar-kaitori", "martin-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "kamaka-ukulele-kaitori"]} />
      </article>
    </>
  );
}
