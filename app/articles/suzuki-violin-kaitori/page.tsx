import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/suzuki-violin-kaitori/' },
  title: "【2026年最新】鈴木バイオリン買取おすすめ3社比較｜相場と価値",
  description: "鈴木バイオリン（Suzuki）買取の相場とおすすめ業者3社を比較します。No.200〜540等の量産モデル、特製品の価値、教室需要による査定の安定性を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">スズキバイオリン買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "鈴木バイオリンの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示では、製造5年以内の4/4サイズがNo.230で15,000円、No.300で24,000円、No.500で34,000円、No.540で47,000円です（新品同様のAランク）。特製品や古い型番は掲示がなく、個別の査定になります（2026年12月27日確認）。" } },
      { "@type": "Question", name: "分数サイズも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。島村楽器の掲示では、No.230の分数サイズ（1/16〜3/4）が5,000円／2,000円／1,000円（A／B／C・製造5年以内）です（2026年12月27日確認）。" } },
      { "@type": "Question", name: "古い鈴木でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "売れますが、新しいものより低くなることがあります。高く売れるドットコムの実績では、1977年のNo.360（1/2）が4,500円でした（2026年9月23日・千葉県、2026年12月27日確認）。" } },
      { "@type": "Question", name: "弓だけでも対象ですか？", acceptedAnswer: { "@type": "Answer", text: "セットの方が有利ですが弓も査定されます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】鈴木バイオリン買取おすすめ3社比較｜相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】鈴木バイオリン買取おすすめ3社比較｜相場と価値", item: "https://gakkikaitori-biyori.com/articles/suzuki-violin-kaitori/" },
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

export default function SuzukiViolinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-violin.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-violin-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">スズキバイオリン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】鈴木バイオリン買取おすすめ3社比較｜相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">鈴木バイオリン（Suzuki Violin）を売りたい方へ。No.200〜540 などの量産モデルから特製品まで、教室需要による査定の安定性、状態による査定差を解説します。国産バイオリンの定番で分数サイズも需要があります。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>島村楽器は、製造5年以内のスズキのバイオリンに買取価格を掲示しています。4/4サイズの新品同様（Aランク）は、No.230が15,000円、No.300が24,000円、No.500が34,000円、No.540が47,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No.230 4/4</td><td className="px-3 py-2">¥15,000／¥12,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">No.230 分数サイズ（1/16〜3/4）</td><td className="px-3 py-2">¥5,000／¥2,000／¥1,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No.246 4/4</td><td className="px-3 py-2">¥17,000／¥13,000／¥9,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">No.300 4/4</td><td className="px-3 py-2">¥24,000／¥19,000／¥13,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No.500 4/4</td><td className="px-3 py-2">¥34,000／¥26,000／¥19,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">No.540 4/4</td><td className="px-3 py-2">¥47,000／¥36,000／¥26,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No.1100 3/4</td><td className="px-3 py-2">¥31,000／¥21,000／¥10,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">AR500 4/4</td><td className="px-3 py-2">¥27,000／¥22,000／¥15,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">チェロ No.72</td><td className="px-3 py-2">¥38,000／¥29,000／¥21,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">特製品・古い型番</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索（バイオリン）</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=cello&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">同（チェロ）</a>（2026年12月27日確認）。A／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、いずれも機能に問題がないものの額です。掲示額は目安で、現物の状態で変わります。表の額は製造5年以内のものに限られます。</p>
          <p>製造から5年を超えたものは、この表より低くなることがあります。高く売れるドットコムは鈴木バイオリンの相場を3,000円〜60,000円程度と案内しており、次の買取実績を公開しています。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">商品</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">実績の日付・地域</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No.360 1/2（1977年・弓とケース付属）</td><td className="px-3 py-2">4,500円</td><td className="px-3 py-2">2026年9月23日・千葉県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">No.280 4/4（一般中古）</td><td className="px-3 py-2">500円</td><td className="px-3 py-2">2026年1月18日・東京都</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">チェロ No.72（1977年・訳あり）</td><td className="px-3 py-2">16,000円</td><td className="px-3 py-2">2026年9月13日・岡山県</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.takakuureru.com/gakki/violin/suzuki-violin/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム「鈴木バイオリン買取」</a>（2026年12月27日確認）。</p>
          <p>ほかのメーカーの掲示額は<Link href="/articles/violin-kaitori/" className="underline">バイオリン買取の記事</Link>にまとめています。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>スズキバイオリンを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>モデル番号（数字が大きいほど上位）</li>
            <li>フルサイズ/分数サイズ</li>
            <li>表板・裏板・ネックの状態</li>
            <li>弓・ケースの有無</li>
            <li>製作年・特製ラベルの有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>スズキバイオリンの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 業者により査定額は変わります。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">スズキバイオリン買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">鈴木バイオリンの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示では、製造5年以内の4/4サイズがNo.230で15,000円、No.300で24,000円、No.500で34,000円、No.540で47,000円です（新品同様のAランク）。特製品や古い型番は掲示がなく、個別の査定になります（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">分数サイズも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。島村楽器の掲示では、No.230の分数サイズ（1/16〜3/4）が5,000円／2,000円／1,000円（A／B／C・製造5年以内）です（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古い鈴木でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売れますが、新しいものより低くなることがあります。高く売れるドットコムの実績では、1977年のNo.360（1/2）が4,500円でした（2026年9月23日・千葉県、2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">弓だけでも対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">セットの方が有利ですが弓も査定されます。</div>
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

        <RelatedArticles currentSlug="suzuki-violin-kaitori" relatedSlugs={["violin-kaitori", "viola-kaitori", "cello-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
