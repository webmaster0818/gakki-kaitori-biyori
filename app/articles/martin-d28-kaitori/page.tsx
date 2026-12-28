import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/martin-d28-kaitori/' },
  title: "【2026年最新】マーチン D-28買取相場｜年代別の価値とドレッドノートの査定ポイント",
  description: "マーチン D-28の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でまとめました。Standardは島村で119,000〜211,000円、イシバシで170,000〜215,000円。Marquis・Authenticの額と査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">マーチン D-28買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "マーチンD-28の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、D-28 Standard が島村楽器で119,000〜211,000円（C〜Aランク）、イシバシ楽器で170,000〜215,000円（並品〜美品）、Modern Deluxe が島村楽器で214,000〜380,000円、イシバシ楽器で260,000〜327,000円です。1970年代以前のヴィンテージは年代別の掲示を確認できず、個別査定になります。" } },
      { "@type": "Question", name: "ハカランダ（ブラジリアンローズウッド）だと高いですか？", acceptedAnswer: { "@type": "Answer", text: "はい。ワシントン条約以前のハカランダ材を使った個体は希少で、相場が大きく上がります。" } },
      { "@type": "Question", name: "トップのクラック（割れ）があっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。割れ・ブレイシング剥がれは減額要因ですが、人気機種のため修復前提でも値はつきます。状態を正確に伝えてください。" } },
      { "@type": "Question", name: "ネックリセット歴があると不利ですか？", acceptedAnswer: { "@type": "Answer", text: "適切な修理であれば致命的ではありませんが、オリジナル状態が最も高評価です。修理歴は申告してください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】マーチン D-28買取相場｜年代別の価値とドレッドノートの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】マーチン D-28買取相場｜年代別の価値とドレッドノートの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/martin-d28-kaitori/" },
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

export default function MartinD28KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-acoustic-guitar.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-acoustic-guitar-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">マーチン D-28買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】マーチン D-28買取相場｜年代別の価値とドレッドノートの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Martin D-28（マーチンD-28）を売りたい方へ。ローズウッド×スプルースのドレッドノートで、アコギの王道とも言える名機です。本記事では年代別の価値、プレウォー（戦前）個体やブレイシングの違い、トップの状態やクラックが査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">マーチン D-28の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。同じ D-28 でも、Standard と Modern Deluxe・Marquis・Authentic で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 Standard（2017年〜）</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥215,000／¥195,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 Satin（2023年〜）</td><td className="px-3 py-2">¥238,000／¥193,000／¥133,000</td><td className="px-3 py-2">¥210,000／¥190,000／¥170,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 Street Legend（2023年〜）</td><td className="px-3 py-2">¥238,000／¥193,000／¥133,000</td><td className="px-3 py-2">¥180,000／¥160,000／¥140,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 Modern Deluxe（2019年〜）</td><td className="px-3 py-2">¥380,000／¥308,000／¥214,000</td><td className="px-3 py-2">¥327,000／¥295,000／¥260,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 Marquis（2004〜2016年）</td><td className="px-3 py-2">¥317,000／¥257,000／¥178,000</td><td className="px-3 py-2">¥350,000／¥320,000／¥280,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 Authentic 1937（2014年〜）</td><td className="px-3 py-2">¥499,000／¥406,000／¥281,000</td><td className="px-3 py-2">¥480,000／¥430,000／¥380,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=D-28&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=D-28&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <ModelSpotPriceCard slug="martin-d28-kaitori" modelName="Martin D-28" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無い型番の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28 John Lennon（2016年〜）</td><td className="px-3 py-2">¥312,000／¥254,000／¥176,000</td><td className="px-3 py-2">¥280,000／¥253,000／¥226,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 Authentic 1941</td><td className="px-3 py-2">¥464,000／¥377,000／¥261,000</td><td className="px-3 py-2">¥390,000／¥350,000／¥310,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28P（2011年〜）</td><td className="px-3 py-2">¥138,000／¥112,000／¥77,000</td><td className="px-3 py-2">¥180,000／¥165,000／¥148,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 AJ（イシバシ楽器は1995〜2016年）</td><td className="px-3 py-2">¥128,000／¥104,000／¥72,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D-28CW（Clarence White・2002年〜）</td><td className="px-3 py-2">¥290,000／¥236,000／¥163,000</td><td className="px-3 py-2">¥250,000／¥225,000／¥200,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">D-28 Authentic Brazilian</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥1,500,000／¥1,425,000／¥1,282,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=D-28&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=D-28&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <p>年代ごとのヴィンテージ（プレウォーや1970年代以前の個体）の行は、2社の D-28 の検索結果で確認できませんでした。シリアル番号を伝えて個別査定で確認してください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>マーチン D-28を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造年（戦前プレウォーは極めて高額、各年代で評価が異なる）</li>
            <li>サイド・バックのローズウッド（ハカランダ期は特に高額）</li>
            <li>トップの割れ・ブレイシング剥がれ・ネックの状態</li>
            <li>オリジナル度（リフィニッシュ・ブリッジ交換・ネックリセット歴）</li>
            <li>純正ケース・保証書・付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>マーチン D-28の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば D-28 Modern Deluxe（Aランク／美品）は、島村楽器が380,000円、イシバシ楽器が327,000円と、掲示額が53,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">マーチン D-28買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">マーチンD-28の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、D-28 Standard が島村楽器で119,000〜211,000円（C〜Aランク）、イシバシ楽器で170,000〜215,000円（並品〜美品）、Modern Deluxe が島村楽器で214,000〜380,000円、イシバシ楽器で260,000〜327,000円です。1970年代以前のヴィンテージは年代別の掲示を確認できず、個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ハカランダ（ブラジリアンローズウッド）だと高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。ワシントン条約以前のハカランダ材を使った個体は希少で、相場が大きく上がります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">トップのクラック（割れ）があっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。割れ・ブレイシング剥がれは減額要因ですが、人気機種のため修復前提でも値はつきます。状態を正確に伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ネックリセット歴があると不利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">適切な修理であれば致命的ではありませんが、オリジナル状態が最も高評価です。修理歴は申告してください。</div>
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

        <RelatedArticles currentSlug="martin-d28-kaitori" relatedSlugs={["martin-kaitori", "acoustic-guitar-kaitori", "guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
