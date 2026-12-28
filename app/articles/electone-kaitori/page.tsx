import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/electone-kaitori/' },
  title: "【2026年最新】エレクトーン買取おすすめ3社比較｜YAMAHA STAGEAの相場と価値",
  description: "エレクトーンの落札額を機種別に集計しました。中央値はELS-02Cが190,000円、ELC-02が251,900円、ELS-01Cが39,037円、EL-900が17,400円（Yahoo!オークション・2026年12月28日確認）。買取額は個別査定です。査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">エレクトーン買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "エレクトーンの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額の中央値は ELS-02C が190,000円（45件）、ELS-01C が39,037円（16件）、EL-900 が17,400円（12件）でした（2026年12月28日確認）。落札額は買取額ではありません。" } },
      { "@type": "Question", name: "古いEL機種でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "動作すれば買取可能な場合がありますが、評価は低めです。状態次第で引き取りのみの場合もあります。" } },
      { "@type": "Question", name: "搬出はしてもらえますか？", acceptedAnswer: { "@type": "Answer", text: "出張買取に対応する業者なら搬出込みで対応してくれる場合があります。大型のため事前に経路を伝えてください。" } },
      { "@type": "Question", name: "椅子や譜面台も査定対象ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。付属品が揃っていると査定額が上がります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】エレクトーン買取おすすめ3社比較｜YAMAHA STAGEAの相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】エレクトーン買取おすすめ3社比較｜YAMAHA STAGEAの相場と価値", item: "https://gakkikaitori-biyori.com/articles/electone-kaitori/" },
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

export default function ElectoneKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-electone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-electone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">エレクトーン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】エレクトーン買取おすすめ3社比較｜YAMAHA STAGEAの相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">エレクトーン（YAMAHA STAGEA等）を売りたい方へ。ELS-02・ELC-02 などの機種別の価値、年式による評価、搬出・設置の注意点、高く売るコツを解説します。エレクトーンはYAMAHAの独自製品で、機種と年式が価格を左右します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">エレクトーンの落札額（機種別・2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">エレクトーンは、島村楽器とイシバシ楽器の検索で買取額の掲示を確認できませんでした。参考に、Yahoo!オークションで実際に落札された額を載せます。買取額ではありません。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">機種</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">件数</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額の範囲</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">中央値</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">STAGEA ELS-02C</td><td className="px-3 py-2">45件</td><td className="px-3 py-2">28,600〜330,000円</td><td className="px-3 py-2">190,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">STAGEA ELC-02</td><td className="px-3 py-2">17件</td><td className="px-3 py-2">78,100〜400,000円</td><td className="px-3 py-2">251,900円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">STAGEA ELS-01C</td><td className="px-3 py-2">16件</td><td className="px-3 py-2">4,950〜100,000円</td><td className="px-3 py-2">39,037円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">EL-900・EL-900m</td><td className="px-3 py-2">12件</td><td className="px-3 py-2">1,100〜25,000円</td><td className="px-3 py-2">17,400円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：Yahoo!オークションの落札相場（<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%A8%E3%83%AC%E3%82%AF%E3%83%88%E3%83%BC%E3%83%B3%20ELS-02C" target="_blank" rel="nofollow noopener" className="underline">ELS-02C</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%A8%E3%83%AC%E3%82%AF%E3%83%88%E3%83%BC%E3%83%B3%20ELC-02" target="_blank" rel="nofollow noopener" className="underline">ELC-02</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%A8%E3%83%AC%E3%82%AF%E3%83%88%E3%83%BC%E3%83%B3%20ELS-01C" target="_blank" rel="nofollow noopener" className="underline">ELS-01C</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%A8%E3%83%AC%E3%82%AF%E3%83%88%E3%83%BC%E3%83%B3%20EL-900" target="_blank" rel="nofollow noopener" className="underline">EL-900</a>。2026年7月2日〜12月27日の落札分を2026年12月28日に確認）。題名から楽譜・部品・ジャンクを除いて集計しました。ELS-02C には、ELS-01C を改修したバイタライズ品を含みます。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>落札額は買い手が払った額で、買取額ではありません。店の買取額は、販売にかかる費用や利益を引いた額になります。</p>
          <p>イシバシ楽器は、エレクトーンを「買取の難しい楽器・機材の一例」に挙げています（<a href="https://www.ishibashi.co.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取案内</a>・2026年12月28日確認）。大型なので、搬出の費用を誰が負担するかも先に確認してください。</p>
          <p>同じ ELS-02C でも、2004〜2005年製のバイタライズ品は28,600〜47,597円、2016〜2017年製は303,600〜330,000円の落札例があり、製造年で大きく違います。本体の銘板で機種名と製造年を確認してから、見積もりを頼んでください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>エレクトーンを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>機種（STAGEA ELS-02/ELS-02C/ELC-02等）と年式</li>
            <li>動作の正常性（鍵盤・音源・データ周り）</li>
            <li>外装の傷・日焼け</li>
            <li>付属品（譜面台・椅子・電源・USB等）</li>
            <li>搬出経路（大型のため搬出条件も影響）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>エレクトーンの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 機種と製造年を伝えて、複数の店の見積もりを比べてください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">エレクトーン買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">エレクトーンの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額の中央値は ELS-02C が190,000円（45件）、ELS-01C が39,037円（16件）、EL-900 が17,400円（12件）でした（2026年12月28日確認）。落札額は買取額ではありません。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いEL機種でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">動作すれば買取可能な場合がありますが、評価は低めです。状態次第で引き取りのみの場合もあります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">搬出はしてもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">出張買取に対応する業者なら搬出込みで対応してくれる場合があります。大型のため事前に経路を伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">椅子や譜面台も査定対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。付属品が揃っていると査定額が上がります。</div>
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

        <RelatedArticles currentSlug="electone-kaitori" relatedSlugs={["piano-kaitori", "organ-kaitori", "electone-shobun", "denshi-piano-kaitori", "yamaha-kaitori", "souba-ichiran", "takaku-uru-kotsu", "hammond-organ-kaitori"]} />
      </article>
    </>
  );
}
