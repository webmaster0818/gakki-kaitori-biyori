import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/harmonica-kaitori/' },
  title: "【2026年最新】ハーモニカ買取おすすめ3社比較｜相場とメーカー別の価値",
  description: "ハーモニカの落札額を集計しました。中央値はHOHNER Super Chromonica 270が3,000円、16穴の64が10,051円（Yahoo!オークション・2026年12月28日確認）。店の買取額は個別査定です。まとめ売りの例と査定のポイントも紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ハーモニカ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ハーモニカの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額の中央値は HOHNER Super Chromonica 270 が3,000円、16穴の64が10,051円でした（2026年12月28日確認）。落札額は買取額ではありません。" } },
      { "@type": "Question", name: "使用済みでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "衛生面から未使用・新品同様が好まれます。使用済みは評価が下がるか買取不可の場合があります。" } },
      { "@type": "Question", name: "まとめ売りは有利ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。複数本まとめると総額が大きくなり、買取に応じてもらいやすくなります。" } },
      { "@type": "Question", name: "クロマチックハーモニカは高いですか？", acceptedAnswer: { "@type": "Answer", text: "Hohner等の高級クロマチックは比較的高値がつきます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ハーモニカ買取おすすめ3社比較｜相場とメーカー別の価値", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ハーモニカ買取おすすめ3社比較｜相場とメーカー別の価値", item: "https://gakkikaitori-biyori.com/articles/harmonica-kaitori/" },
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

export default function HarmonicaKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-harmonica.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-harmonica-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ハーモニカ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ハーモニカ買取おすすめ3社比較｜相場とメーカー別の価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ハーモニカを売りたい方へ。Hohner・TOMBO・SUZUKI などメーカー別の価値、ブルースハープ/クロマチック/複音ハーモニカの違い、衛生面の扱い、まとめ売りのコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ハーモニカの落札額（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ハーモニカは、島村楽器とイシバシ楽器の検索で買取額の掲示を確認できませんでした。参考に、Yahoo!オークションで実際に落札された HOHNER のクロマチックハーモニカの額を載せます。買取額ではありません。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">機種</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">件数</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額の範囲</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">中央値</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HOHNER Super Chromonica 270</td><td className="px-3 py-2">25件</td><td className="px-3 py-2">561〜5,800円</td><td className="px-3 py-2">3,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">HOHNER Chrometta</td><td className="px-3 py-2">14件</td><td className="px-3 py-2">1,000〜18,827円</td><td className="px-3 py-2">3,005円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HOHNER 64（16穴）</td><td className="px-3 py-2">33件</td><td className="px-3 py-2">2,740〜51,300円</td><td className="px-3 py-2">10,051円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%AF%E3%83%AD%E3%83%9E%E3%83%81%E3%83%83%E3%82%AF%E3%83%8F%E3%83%BC%E3%83%A2%E3%83%8B%E3%82%AB%20HOHNER" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場（クロマチックハーモニカ HOHNER）</a>（新しい順に100件・2026年8月19日〜12月28日の落札分を2026年12月28日に確認）。題名からセット・まとめ売りを除いて集計しました。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>落札額は買い手が払った額で、買取額ではありません。店の買取額は、販売にかかる費用や利益を引いた額になります。</p>
          <p>まとめ売りの例では、複音ハーモニカなど15本で15,200円、11本で3,400円の落札がありました（いずれも2026年12月）。1本ずつの額が小さいので、送料や手数料のほうが高くならないかを先に確かめてください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ハーモニカを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>メーカー（Hohner・SUZUKI・TOMBO等）</li>
            <li>種類（ブルースハープ/クロマチック/複音）</li>
            <li>未使用・新品同様か（衛生面で中古は評価が割れる）</li>
            <li>本数・まとめ売り（セットは総額が伸びやすい）</li>
            <li>ケース・箱など付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ハーモニカの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 1本ずつの額が小さいので、送料がかからない査定方法を選んでください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ハーモニカ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ハーモニカの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">店の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションの落札額の中央値は HOHNER Super Chromonica 270 が3,000円、16穴の64が10,051円でした（2026年12月28日確認）。落札額は買取額ではありません。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">使用済みでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">衛生面から未使用・新品同様が好まれます。使用済みは評価が下がるか買取不可の場合があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">まとめ売りは有利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。複数本まとめると総額が大きくなり、買取に応じてもらいやすくなります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">クロマチックハーモニカは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Hohner等の高級クロマチックは比較的高値がつきます。</div>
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

        <RelatedArticles currentSlug="harmonica-kaitori" relatedSlugs={["matome-uri-kaitori", "souba-ichiran", "takaku-uru-kotsu", "kaitori-houhou-hikaku", "saxophone-kaitori"]} />
      </article>
    </>
  );
}
