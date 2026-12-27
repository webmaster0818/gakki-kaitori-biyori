import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/epiphone-kaitori/' },
  title: "【2026年最新】エピフォン（Epiphone）買取おすすめ3社比較｜相場と価値",
  description: "エピフォン（Epiphone）買取の相場とおすすめ業者3社を比較します。Les Paul・Casino・Sheraton・日本製Elitistなど、ラインや製造国による価値の違いを解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">エピフォン買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "エピフォンの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器が掲示するエピフォンのエレキギター548型番では、新品同様のAランクが11,000円〜199,000円、中央値は34,000円です。Casinoは41,000円、Elite／Elitistは33型番の中央値が59,000円です（2026年12月27日確認）。" } },
      { "@type": "Question", name: "Casinoは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示はCasinoが41,000円／33,000円／23,000円（A／B／C）、日本製のElitist 1965 Casinoが97,000円／79,000円／54,000円です。同じCasinoでも、製造国とラインで掲示額が2倍以上違います。" } },
      { "@type": "Question", name: "入門モデルでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "機種によります。イシバシ楽器の掲示では、入門機のSG Special-Iが美品4,000円、並品2,500円です。単体の額が小さいため、ケースやほかの機材と合わせて査定に出す方法もあります。" } },
      { "@type": "Question", name: "Gibson系との違いは査定に影響しますか？", acceptedAnswer: { "@type": "Answer", text: "ブランドの位置づけ上、Gibsonより評価は低めですがEpiphone内では上位機が高評価です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】エピフォン（Epiphone）買取おすすめ3社比較｜相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】エピフォン（Epiphone）買取おすすめ3社比較｜相場と価値", item: "https://gakkikaitori-biyori.com/articles/epiphone-kaitori/" },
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

export default function EpiphoneKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-singlecut.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-singlecut-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">エピフォン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】エピフォン（Epiphone）買取おすすめ3社比較｜相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">エピフォン（Epiphone）を売りたい方へ。Les Paul・Casino・Sheraton などモデル別、Inspired by Gibson・日本製Elitist など製造国による価値の違い、状態による査定差を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">エピフォンの買取価格（島村楽器・イシバシ楽器の掲示）</h2>
          <p><strong>島村楽器が掲示するエピフォンのエレキギターは548型番あり、新品同様のAランクは11,000円〜199,000円、中央値は34,000円です。</strong>代表機のCasinoは41,000円、名称にElite／Elitistを含む日本製の上位ラインは33型番の中央値が59,000円（19,000円〜105,000円）です（2026年12月27日確認）。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Casino</td><td className="px-3 py-2">¥41,000／¥33,000／¥23,000</td><td className="px-3 py-2">¥40,000／¥36,000／¥31,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Elitist 1965 Casino（日本製）</td><td className="px-3 py-2">¥97,000／¥79,000／¥54,000</td><td className="px-3 py-2">¥155,000／¥140,000／¥125,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Casino ベージュラベル（日本製・〜1987年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥130,000／¥115,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Sheraton</td><td className="px-3 py-2">¥51,000／¥41,000／¥29,000</td><td className="px-3 py-2">¥40,000／¥36,000／¥31,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Sheraton II</td><td className="px-3 py-2">¥33,000／¥27,000／¥19,000</td><td className="px-3 py-2">¥38,000／¥32,000／¥26,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Standard 50s</td><td className="px-3 py-2">¥37,000／¥30,000／¥21,000</td><td className="px-3 py-2">¥33,000／¥30,000／¥26,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Studio</td><td className="px-3 py-2">¥29,000／¥24,000／¥17,000</td><td className="px-3 py-2">¥22,000／¥20,000／¥17,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SG Standard</td><td className="px-3 py-2">¥27,000／¥21,000／¥15,000</td><td className="px-3 py-2">¥27,000／¥24,000／¥21,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G-400</td><td className="px-3 py-2">¥17,000／¥13,000／¥9,000</td><td className="px-3 py-2">¥23,000／¥21,000／¥18,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Dot</td><td className="px-3 py-2">¥22,000／¥18,000／¥12,000</td><td className="px-3 py-2">¥25,000／¥23,000／¥20,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SG Special-I（入門機）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥4,000／¥3,200／¥2,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Casino&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Epiphone%20Casino&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。イシバシ楽器の値は、Casinoが2005〜2022年の中国製、Sheratonが2023年以降、Les Paul Standard 50s・SG StandardがInspired by Gibson Collection（2020年〜）、Les Paul Studioが2004〜2019年の掲示額です。中央値と範囲は、当サイトが島村楽器の掲示を集計しました。</p>
          <p>同じCasinoでも、イシバシ楽器の掲示は中国製の美品が40,000円、Elite／Elitistの日本製が155,000円と大きく開きます。ヘッド裏やラベルの製造国表記を確かめてから査定に出してください。レスポール型は<Link href="/articles/epiphone-lespaul-kaitori/" className="text-accent underline">エピフォン レスポールの買取価格</Link>に型番別でまとめています。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>エピフォンを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造国・ライン（日本製Elitistは高評価）</li>
            <li>モデル（Casino・Sheraton・Les Paul等）</li>
            <li>年式・限定/シグネチャーか</li>
            <li>フレット・電装・ネックの状態</li>
            <li>純正ケース・付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>エピフォンの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">エピフォン買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">エピフォンの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器が掲示するエピフォンのエレキギター548型番では、新品同様のAランクが11,000円〜199,000円、中央値は34,000円です。Casinoは41,000円、Elite／Elitistは33型番の中央値が59,000円です（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Casinoは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示はCasinoが41,000円／33,000円／23,000円（A／B／C）、日本製のElitist 1965 Casinoが97,000円／79,000円／54,000円です。同じCasinoでも、製造国とラインで掲示額が2倍以上違います。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">入門モデルでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">機種によります。イシバシ楽器の掲示では、入門機のSG Special-Iが美品4,000円、並品2,500円です。単体の額が小さいため、ケースやほかの機材と合わせて査定に出す方法もあります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Gibson系との違いは査定に影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ブランドの位置づけ上、Gibsonより評価は低めですがEpiphone内では上位機が高評価です。</div>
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

        <RelatedArticles currentSlug="epiphone-kaitori" relatedSlugs={["guitar-kaitori", "gibson-kaitori", "fender-kaitori", "souba-ichiran", "takaku-uru-kotsu", "epiphone-lespaul-kaitori"]} />
      </article>
    </>
  );
}
