import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/ibanez-ts808-kaitori/' },
  title: "【2026年最新】アイバニーズ TS808買取相場｜年代・仕様別の価値とオーバードライブの査定ポイント",
  description: "Ibanez TS808の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でまとめました。再発品は島村で6,000〜10,000円、イシバシで6,500〜9,000円、TS808HWは17,000〜24,000円（イシバシ）。査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">アイバニーズ TS808買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "TS808の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "2026年12月28日時点の掲示額は、再発品の TS808 が島村楽器で6,000〜10,000円（C〜Aランク）、イシバシ楽器で6,500〜9,000円（並品〜美品）、ハンドワイヤードの TS808HW が島村楽器で12,000〜21,000円、イシバシ楽器で17,000〜24,000円です。発売当時のヴィンテージは2社とも掲示が無く、個別査定になります。" } },
      { "@type": "Question", name: "ヴィンテージのTS808が高いのはなぜですか？", acceptedAnswer: { "@type": "Answer", text: "初期のオペアンプ（JRC4558D等）を搭載した旧ロゴ個体が音色面で評価され、希少性からプレミア化しているためです。" } },
      { "@type": "Question", name: "動作しなくても売れますか？", acceptedAnswer: { "@type": "Answer", text: "部品取りや修理前提で買取される場合があります。状態を正確に伝えてください。" } },
      { "@type": "Question", name: "改造（MOD）品は不利ですか？", acceptedAnswer: { "@type": "Answer", text: "オリジナルが最も高評価ですが、有名ビルダーのMODは需要がある場合もあります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】アイバニーズ TS808買取相場｜年代・仕様別の価値とオーバードライブの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】アイバニーズ TS808買取相場｜年代・仕様別の価値とオーバードライブの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/ibanez-ts808-kaitori/" },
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

export default function IbanezTs808KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-effector.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-effector-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">アイバニーズ TS808買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】アイバニーズ TS808買取相場｜年代・仕様別の価値とオーバードライブの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Ibanez TS808（チューブスクリーマー）を売りたい方へ。中域に独特のうねりを持つ名オーバードライブで、ヴィンテージ個体はプレミア価格で取引されます。本記事では年代・仕様（旧ロゴ、JRC4558Dチップ等）別の価値、現行リイシューとの違い、状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">Ibanez TS808の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。通常の再発品と、ハンドワイヤードなどの派生モデルで変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TS808（再発品）</td><td className="px-3 py-2">¥10,000／¥8,000／¥6,000</td><td className="px-3 py-2">¥9,000／¥7,800／¥6,500</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TS808DX</td><td className="px-3 py-2">¥13,000／¥10,000／¥7,000</td><td className="px-3 py-2">¥16,000／¥13,500／¥11,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TS808HW（ハンドワイヤード）</td><td className="px-3 py-2">¥21,000／¥17,000／¥12,000</td><td className="px-3 py-2">¥24,000／¥20,000／¥17,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TS808HWV2（2024年〜）</td><td className="px-3 py-2">¥21,000／¥17,000／¥12,000</td><td className="px-3 py-2">¥18,000／¥15,000／¥12,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TS808 35周年</td><td className="px-3 py-2">¥9,000／¥8,000／¥5,000</td><td className="px-3 py-2">¥12,000／¥11,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TS808 40周年</td><td className="px-3 py-2">¥10,000／¥8,000／¥6,000</td><td className="px-3 py-2">¥21,000／¥17,500／¥14,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=TS808&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=TS808&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <ModelSpotPriceCard slug="ibanez-ts808-kaitori" modelName="Ibanez TS808" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>型番ごとの額はページ上部の表で確認できます。発売当時（ヴィンテージ）の TS808 は、2社とも掲示なし（個別査定）です。参考までに、同じ Tube Screamer の80年代の TS-9 は、イシバシ楽器が JRC4558D の個体を8,000〜20,000円（並品〜美品）で掲示しています（2026年12月28日確認）。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>アイバニーズ TS808を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>年代・仕様（オリジナルのヴィンテージは高額、現行リイシューは手頃）</li>
            <li>オペアンプチップ（JRC4558D等）の有無・基板の世代</li>
            <li>動作確認（ノイズ・ガリ・スイッチの効き）</li>
            <li>外装の状態・ノブ・電池蓋などの欠品</li>
            <li>改造（MOD）の有無・付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>アイバニーズ TS808の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば TS808 40周年（Aランク／美品）は、島村楽器が10,000円、イシバシ楽器が21,000円と、掲示額が11,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">アイバニーズ TS808買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">TS808の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">2026年12月28日時点の掲示額は、再発品の TS808 が島村楽器で6,000〜10,000円（C〜Aランク）、イシバシ楽器で6,500〜9,000円（並品〜美品）、ハンドワイヤードの TS808HW が島村楽器で12,000〜21,000円、イシバシ楽器で17,000〜24,000円です。発売当時のヴィンテージは2社とも掲示が無く、個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヴィンテージのTS808が高いのはなぜですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">初期のオペアンプ（JRC4558D等）を搭載した旧ロゴ個体が音色面で評価され、希少性からプレミア化しているためです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">動作しなくても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">部品取りや修理前提で買取される場合があります。状態を正確に伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">改造（MOD）品は不利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">オリジナルが最も高評価ですが、有名ビルダーのMODは需要がある場合もあります。</div>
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

        <RelatedArticles currentSlug="ibanez-ts808-kaitori" relatedSlugs={["ibanez-ts9-kaitori", "boss-ds1-kaitori", "effector-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
