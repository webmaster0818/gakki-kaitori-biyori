import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/viola-kaitori/' },
  title: "【2026年最新】ビオラ買取おすすめ3社比較｜相場と鑑定書の重要性",
  description: "ビオラ買取の相場とおすすめ業者3社を比較します。入門〜プロ用・オールドの価値、製作者・鑑定書による査定差、弓の評価まで解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ビオラ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ビオラの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器が掲示するビオラ29型番では、新品同様のAランクが23,000〜534,000円、中央値は207,000円です。イーストマン VA80セットは23,000円、ハインリッヒ・ギル W2は207,000円です。オールドは掲示がなく、個別の査定になります（2026年12月27日確認）。" } },
      { "@type": "Question", name: "鑑定書がないと売れませんか？", acceptedAnswer: { "@type": "Answer", text: "売却は可能ですが、高額個体は鑑定書があると評価が安定します。" } },
      { "@type": "Question", name: "弓だけでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。ビオラ用の弓の掲示は見つかりませんでしたが、高く売れるドットコムの実績では、「E SARTORY A PARIS」と書かれたバイオリン用の弓が20,000円でした（2026年10月3日・埼玉県、2026年12月27日確認）。" } },
      { "@type": "Question", name: "分数ビオラも対象ですか？", acceptedAnswer: { "@type": "Answer", text: "島村楽器のビオラの掲示に分数サイズはなく（2026年12月27日確認）、個別の査定になります。フルサイズより需要は限られるため、申し込み前に対応の可否を確認してください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ビオラ買取おすすめ3社比較｜相場と鑑定書の重要性", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ビオラ買取おすすめ3社比較｜相場と鑑定書の重要性", item: "https://gakkikaitori-biyori.com/articles/viola-kaitori/" },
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

export default function ViolaKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-viola.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-viola-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ビオラ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ビオラ買取おすすめ3社比較｜相場と鑑定書の重要性</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ビオラを売りたい方へ。入門用からプロ用・オールド楽器まで、製作者や産地による価値、鑑定書の有無、弓の評価、状態による査定差を解説します。ビオラはバイオリンに準じた評価がなされます。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>島村楽器が掲示するビオラ29型番の買取価格は、新品同様のAランクで23,000〜534,000円、中央値は207,000円です。入門用のセットと工房の作品で大きく開きます。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イーストマン VA80セット</td><td className="px-3 py-2">¥23,000／¥18,000／¥13,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ VA7SG155</td><td className="px-3 py-2">¥38,000／¥29,000／¥21,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">グリガ GamaII 16</td><td className="px-3 py-2">¥42,000／¥33,000／¥23,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">イーストマン VA-501セット（39.5cm）</td><td className="px-3 py-2">¥95,000／¥79,000／¥63,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ザンドナー #705</td><td className="px-3 py-2">¥95,000／¥79,000／¥63,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カールヘフナー HS-205</td><td className="px-3 py-2">¥148,000／¥123,000／¥99,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W1</td><td className="px-3 py-2">¥181,000／¥151,000／¥121,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W2</td><td className="px-3 py-2">¥207,000／¥173,000／¥138,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W3</td><td className="px-3 py-2">¥267,000／¥222,000／¥178,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W7（39.5cm）</td><td className="px-3 py-2">¥462,000／¥385,000／¥308,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">パスカル・ギリス Rugeri</td><td className="px-3 py-2">¥534,000／¥445,000／¥356,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">オールド・分数サイズ</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=viola&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索（ビオラ）</a>（2026年12月27日確認）。範囲と中央値は当サイトが掲示を集計しました。A／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、いずれも機能に問題がないものの額です。掲示額は目安で、現物の状態で変わります。</p>
          <p>鑑定書の有無で分けた価格は、島村楽器・イシバシ楽器・高く売れるドットコムの公開ページには載っていません（2026年12月27日確認）。バイオリンやチェロの掲示額は<Link href="/articles/violin-kaitori/" className="underline">バイオリン買取の記事</Link>にまとめています。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ビオラを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>ランク（入門/中級/上級/オールド）</li>
            <li>製作者・産地・年代</li>
            <li>鑑定書の有無（高額個体ほど重要）</li>
            <li>表板・裏板・ネックの状態</li>
            <li>弓・ケースなど付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ビオラの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">ビオラ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ビオラの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器が掲示するビオラ29型番では、新品同様のAランクが23,000〜534,000円、中央値は207,000円です。イーストマン VA80セットは23,000円、ハインリッヒ・ギル W2は207,000円です。オールドは掲示がなく、個別の査定になります（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">鑑定書がないと売れませんか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却は可能ですが、高額個体は鑑定書があると評価が安定します。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">弓だけでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。ビオラ用の弓の掲示は見つかりませんでしたが、高く売れるドットコムの実績では、「E SARTORY A PARIS」と書かれたバイオリン用の弓が20,000円でした（2026年10月3日・埼玉県、2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">分数ビオラも対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器のビオラの掲示に分数サイズはなく（2026年12月27日確認）、個別の査定になります。フルサイズより需要は限られるため、申し込み前に対応の可否を確認してください。</div>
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

        <RelatedArticles currentSlug="viola-kaitori" relatedSlugs={["violin-kaitori", "cello-kaitori", "contrabass-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
