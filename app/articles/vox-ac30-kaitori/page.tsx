import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/vox-ac30-kaitori/' },
  title: "【2026年最新】VOX AC30買取相場｜年代・仕様別の価値と真空管アンプの査定ポイント",
  description: "VOX AC30の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）で型番別にまとめました。AC30C2は島村で10,000〜35,000円、Hand-WiredのAC30HW2Xはイシバシで55,000〜80,000円。英国製の額も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">VOX AC30買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "VOX AC30の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "型番で変わります。2026年12月28日時点の掲示額は、AC30C2 が島村楽器で10,000〜35,000円（C〜Aランク）、イシバシ楽器で21,000〜30,000円（並品〜美品）、Hand-Wired の AC30HW2X が島村楽器で19,000〜63,000円、イシバシ楽器で55,000〜80,000円です。1960〜70年代のヴィンテージは2社とも掲示が無く、個別査定になります。" } },
      { "@type": "Question", name: "真空管アンプは動作しないと売れませんか？", acceptedAnswer: { "@type": "Answer", text: "動作品が高評価ですが、不動でも部品取り・修理前提で買取される場合があります。状態を正確に伝えてください。" } },
      { "@type": "Question", name: "Celestionスピーカーは価値がありますか？", acceptedAnswer: { "@type": "Answer", text: "はい。Alnico Blue等のオリジナルスピーカーは価値が高く、評価を押し上げます。" } },
      { "@type": "Question", name: "重いので出張買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。掲載3社のうちウリエルは出張買取に対応しており、大型アンプの搬出も依頼できます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】VOX AC30買取相場｜年代・仕様別の価値と真空管アンプの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】VOX AC30買取相場｜年代・仕様別の価値と真空管アンプの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/vox-ac30-kaitori/" },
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

export default function VoxAc30KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-guitar-amp.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-guitar-amp-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">VOX AC30買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】VOX AC30買取相場｜年代・仕様別の価値と真空管アンプの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">VOX AC30を売りたい方へ。きらびやかなブリティッシュトーンで、ビートルズ以降のロックに欠かせない真空管アンプの名機です。本記事ではヴィンテージと現行（Custom/Hand-Wired等）の違い、年代別の価値、真空管やスピーカー（Celestion）の状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">VOX AC30の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。同じ AC30 でも、型番とスピーカーの仕様で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30C2（Custom）</td><td className="px-3 py-2">¥35,000／¥25,000／¥10,000</td><td className="px-3 py-2">¥30,000／¥25,500／¥21,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AC30C2X（Custom）</td><td className="px-3 py-2">¥55,000／¥39,000／¥17,000</td><td className="px-3 py-2">¥20,000／¥15,000／¥10,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30HW2X（Hand-Wired）</td><td className="px-3 py-2">¥63,000／¥44,000／¥19,000</td><td className="px-3 py-2">¥80,000／¥68,000／¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AC30HWH（Hand-Wired ヘッド）</td><td className="px-3 py-2">¥89,000／¥62,000／¥26,000</td><td className="px-3 py-2">¥80,000／¥68,000／¥55,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30/6TBX（英国製）</td><td className="px-3 py-2">¥61,000／¥42,000／¥18,000</td><td className="px-3 py-2">¥75,000／¥63,000／¥51,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=AC30&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=AC30&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <ModelSpotPriceCard slug="vox-ac30-kaitori" modelName="VOX AC30" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無い型番の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30/6TB（英国製）</td><td className="px-3 py-2">¥51,000／¥36,000／¥15,000</td><td className="px-3 py-2">¥70,000／¥60,000／¥50,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AC30CC2（2005〜2010年）</td><td className="px-3 py-2">¥23,000／¥16,000／¥7,000</td><td className="px-3 py-2">¥30,000／¥25,000／¥20,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30CC2X（2005年〜）</td><td className="px-3 py-2">¥39,000／¥27,000／¥11,000</td><td className="px-3 py-2">¥45,000／¥38,000／¥30,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AC30S1</td><td className="px-3 py-2">¥31,000／¥22,000／¥9,000</td><td className="px-3 py-2">¥29,000／¥24,000／¥18,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AC30VR（2009年〜）</td><td className="px-3 py-2">¥13,000／¥9,000／¥4,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AC30TBR（1985〜1988年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥70,000／¥58,000／¥45,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=AC30&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=AC30&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <p>1960〜70年代のヴィンテージは、2社とも掲示なし（個別査定）です。年式とスピーカーの型番を伝えて、現物査定で確認してください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>VOX AC30を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>年代・仕様（ヴィンテージや英国製ハンドワイヤードは高評価）</li>
            <li>真空管・スピーカー（Celestion Alnico Blue等）の状態</li>
            <li>動作確認（ノイズ・ガリ・通電の安定）</li>
            <li>オリジナルパーツ・トランスの保持、改造の有無</li>
            <li>外装（トーレックス）の状態・付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>VOX AC30の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば AC30HW2X（Aランク／美品）は、島村楽器が63,000円、イシバシ楽器が80,000円と、掲示額が17,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">VOX AC30買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">VOX AC30の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">型番で変わります。2026年12月28日時点の掲示額は、AC30C2 が島村楽器で10,000〜35,000円（C〜Aランク）、イシバシ楽器で21,000〜30,000円（並品〜美品）、Hand-Wired の AC30HW2X が島村楽器で19,000〜63,000円、イシバシ楽器で55,000〜80,000円です。1960〜70年代のヴィンテージは2社とも掲示が無く、個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">真空管アンプは動作しないと売れませんか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">動作品が高評価ですが、不動でも部品取り・修理前提で買取される場合があります。状態を正確に伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Celestionスピーカーは価値がありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。Alnico Blue等のオリジナルスピーカーは価値が高く、評価を押し上げます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">重いので出張買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。掲載3社のうちウリエルは出張買取に対応しており、大型アンプの搬出も依頼できます。</div>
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

        <RelatedArticles currentSlug="vox-ac30-kaitori" relatedSlugs={["marshall-jcm800-kaitori", "guitar-amp-kaitori", "guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
