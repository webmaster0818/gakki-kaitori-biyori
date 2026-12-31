import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/selmer-kaitori/' },
  title: "【2026年12月 週次相場更新】Selmer（セルマー）買取おすすめ3社比較｜サックスの最高峰の相場",
  description: "セルマー（Selmer）サックスの買取価格は、アルトのSeries IIが11.3万〜28.5万円、Series IIIが13.0万〜26.0万円、Supremeが38.0万〜55.7万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。26モデルの比較表、Mark VIの買取実績、おすすめ3社を解説。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年12月 週次相場更新】Selmer（セルマー）買取おすすめ3社比較｜サックスの最高峰の相場",
    description: "Selmerサックスの買取相場とおすすめ3社を比較します。高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [{ name: "ホーム", href: "/" }, { name: "Selmer買取", href: "/articles/selmer-kaitori/" }];
  return (<nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3"><ol className="flex flex-wrap items-center text-xs text-warm-gray">{items.map((item, i) => (<li key={item.href} className="flex items-center">{i > 0 && <span className="breadcrumb-sep" />}{i === items.length - 1 ? (<span className="text-foreground font-medium">{item.name}</span>) : (<Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>)}</li>))}</ol></nav>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のSelmer製品の買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "Selmerサックスの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、アルトの Series II（彫刻入り）が11.3万〜28.5万円、Series III（彫刻入り）が13.0万〜26.0万円、テナーの Series II（彫刻入り）が13.4万〜31.5万円です。Mark VI などヴィンテージは2社とも掲示がなく個体ごとの査定で、買取実績では1972年頃の Mark VI ソプラノが49万円でした（高く売れるドットコム、2026年11月）。" } },
      { "@type": "Question", name: "Mark VIの買取相場が高い理由は？", acceptedAnswer: { "@type": "Answer", text: "Mark VI は1954年から約20年間だけ製造されたモデルで、いまは中古しかありません。セルマー公式の年表は、ジョン・コルトレーンやソニー・ロリンズらが使ったモデルとして紹介しています。島村楽器・イシバシ楽器には掲示がなく個体ごとの査定で、買取実績では1972年頃のソプラノが49万円でした（高く売れるドットコム、2026年11月）。" } },
      { "@type": "Question", name: "Selmerサックスを高く売るコツは？", acceptedAnswer: { "@type": "Answer", text: "複数業者に査定を依頼する、純正マウスピース・ケースを揃える、シリアルナンバーで年式を伝える、管楽器専門の業者に依頼する、の4つが重要です。" } },
      { "@type": "Question", name: "タンポが劣化していても買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、タンポの劣化は査定で減額対象になりますが、Selmerクラスのサックスはタンポ交換前提で査定されるため、十分な買取価格がつきます。" } },
      { "@type": "Question", name: "Selmerのクラリネットも買取できますか？", acceptedAnswer: { "@type": "Answer", text: "はい、島村楽器の買取価格検索にSelmerのクラリネット（Recital、Privilege、Signature）の掲示があります。B♭クラリネットは3機種とも Cランク21.6万〜Aランク34.0万円です（2026年12月27日確認）。" } }
  ]};
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年12月 週次相場更新】Selmer（セルマー）買取おすすめ3社比較｜サックスの最高峰の相場", datePublished: "2026-04-26", dateModified: "2026-12-31", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年12月 週次相場更新】Selmer（セルマー）買取おすすめ3社比較｜サックスの最高峰の相場\", \"item\": \"https://gakkikaitori-biyori.com/articles/selmer-kaitori/\"}]}" }} /></>);
}

export default function Page() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-saxophone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-saxophone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Selmer買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年12月 週次相場更新】Selmer（セルマー）買取おすすめ3社比較｜サックスの最高峰の相場</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Selmer（セルマー/セルマーパリ）のサックスを売りたい方へ。本記事では、Selmer製サックスの買取に強い3社を比較し、Series III・Reference・Super Action 80 IIなどモデル別の買取相場、ヴィンテージSelmerの価値、高く売るコツまで詳しく解説します。Selmerは1885年創業のフランスの管楽器メーカーです。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月31日</p>
        </header>

        <div className="article-body">

          <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
            <h2 className="font-bold text-lg mb-2">Selmer（セルマー）サックスの買取価格表（2社の掲示・2026年12月27日確認）</h2>
            <p className="text-sm text-warm-gray leading-relaxed mb-3"><strong>セルマーの買取価格は、アルトの Series II が11.3万〜28.5万円、Series III が13.0万〜26.0万円、Reference が17.3万〜33.0万円、Supreme が38.0万〜55.7万円</strong>です（彫刻入り・島村楽器とイシバシ楽器の掲示。状態の悪い側から良い側まで）。テナーの Series II は13.4万〜31.5万円です。同じ Series II アルトでも、上限は島村楽器が164,000円、イシバシ楽器が285,000円と12万円以上違います。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series II（SA80 II・彫刻入り GL）</td><td className="px-3 py-2">¥164,000／¥139,000／¥113,000</td><td className="px-3 py-2">¥285,000／¥240,000／¥190,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series II Jubilee（GL）</td><td className="px-3 py-2">¥343,000／¥290,000／¥237,000</td><td className="px-3 py-2">¥320,000／¥274,000／¥230,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series II（彫刻無し）</td><td className="px-3 py-2">¥130,000／¥110,000／¥90,000</td><td className="px-3 py-2">¥255,000／¥219,000／¥184,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series III（彫刻入り GL）</td><td className="px-3 py-2">¥188,000／¥159,000／¥130,000</td><td className="px-3 py-2">¥260,000／¥247,000／¥222,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series III Jubilee（GL）</td><td className="px-3 py-2">¥241,000／¥203,000／¥166,000</td><td className="px-3 py-2">¥300,000／¥270,000／¥230,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Series III（彫刻無し）</td><td className="px-3 py-2">¥163,000／¥137,000／¥112,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Reference（彫刻入り）</td><td className="px-3 py-2">¥250,000／¥212,000／¥173,000</td><td className="px-3 py-2">¥330,000／¥290,000／¥240,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Reference 54</td><td className="px-3 py-2">¥175,000／¥148,000／¥121,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Signature（GL）</td><td className="px-3 py-2">¥388,000／¥328,000／¥268,000</td><td className="px-3 py-2">¥425,000／¥365,000／¥307,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Supreme</td><td className="px-3 py-2">¥557,000／¥472,000／¥386,000</td><td className="px-3 py-2">¥526,000／¥450,000／¥380,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Axos（GL）</td><td className="px-3 py-2">¥142,000／¥120,000／¥98,000</td><td className="px-3 py-2">¥160,000／¥152,000／¥136,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルト</td><td className="px-3 py-2">Super Action 80（初代・彫刻入り GL）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥265,000／¥230,000／¥190,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Series II（SA80 II・彫刻入り GL）</td><td className="px-3 py-2">¥193,000／¥163,000／¥134,000</td><td className="px-3 py-2">¥315,000／¥270,000／¥230,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Series II Jubilee（GL）</td><td className="px-3 py-2">¥367,000／¥310,000／¥254,000</td><td className="px-3 py-2">¥370,000／¥320,000／¥270,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Series III（彫刻入り GL）</td><td className="px-3 py-2">¥221,000／¥187,000／¥153,000</td><td className="px-3 py-2">¥275,000／¥261,000／¥220,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Series III Jubilee（GL）</td><td className="px-3 py-2">¥408,000／¥345,000／¥282,000</td><td className="px-3 py-2">¥275,000／¥261,000／¥234,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Reference 54（「54 TS」表記）</td><td className="px-3 py-2">¥214,000／¥181,000／¥148,000</td><td className="px-3 py-2">¥410,000／¥352,000／¥300,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Reference 36</td><td className="px-3 py-2">¥467,000／¥395,000／¥323,000</td><td className="px-3 py-2">¥410,000／¥352,000／¥300,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Signature（GL）</td><td className="px-3 py-2">¥484,000／¥410,000／¥335,000</td><td className="px-3 py-2">¥540,000／¥460,000／¥390,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Supreme</td><td className="px-3 py-2">¥707,000／¥599,000／¥490,000</td><td className="px-3 py-2">¥650,000／¥560,000／¥470,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Axos</td><td className="px-3 py-2">¥308,000／¥261,000／¥214,000</td><td className="px-3 py-2">¥240,000／¥198,000／¥159,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">テナー</td><td className="px-3 py-2">Super Action 80（初代・彫刻入り GL）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥340,000／¥290,000／¥240,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ソプラノ</td><td className="px-3 py-2">Series II（SA80 II・彫刻入り GL）</td><td className="px-3 py-2">¥169,000／¥143,000／¥116,000</td><td className="px-3 py-2">¥255,000／¥242,000／¥217,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ソプラノ</td><td className="px-3 py-2">Series III（彫刻入り GL）</td><td className="px-3 py-2">¥202,000／¥171,000／¥140,000</td><td className="px-3 py-2">¥300,000／¥260,000／¥220,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バリトン</td><td className="px-3 py-2">Series II（SA80 II・彫刻入り GL）</td><td className="px-3 py-2">¥365,000／¥308,000／¥253,000</td><td className="px-3 py-2">¥570,000／¥541,000／¥486,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バリトン</td><td className="px-3 py-2">Series III Jubilee（GL）</td><td className="px-3 py-2">¥978,000／¥827,000／¥677,000</td><td className="px-3 py-2">¥700,000／¥570,000／¥486,000</td></tr>
              </tbody>
            </table>
          </div>
            <p className="text-xs text-warm-gray leading-relaxed">出典：島村楽器「買取価格検索」（型番で検索：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SERIE%E2%85%A2&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">SERIEⅢ</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=REFERENCE&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">REFERENCE</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SA80&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">SA80</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SUPREME&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">SUPREME</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=AXOS&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">AXOS</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Signature&amp;num=100&amp;pg=2" target="_blank" rel="nofollow noopener" className="underline">Signature</a>（2ページ目）。2026年12月27日確認）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=SELMER&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（同日確認・美品／良品／並品）。「—」は掲示を確認していないものです。島村楽器の検索で Series III は64件・SA80 II は58件・Reference は14件・Supreme は19件・Axos は6件・Signature は12件（クラリネット2件を含む）の掲示があり、表は通常仕上げを中心に抜き出したものです（GP・PT・スターリングシルバー・限定モデルはさらに高い掲示があります）。Aランク＝新品同様で傷や汚れがなく機能などにも問題がない、Bランク＝多少の傷や汚れがあるが機能などに問題がない、Cランク＝使用感があり傷や汚れが目立つが機能などに問題がない（島村楽器の定義）。掲示は目安で買取価格を保証するものではなく、付属品欠品は別途減額、再販時に修理・調整が必要な場合はその費用が差し引かれます（同ページの注記）。</p>
          </section>

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/selmer-markvi-kaitori/" className="text-accent-dark underline">セルマー マークVIの買取相場</a></li>
              <li><a href="/articles/selmer-series2-kaitori/" className="text-accent-dark underline">セルマー シリーズIIの買取相場</a></li>
            </ul>
          </div>


          <h2 id="about">Selmerブランドの特徴 ── サックスは1921年から</h2>
          <p>Henri Selmer Paris（アンリ・セルマー・パリ）は、1885年にアンリ・セルマーがリードとマウスピースの製作で始めたフランスの管楽器メーカーです。最初のサックス「Série 1922」は1921年12月31日に発表され、1929年にはアドルフ・サックスの工房を買収しました。</p>
          <p>1936年の Balanced Action はコールマン・ホーキンスが、1954年に始まった Mark VI はソニー・ロリンズ、スタン・ゲッツ、デクスター・ゴードン、ジョン・コルトレーンが使ったと、同社の年表で紹介されています。</p>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.selmer.fr/en-au/pages/notre-histoire" target="_blank" rel="nofollow noopener" className="underline">Henri SELMER Paris 公式サイトの年表</a>（英語・2026年12月31日確認）。</p>

          <CtaBox />

          <h2 id="market-price">Selmerサックスの買取相場</h2>
          <h3>アルトサックスの買取相場</h3>
          <div className="table-wrapper mb-6"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">モデル</th><th className="px-4 py-3 text-left font-medium">買取相場</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-4 py-3">Series III</td><td className="px-4 py-3 text-gold-dark font-bold">11.2万〜30.3万円</td><td className="px-4 py-3 text-warm-gray">島村楽器の掲示（V/O・GL W/E・Jubilee GL/SP の C〜Aランク）</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">Reference 54</td><td className="px-4 py-3 text-gold-dark font-bold">12.1万〜25.0万円</td><td className="px-4 py-3 text-warm-gray">島村楽器の掲示（REFERENCE 54 AS・REFERENCE W/E の C〜Aランク）</td></tr>
            <tr className="bg-white"><td className="px-4 py-3">Super Action 80 Series II</td><td className="px-4 py-3 text-gold-dark font-bold">9.0万〜34.3万円</td><td className="px-4 py-3 text-warm-gray">島村楽器の掲示（V/O・GL W/E・SP W/E・Jubilee GL の C〜Aランク）</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">Mark VI（ヴィンテージ）</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし</td><td className="px-4 py-3 text-warm-gray">1954-1974年。個体ごとの査定（<a href="/articles/selmer-markvi-kaitori/" className="underline">マークVIのページ</a>に落札データ）</td></tr>
            <tr className="bg-white"><td className="px-4 py-3">Mark VII（ヴィンテージ）</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし</td><td className="px-4 py-3 text-warm-gray">1975-1981年。個体ごとの査定</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">Balanced Action（ヴィンテージ）</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし</td><td className="px-4 py-3 text-warm-gray">1936-1953年。個体ごとの査定</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-gray">金額は島村楽器「買取価格検索」の掲示（2026年12月27日確認）の C〜Aランクの範囲です。ヴィンテージは同じ検索で掲示が見つからなかったため金額を書いていません。</p>

          <h3>テナーサックスの買取相場</h3>
          <p>テナーサックスはアルトサックスより掲示額が高めです。島村楽器の掲示（2026年12月27日確認・C〜Aランク）では、Series III テナーが GL 彫刻入りで15.3万〜22.1万円・Jubilee GL で28.2万〜40.8万円、Reference 54 TS が14.8万〜21.4万円、Reference 36 が32.3万〜46.7万円、Supreme TS GL が49.0万〜70.7万円です。Mark VI テナーは同じ検索で掲示が見つかりませんでした。なお Reference 54 テナーは、「54 TS」の表記で214,000円、仕上げ違いの表記で467,000円（いずれも Aランク）の2通りがあります。製造時期や仕上げを伝えて確認してください。</p>

          <h3>ソプラノ・バリトンサックスの買取相場</h3>
          <ul>
            <li><strong>ソプラノサックス Series III</strong>: 12.5万〜23.9万円（Valeur・GL W/E・SP W/E・Satin W/E・V/G。Jubilee は GP を除き33.8万〜55.7万円）</li>
            <li><strong>ソプラノサックス Super Action 80 II</strong>: 9.1万〜16.9万円（V/O・GL W/E）</li>
            <li><strong>バリトンサックス Series III Jubilee GL</strong>: 67.7万〜97.8万円</li>
            <li><strong>バリトンサックス Super Action 80 II GL W/E</strong>: 25.3万〜36.5万円</li>
          </ul>
          <p className="text-xs text-warm-gray">いずれも島村楽器「買取価格検索」の掲示（2026年12月27日確認）の C〜Aランク。Mark VI のソプラノ・バリトンは掲示が見つからなかったため載せていません。</p>

          <CtaBox />

          <h3>セルマーの買取実績（店が公開している成立額）</h3>
          <p>掲示額のないヴィンテージも含めて、高く売れるドットコムが公開している直近の買取実績です。実績は1点ごとの状態で決まった金額で、同じモデルなら必ずこの額になるという意味ではありません。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">時期・地域</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Mark VI ソプラノ（1972年頃）</td><td className="px-3 py-2">¥490,000</td><td className="px-3 py-2">2026年11月20日・熊本県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Mark VII テナー（29万番台・1979年）</td><td className="px-3 py-2">¥270,000</td><td className="px-3 py-2">2026年11月16日・千葉県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Signature アルト（美品）</td><td className="px-3 py-2">¥550,000</td><td className="px-3 py-2">2026年11月29日・兵庫県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Series II アルト（45万番台）</td><td className="px-3 py-2">¥239,700</td><td className="px-3 py-2">2026年11月24日・山梨県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Series II アルト（40万番台）</td><td className="px-3 py-2">¥220,000</td><td className="px-3 py-2">2026年11月17日・静岡県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Series II テナー（1988年）</td><td className="px-3 py-2">¥70,000</td><td className="px-3 py-2">2026年11月27日・千葉県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Series III アルト</td><td className="px-3 py-2">¥187,000</td><td className="px-3 py-2">2026年11月24日・神奈川県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Series III ソプラノ</td><td className="px-3 py-2">¥230,000</td><td className="px-3 py-2">2026年11月14日・静岡県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SA80 ソプラノ</td><td className="px-3 py-2">¥230,000</td><td className="px-3 py-2">2026年12月6日・岩手県</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.gakki-takakuureru.com/articles/898/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコムのセルマー買取実績</a>（2026年12月27日確認）。</p>
          <p>別の店では、<a href="https://gakkikaitori.co.jp/purchase/category/?maker=selmer" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さん</a>がセルマーのサックスの事例を125件載せていて、最低75,000円、中間237,000円、最高600,000円です。種類別の中間は、アルト（53件）205,200円、テナー（28件）300,000円、ソプラノ（8件）155,250円でした（2026年12月27日確認）。</p>

          <h3>セルマーかどうか迷う古いサックスは</h3>
          <p>古いアメリカ製のサックスには、セルマーのほかに C.G.Conn（コーン）の 6M・10M などもあります。ベルの彫刻や刻印で「CONN」と読める場合は、<a href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）の買取価格</a>に落札額と店の事例をまとめています。</p>

          <h2 id="tips">Selmerサックスを高く売る5つのコツ</h2>
          <h3>コツ1: 複数業者に査定を依頼する</h3>
          <p>Selmerサックスは高額品のため、業者間で査定額に大きな差が出ます。ヒカカク！で一括査定を行い、管楽器に強い業者の見積もりを比較してください。</p>
          <h3>コツ2: マウスピース・ケースを揃える</h3>
          <p>純正マウスピース、リガチャー、純正ケース、保証書、ネックストラップなどの付属品を揃えてください。特にSelmerの純正ケースは高額です。</p>
          <h3>コツ3: クリーニングとメンテナンス</h3>
          <p>本体を磨き、タンポの状態をご確認ください。タンポが劣化している場合でも、そのまま査定に出して問題ありません（リペア前提で査定されます）。キーオイルを注し、動作確認をしておいてください。</p>
          <h3>コツ4: シリアルナンバーで年式を伝える</h3>
          <p>Selmerサックスはシリアルナンバーで年式が特定できます。特にMark VIは製造年代によって音色の特徴が異なるため、正確な年式情報は査定額に直結します。</p>
          <h3>コツ5: 楽器専門の業者に依頼する</h3>
          <p>Selmerの価値を正しく評価できるのは管楽器に詳しい専門業者です。一般的なリサイクルショップでは適正価格がつかないことがあります。</p>

          <h2 id="faq">Selmer買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Selmerサックスの買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、アルトの Series II（彫刻入り）が11.3万〜28.5万円、Series III（彫刻入り）が13.0万〜26.0万円、テナーの Series II（彫刻入り）が13.4万〜31.5万円です。Mark VI などヴィンテージは2社とも掲示がなく個体ごとの査定で、買取実績では1972年頃の Mark VI ソプラノが49万円でした（高く売れるドットコム、2026年11月）。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Mark VIの買取相場が高い理由は？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">Mark VI は1954年から約20年間だけ製造されたモデルで、いまは中古しかありません。セルマー公式の年表は、ジョン・コルトレーンやソニー・ロリンズらが使ったモデルとして紹介しています。島村楽器・イシバシ楽器には掲示がなく個体ごとの査定で、買取実績では1972年頃のソプラノが49万円でした（高く売れるドットコム、2026年11月）。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Selmerサックスを高く売るコツは？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">複数業者に査定を依頼する、純正マウスピース・ケースを揃える、シリアルナンバーで年式を伝える、管楽器専門の業者に依頼する、の4つが重要です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">タンポが劣化していても買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、タンポの劣化は査定で減額対象になりますが、Selmerクラスのサックスはタンポ交換前提で査定されるため、十分な買取価格がつきます。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">Selmerのクラリネットも買取できますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、島村楽器の買取価格検索にSelmerのクラリネット（Recital、Privilege、Signature）の掲示があります。B♭クラリネットは3機種とも Cランク21.6万〜Aランク34.0万円です（2026年12月27日確認）。</div></details>
          </div>

          <h2>まとめ：Selmer製品は複数業者の比較で高額買取を実現</h2>
          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取</li>
            <li><strong>自宅で完結したい</strong> → ウリエルで出張買取</li>
          </ul>
          <CtaBox />
        </div>

        <BrandSpotPrices brand="selmer" />

        <RelatedArticles
          currentSlug="selmer-kaitori"
          relatedSlugs={["saxophone-kaitori", "yanagisawa-kaitori", "bach-kaitori", "yamaha-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "guitar-kaitori"]}
        />
      </article>
    </>
  );
}
