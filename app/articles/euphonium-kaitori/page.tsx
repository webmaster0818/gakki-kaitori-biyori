import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/euphonium-kaitori/' },
  title: "ユーフォニアムの買取相場｜ヤマハ・ベッソン・ウィルソンの買取価格51型番とおすすめ3社【2026年12月】",
  description: "ユーフォニアムの買取価格を島村楽器の掲示51型番で比較。ヤマハ YEP-201は6.2万円、YEP-642Sは27.1万円、ベッソン SOVEREIGNは41.9万〜44.4万円、ウィルソン TA2900BSは76万円（Aランク・2026年12月25日確認）。状態ランクによる差と売り方も整理しました。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ユーフォニアム買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ユーフォニアムの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示（2026年12月25日確認・Aランク）では、ヤマハが51,000〜374,000円、ベッソンが125,000〜586,000円、ウィルソンが285,000〜1,437,000円です。使用感のあるCランクは、Aランクの約67%（51型番の中央値）になります。" } },
      { "@type": "Question", name: "凹みがあっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "軽度なら買取可能ですが、大きな凹み・詰まりは減額要因です。" } },
      { "@type": "Question", name: "コンペンセイティングモデルは高いですか？", acceptedAnswer: { "@type": "Answer", text: "掲示価格では差があります。ヤマハのAランクは、コンペンセイティングシステム付きの YEP-642S が271,000円、付いていない YEP-321S が92,000円です。" } },
      { "@type": "Question", name: "マウスピースも査定対象ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。付属品が揃うと評価が上がります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "ユーフォニアムの買取相場｜ヤマハ・ベッソン・ウィルソンの買取価格51型番とおすすめ3社【2026年12月】", datePublished: "2026-06-05", dateModified: "2026-12-25", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ユーフォニアムの買取相場｜ヤマハ・ベッソン・ウィルソンの買取価格51型番とおすすめ3社【2026年12月】", item: "https://gakkikaitori-biyori.com/articles/euphonium-kaitori/" },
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

export default function EuphoniumKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-euphonium.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-euphonium-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ユーフォニアム買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">ユーフォニアムの買取相場｜ヤマハ・ベッソン・ウィルソンの買取価格51型番とおすすめ3社【2026年12月】</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ユーフォニアムを売りたい方へ。島村楽器が買取価格を掲示しているユーフォニアム51型番を、ヤマハ・ベッソン・ウィルソンなどメーカー別に整理しました。状態ランクによる差と、売り方の選び方もまとめています。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月25日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">ユーフォニアムの買取価格（51型番の掲示・2026年12月25日確認）</h2>
          <p><strong>状態のよいユーフォニアムの掲示買取価格は、ヤマハが51,000円〜374,000円、ベッソンが125,000円〜586,000円、ウィルソンが285,000円〜1,437,000円</strong>です（島村楽器のAランク＝新品同様）。ヤマハの YEP-201 は62,000円、YEP-321S は92,000円、YEP-642S は271,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番（掲示の表記）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A（新品同様）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">B（多少の傷）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">C（使用感あり）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-842TS</td><td className="px-3 py-2">¥374,000</td><td className="px-3 py-2">¥311,000</td><td className="px-3 py-2">¥249,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-842S</td><td className="px-3 py-2">¥338,000</td><td className="px-3 py-2">¥282,000</td><td className="px-3 py-2">¥226,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-642TS</td><td className="px-3 py-2">¥306,000</td><td className="px-3 py-2">¥255,000</td><td className="px-3 py-2">¥204,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-642T</td><td className="px-3 py-2">¥285,000</td><td className="px-3 py-2">¥238,000</td><td className="px-3 py-2">¥190,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-642S</td><td className="px-3 py-2">¥271,000</td><td className="px-3 py-2">¥226,000</td><td className="px-3 py-2">¥180,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-642</td><td className="px-3 py-2">¥249,000</td><td className="px-3 py-2">¥208,000</td><td className="px-3 py-2">¥166,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-621S</td><td className="px-3 py-2">¥185,000</td><td className="px-3 py-2">¥154,000</td><td className="px-3 py-2">¥123,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-621</td><td className="px-3 py-2">¥127,000</td><td className="px-3 py-2">¥101,000</td><td className="px-3 py-2">¥76,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-321S</td><td className="px-3 py-2">¥92,000</td><td className="px-3 py-2">¥74,000</td><td className="px-3 py-2">¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-321</td><td className="px-3 py-2">¥81,000</td><td className="px-3 py-2">¥65,000</td><td className="px-3 py-2">¥49,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-201</td><td className="px-3 py-2">¥62,000</td><td className="px-3 py-2">¥50,000</td><td className="px-3 py-2">¥37,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">YAMAHA</td><td className="px-3 py-2">YEP-2012</td><td className="px-3 py-2">¥51,000</td><td className="px-3 py-2">¥40,000</td><td className="px-3 py-2">¥30,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">PRESTIGE 2051 SP</td><td className="px-3 py-2">¥571,000</td><td className="px-3 py-2">¥467,000</td><td className="px-3 py-2">¥363,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">SOVEREIGN BE967 SP</td><td className="px-3 py-2">¥435,000</td><td className="px-3 py-2">¥356,000</td><td className="px-3 py-2">¥277,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">SOVEREIGN BE967 L</td><td className="px-3 py-2">¥419,000</td><td className="px-3 py-2">¥343,000</td><td className="px-3 py-2">¥267,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">INTERNATIONAL BE767 SP</td><td className="px-3 py-2">¥230,000</td><td className="px-3 py-2">¥188,000</td><td className="px-3 py-2">¥146,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">NEW STANDARD BE165 SP（ケース付）</td><td className="px-3 py-2">¥158,000</td><td className="px-3 py-2">¥129,000</td><td className="px-3 py-2">¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">BESSON</td><td className="px-3 py-2">NEW STANDARD BE164 SP</td><td className="px-3 py-2">¥125,000</td><td className="px-3 py-2">¥102,000</td><td className="px-3 py-2">¥79,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Willson</td><td className="px-3 py-2">TA2900BS</td><td className="px-3 py-2">¥760,000</td><td className="px-3 py-2">¥634,000</td><td className="px-3 py-2">¥506,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Willson</td><td className="px-3 py-2">TA2900L</td><td className="px-3 py-2">¥463,000</td><td className="px-3 py-2">¥386,000</td><td className="px-3 py-2">¥308,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Willson</td><td className="px-3 py-2">TA2950BS</td><td className="px-3 py-2">¥436,000</td><td className="px-3 py-2">¥363,000</td><td className="px-3 py-2">¥290,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Willson</td><td className="px-3 py-2">Q90BS</td><td className="px-3 py-2">¥337,000</td><td className="px-3 py-2">¥280,000</td><td className="px-3 py-2">¥224,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Willson</td><td className="px-3 py-2">K56BS</td><td className="px-3 py-2">¥285,000</td><td className="px-3 py-2">¥238,000</td><td className="px-3 py-2">¥190,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">MIRAPHONE</td><td className="px-3 py-2">M5050-SP</td><td className="px-3 py-2">¥569,000</td><td className="px-3 py-2">¥466,000</td><td className="px-3 py-2">¥362,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=%E3%83%A6%E3%83%BC%E3%83%95%E3%82%A9%E3%83%8B%E3%82%A2%E3%83%A0&num=100&pg=1" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 買取価格検索（ユーフォニアム）</a>（2026年12月25日確認・「ユーフォニアム」48件と「YEP」で見つかる3件の計51件から主な24件）。税込の目安で買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。付属品の欠品や修理・調整が必要な場合は減額されます。</p>
          <ul>
            <li><strong>状態による差</strong>：51件の中央値で、BランクはAランクの約83%、Cランクは約67%です。ヤマハだけで見ると、Cランクは約61%まで下がります。</li>
            <li><strong>末尾の「S」で金額が変わる</strong>：YEP-621は127,000円、YEP-621Sは185,000円、YEP-321は81,000円、YEP-321Sは92,000円（いずれもAランク）です。査定に出すときは、型番を末尾の記号まで伝えてください。</li>
            <li><strong>マーチング用</strong>：YEP-202MSは128,000円、YEP-201MSは88,000円、YEP-201Mは79,000円（Aランク）で掲示されています。</li>
          </ul>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ユーフォニアムを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>メーカー（YAMAHA・Besson・Willson・Sterling等）</li>
            <li>コンペンセイティングの有無・バルブ数</li>
            <li>ラッカー/銀メッキ等の仕上げと状態</li>
            <li>凹み・詰まり・動作の正常性</li>
            <li>ケース・マウスピースなど付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ユーフォニアムの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭買取に対応しています（宅配買取は一時停止中・2026年12月15日確認）。</li>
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

          <h2 id="faq">ユーフォニアム買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ユーフォニアムの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示（2026年12月25日確認・Aランク）では、ヤマハが51,000〜374,000円、ベッソンが125,000〜586,000円、ウィルソンが285,000〜1,437,000円です。使用感のあるCランクは、Aランクの約67%（51型番の中央値）になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">凹みがあっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">軽度なら買取可能ですが、大きな凹み・詰まりは減額要因です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">コンペンセイティングモデルは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲示価格では差があります。ヤマハのAランクは、コンペンセイティングシステム付きの YEP-642S が271,000円、付いていない YEP-321S が92,000円です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">マウスピースも査定対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。付属品が揃うと評価が上がります。</div>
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

        <RelatedArticles currentSlug="euphonium-kaitori" relatedSlugs={["trumpet-kaitori", "trombone-kaitori", "saxophone-kaitori", "yamaha-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
