import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/squier-kaitori/' },
  title: "【2026年最新】スクワイヤー（Squier）買取おすすめ3社比較｜相場と価値",
  description: "スクワイヤー（Squier）買取の相場とおすすめ業者3社を比較します。Classic Vibe・Contemporary・日本製JV/SQなど、シリーズや年代による価値の違いを解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">スクワイヤー買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "スクワイヤーの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器が掲示するエレキギター298型番では、新品同様のAランクが12,000円〜35,000円、中央値は20,000円です。シリーズ別の中央値はClassic Vibeが28,000円、Affinityが16,000円、Bulletが12,000円です（2026年12月27日確認）。" } },
      { "@type": "Question", name: "JVシリアルは高いですか？", acceptedAnswer: { "@type": "Answer", text: "型番によります。イシバシ楽器の掲示では、JVシリアルのSST-314H-55（1983〜1984年）が美品40,000円／良品34,000円／並品28,000円です（2026年12月27日確認）。ほかの型番は掲示を確認できていないため、個別の査定になります。" } },
      { "@type": "Question", name: "入門セットでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能ですが評価は低めです。" } },
      { "@type": "Question", name: "改造품でも買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能ですが純正からの変更は評価が下がる場合があります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】スクワイヤー（Squier）買取おすすめ3社比較｜相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】スクワイヤー（Squier）買取おすすめ3社比較｜相場と価値", item: "https://gakkikaitori-biyori.com/articles/squier-kaitori/" },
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

export default function SquierKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-solid.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-solid-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">スクワイヤー買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】スクワイヤー（Squier）買取おすすめ3社比較｜相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">スクワイヤー（Squier）を売りたい方へ。現行のClassic Vibe・Contemporary から、コレクター人気の日本製JV/SQシリアルまで、シリーズ・年代による価値の違い、状態による査定差を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">スクワイヤーの買取価格（島村楽器・イシバシ楽器の掲示）</h2>
          <p><strong>島村楽器が掲示するスクワイヤーのエレキギターは298型番あり、新品同様のAランクは12,000円〜35,000円、中央値は20,000円です。</strong>ベースは104型番で中央値24,000円です（2026年12月27日確認）。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Classic Vibe 50s Stratocaster</td><td className="px-3 py-2">¥24,000／¥19,000／¥13,000</td><td className="px-3 py-2">¥23,000／¥21,000／¥18,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Classic Vibe 60s Stratocaster</td><td className="px-3 py-2">¥28,000／¥23,000／¥15,000</td><td className="px-3 py-2">¥26,000／¥24,000／¥21,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Classic Vibe 50s Telecaster</td><td className="px-3 py-2">¥28,000／¥23,000／¥15,000</td><td className="px-3 py-2">¥28,000／¥25,000／¥22,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Affinity Stratocaster（ローレル指板）</td><td className="px-3 py-2">¥14,000／¥11,000／¥8,000</td><td className="px-3 py-2">¥11,000／¥9,000／¥7,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Bullet Stratocaster</td><td className="px-3 py-2">¥12,000／¥9,000／¥6,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Sonic Stratocaster</td><td className="px-3 py-2">¥15,000／¥12,000／¥8,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SST-30（1983年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥53,000／¥47,500／¥42,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SST-314H-55（JVシリアル・1983〜1984年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥40,000／¥34,000／¥28,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Vista Series Super Sonic SS-63（1997年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥80,000／¥70,000／¥60,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Classic%20Vibe&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Squier%20Classic%20Vibe&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。Classic Vibe 60s Stratocasterのイシバシ楽器の値は2019年以降、Bullet Stratocasterは2010〜2020年の掲示額です。</p>
          <h3>シリーズ別の掲示額（島村楽器・エレキギター・Aランク）</h3>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">シリーズ</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示数</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">中央値</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">範囲</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Classic Vibe</td><td className="px-3 py-2">50型番</td><td className="px-3 py-2">28,000円</td><td className="px-3 py-2">16,000円〜35,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">40th Anniversary</td><td className="px-3 py-2">7型番</td><td className="px-3 py-2">35,000円</td><td className="px-3 py-2">35,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Paranormal</td><td className="px-3 py-2">16型番</td><td className="px-3 py-2">28,500円</td><td className="px-3 py-2">17,000円〜34,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Contemporary</td><td className="px-3 py-2">23型番</td><td className="px-3 py-2">25,000円</td><td className="px-3 py-2">19,000円〜34,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Vintage Modified</td><td className="px-3 py-2">44型番</td><td className="px-3 py-2">19,000円</td><td className="px-3 py-2">12,000円〜28,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Affinity</td><td className="px-3 py-2">53型番</td><td className="px-3 py-2">16,000円</td><td className="px-3 py-2">14,000円〜32,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Sonic</td><td className="px-3 py-2">19型番</td><td className="px-3 py-2">15,000円</td><td className="px-3 py-2">15,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Bullet</td><td className="px-3 py-2">11型番</td><td className="px-3 py-2">12,000円</td><td className="px-3 py-2">12,000円〜17,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Classic%20Vibe&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月27日確認）。型番の名称で当サイトが分類して集計しました。</p>
          <p>1980年代の日本製は、イシバシ楽器にSST-30（1983年〜）53,000円、JVシリアルのSST-314H-55が40,000円（いずれも美品）の掲示があります。ほかのJV・SQシリアルの型番は両店の掲示を確認できていないため、個別の査定になります。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>スクワイヤーを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ（Classic Vibe等の人気ライン）</li>
            <li>年代（JV/SQ等の初期日本製はプレミア）</li>
            <li>製造国</li>
            <li>フレット・電装・ネックの状態</li>
            <li>純正付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>スクワイヤーの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 業者により査定額は数千〜数万円変わります。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">スクワイヤー買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">スクワイヤーの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器が掲示するエレキギター298型番では、新品同様のAランクが12,000円〜35,000円、中央値は20,000円です。シリーズ別の中央値はClassic Vibeが28,000円、Affinityが16,000円、Bulletが12,000円です（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">JVシリアルは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">型番によります。イシバシ楽器の掲示では、JVシリアルのSST-314H-55（1983〜1984年）が美品40,000円／良品34,000円／並品28,000円です（2026年12月27日確認）。ほかの型番は掲示を確認できていないため、個別の査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">入門セットでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能ですが評価は低めです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">改造품でも買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能ですが純正からの変更は評価が下がる場合があります。</div>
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

        <RelatedArticles currentSlug="squier-kaitori" relatedSlugs={["fender-kaitori", "guitar-kaitori", "fender-stratocaster-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
