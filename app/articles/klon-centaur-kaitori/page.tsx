import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/klon-centaur-kaitori/' },
  title: "【2026年最新】クロン ケンタウルス買取相場｜希少オーバードライブの価値と査定ポイント",
  description: "Klon Centaurの落札額を集計しました。Yahoo!オークションの動作品14件は369,800〜731,000円、中央値507,777円（2026年7〜12月・2026年12月28日確認）。店の買取額は個別査定です。KTRやクローンとの違い、査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">クロン ケンタウルス買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "クロン ケンタウルスの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額は動作品14件で369,800〜731,000円、中央値507,777円でした（2026年7〜12月・2026年12月28日確認）。落札額は買取額ではありません。" } },
      { "@type": "Question", name: "KTR（クロンKTR）との違いは？", acceptedAnswer: { "@type": "Answer", text: "KTRは後継の現行モデルで、オリジナルのCentaurとは別評価です。Centaurの方が希少で高額になります。" } },
      { "@type": "Question", name: "金パネルと銀パネルで違いはありますか？", acceptedAnswer: { "@type": "Answer", text: "仕様・年代の指標として個体差があり、コレクター需要に影響します。" } },
      { "@type": "Question", name: "クローン（コピー品）でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "各社クローンは別評価です。オリジナルのKlon Centaurであるかが価格を大きく左右します。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】クロン ケンタウルス買取相場｜希少オーバードライブの価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】クロン ケンタウルス買取相場｜希少オーバードライブの価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/klon-centaur-kaitori/" },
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

export default function KlonCentaurKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-effector.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-effector-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">クロン ケンタウルス買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】クロン ケンタウルス買取相場｜希少オーバードライブの価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Klon Centaur（クロン ケンタウルス）を売りたい方へ。生産終了後にプレミア化した伝説的オーバードライブで、中古市場では非常に高額で取引されます。本記事では金／銀パネルやロングテール等の個体差、状態が査定に与える影響、高く売るコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">Klon Centaur の落札額と買取の掲示（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">島村楽器とイシバシ楽器の検索では、Klon Centaur の買取額の掲示を確認できませんでした。参考に、Yahoo!オークションで実際に落札された額を載せます。買取額ではありません。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">仕様（出品の記載）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札日</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gold・ロングテール（1998年製・1600番台）</td><td className="px-3 py-2">2026年11月15日</td><td className="px-3 py-2">611,600円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gold</td><td className="px-3 py-2">2026年11月27日</td><td className="px-3 py-2">369,800円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">No Picture</td><td className="px-3 py-2">2026年11月3日</td><td className="px-3 py-2">500,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Silver・No Picture（S1218）</td><td className="px-3 py-2">2026年9月27日</td><td className="px-3 py-2">480,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gold・No Picture</td><td className="px-3 py-2">2026年9月20日</td><td className="px-3 py-2">520,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gold・ショートテール（1999年製・#1895）</td><td className="px-3 py-2">2026年8月23日</td><td className="px-3 py-2">507,079円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Silver・ショートテール（#S405）</td><td className="px-3 py-2">2026年8月20日</td><td className="px-3 py-2">508,475円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gold・No Picture（#3414・通電不可）</td><td className="px-3 py-2">2026年9月6日</td><td className="px-3 py-2">297,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=KLON%20CENTAUR" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場（KLON CENTAUR）</a>（2026年7月4日〜12月28日の91件を2026年12月28日に確認）。クローン・改造品・部品を除き、題名から本物の Centaur と読める動作品14件は369,800〜731,000円、中央値は507,777円でした。真贋は当サイトでは確認していません。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>落札額は買い手が払った額で、買取額ではありません。店の買取額は、販売にかかる費用や利益を引いた額になります。</p>
          <p>後継機の Klon KTR は別の評価です。同じ期間の落札額は79,000〜115,500円（3件）で、Centaur とは大きく差があります。</p>
          <p>通電しない Centaur でも、297,000円と396,000円で落札された例があります。動かなくても処分せず、中を開けずに査定へ出してください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>クロン ケンタウルスを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>個体差（金パネル/銀パネル、ロングテール等の仕様・年代）</li>
            <li>オリジナルであること（後継のKTRや各種クローンとは別評価）</li>
            <li>動作確認（ノイズ・ガリ・スイッチ）</li>
            <li>外装の状態・ノブ・付属品</li>
            <li>改造の有無（オリジナル基板が高評価）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>クロン ケンタウルスの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 落札額と買取の見積もりを比べて、差が大きいときは別の店にも確認してください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">クロン ケンタウルス買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">クロン ケンタウルスの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額は動作品14件で369,800〜731,000円、中央値507,777円でした（2026年7〜12月・2026年12月28日確認）。落札額は買取額ではありません。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">KTR（クロンKTR）との違いは？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">KTRは後継の現行モデルで、オリジナルのCentaurとは別評価です。Centaurの方が希少で高額になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">金パネルと銀パネルで違いはありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">仕様・年代の指標として個体差があり、コレクター需要に影響します。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">クローン（コピー品）でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">各社クローンは別評価です。オリジナルのKlon Centaurであるかが価格を大きく左右します。</div>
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

        <RelatedArticles currentSlug="klon-centaur-kaitori" relatedSlugs={["effector-kaitori", "ibanez-ts808-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
