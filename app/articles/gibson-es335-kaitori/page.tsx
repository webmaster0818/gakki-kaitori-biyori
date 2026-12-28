import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gibson-es335-kaitori/' },
  title: "【2026年最新】ギブソン ES-335買取相場｜年代別の価値とセミアコの査定ポイント",
  description: "ギブソン ES-335の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）で年式別にまとめました。USA製（2020年〜）はイシバシ楽器で170,000〜210,000円。Dot Reissue・Custom Shopの額と査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ギブソン ES-335買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ES-335の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "年式と仕様で変わります。2026年12月28日時点の掲示額は、USA製の ES-335（2020年〜）がイシバシ楽器で170,000〜210,000円（並品〜美品）、島村楽器で119,000〜211,000円（C〜Aランク）です。Historic Collection の1964 ES-335 VOS は、イシバシ楽器で350,000〜430,000円です。1950〜60年代のオリジナルは掲示が無く、現物査定になります。" } },
      { "@type": "Question", name: "ドットネックとは何ですか？査定に影響しますか？", acceptedAnswer: { "@type": "Answer", text: "指板のポジションマークがドット（点）の初期仕様で、1958〜62年頃の個体を指します。希少性が高く、ヴィンテージES-335の中でも特に高評価です。" } },
      { "@type": "Question", name: "PAFピックアップは価値がありますか？", acceptedAnswer: { "@type": "Answer", text: "はい。オリジナルのPAFハムバッカーは非常に価値が高く、ヴィンテージ個体の評価を大きく押し上げます。" } },
      { "@type": "Question", name: "セミアコは状態管理が難しいですが売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ボディの割れ・バインディングの剥がれ・ネックの状態は評価に影響しますが、人気機種のため需要は安定しています。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ギブソン ES-335買取相場｜年代別の価値とセミアコの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ギブソン ES-335買取相場｜年代別の価値とセミアコの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/gibson-es335-kaitori/" },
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

export default function GibsonEs335KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-semi.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-semi-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ギブソン ES-335買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ギブソン ES-335買取相場｜年代別の価値とセミアコの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Gibson ES-335（ES-335）を売りたい方へ。1958年登場、センターブロックを持つセミアコースティックの代表機で、ブルースからロック、ジャズまで幅広く使われる定番です。本記事では年代別の価値、ドットネック期やブロックインレイ期の評価、ヴィンテージ個体の希少性、状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ES-335の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。現行の USA製と Custom Shop の復刻で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335（USA・2020年〜）</td><td className="px-3 py-2">¥211,000／¥172,000／¥119,000</td><td className="px-3 py-2">¥210,000／¥190,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ES-335 Figured（USA・2020年〜）</td><td className="px-3 py-2">¥209,000／¥170,000／¥118,000</td><td className="px-3 py-2">¥245,000／¥225,000／¥200,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335 Satin（USA・2020年〜）</td><td className="px-3 py-2">¥179,000／¥146,000／¥101,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">1964 ES-335 Ultra Light Aged（Murphy Lab）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥530,000／¥480,000／¥430,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335 Dot（Orville by Gibson）</td><td className="px-3 py-2">¥108,000／¥77,000／¥46,000</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=ES-335&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ES-335&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。島村楽器の値はカラーが1色の行です。</p>
        </section>

        <ModelSpotPriceCard slug="gibson-es335-kaitori" modelName="Gibson ES-335" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無い年式・仕様の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335 Dot（1980〜1990年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥210,000／¥190,000／¥170,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ES-335 Dot Reissue（1991〜1997年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥220,000／¥200,000／¥180,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335 Pro（1979〜1981年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥300,000／¥270,000／¥240,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ES-335 Studio（1986〜1991年）</td><td className="px-3 py-2">¥76,000／¥61,000／¥43,000</td><td className="px-3 py-2">¥170,000／¥160,000／¥140,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ES-335 Traditional（2017〜2018年）</td><td className="px-3 py-2">¥175,000／¥142,000／¥98,000</td><td className="px-3 py-2">¥235,000／¥215,000／¥190,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">1959 ES-335 Dot Reissue VOS（Historic・2020年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥390,000／¥355,000／¥315,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">1964 ES-335 VOS（Historic・2020年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥430,000／¥390,000／¥350,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=ES-335&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ES-335&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。ES-335 Studio の島村楽器の値は年式の記載がない行です。</p>
          <p>1958〜60年代のオリジナルは、2社の検索で掲示を確認できませんでした。年式・改造・リフィニッシュの有無で大きく変わるため、ヴィンテージを扱う店の現物査定で確認してください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ギブソン ES-335を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造年（1958〜64年のドットネック期は特に高額、以降のブロックインレイ期も評価高）</li>
            <li>ヴィンテージかリイシュー（Custom Shop/Memphis/Nashville）か</li>
            <li>オリジナルパーツ（PAFハムバッカー・配線・ペグ）の保持</li>
            <li>ボディ・バインディングのひび、ネックの状態、リフィニッシュの有無</li>
            <li>純正ケース・保証書・カラー（チェリー/サンバースト等）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ギブソン ES-335の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … ES-335 Satin の掲示額（Aランク／美品）は、島村楽器が179,000円、イシバシ楽器が200,000円です（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ギブソン ES-335買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ES-335の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">年式と仕様で変わります。2026年12月28日時点の掲示額は、USA製の ES-335（2020年〜）がイシバシ楽器で170,000〜210,000円（並品〜美品）、島村楽器で119,000〜211,000円（C〜Aランク）です。Historic Collection の1964 ES-335 VOS は、イシバシ楽器で350,000〜430,000円です。1950〜60年代のオリジナルは掲示が無く、現物査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ドットネックとは何ですか？査定に影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">指板のポジションマークがドット（点）の初期仕様で、1958〜62年頃の個体を指します。希少性が高く、ヴィンテージES-335の中でも特に高評価です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">PAFピックアップは価値がありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。オリジナルのPAFハムバッカーは非常に価値が高く、ヴィンテージ個体の評価を大きく押し上げます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">セミアコは状態管理が難しいですが売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ボディの割れ・バインディングの剥がれ・ネックの状態は評価に影響しますが、人気機種のため需要は安定しています。</div>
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

        <RelatedArticles currentSlug="gibson-es335-kaitori" relatedSlugs={["gibson-lespaul-standard-kaitori", "gibson-kaitori", "guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
