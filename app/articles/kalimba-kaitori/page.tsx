import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/kalimba-kaitori/' },
  title: "【2026年最新】カリンバ買取おすすめ3社比較｜相場とブランド別の価値",
  description: "カリンバの買取は、島村楽器・イシバシ楽器に掲示がなく個別査定です。ヤフオクの落札額は17キーで中央値 約1,800円、Hugh Traceyで6,787円（2026年12月27日確認）。ブランド・キー数別の落札額と、少額の楽器を損せず手放す方法、おすすめ3社を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">カリンバ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "カリンバの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器とイシバシ楽器にはカリンバの買取価格の掲示がなく、個別査定です。参考として、ヤフオクで落札された17キーのカリンバは中央値が約1,800円でした（70件、2026年10月〜12月。店の買取額ではありません）。" } },
      { "@type": "Question", name: "入門カリンバでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "店によって扱いが分かれるため、先に買取できるかを問い合わせてください。落札額でも数百円から2千円台が多く、1台だけだと送料のほうが高くなることがあります。" } },
      { "@type": "Question", name: "本格ブランドは高いですか？", acceptedAnswer: { "@type": "Answer", text: "落札額では、Hugh Tracey が6,787円（1件・2026年8月）、Seeds の41キー（未開封）が1万円前後と、入門用の17キーより高めでした。店の買取額は個別査定です。" } },
      { "@type": "Question", name: "まとめ売りは有利ですか？", acceptedAnswer: { "@type": "Answer", text: "送料や出張の手間を1回にまとめられます。1台では金額がつきにくい場合も、ほかの楽器と一緒に査定に出すと話が進めやすくなります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】カリンバ買取おすすめ3社比較｜相場とブランド別の価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】カリンバ買取おすすめ3社比較｜相場とブランド別の価値", item: "https://gakkikaitori-biyori.com/articles/kalimba-kaitori/" },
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

export default function KalimbaKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-kalimba.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-kalimba-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">カリンバ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】カリンバ買取おすすめ3社比較｜相場とブランド別の価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">カリンバ（親指ピアノ）を売りたい方へ。GECKO・Hugh Tracey などブランド別の価値、17キー/21キー等のキー数、板/箱型の違い、状態による査定差を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">カリンバの買取相場（店の掲示と落札額・2026年12月27日確認）</h2>
          <p><strong>島村楽器とイシバシ楽器の買取価格検索には、カリンバの掲示がありませんでした。</strong>店の買取額は個別の査定になります。目安として使えるのは中古の落札額で、ヤフオクで売れた17キーのカリンバは中央値が約1,800円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">内容</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">17キー（一般的な木製・アクリル）</td><td className="px-3 py-2">中央値 約1,800円／半数は約1,400円〜2,200円</td><td className="px-3 py-2">70件（2026年10月10日〜12月27日。まとめ売り・部品・教本だけの出品は除く）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Hugh Tracey（ヒュー・トレイシー）</td><td className="px-3 py-2">¥6,787</td><td className="px-3 py-2">1件（2026年8月17日）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Seeds 41キー（未開封）</td><td className="px-3 py-2">¥10,000・¥10,500</td><td className="px-3 py-2">2件（2026年10月20日・11月14日）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Seeds 34キー</td><td className="px-3 py-2">¥7,000・¥7,750</td><td className="px-3 py-2">2件（2026年11月14日・15日）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ONETONE OTKLS-01（単板・17キー）</td><td className="px-3 py-2">¥3,400・¥5,982</td><td className="px-3 py-2">2件（2026年10月18日・11月7日）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GECKO（17キーなど）</td><td className="px-3 py-2">¥500〜¥1,000</td><td className="px-3 py-2">3件（2026年10月18日〜11月16日）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E3%82%AB%E3%83%AA%E3%83%B3%E3%83%90" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場（カリンバ）</a>（2026年12月27日確認・当サイト集計）。落札額は個人や業者が買った値段で、店の買取額ではありません。店は手間と販売の利益を見込むため、買取額はこれより低くなるのが普通です。</p>
          <p>入門用の17キーは、送料や振込の手間を考えると、1台だけの宅配買取では手元に残る額が小さくなりがちです。ほかの楽器と一緒に査定に出すか、フリマアプリやオークションで直接売る方法も比べてください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>カリンバを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>ブランドと型番（本体の焼き印・ラベルで確認）</li>
            <li>キー数（17/21キー等）・板型/箱型</li>
            <li>材（無垢/合板）と状態</li>
            <li>チューニングの安定・キーの状態</li>
            <li>ケース・付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>カリンバの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 同じ楽器でも店によって査定額に差が出ます。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">カリンバ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">カリンバの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器とイシバシ楽器にはカリンバの買取価格の掲示がなく、個別査定です。参考として、ヤフオクで落札された17キーのカリンバは中央値が約1,800円でした（70件、2026年10月〜12月。店の買取額ではありません）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">入門カリンバでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">店によって扱いが分かれるため、先に買取できるかを問い合わせてください。落札額でも数百円から2千円台が多く、1台だけだと送料のほうが高くなることがあります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">本格ブランドは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">落札額では、Hugh Tracey が6,787円（1件・2026年8月）、Seeds の41キー（未開封）が1万円前後と、入門用の17キーより高めでした。店の買取額は個別査定です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">まとめ売りは有利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">送料や出張の手間を1回にまとめられます。1台では金額がつきにくい場合も、ほかの楽器と一緒に査定に出すと話が進めやすくなります。</div>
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

        <RelatedArticles currentSlug="kalimba-kaitori" relatedSlugs={["souba-ichiran", "takaku-uru-kotsu", "kaitori-houhou-hikaku", "harmonica-kaitori", "matome-uri-kaitori"]} />
      </article>
    </>
  );
}
