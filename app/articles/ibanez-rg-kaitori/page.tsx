import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/ibanez-rg-kaitori/' },
  title: "【2026年最新】アイバニーズ RG買取相場｜製造国・シリーズ別の価値と査定ポイント",
  description: "アイバニーズ RGの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。RG421EX（2015年〜）は島村で16,000〜29,000円、RG5120M（Prestige・2019年〜）は島村で64,000〜115,000円。査定のポイントとおすすめ業者3社も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">アイバニーズ RG買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "アイバニーズRGの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、RG421EX（2015年〜）が島村楽器で16,000〜29,000円（C〜Aランク）、イシバシ楽器で16,000〜20,000円（並品〜美品）、RG5120M（Prestige・2019年〜）が島村楽器で64,000〜115,000円、イシバシ楽器で90,000〜110,000円です。掲示が無いモデルは個別査定になります。" } },
      { "@type": "Question", name: "PrestigeとStandardの違いは？", acceptedAnswer: { "@type": "Answer", text: "Prestigeは日本製の上位ライン、Standardは海外製の標準ラインで、相場は数倍の差があります。ヘッドやカタログ表記でご確認ください。" } },
      { "@type": "Question", name: "ロック式トレモロの不調でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。フローティング調整は定番の作業のため、軽度であれば大きな減額にはなりにくい傾向があります。" } },
      { "@type": "Question", name: "Steve Vaiモデル（JEM）は高いですか？", acceptedAnswer: { "@type": "Answer", text: "はい。JEMやUniverse（7弦の先駆け）はシグネチャーの人気が高く、標準RGより高評価です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】アイバニーズ RG買取相場｜製造国・シリーズ別の価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】アイバニーズ RG買取相場｜製造国・シリーズ別の価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/ibanez-rg-kaitori/" },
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

export default function IbanezRgKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-superstrat.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-superstrat-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">アイバニーズ RG買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】アイバニーズ RG買取相場｜製造国・シリーズ別の価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Ibanez RGシリーズを売りたい方へ。薄く速いネックとロック式トレモロで、シュレッド／メタル系に支持される定番機です。本記事ではPrestige（日本製上位）/Premium/Standardといったシリーズ別の価値、トレモロ仕様（Edge/Lo-Pro等）、状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">アイバニーズ RGの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。Standard・Premium・Prestige・j.custom のシリーズで大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG421EX（2015年〜）</td><td className="px-3 py-2">¥29,000／¥24,000／¥16,000</td><td className="px-3 py-2">¥20,000／¥18,000／¥16,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG350DXZ（2011〜2023年）</td><td className="px-3 py-2">¥31,000／¥25,000／¥17,000</td><td className="px-3 py-2">¥23,000／¥21,000／¥18,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG1121PB（Premium・2020〜2021年）</td><td className="px-3 py-2">¥71,000／¥58,000／¥40,000</td><td className="px-3 py-2">¥48,000／¥43,000／¥38,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG652AHM（Prestige・2015〜2019年）</td><td className="px-3 py-2">¥79,000／¥64,000／¥44,000</td><td className="px-3 py-2">¥69,000／¥62,000／¥52,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG5120M（Prestige・2019年〜）</td><td className="px-3 py-2">¥115,000／¥93,000／¥64,000</td><td className="px-3 py-2">¥110,000／¥100,000／¥90,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG5170B（Prestige・2021〜2024年）</td><td className="px-3 py-2">¥134,000／¥109,000／¥76,000</td><td className="px-3 py-2">¥130,000／¥118,000／¥105,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">JEM7V7（スティーヴ・ヴァイ）</td><td className="px-3 py-2">¥163,000／¥132,000／¥91,000</td><td className="px-3 py-2">¥136,000／¥122,000／¥110,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=RG&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=RG&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <ModelSpotPriceCard slug="ibanez-rg-kaitori" modelName="Ibanez RG" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG421</td><td className="px-3 py-2">¥17,000／¥14,000／¥10,000</td><td className="px-3 py-2">¥4,100／¥4,000／¥3,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG370DXZ（2011〜2014年）</td><td className="px-3 py-2">¥25,000／¥20,000／¥14,000</td><td className="px-3 py-2">¥12,000／¥10,000／¥8,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG421HPAM（2020〜2023年）</td><td className="px-3 py-2">¥43,000／¥35,000／¥24,000</td><td className="px-3 py-2">¥32,000／¥28,500／¥25,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG550（1987〜1994年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥55,000／¥46,000／¥38,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG550（Genesis Collection・2013年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥38,000／¥34,000／¥29,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG550（年式の指定なし）</td><td className="px-3 py-2">¥52,000／¥43,000／¥29,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RG2027XL（Prestige・7弦・2019年〜）</td><td className="px-3 py-2">¥95,000／¥77,000／¥53,000</td><td className="px-3 py-2">¥65,000／¥58,000／¥51,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RG1702（j.custom・1997〜1998年）</td><td className="px-3 py-2">¥74,000／¥61,000／¥42,000</td><td className="px-3 py-2">¥80,000／¥72,000／¥64,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">JEM77P（Premium・2015年〜）</td><td className="px-3 py-2">¥115,000／¥93,000／¥64,000</td><td className="px-3 py-2">¥100,000／¥90,000／¥80,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=RG&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=RG&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>アイバニーズ RGを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ（日本製Prestigeは高評価、Premium中位、Standard/海外製は入門〜中位）</li>
            <li>トレモロの種類と状態（Edge/Lo-Pro Edge等のオリジナルは加点）</li>
            <li>製造年・限定モデル・シグネチャー（JEM/Universe等は別格）</li>
            <li>フレットの減り・ネックの反り・打痕</li>
            <li>純正ケース・カラー・改造の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>アイバニーズ RGの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば RG421EX（2015年〜）は、島村楽器のAランクが29,000円、イシバシ楽器の美品が20,000円と、掲示額が9,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">アイバニーズ RG買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">アイバニーズRGの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、RG421EX（2015年〜）が島村楽器で16,000〜29,000円（C〜Aランク）、イシバシ楽器で16,000〜20,000円（並品〜美品）、RG5120M（Prestige・2019年〜）が島村楽器で64,000〜115,000円、イシバシ楽器で90,000〜110,000円です。掲示が無いモデルは個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">PrestigeとStandardの違いは？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Prestigeは日本製の上位ライン、Standardは海外製の標準ラインで、相場は数倍の差があります。ヘッドやカタログ表記でご確認ください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ロック式トレモロの不調でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。フローティング調整は定番の作業のため、軽度であれば大きな減額にはなりにくい傾向があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Steve Vaiモデル（JEM）は高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。JEMやUniverse（7弦の先駆け）はシグネチャーの人気が高く、標準RGより高評価です。</div>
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

        <RelatedArticles currentSlug="ibanez-rg-kaitori" relatedSlugs={["guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "fender-stratocaster-kaitori"]} />
      </article>
    </>
  );
}
