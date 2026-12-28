import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/orange-kaitori/' },
  title: "【2026年最新】Orange（オレンジ）アンプ買取おすすめ3社比較｜相場と価値",
  description: "Orangeアンプの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でシリーズ別にまとめました。Rockerverb 50C MKIIIは島村で38,000〜92,000円、イシバシで60,000〜85,000円。OR15・Terror・Crushの額も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">Orangeアンプ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "Orangeアンプの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "シリーズで変わります。2026年12月28日時点の掲示額は、真空管の Rockerverb 50C MKIII が島村楽器で38,000〜92,000円（C〜Aランク）、イシバシ楽器で60,000〜85,000円（並品〜美品）、OR15H が島村楽器で21,000〜42,000円、イシバシ楽器で26,000〜37,000円、小型の Crush 20RT が島村楽器で5,000〜11,000円です。" } },
      { "@type": "Question", name: "真空管アンプは高いですか？", acceptedAnswer: { "@type": "Answer", text: "はい。真空管モデルは中古需要が高く高評価です。" } },
      { "@type": "Question", name: "動作不良でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "減額されますが修理前提の需要があります。" } },
      { "@type": "Question", name: "コンボ/ヘッドどちらも対象ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。両方買取対象です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】Orange（オレンジ）アンプ買取おすすめ3社比較｜相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】Orange（オレンジ）アンプ買取おすすめ3社比較｜相場と価値", item: "https://gakkikaitori-biyori.com/articles/orange-kaitori/" },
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

export default function OrangeKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-amp-stack.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-amp-stack-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Orangeアンプ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】Orange（オレンジ）アンプ買取おすすめ3社比較｜相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Orange（オレンジ）のギターアンプを売りたい方へ。Rockerverb・OR・TH などの真空管アンプ、Crushシリーズのトランジスタアンプの価値、状態による査定差を解説します。独特の橙色筐体で人気のブランドです。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">Orangeアンプの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。シリーズで大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Rockerverb 50C MKIII（コンボ）</td><td className="px-3 py-2">¥92,000／¥69,000／¥38,000</td><td className="px-3 py-2">¥85,000／¥72,000／¥60,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Rockerverb 50H MKII（ヘッド）</td><td className="px-3 py-2">¥79,000／¥59,000／¥33,000</td><td className="px-3 py-2">¥55,000／¥45,000／¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">OR15H</td><td className="px-3 py-2">¥42,000／¥33,000／¥21,000</td><td className="px-3 py-2">¥37,000／¥31,000／¥26,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Dual Terror</td><td className="px-3 py-2">¥44,000／¥33,000／¥18,000</td><td className="px-3 py-2">¥35,000／¥30,000／¥24,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Dark Terror</td><td className="px-3 py-2">¥38,000／¥30,000／¥19,000</td><td className="px-3 py-2">¥23,000／¥19,500／¥16,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Rocker 15 Terror</td><td className="px-3 py-2">¥40,000／¥31,000／¥20,000</td><td className="px-3 py-2">¥28,000／¥24,000／¥20,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Crush Pro 60C</td><td className="px-3 py-2">¥38,000／¥30,000／¥19,000</td><td className="px-3 py-2">¥16,000／¥12,000／¥8,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Rockerverb&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ORANGE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無い型番の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Rockerverb 100H MKII（ヘッド）</td><td className="px-3 py-2">¥89,000／¥67,000／¥37,000</td><td className="px-3 py-2">¥75,000／¥63,000／¥52,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">OR80 Reissue（ヘッド）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥80,000／¥70,000／¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TH30H</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥24,000／¥20,000／¥16,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Crush Pro 120H</td><td className="px-3 py-2">¥18,000／¥13,000／¥7,000</td><td className="px-3 py-2">¥25,000／¥23,000／¥20,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Crush 35RT</td><td className="px-3 py-2">¥16,000／¥12,000／¥8,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Crush 20RT</td><td className="px-3 py-2">¥11,000／¥8,000／¥5,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Micro Crush CR3</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥2,200／¥1,800／¥1,400</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Crush&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ORANGE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>Orangeアンプを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ（真空管のRockerverb/OR/THは高評価）</li>
            <li>真空管/トランジスタ・出力W</li>
            <li>真空管の状態・動作の正常性</li>
            <li>外装・スピーカーの状態</li>
            <li>フットスイッチ等の付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>Orangeアンプの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば Dark Terror（Aランク／美品）は、島村楽器が38,000円、イシバシ楽器が23,000円と、掲示額が15,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">Orangeアンプ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Orangeアンプの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">シリーズで変わります。2026年12月28日時点の掲示額は、真空管の Rockerverb 50C MKIII が島村楽器で38,000〜92,000円（C〜Aランク）、イシバシ楽器で60,000〜85,000円（並品〜美品）、OR15H が島村楽器で21,000〜42,000円、イシバシ楽器で26,000〜37,000円、小型の Crush 20RT が島村楽器で5,000〜11,000円です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">真空管アンプは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。真空管モデルは中古需要が高く高評価です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">動作不良でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">減額されますが修理前提の需要があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">コンボ/ヘッドどちらも対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。両方買取対象です。</div>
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

        <RelatedArticles currentSlug="orange-kaitori" relatedSlugs={["guitar-amp-kaitori", "marshall-kaitori", "vox-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
