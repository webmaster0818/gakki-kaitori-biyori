import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  // 【2026-09-02】90日間 表示ゼロ かつ 独自量がしきい値未満（scaled-content-lint）。
  //   薄いページを大量に索引させると Scaled Content 判定の材料になるため索引から外す。
  //   ⚠️ 可逆。中身を厚くできたらこの2行を消す。follow は残すのでリンクは辿られる。
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gakki-fuzokuhin-kaitori/' },
  title: "【2026年最新】楽器の付属品で査定額はどう変わる？｜ケース・保証書・純正パーツ",
  description: "楽器買取で付属品が査定額に与える影響を解説します。純正ケース・保証書・取扱説明書・純正パーツの有無による価格差、付属品がない場合の対処法を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#howto" className="hover:text-accent transition-colors">売り方</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">付属品の重要性</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "付属品がないと売れませんか？", acceptedAnswer: { "@type": "Answer", text: "売却は可能ですが、純正ケースや保証書があると査定額が上がる傾向があります。" } },
      { "@type": "Question", name: "純正ケースは査定にどれくらい影響しますか？", acceptedAnswer: { "@type": "Answer", text: "金額や割合を公表している店は確認できませんでした。クロサワ楽器は「付属品が欠品している場合はその分査定が減額」と案内しています（2026年12月28日確認）。残っているケースは一緒に出してください。" } },
      { "@type": "Question", name: "保証書は必要ですか？", acceptedAnswer: { "@type": "Answer", text: "真贋や年代の裏付けになり、特に高額楽器で評価が安定します。" } },
      { "@type": "Question", name: "改造した楽器でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "可能ですが、外した純正パーツがあれば一緒に出すと有利です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】楽器の付属品で査定額はどう変わる？｜ケース・保証書・純正パーツ", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】楽器の付属品で査定額はどう変わる？｜ケース・保証書・純正パーツ", item: "https://gakkikaitori-biyori.com/articles/gakki-fuzokuhin-kaitori/" },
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

export default function GakkiFuzokuhinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-gakki-fuzokuhin-kaitori.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-gakki-fuzokuhin-kaitori-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">付属品の重要性</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】楽器の付属品で査定額はどう変わる？｜ケース・保証書・純正パーツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">楽器の売却前に確認すべき付属品の重要性を解説します。純正ケース・保証書・取扱説明書・純正パーツの有無で査定額がどう変わるか、付属品がなくても高く売る方法を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">付属品と査定額：店の公式の案内（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">付属品が欠けていても売れますが、そろっているほうが有利です。何%変わるかを公表している店は、確認できませんでした。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">付属品についての案内</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">クロサワ楽器</td><td className="px-3 py-2">最低限の動作に必要な物がそろっていれば買取できる。付属品が欠品している場合は、その分査定が減額（<a href="https://www.kurosawagakki.com/kaikuro/" target="_blank" rel="nofollow noopener" className="underline">楽器買取ページ</a>）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">島村楽器</td><td className="px-3 py-2">保証書・楽器製造証明書・認定書・取扱説明書などを残す。購入時の箱も残しておくと査定価格アップ（<a href="https://www.shimamura.co.jp/used/" target="_blank" rel="nofollow noopener" className="underline">買取案内</a>）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イシバシ楽器</td><td className="px-3 py-2">ケース・説明書・ACアダプター・仕様書／認定書などの付属品類は、欠品時に減額となる場合がある（<a href="https://www.ishibashi.co.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">買取案内</a>）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">島村楽器（購入品）</td><td className="px-3 py-2">島村楽器で買った商品は査定額5%UP。保証書やレシートが必要（<a href="https://www.shimamura.co.jp/used/" target="_blank" rel="nofollow noopener" className="underline">買取案内</a>）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">いずれも2026年12月28日に各社の公式ページで確認しました。</p>
        </section>

        <div className="article-body">

          <h2 id="points">査定額を左右するポイント</h2>
          <p>付属品の重要性を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>純正ハードケースの有無（特に高級機）</li>
            <li>保証書・購入証明（真贋・年代の裏付け）</li>
            <li>純正パーツ（改造品は純正があると有利）</li>
            <li>取扱説明書・元箱</li>
            <li>マウスピース・弓・譜面台など楽器固有の付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>付属品の重要性の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 付属品の扱いは店によって違うので、欠品を伝えて見積もりを比べてください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">付属品の重要性買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">付属品がないと売れませんか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却は可能ですが、純正ケースや保証書があると査定額が上がる傾向があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">純正ケースは査定にどれくらい影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">金額や割合を公表している店は確認できませんでした。クロサワ楽器は「付属品が欠品している場合はその分査定が減額」と案内しています（2026年12月28日確認）。残っているケースは一緒に出してください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">保証書は必要ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">真贋や年代の裏付けになり、特に高額楽器で評価が安定します。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">改造した楽器でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能ですが、外した純正パーツがあれば一緒に出すと有利です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲載3社はすべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="gakki-fuzokuhin-kaitori" relatedSlugs={["takaku-uru-kotsu", "hitsuyou-shorui", "kaitori-nagare", "souba-ichiran", "kaitori-houhou-hikaku", "gakki-case-kaitori", "mouthpiece-kaitori", "guitar-pickup-kaitori"]} />
      </article>
    </>
  );
}
