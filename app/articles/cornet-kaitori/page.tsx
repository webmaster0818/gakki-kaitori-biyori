import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/cornet-kaitori/' },
  title: "コルネットの買取相場｜ベッソン・ヤマハ・バックの買取価格35型番とおすすめ3社【2026年12月】",
  description: "コルネットの買取価格を島村楽器の掲示35型番で比較。Besson SOVEREIGNは9.1万〜14.9万円、YAMAHA YCR-9435は15.1万〜22.6万円、入門機のPRODIGEは2.6万〜4.7万円（2026年12月24日確認）。状態ランクによる差と売り方も整理しました。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">コルネット買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "コルネットの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示（2026年12月24日確認・Aランク）では、ヤマハが67,000〜226,000円、ベッソンが41,000〜244,000円です。状態がCランクになると、Aランクの6割ほどになります。" } },
      { "@type": "Question", name: "トランペットと一緒に売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。まとめて査定可能です。" } },
      { "@type": "Question", name: "凹みがあっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "軽度なら可能ですが減額されます。" } },
      { "@type": "Question", name: "Bessonは高いですか？", acceptedAnswer: { "@type": "Answer", text: "モデルによります。島村楽器の掲示（Aランク）は、PRESTIGE の銀メッキが244,000円、SOVEREIGN の銀メッキが149,000円、入門機の PRODIGE BE120 は41,000〜47,000円です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "コルネットの買取相場｜ベッソン・ヤマハ・バックの買取価格35型番とおすすめ3社【2026年12月】", datePublished: "2026-06-05", dateModified: "2026-12-31", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "コルネットの買取相場｜ベッソン・ヤマハ・バックの買取価格35型番とおすすめ3社【2026年12月】", item: "https://gakkikaitori-biyori.com/articles/cornet-kaitori/" },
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

export default function CornetKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-cornet.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-cornet-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">コルネット買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">コルネットの買取相場｜ベッソン・ヤマハ・バックの買取価格35型番とおすすめ3社【2026年12月】</h1>
          <p className="text-warm-gray text-sm leading-relaxed">コルネットを売りたい方へ。島村楽器が買取価格を掲示しているコルネット35型番を、ベッソン・ヤマハ・バックなどメーカー別に整理しました。状態ランクによる差と、売り方の選び方もまとめています。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月31日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">コルネットの買取価格（35型番の掲示・2026年12月24日確認）</h2>
          <p><strong>状態のよいコルネットの掲示買取価格は、ヤマハが67,000円〜226,000円、ベッソンが41,000円〜244,000円、バックが190,000円〜214,000円</strong>です（島村楽器のAランク＝新品同様）。主な型番の価格は次のとおりです。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A（新品同様）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">B（多少の傷）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">C（使用感あり）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">PRESTIGE Bb（銀メッキ）</td><td className="px-3 py-2">¥244,000</td><td className="px-3 py-2">¥199,000</td><td className="px-3 py-2">¥155,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">SOVEREIGN Bb（銀メッキ）</td><td className="px-3 py-2">¥149,000</td><td className="px-3 py-2">¥122,000</td><td className="px-3 py-2">¥95,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">SOVEREIGN Bb（GL）</td><td className="px-3 py-2">¥143,000</td><td className="px-3 py-2">¥117,000</td><td className="px-3 py-2">¥91,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">BE927/2/0</td><td className="px-3 py-2">¥88,000</td><td className="px-3 py-2">¥72,000</td><td className="px-3 py-2">¥56,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">PRODIGE BE120（SP）</td><td className="px-3 py-2">¥47,000</td><td className="px-3 py-2">¥39,000</td><td className="px-3 py-2">¥30,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Besson</td><td className="px-3 py-2">PRODIGE BE120（L）</td><td className="px-3 py-2">¥41,000</td><td className="px-3 py-2">¥34,000</td><td className="px-3 py-2">¥26,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-9435</td><td className="px-3 py-2">¥226,000</td><td className="px-3 py-2">¥188,000</td><td className="px-3 py-2">¥151,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-8620S-03</td><td className="px-3 py-2">¥153,000</td><td className="px-3 py-2">¥125,000</td><td className="px-3 py-2">¥97,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-8335G-03</td><td className="px-3 py-2">¥143,000</td><td className="px-3 py-2">¥118,000</td><td className="px-3 py-2">¥91,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-8335-03</td><td className="px-3 py-2">¥142,000</td><td className="px-3 py-2">¥116,000</td><td className="px-3 py-2">¥90,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-6335SII</td><td className="px-3 py-2">¥109,000</td><td className="px-3 py-2">¥89,000</td><td className="px-3 py-2">¥70,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-8335</td><td className="px-3 py-2">¥77,000</td><td className="px-3 py-2">¥63,000</td><td className="px-3 py-2">¥49,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YCR-6330SII</td><td className="px-3 py-2">¥67,000</td><td className="px-3 py-2">¥54,000</td><td className="px-3 py-2">¥42,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Bach</td><td className="px-3 py-2">181ML（GB）</td><td className="px-3 py-2">¥214,000</td><td className="px-3 py-2">¥175,000</td><td className="px-3 py-2">¥136,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Bach</td><td className="px-3 py-2">184ML SP（ケース付き）</td><td className="px-3 py-2">¥190,000</td><td className="px-3 py-2">¥155,000</td><td className="px-3 py-2">¥121,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GETZEN</td><td className="px-3 py-2">3850S</td><td className="px-3 py-2">¥286,000</td><td className="px-3 py-2">¥234,000</td><td className="px-3 py-2">¥182,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">GETZEN</td><td className="px-3 py-2">800S</td><td className="px-3 py-2">¥211,000</td><td className="px-3 py-2">¥172,000</td><td className="px-3 py-2">¥134,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Schilke</td><td className="px-3 py-2">XA1SP</td><td className="px-3 py-2">¥272,000</td><td className="px-3 py-2">¥223,000</td><td className="px-3 py-2">¥173,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">B&amp;S</td><td className="px-3 py-2">CR422SP</td><td className="px-3 py-2">¥199,000</td><td className="px-3 py-2">¥163,000</td><td className="px-3 py-2">¥127,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">XO</td><td className="px-3 py-2">CRGBS</td><td className="px-3 py-2">¥86,000</td><td className="px-3 py-2">¥71,000</td><td className="px-3 py-2">¥55,000</td></tr>
                </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=%E3%82%B3%E3%83%AB%E3%83%8D%E3%83%83%E3%83%88&num=100&pg=1" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 買取価格検索（コルネット）</a>（2026年12月24日確認・全35件から主な20件）。税込の目安で買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。付属品の欠品や修理・調整が必要な場合は減額されます。</p>
          <ul>
            <li><strong>状態による差</strong>：35件の中央値で、BランクはAランクの約82%、Cランクは約64%です。</li>
            <li><strong>末尾の記号まで確認</strong>：YCR-8335は77,000円、YCR-8335-03は142,000円（どちらもAランク）と、末尾の「-03」の有無で掲示額が大きく変わります。査定に出すときは、刻印や保証書の型番を末尾まで伝えてください。</li>
            <li><strong>コーンのコルネット・フリューゲルホルン</strong>：イシバシ楽器ではコルネット 85A（GL）が美品40,000円・良品33,000円・並品25,000円、島村楽器ではフリューゲルホルン 1FR が113,000円（Aランク）で掲示されています。ほかの管楽器は<Link href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）の買取価格</Link>にまとめています（2026年12月27日確認）。</li>
            <li><strong>E♭ソプラノコルネット</strong>：ベッソン FB536/2/0 が94,000円、シルキー Eb-SP が283,000円（Aランク）で掲示されています。</li>
          </ul>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>コルネットを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>メーカー（Besson・Bach・YAMAHA等）</li>
            <li>学生用/プロ用のグレード</li>
            <li>凹み・詰まり・ピストンの動作</li>
            <li>仕上げの状態</li>
            <li>ケース・マウスピース等付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>コルネットの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 東京都・埼玉県の店舗で店頭買取を行っています。宅配買取は受付中です（2026年12月26日確認）。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 同じ型番でも、店によって査定額は変わります。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">コルネット買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">コルネットの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示（2026年12月24日確認・Aランク）では、ヤマハが67,000〜226,000円、ベッソンが41,000〜244,000円です。状態がCランクになると、Aランクの6割ほどになります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">トランペットと一緒に売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。まとめて査定可能です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">凹みがあっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">軽度なら可能ですが減額されます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Bessonは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルによります。島村楽器の掲示（Aランク）は、PRESTIGE の銀メッキが244,000円、SOVEREIGN の銀メッキが149,000円、入門機の PRODIGE BE120 は41,000〜47,000円です。</div>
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

        <RelatedArticles currentSlug="cornet-kaitori" relatedSlugs={["trumpet-kaitori", "euphonium-kaitori", "bach-kaitori", "yamaha-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
