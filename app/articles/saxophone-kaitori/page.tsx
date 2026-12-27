import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/saxophone-kaitori/' },
  title: "【2026年最新】サックス買取おすすめ3社比較｜管楽器の相場・高く売るコツ",
  description:
    "サックスの買取価格は、ヤマハYAS-62（2002〜2013年）が9.6万〜15.5万円、セルマーSeries IIアルトが11.3万〜28.5万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。アルト・テナー・ソプラノ・バリトンと管楽器の比較表、おすすめ3社を解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】サックス買取おすすめ3社比較｜管楽器の相場・高く売るコツ",
    description: "サックス・管楽器買取のおすすめ業者3社を比較します。種類別・ブランド別の買取相場から高く売るコツまで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "サックス買取おすすめ", href: "/articles/saxophone-kaitori/" },
  ];
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center">
            {i > 0 && <span className="breadcrumb-sep" />}
            {i === items.length - 1 ? (
              <span className="text-foreground font-medium">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身の管楽器の買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">
          一括査定で最高値を調べる
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">
          出張買取を申し込む
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">
          近くの店舗を探す
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "サックスの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "アルトサックスは、ヤマハ YAS-280 が4.5万〜6.5万円、YAS-62（2002〜2013年）が9.6万〜15.5万円、セルマー Series II（彫刻入り）が11.3万〜28.5万円です。テナーは、ヤマハ YTS-62（2002〜2013年）が8.8万〜19.0万円です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。" } },
      { "@type": "Question", name: "古いサックスでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、古いサックスでも買取可能です。特にSelmerのMark VIなどのヴィンテージモデルは、現行品より高額で取引されることもあります。タンポの状態やラッカーの残存率が査定に影響しますが、まずは査定に出してみることをおすすめします。" } },
      { "@type": "Question", name: "管楽器のメンテナンス状態は査定に影響しますか？", acceptedAnswer: { "@type": "Answer", text: "はい、管楽器はメンテナンス状態が査定額に大きく影響します。特にタンポ（パッド）の劣化、キーの動作不良、ラッカーの剥がれは減額要因です。定期的にオーバーホールされた楽器は高評価を受けやすくなります。" } },
      { "@type": "Question", name: "マウスピースやリードだけでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "マウスピースは単体でも買取可能です。特にSelmerやVandoren、メイヤーなどの高級マウスピースは数千〜数万円の買取価格がつくことがあります。リードは消耗品のため、買取対象外となるのが一般的です。" } },
      { "@type": "Question", name: "サックス買取にかかる費用はありますか？", acceptedAnswer: { "@type": "Answer", text: "本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】サックス買取おすすめ3社比較｜管楽器の相場・高く売るコツ",
    datePublished: "2026-04-18",
    dateModified: "2026-12-27",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】サックス買取おすすめ3社比較｜管楽器の相場・高く売るコツを解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/saxophone-kaitori/\"}]}" }} />
    </>
  );
}

export default function SaxophoneKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-saxophone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-saxophone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">サックス買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">管楽器</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】サックス買取おすすめ3社比較｜管楽器の相場・高く売るコツを解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            サックスや管楽器を売りたいものの、どの買取業者を選べばよいかわからない方へ。本記事では、サックス・管楽器買取の人気3サービスを比較し、アルトサックス・テナーサックス・ソプラノサックス・バリトンサックスの買取相場に加え、トランペット・トロンボーン・フルート・クラリネットなど管楽器全般の相場、ブランド別の相場目安、メンテナンス状態が査定に与える影響、そして高く売るためのコツを詳しく解説します。管楽器は状態が査定額を大きく左右するため、適切な準備が重要です。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#sax-price" className="hover:underline">サックス買取相場（種類別）</a></li>
            <li><a href="#wind-price" className="hover:underline">管楽器全般の買取相場</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#brand-price" className="hover:underline">ブランド別買取相場</a></li>
            <li><a href="#flow" className="hover:underline">サックス買取の流れ</a></li>
            <li><a href="#tips" className="hover:underline">高く売るコツ（メンテナンス状態が重要）</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="sax-price">サックス買取相場（アルト・テナー・ソプラノ・バリトン別）</h2>

          <p>サックスの買取価格は、種類（アルト・テナー・ソプラノ・バリトン）、ブランド、モデル、そして何より<strong>メンテナンス状態</strong>によって大きく変わります。管楽器は弦楽器と異なり、タンポ（パッド）やキーの調整状態が直接演奏に影響するため、整備された楽器ほど高額査定が期待できます。</p>

          <h3>アルトサックスの買取相場</h3>

          <p><strong>アルトサックスの買取価格は、ヤマハ YAS-62（2002〜2013年）が9.6万〜15.5万円、YAS-280 が4.5万〜6.5万円、ヤナギサワ A-WO1 が10.8万〜15.6万円、セルマー Series II が11.3万〜28.5万円</strong>です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認。状態の悪い側から良い側まで）。</p>

          <p>アルトサックスはサックスの中で最も流通量が多く、初心者からプロまで幅広い層に人気があります。中古市場でも需要が安定しており、特にYAMAHA・Selmer・Yanagisawaの3ブランドは高額買取が期待できます。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">セルマー Series III（彫刻入り GL）</td><td className="px-3 py-2">¥188,000／¥159,000／¥130,000</td><td className="px-3 py-2">¥260,000／¥247,000／¥222,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">セルマー Series II（彫刻入り GL）</td><td className="px-3 py-2">¥164,000／¥139,000／¥113,000</td><td className="px-3 py-2">¥285,000／¥240,000／¥190,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YAS-875EX</td><td className="px-3 py-2">¥185,000／¥166,500／¥148,000</td><td className="px-3 py-2">¥240,000／¥198,000／¥159,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YAS-82Z（2002〜2013年）</td><td className="px-3 py-2">¥160,000／¥144,000／¥128,000</td><td className="px-3 py-2">¥180,000／¥165,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YAS-62（2002〜2013年）</td><td className="px-3 py-2">¥120,000／¥108,000／¥96,000</td><td className="px-3 py-2">¥155,000／¥143,000／¥113,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YAS-480</td><td className="px-3 py-2">¥70,000／¥63,000／¥56,000</td><td className="px-3 py-2">¥100,000／¥83,000／¥72,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YAS-280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥65,000／¥55,000／¥45,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤナギサワ A-WO1</td><td className="px-3 py-2">¥156,000／¥132,000／¥108,000</td><td className="px-3 py-2">¥150,000／¥130,000／¥110,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤナギサワ A-WO2</td><td className="px-3 py-2">¥166,000／¥140,000／¥115,000</td><td className="px-3 py-2">¥190,000／¥163,000／¥137,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン CAS280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥62,000／¥54,000／¥45,000</td></tr>
              </tbody>
            </table>
          </div>

          <h3>テナーサックスの買取相場</h3>

          <p>テナーサックスはアルトサックスより一回り大きく、ジャズやポップスで重要な役割を担う楽器です。同じシリーズでもアルトと同額とは限らず、イシバシ楽器の YTS-480 は YAS-480 より上限が2万円高く、島村楽器の YAS-62（2002〜2013年）と YTS-62 では逆にアルトが1万円高い掲示です。型番ごとに確かめてください。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">セルマー Series III（彫刻入り GL）</td><td className="px-3 py-2">¥221,000／¥187,000／¥153,000</td><td className="px-3 py-2">¥275,000／¥261,000／¥220,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">セルマー Series II（彫刻入り GL）</td><td className="px-3 py-2">¥193,000／¥163,000／¥134,000</td><td className="px-3 py-2">¥315,000／¥270,000／¥230,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YTS-875EX</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YTS-62（2002〜2013年）</td><td className="px-3 py-2">¥110,000／¥99,000／¥88,000</td><td className="px-3 py-2">¥190,000／¥160,000／¥130,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YTS-480</td><td className="px-3 py-2">¥105,000／¥94,500／¥84,000</td><td className="px-3 py-2">¥120,000／¥100,000／¥83,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤナギサワ T-WO1</td><td className="px-3 py-2">¥175,000／¥145,000／¥116,000</td><td className="px-3 py-2">¥210,000／¥180,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤナギサワ T-WO2</td><td className="px-3 py-2">¥185,000／¥154,000／¥123,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン CTS280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥66,000／¥57,000／¥48,000</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ソプラノサックス・バリトンサックスの買取相場</h3>

          <p>ソプラノサックスとバリトンサックスは流通量が少なく、特にバリトンサックスは高額な楽器であるため、買取価格も高くなる傾向があります。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ソプラノ：セルマー Series III（彫刻入り GL）</td><td className="px-3 py-2">¥202,000／¥171,000／¥140,000</td><td className="px-3 py-2">¥300,000／¥260,000／¥220,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ソプラノ：ヤマハ YSS-875EX</td><td className="px-3 py-2">¥210,000／¥189,000／¥168,000</td><td className="px-3 py-2">¥295,000／¥253,000／¥213,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ソプラノ：ヤナギサワ S-WO1</td><td className="px-3 py-2">¥149,000／¥124,000／¥100,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ソプラノ：ヤナギサワ SC-WO10（カーブド）</td><td className="px-3 py-2">¥206,000／¥172,000／¥137,000</td><td className="px-3 py-2">¥200,000／¥170,000／¥140,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バリトン：セルマー Series II（彫刻入り GL）</td><td className="px-3 py-2">¥365,000／¥308,000／¥253,000</td><td className="px-3 py-2">¥570,000／¥541,000／¥486,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バリトン：ヤマハ YBS-62（1994〜2020年）</td><td className="px-3 py-2">¥350,000／¥315,000／¥280,000</td><td className="px-3 py-2">¥400,000／¥344,000／¥307,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バリトン：ヤマハ YBS-480（1983〜2020年）</td><td className="px-3 py-2">¥250,000／¥225,000／¥200,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バリトン：ヤナギサワ B-WO1</td><td className="px-3 py-2">¥317,000／¥264,000／¥211,000</td><td className="px-3 py-2">¥360,000／¥310,000／¥260,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：島村楽器の買取価格検索（<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YAS-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YAS</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YTS-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YTS</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=-WO&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">ヤナギサワ WO</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SA80&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">セルマー SA80</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=SERIE%E2%85%A2&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">SERIEⅢ</a>）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=SAX&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="wind-price">管楽器全般の買取相場（トランペット・トロンボーン・フルート・クラリネット）</h2>

          <p>サックス以外の管楽器も、ブランドやモデルによっては高額買取が期待できます。代表的な管楽器の掲示額をまとめました。もっと詳しい一覧は、<a href="/articles/trumpet-kaitori/" className="text-accent-dark underline">トランペット</a>・<a href="/articles/trombone-kaitori/" className="text-accent-dark underline">トロンボーン</a>・<a href="/articles/horn-kaitori/" className="text-accent-dark underline">ホルン</a>・<a href="/articles/cornet-kaitori/" className="text-accent-dark underline">コルネット</a>の各ページにあります。</p>

          <h3>トランペットの買取相場</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バック 180ML37（銀メッキ）</td><td className="px-3 py-2">¥157,000／¥128,000／¥100,000</td><td className="px-3 py-2">¥157,000／¥134,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YTR-8335（2013年〜）</td><td className="px-3 py-2">¥70,000／¥63,000／¥56,000</td><td className="px-3 py-2">¥135,000／¥118,000／¥99,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YTR-2330（2011年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥29,000／¥23,000／¥17,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">シルキー B5（銀メッキ）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥220,000／¥181,000／¥145,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">コーン 1B ヴィンテージワン（銀メッキ）</td><td className="px-3 py-2">¥91,000／¥74,000／¥58,000</td><td className="px-3 py-2">¥74,000／¥64,000／¥54,000</td></tr>
              </tbody>
            </table>
          </div>

          <h3>トロンボーンの買取相場</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バック 42BO（GL）</td><td className="px-3 py-2">¥202,000／¥165,000／¥128,000</td><td className="px-3 py-2">¥179,000／¥150,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン 88HR</td><td className="px-3 py-2">¥190,000／¥155,000／¥121,000</td><td className="px-3 py-2">¥140,000／¥116,000／¥94,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YSL-882O</td><td className="px-3 py-2">¥140,000／¥115,000／¥89,000（2017年〜）</td><td className="px-3 py-2">¥200,000／¥165,000／¥133,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YSL-456G</td><td className="px-3 py-2">¥65,000／¥53,000／¥41,000</td><td className="px-3 py-2">¥60,000／¥50,000／¥40,000</td></tr>
              </tbody>
            </table>
          </div>

          <h3>フルートの買取相場</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ムラマツ DS（C足部管）</td><td className="px-3 py-2">¥380,000／¥317,000／¥253,000</td><td className="px-3 py-2">¥300,000／¥240,000／¥183,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ムラマツ EX</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥66,000／¥59,000／¥45,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YFL-777（2013年〜）</td><td className="px-3 py-2">¥160,000／¥144,000／¥128,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YFL-517（2013年〜）</td><td className="px-3 py-2">¥80,000／¥72,000／¥64,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YFL-212（2016年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥27,000／¥22,000／¥16,000</td></tr>
              </tbody>
            </table>
          </div>

          <h3>クラリネットの買取相場</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ビュッフェ・クランポン R13（GL・1994年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥162,000／¥138,000／¥113,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ビュッフェ・クランポン フェスティバル</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥311,000／¥260,000／¥210,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ビュッフェ・クランポン E13（2016年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥110,000／¥90,000／¥70,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YCL-853II</td><td className="px-3 py-2">¥80,000／¥72,000／¥64,000（1993〜2009年）</td><td className="px-3 py-2">¥77,000／¥66,000／¥54,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ YCL-650</td><td className="px-3 py-2">¥73,000／¥58,000／¥44,000</td><td className="px-3 py-2">¥60,000／¥48,000／¥39,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YCL-450</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥40,000／¥35,000／¥31,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：島村楽器の買取価格検索（<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YTR-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YTR</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YSL&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YSL</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YFL-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YFL</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YCL-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">YCL</a>）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=YAMAHA&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <CtaBox />

          <h2 id="comparison">サックス・管楽器買取おすすめ3社を比較</h2>

          <p>管楽器の買取は、楽器の専門知識を持った査定士がいる業者を選ぶことが重要です。ここでは、管楽器の買取実績が豊富な3社を比較します。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">項目</th>
                  <th className="px-4 py-3 text-left font-medium">ヒカカク！</th>
                  <th className="px-4 py-3 text-left font-medium">ティファナ</th>
                  <th className="px-4 py-3 text-left font-medium">ウリエル</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定（複数業者）</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取中心</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">対応地域</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国主要都市</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">査定スピード</td><td className="px-4 py-3">最短即日（複数社）</td><td className="px-4 py-3">最短即日</td><td className="px-4 py-3">最短即日</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">管楽器対応</td><td className="px-4 py-3">全般対応</td><td className="px-4 py-3">全般対応</td><td className="px-4 py-3">全般対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">高額管楽器を売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">複数楽器をまとめて売りたい人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定で管楽器の最高値が見つかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！は複数の買取業者に一括で査定依頼できるサービスです。管楽器は業者によって得意なブランドが異なるため、<strong>一括査定で複数業者を比較することが特に効果的</strong>です。たとえばセルマー Series II アルトの上限は、島村楽器が16.4万円、イシバシ楽器が28.5万円と12万円以上違うこともあります。</p>

          <h3>ティファナ ── 3つの方法から選べる総合買取</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>ティファナは出張・店頭・宅配の3方式に対応。管楽器はケースに入れてコンパクトに梱包できるため、宅配買取との相性が良い楽器です。フルートやクラリネットなど小型の管楽器は、宅配買取が最も手軽な選択肢です。</p>

          <h3>ウリエル ── 出張買取で自宅から売却</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルは出張買取を中心とするサービスです。バリトンサックスやチューバなどの大型管楽器は運搬が大変なため、自宅まで来てくれる出張買取がおすすめです。複数の管楽器をまとめて売りたい場合（吹奏楽を引退して楽器一式を処分するケースなど）にも便利です。</p>

          <CtaBox />

          <h2 id="brand-price">主要ブランド別 サックス買取相場ガイド</h2>

          <h3>Selmer（セルマー）の買取相場</h3>

          <p>現行に近いモデルは、アルトの Series III が13.0万〜26.0万円、Reference（彫刻入り）が17.3万〜33.0万円、Supreme が38.0万〜55.7万円で掲示されています。26モデルの比較表は<a href="/articles/selmer-kaitori/" className="text-accent-dark underline">セルマーの買取価格</a>を見てください。</p>
          <p>1954〜1974年に作られた Mark VI は、島村楽器・イシバシ楽器とも掲示額がなく、個体ごとの査定です。実績では、1972年頃の Mark VI ソプラノが490,000円で成立しています（<a href="https://www.gakki-takakuureru.com/articles/898/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム</a>・2026年11月20日・熊本県）。シリアルナンバーで製造年が分かるので、申し込む前に控えておいてください。</p>

          <h3>YAMAHA（ヤマハ）の買取相場</h3>

          <p>ヤマハは入門機の YAS-280 が4.5万〜6.5万円、中級の YAS-480 が5.6万〜10.0万円、YAS-62（2002〜2013年）が9.6万〜15.5万円、YAS-875EX が14.8万〜24.0万円です。同じ YAS-62 でも年式で掲示額が分かれ、イシバシ楽器では2013年以降のものが上限160,000円、62II が130,000円です。年式の見分け方は<a href="/articles/yamaha-yas62-kaitori/" className="text-accent-dark underline">YAS-62 の買取相場</a>と<a href="/articles/yamaha-yas875-kaitori/" className="text-accent-dark underline">YAS-875 の買取相場</a>にまとめています。</p>

          <h3>Yanagisawa（ヤナギサワ）の買取相場</h3>

          <p>ヤナギサワは、アルトの A-WO1 が10.8万〜15.6万円、A-WO2 が11.5万〜19.0万円、A-WO10 が13.7万〜23.0万円、旧モデルの A-992 が13.3万〜20.3万円（A-992 はイシバシ楽器のみ）です。型番別の一覧は<a href="/articles/yanagisawa-kaitori/" className="text-accent-dark underline">ヤナギサワの買取相場</a>で確認できます。</p>

          <h3>C.G.Conn（コーン）の買取相場</h3>

          <p>コーンの現行に近いサックスは、アルト CAS280 が4.5万〜6.2万円、テナー CTS280 が4.8万〜6.6万円、バリトン CBS280 が9.9万〜14.9万円です（イシバシ楽器）。6M・10M などの古いサックスは店の掲示額がないため、<a href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）の買取価格</a>で落札額と店の事例を確認してから査定に出してください。</p>

          <h3>Jupiter（ジュピター）の買取相場</h3>

          <p>台湾のジュピターは、学校の吹奏楽部などで使われる入門モデルが中心です。イシバシ楽器の掲示にジュピターはなく、島村楽器でも型番（JAS）の検索では見つかりませんでした（2026年12月27日確認）。金額の目安を示せないため、型番と状態を伝えて個別に査定を受けてください。</p>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">サックス・管楽器 買取の流れ</h2>

          <p>サックスや管楽器は精密機器のため、適切な方法で査定に出すことが重要です。一般的な買取の流れをご確認ください。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">メーカー・型番・シリアルを確認</h3><p className="text-sm text-warm-gray">ベルやネック裏に刻印されているメーカー名・モデル名・シリアルナンバーを確認。セルマーの場合、シリアルで製造年がわかり査定に大きく影響します。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">一括査定で複数社比較</h3><p className="text-sm text-warm-gray">ヒカカク！で一括査定すれば、管楽器に強い業者から複数の見積もりが届きます。業者によって数万円の差が出ることもあります。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定（実物確認）</h3><p className="text-sm text-warm-gray">宅配の場合はケースごと梱包して発送。出張買取ならウリエルが自宅まで来てくれます。キーの動作、パッドの状態、管体の凹みなどを確認します。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">査定額に同意すれば買取成立。出張・店頭ならその場で現金、宅配なら振込で支払われます。キャンセルも無料です。</p></div>
            </div>
          </div>

          <CtaBox />

          <h2 id="tips">サックス・管楽器を高く売るためのコツ</h2>

          <p>管楽器の買取価格は、弦楽器以上に<strong>メンテナンス状態が査定額を左右</strong>します。以下のポイントを押さえて、少しでも高く売却してください。</p>

          <h3>コツ1: タンポ（パッド）の状態を確認する</h3>

          <p>管楽器の査定で最も重視されるのがタンポの状態です。タンポが劣化していると音漏れの原因となり、全交換が必要な場合は数万円の修理費がかかるため、その分が買取額から差し引かれます。</p>

          <ul>
            <li>タンポにカビや変色がないか確認</li>
            <li>キーを押したときに密閉されるか（光漏れテスト）</li>
            <li>最近オーバーホールした記録があれば有利</li>
          </ul>

          <p>もしオーバーホール済みの楽器であれば、<strong>オーバーホール証明書や修理明細</strong>を一緒に提出すると大幅に査定額がアップします。</p>

          <h3>コツ2: 付属品・マウスピースを揃える</h3>

          <ul>
            <li><strong>純正ケース</strong>: 特にSelmerの純正ケースは高評価</li>
            <li><strong>マウスピース</strong>: 純正マウスピース＋別売り高級マウスピースがあれば両方提出</li>
            <li><strong>リガチャー</strong>: BG、Rovner等の高品質品は加点対象</li>
            <li><strong>ネックストラップ</strong>: ブランドものであればプラス</li>
            <li><strong>クリーニング用品</strong>: スワブ・クロス等</li>
          </ul>

          <h3>コツ3: 外装のクリーニングで印象アップ</h3>

          <ul>
            <li><strong>ラッカー仕上げ</strong>: 専用ポリッシュで磨く（研磨剤入りは使用注意）</li>
            <li><strong>銀メッキ仕上げ</strong>: シルバーポリッシュで変色を除去</li>
            <li><strong>キー・ロッド</strong>: 汚れや指紋を拭き取る</li>
            <li><strong>管内</strong>: スワブで清掃し、水分を除去</li>
          </ul>

          <p>管楽器のラッカーの状態は査定に大きく影響します。ラッカーが大幅に剥がれている場合は減額要因となりますが、<strong>無理に研磨して傷をつけるより、そのままの状態で査定に出す方が安全</strong>です。</p>

          <h3>コツ4: 複数業者に査定依頼する</h3>

          <p>管楽器は業者によって得意ブランドが異なるため、査定額に大きな差が出やすいカテゴリです。ヒカカク！の一括査定を利用して、最低3社以上の見積もりを比較してください。</p>

          <CtaBox />

          <h2 id="faq">サックス・管楽器買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">サックスの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                アルトサックスは、ヤマハ YAS-280 が4.5万〜6.5万円、YAS-62（2002〜2013年）が9.6万〜15.5万円、セルマー Series II（彫刻入り）が11.3万〜28.5万円です。テナーは、ヤマハ YTS-62（2002〜2013年）が8.8万〜19.0万円です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いサックスでも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、古いサックスでも買取可能です。むしろSelmerのMark VIなどヴィンテージモデルは、現行品より高額で取引されることがあります。タンポの状態やラッカーの残存率が査定に影響しますが、歴史的価値のあるモデルは状態が多少悪くても高値がつくことがあります。まずは査定に出してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">管楽器のメンテナンス状態は査定に影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、管楽器はメンテナンス状態が査定額に非常に大きく影響します。特にタンポ（パッド）の劣化、キーの動作不良、ラッカーの剥がれは主要な減額要因です。定期的にオーバーホールされた楽器や、オーバーホール証明書がある楽器は高評価を受けやすくなります。オーバーホール費用（3〜10万円程度）を差し引いた分が買取額から引かれるためです。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">マウスピースやリードだけでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                マウスピースは単体でも買取可能です。特にSelmer、Vandoren、メイヤー、オットーリンクなどの高級マウスピースは数千〜数万円の買取価格がつくことがあります。ヴィンテージのマウスピースはさらに高額になることも。リードは消耗品のため、買取対象外となるのが一般的です。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">サックス・管楽器の買取にかかる費用はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。無料で利用できます。
              </div>
            </details>
          </div>

          <h2>まとめ：サックス・管楽器は状態と業者選びで買取額が大きく変わる</h2>

          <p>サックスや管楽器の買取は、<strong>メンテナンス状態と業者選び</strong>が買取額を大きく左右します。特にSelmerやYanagisawaなどの高級ブランドは、業者によって10万円以上の査定差がつくこともあるため、必ず複数業者で比較してください。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取</li>
            <li><strong>大型管楽器・複数楽器を売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定前にタンポの状態確認と外装のクリーニングを行い、付属品を揃えてから査定に出すことで、買取額のアップが期待できます。査定は無料のため、まずは気軽に試してください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="saxophone-kaitori"
          relatedSlugs={["kangakki-kaitori", "trumpet-kaitori", "clarinet-kaitori", "flute-kaitori", "yamaha-kaitori", "selmer-kaitori", "yanagisawa-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "yanagisawa-wo2-kaitori", "mouthpiece-kaitori", "lacquer-silver-plate-kaitori"]}
        />
      </article>
    </>
  );
}
