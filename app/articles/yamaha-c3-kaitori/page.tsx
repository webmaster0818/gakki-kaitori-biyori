import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/yamaha-c3-kaitori/' },
  title: "【2026年最新】ヤマハ C3買取相場｜製造番号・年式別の価値とグランドピアノの査定ポイント",
  description: "ヤマハ C3グランドピアノの買取価格を年式別にまとめました。ピアノワンの参考表（2026年7月更新）では1979〜85年が180,000〜260,000円、1994〜99年が550,000〜650,000円、2007〜12年が1,000,000〜1,200,000円。製造番号での年式の調べ方も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ヤマハ C3買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ヤマハC3の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "年式で大きく変わります。ピアノワンの参考表（2026年7月更新・2026年12月28日確認）では、1979〜1985年の C3 が180,000〜260,000円、1994〜1999年が550,000〜650,000円、2007〜2012年が1,000,000〜1,200,000円、C3X が1,650,000〜1,800,000円です。状態と搬出の状況で上下します。" } },
      { "@type": "Question", name: "製造番号で年式が分かりますか？", acceptedAnswer: { "@type": "Answer", text: "はい。ヤマハの製造番号から製造年式が判定でき、年代が新しいほど高評価になる傾向です。" } },
      { "@type": "Question", name: "グランドピアノは搬出が大変ですが買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。掲載3社のうちウリエル等は出張買取に対応し、専門の運送で搬出します。設置階や経路を事前に伝えるとスムーズです。" } },
      { "@type": "Question", name: "古いC3でも値段がつきますか？", acceptedAnswer: { "@type": "Answer", text: "はい。ヤマハグランドは海外需要もあり、古くても状態次第で買取されます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ヤマハ C3買取相場｜製造番号・年式別の価値とグランドピアノの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ヤマハ C3買取相場｜製造番号・年式別の価値とグランドピアノの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/yamaha-c3-kaitori/" },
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

export default function YamahaC3KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-grand-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-grand-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ヤマハ C3買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ヤマハ C3買取相場｜製造番号・年式別の価値とグランドピアノの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">YAMAHA C3（ヤマハC3）を売りたい方へ。奥行き186cmの定番グランドピアノで、家庭・教室・ホールで広く使われる人気機種です。本記事では製造番号による年式判定、年代別の価値、外装・内部（弦・ハンマー・アクション）の状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ヤマハ C3の年式別 買取価格（2026年7月更新の参考表）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ピアノ買取のピアノワンが公開している参考表の額です。同じ C3 でも、年式で1万円台から100万円超まで変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番・年式</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取価格の参考額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3（1967〜1970年）</td><td className="px-3 py-2">10,000〜40,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3B（1971〜1979年）</td><td className="px-3 py-2">100,000〜200,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3（1979〜1985年）</td><td className="px-3 py-2">180,000〜260,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3A（1985〜1988年）</td><td className="px-3 py-2">400,000〜480,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3B（1988〜1990年）</td><td className="px-3 py-2">350,000〜480,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3E</td><td className="px-3 py-2">500,000〜650,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3（1994〜1999年）</td><td className="px-3 py-2">550,000〜650,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3L</td><td className="px-3 py-2">850,000〜970,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">C3（2007〜2012年）</td><td className="px-3 py-2">1,000,000〜1,200,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">C3X</td><td className="px-3 py-2">1,650,000〜1,800,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">ピアノワンのグランドピアノ買取価格参考表</a>（2026年7月更新・2026年12月28日確認）。参考額で、状態や搬出の状況で上下します。</p>
        </section>

        <ModelSpotPriceCard slug="yamaha-c3-kaitori" modelName="YAMAHA C3" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ピアノワンが公開している買取実績では、1998年の C3 が640,000円、2009年の C3 が1,100,000円、1993年の C3E が570,000〜620,000円です（<a href="https://piano1.jp/item/grandpiano/" target="_blank" rel="nofollow noopener" className="underline">買取実績</a>・2026年12月28日確認）。一方、1979年の C3B は80,000円と参考表の下限を下回っていて、傷や状態で下がることがあります。</p>
          <p>年式は製造番号で分かります。<a href="/articles/yamaha-piano-seizou-bangou/" className="text-accent hover:underline">ヤマハピアノの製造番号と製造年</a>で確認してから査定に出すと、参考表のどの行に当たるかが分かります。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ヤマハ C3を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造番号・製造年式（新しいほど高評価、年代で相場が変わる）</li>
            <li>外装の状態（傷・打痕・艶）と内部（弦・ハンマー・アクション）のコンディション</li>
            <li>調律・整調の状態、湿気によるサビ・カビの有無</li>
            <li>設置環境・搬出経路（クレーン要否が実務に影響）</li>
            <li>椅子・付属品・保証書の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ヤマハ C3の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 搬出の条件でも額が変わるので、設置階と搬出経路を伝えて比べてください。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ヤマハ C3買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヤマハC3の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">年式で大きく変わります。ピアノワンの参考表（2026年7月更新・2026年12月28日確認）では、1979〜1985年の C3 が180,000〜260,000円、1994〜1999年が550,000〜650,000円、2007〜2012年が1,000,000〜1,200,000円、C3X が1,650,000〜1,800,000円です。状態と搬出の状況で上下します。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">製造番号で年式が分かりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。ヤマハの製造番号から製造年式が判定でき、年代が新しいほど高評価になる傾向です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">グランドピアノは搬出が大変ですが買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。掲載3社のうちウリエル等は出張買取に対応し、専門の運送で搬出します。設置階や経路を事前に伝えるとスムーズです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いC3でも値段がつきますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。ヤマハグランドは海外需要もあり、古くても状態次第で買取されます。</div>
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

        <RelatedArticles currentSlug="yamaha-c3-kaitori" relatedSlugs={["yamaha-piano-seizou-bangou", "grand-piano-kaitori", "yamaha-u1-kaitori", "yamaha-u3-kaitori", "piano-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
