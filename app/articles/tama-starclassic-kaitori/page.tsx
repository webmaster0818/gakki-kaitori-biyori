import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/tama-starclassic-kaitori/' },
  title: "【2026年最新】TAMA スタークラシック買取相場｜ドラムセットの価値と査定ポイント",
  description: "TAMA Starclassicのドラムセットは買取価格の掲示がなく個別査定になります（2026年12月28日確認）。イシバシ楽器のスネアの掲示額はメイプルのSMS-455Tで4,100〜8,300円。シェル材の違い、査定前に伝えること、おすすめ3社も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">TAMA スタークラシック買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "TAMAスタークラシックの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "ドラムセットは島村楽器・イシバシ楽器とも買取価格の掲示がなく、個別査定になります（2026年12月28日確認）。スネアはイシバシ楽器に掲示があり、メイプルの SMS-455T が4,100〜8,300円、バーチの SBS-455T が3,400〜6,600円（並品〜美品）です。" } },
      { "@type": "Question", name: "ドラムセットは出張買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。掲載3社のうちウリエルは出張買取に対応し、大型のドラムセットもまとめて搬出できます。" } },
      { "@type": "Question", name: "シンバルやハードウェアも一緒に売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。一式まとめて査定する方が効率的で、評価もしやすくなります。" } },
      { "@type": "Question", name: "打痕や傷があっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。シェルの割れは減額要因となりますが、軽度の傷であれば査定額への影響は限定的です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】TAMA スタークラシック買取相場｜ドラムセットの価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】TAMA スタークラシック買取相場｜ドラムセットの価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/tama-starclassic-kaitori/" },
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

export default function TamaStarclassicKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-drum.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-drum-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">TAMA スタークラシック買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】TAMA スタークラシック買取相場｜ドラムセットの価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">TAMA Starclassic（スタークラシック）を売りたい方へ。TAMAの上位ドラムシリーズで、メイプルやバーチ、ウォルナットなどのシェルとプロ仕様のハードウェアが特徴です。本記事ではシェル材・構成（バスドラ・タム・スネアの本数）の違い、状態が査定に与える影響、高く売るコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">TAMA Starclassicの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ドラムセットの買取価格は、島村楽器・イシバシ楽器とも掲示なし（個別査定）です。イシバシ楽器には、Starclassic のスネアの掲示があります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ドラムセット（各シェル材）</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">メイプル スネア SMS-455T</td><td className="px-3 py-2">¥8,300／¥6,400／¥4,100</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">メイプル スネア SMS-465T</td><td className="px-3 py-2">¥8,900／¥7,000／¥4,600</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バーチ スネア SBS-455T</td><td className="px-3 py-2">¥6,600／¥5,000／¥3,400</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ブビンガ スネア BS-1455</td><td className="px-3 py-2">¥8,400／¥6,600／¥4,500</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カッパー スネア SCS-1455H</td><td className="px-3 py-2">¥7,800／¥6,000／¥4,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=starclassic&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=STARCLASSIC&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>では Starclassic の掲示を確認できませんでした。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。</p>
        </section>

        <ModelSpotPriceCard slug="tama-starclassic-kaitori" modelName="TAMA Starclassic" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ドラムセットは、2社の検索で掲示を確認できませんでした（2026年12月28日確認）。シェル材、口径と本数、ハードウェアの有無で変わるので、個別査定になります。スネアだけの掲示額はページ上部の表で確認できます。</p>
          <p>査定を頼むときは、シリーズ名・シェル材・各ドラムの口径と深さ・付属するハードウェアを一覧にして、写真と一緒に伝えてください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>TAMA スタークラシックを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ・シェル材（メイプル/バーチ/ウォルナット等）と仕様</li>
            <li>構成（キット本数・スネア・シンバル・ハードウェアの付属）</li>
            <li>シェル・フープ・ラグの状態、打痕やラッカーの傷</li>
            <li>付属品（ハードウェア・ケース）の有無</li>
            <li>改造・パーツ欠品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>TAMA スタークラシックの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … セットの買取価格は掲示が無いので、複数の店の見積もりを比べてください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">TAMA スタークラシック買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">TAMAスタークラシックの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ドラムセットは島村楽器・イシバシ楽器とも買取価格の掲示がなく、個別査定になります（2026年12月28日確認）。スネアはイシバシ楽器に掲示があり、メイプルの SMS-455T が4,100〜8,300円、バーチの SBS-455T が3,400〜6,600円（並品〜美品）です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ドラムセットは出張買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。掲載3社のうちウリエルは出張買取に対応し、大型のドラムセットもまとめて搬出できます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">シンバルやハードウェアも一緒に売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。一式まとめて査定する方が効率的で、評価もしやすくなります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">打痕や傷があっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。シェルの割れは減額要因となりますが、軽度の傷であれば査定額への影響は限定的です。</div>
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

        <RelatedArticles currentSlug="tama-starclassic-kaitori" relatedSlugs={["drum-kaitori", "pearl-masters-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
