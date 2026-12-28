import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/sabian-kaitori/' },
  title: "【2026年最新】SABIAN買取おすすめ3社比較｜シンバルの相場と価値",
  description: "SABIANシンバルの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でシリーズ・サイズ別にまとめました。HHX Stage Crash 16インチは島村で5,000〜11,000円、イシバシで3,800〜6,000円。AAX・AA・B8の額も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">SABIAN買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "SABIANの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "シリーズとサイズで変わります。2026年12月28日時点の16インチのクラッシュの掲示額は、HHX Stage が島村楽器で5,000〜11,000円（C〜Aランク）、イシバシ楽器で3,800〜6,000円（並品〜美品）、B8 Medium がイシバシ楽器で1,400〜2,100円です。" } },
      { "@type": "Question", name: "割れていても売れますか？", acceptedAnswer: { "@type": "Answer", text: "クラックは大きく減額または買取不可です。" } },
      { "@type": "Question", name: "セットは有利ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。総額が伸びます。" } },
      { "@type": "Question", name: "シグネチャーモデルは高いですか？", acceptedAnswer: { "@type": "Answer", text: "人気アーティストモデルは高評価のことがあります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】SABIAN買取おすすめ3社比較｜シンバルの相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】SABIAN買取おすすめ3社比較｜シンバルの相場と価値", item: "https://gakkikaitori-biyori.com/articles/sabian-kaitori/" },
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

export default function SabianKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-cymbals.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-cymbals-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">SABIAN買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】SABIAN買取おすすめ3社比較｜シンバルの相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">SABIAN（セイビアン）のシンバルを売りたい方へ。AAX・HHX・AA・B8 などシリーズ別の価値、サイズ別の需要、まとめ売りのコツ、状態による査定差を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">SABIANの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。シリーズとサイズで変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HHX Stage Crash 16インチ</td><td className="px-3 py-2">¥11,000／¥9,000／¥5,000</td><td className="px-3 py-2">¥6,000／¥5,000／¥3,800</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HHX Stage Crash 18インチ</td><td className="px-3 py-2">¥13,000／¥10,000／¥6,000</td><td className="px-3 py-2">¥6,800／¥5,600／¥4,300</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HHX Stage Ride 20インチ</td><td className="px-3 py-2">¥15,000／¥11,000／¥7,000</td><td className="px-3 py-2">¥7,900／¥6,500／¥5,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AAX Stage Crash 16インチ</td><td className="px-3 py-2">¥9,000／¥7,000／¥4,000</td><td className="px-3 py-2">¥4,800／¥4,000／¥3,100</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AA Medium Crash 16インチ</td><td className="px-3 py-2">¥11,000／¥8,000／¥5,000</td><td className="px-3 py-2">¥4,800／¥4,000／¥3,100</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">B8 Medium Crash 16インチ</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥2,100／¥1,800／¥1,400</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">B8 Hi-Hat 14インチ（ペア）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥3,500／¥2,700／¥2,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=HHX&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=SABIAN&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。AA Medium Crash の島村楽器の値は Brilliant 仕上げの行です。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無い型番の掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HHX Legacy Ride 21インチ</td><td className="px-3 py-2">¥25,000／¥18,000／¥10,000</td><td className="px-3 py-2">¥8,800／¥7,200／¥5,500</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HHX X-Treme Crash 18インチ</td><td className="px-3 py-2">¥22,000／¥17,000／¥11,000</td><td className="px-3 py-2">¥6,800／¥5,600／¥4,300</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HHX Evolution Ride 20インチ</td><td className="px-3 py-2">¥26,000／¥20,000／¥13,000</td><td className="px-3 py-2">¥7,000／¥5,400／¥3,700</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HHX Groove Hats 14インチ（上下）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥10,000／¥8,200／¥6,300</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">AAX Stage Hats 14インチ（上下）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥8,000／¥6,500／¥5,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">B8 Pro Ride 20インチ</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥4,400／¥3,600／¥2,800</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=HHX&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=SABIAN&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。HHX Evolution Ride の島村楽器の値は Brilliant 仕上げの行です。島村楽器はハイハットを上（Top）と下（Bottom）の1枚ずつで掲示しているので、上下セットの行には載せていません。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>SABIANを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ（HHX・AAX等は高評価、B8等は普及機）</li>
            <li>サイズ・種類（ライド/クラッシュ/ハイハット）</li>
            <li>クラック（割れ）の有無</li>
            <li>セット/まとめ売りか</li>
            <li>刻印・状態</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>SABIANの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば HHX Legacy Ride 21インチ（Aランク／美品）は、島村楽器が25,000円、イシバシ楽器が8,800円と、掲示額が16,200円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">SABIAN買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">SABIANの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">シリーズとサイズで変わります。2026年12月28日時点の16インチのクラッシュの掲示額は、HHX Stage が島村楽器で5,000〜11,000円（C〜Aランク）、イシバシ楽器で3,800〜6,000円（並品〜美品）、B8 Medium がイシバシ楽器で1,400〜2,100円です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">割れていても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">クラックは大きく減額または買取不可です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">セットは有利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。総額が伸びます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">シグネチャーモデルは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">人気アーティストモデルは高評価のことがあります。</div>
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

        <RelatedArticles currentSlug="sabian-kaitori" relatedSlugs={["drum-kaitori", "zildjian-kaitori", "pearl-kaitori", "matome-uri-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
