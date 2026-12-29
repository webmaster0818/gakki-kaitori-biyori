import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import UrielVisitBanner from "@/components/UrielVisitBanner";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori/' },
  title: "【2026年12月最新】電子ピアノ買取相場ガイド｜YAMAHA・Roland・KAWAI別",
  description:
    "電子ピアノの買取相場をYAMAHA・Roland・KAWAI別に解説します。Clavinova・HP・CNシリーズの年式別相場目安、高く売るコツ、おすすめ買取業者3社の比較まで。使わなくなった電子ピアノを最高値で売る方法がわかります。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年12月最新】電子ピアノ買取相場ガイド｜YAMAHA・Roland・KAWAI別",
    description: "電子ピアノの買取相場をメーカー別に解説します。年式による価格差、高く売るコツ、おすすめ業者3社比較まで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "電子ピアノ買取ガイド", href: "/articles/denshi-piano-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">電子ピアノの買取価格を今すぐチェック</p>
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
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "電子ピアノの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "メーカー・モデル・年式によって異なります。ピアノワンの買取価格参考表では、ヤマハ CLP-735が30,000円、ローランド HP704が30,000円、カワイ CA79が53,000円、CA49が20,000〜23,000円です（2026年10月更新・2026年12月27日確認）。" } },
      { "@type": "Question", name: "古い電子ピアノでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "店によって年数の条件が違います。島村楽器の出張買取は製造から8年以上経過したものを買取不可とし、高く売れるドットコムは製造から5年ほどを目安としています。ピアノワンの参考表では、ヤマハ CLP-320が3,000円、CLP-340が4,000円と、古い機種にも額が掲載されています。" } },
      { "@type": "Question", name: "電子ピアノの搬出は大変ですか？", acceptedAnswer: { "@type": "Answer", text: "多くの電子ピアノは組み立て式のため、分解して搬出できます。出張買取を利用すれば、業者が分解・搬出まで行ってくれるので安心です。据え置き型の大型モデルでも、プロのスタッフが対応してくれます。" } },
      { "@type": "Question", name: "電子ピアノは宅配買取できますか？", acceptedAnswer: { "@type": "Answer", text: "ポータブルタイプ（YAMAHA P-125等）は宅配買取が可能です。ただし、据え置き型は重量があるため、出張買取の方が適しています。宅配の場合、梱包材の準備が必要になるため、出張買取の方が手軽です。" } },
      { "@type": "Question", name: "木製鍵盤と樹脂鍵盤で買取価格は変わりますか？", acceptedAnswer: { "@type": "Answer", text: "鍵盤の素材だけでは決まりません。ピアノワンの参考表では、樹脂鍵盤のヤマハ CLP-735と、上位機種だった旧世代のCLP-675が同じ30,000円です。素材より、機種の新しさとグレードを合わせて見てください。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年12月最新】電子ピアノ買取相場ガイド｜YAMAHA・Roland・KAWAI別",
    datePublished: "2026-04-18",
    dateModified: "2026-12-27",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年12月最新】電子ピアノ買取相場ガイド｜YAMAHA・Roland・KAWAI メーカー別に解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori/\"}]}" }} />
    </>
  );
}

export default function DenshiPianoKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-denshi-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-denshi-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">電子ピアノ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年12月更新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年12月最新】電子ピアノ買取相場ガイド｜YAMAHA・Roland・KAWAI メーカー別に解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            使わなくなった電子ピアノ、そのまま眠らせていませんか？電子ピアノは技術の進化が早く、年数が経つほど価値が下がります。本記事では、YAMAHA・Roland・KAWAIの3大メーカー別に買取相場を解説し、年式による価格差や高く売るためのポイントをお伝えします。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

          <div className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
            <p className="font-bold text-sm mb-2">買取店が公開している電子ピアノの価格</p>
            <p className="text-sm leading-relaxed mb-3">据え置き型は<strong>ヤマハ CLP-735とローランド HP704が30,000円、カワイ CA79が53,000円</strong>（ピアノワンの参考表・2026年10月更新）、ポータブル型は<strong>ローランド FP-90Xの美品が70,000円、ヤマハ P-225の美品が23,000円</strong>（イシバシ楽器の掲示）です。CLP-320〜340のような古い機種は2,000〜4,000円まで下がります。</p>
            <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">据え置き型（ピアノワンの参考表）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">ポータブル型（イシバシ楽器の美品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">CLP-735 30,000円／CLP-675 30,000円／CLP-645 23,000円／YDP-165 12,000円</td><td className="px-3 py-2">P-225 23,000円／P-125 20,000円／P-145 10,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド</td><td className="px-3 py-2">LX708 66,000円／LX706 34,000円／HP704 30,000円／HP702 28,000円／RP701 10,000円</td><td className="px-3 py-2">FP-90X 70,000円／FP-30X 30,000円／FP-10 20,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カワイ</td><td className="px-3 py-2">CA79 53,000円／CA49 20,000円〜23,000円／CN201 11,000円〜14,000円</td><td className="px-3 py-2">ES120 Filo 24,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カシオ</td><td className="px-3 py-2">GP-1000 68,000円／GP-310 50,000円〜55,000円／GP-500 14,000円</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
            <p className="text-xs text-warm-gray leading-relaxed">出典：<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>、<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=FP-30X&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。状態と搬出の条件で上下します。「—」は掲示を確認していないものです。</p>
          </div>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#yamaha" className="hover:underline">YAMAHA電子ピアノの買取相場</a></li>
            <li><a href="#roland" className="hover:underline">Roland電子ピアノの買取相場</a></li>
            <li><a href="#kawai" className="hover:underline">KAWAI電子ピアノの買取相場</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較</a></li>
            <li><a href="#flow" className="hover:underline">電子ピアノ買取の流れ</a></li>
            <li><a href="#age" className="hover:underline">年式による価格差</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="yamaha">YAMAHA電子ピアノの買取相場</h2>

          <p>YAMAHAは電子ピアノ市場で最大のシェアを持つメーカーです。Clavinova（クラビノーバ）ブランドは中古市場でも圧倒的な人気があり、特にCLPシリーズは安定した買取価格が期待できます。</p>

          <h3>Clavinova CLPシリーズ</h3>

          <p>CLPシリーズはYAMAHA電子ピアノの主力ラインです。木製鍵盤搭載モデルとそうでないモデルで価格差があります。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">モデル</th>
                  <th className="px-4 py-3 text-left font-medium">発売年</th>
                  <th className="px-4 py-3 text-left font-medium">買取相場</th>
                  <th className="px-4 py-3 text-left font-medium">特徴</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">CLP-785</td><td className="px-4 py-3">2021</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">木製鍵盤・旧世代（CLP-700シリーズ）の最上位</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">CLP-775</td><td className="px-4 py-3">2021</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">木製鍵盤・旧世代（CLP-700シリーズ）の人気モデル</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">CLP-745</td><td className="px-4 py-3">2021</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">木製鍵盤・旧世代（CLP-700シリーズ）のスタンダード</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">CLP-735</td><td className="px-4 py-3">2021</td><td className="px-4 py-3 text-gold-dark font-bold">30,000円</td><td className="px-4 py-3 text-warm-gray">樹脂鍵盤・旧世代（CLP-700シリーズ）のエントリー</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">CLP-685</td><td className="px-4 py-3">2017</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">CLP-600シリーズ（旧世代）の最上位</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">CLP-675</td><td className="px-4 py-3">2017</td><td className="px-4 py-3 text-gold-dark font-bold">30,000円</td><td className="px-4 py-3 text-warm-gray">CLP-600シリーズ（旧世代）の人気モデル</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">CLP-635</td><td className="px-4 py-3">2017</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">CLP-600シリーズ（旧世代）のエントリー</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray -mt-4 mb-6">表のモデルはすべて旧世代です。現行のCLPはCLP-800シリーズ（CLP-826/836/845/875/885。826と836は2026年10月発売）で、ヤマハのClavinova製品一覧にCLP-700・CLP-600シリーズの掲載はありません（2026年12月29日確認）。買取相場は<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>（2026年10月更新・2026年12月27日確認）の額です。参考表にはこのほか、CLP-645が23,000円、CLP-585が20,000円、CLP-545が13,000円、CLP-370が8,000円、CLP-340が4,000円と掲載されています。</p>

          <h3>Clavinova CVPシリーズ</h3>

          <p>CVPシリーズは多機能モデルで、伴奏機能やレッスン機能が充実しています。中古市場でも根強い人気があります。</p>

          <ul>
            <li><strong>CVP-809／CVP-805</strong>: 旧世代のCVP-800シリーズ</li>
            <li><strong>CVP-709／CVP-705</strong>: さらに前のCVP-700シリーズ</li>
          </ul>
          <p>CVPシリーズは、<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>とイシバシ楽器の買取価格検索のどちらにも掲示がなく（2026年12月27日確認）、個別の査定になります。型番と製造年を伝えて、複数の店に見積もりを依頼してください。</p>
          <p className="text-xs text-warm-gray">現行のCVPはCVP-905/CVP-909です（ヤマハのClavinova製品一覧（2026年10月31日確認））。</p>

          <h3>YAMAHA Pシリーズ（ポータブル）</h3>

          <p>Pシリーズはポータブルタイプの電子ピアノで、スタンドなしのコンパクトな設計が特徴です。買取価格はやや低めですが、宅配買取に対応しやすいメリットがあります。</p>

          <ul>
            <li><strong>P-225（現行）</strong>: ¥23,000／¥19,500／¥16,000</li>
            <li><strong>P-145（現行）</strong>: ¥10,000／¥8,000／¥6,000</li>
            <li><strong>P-125（旧モデル・2018年〜）</strong>: ¥20,000／¥17,000／¥14,000</li>
            <li><strong>P-125a（旧モデル・2022年〜）</strong>: ¥15,000／¥13,000／¥11,000</li>
            <li><strong>P-45（旧モデル・2015年〜）</strong>: ¥10,000／¥8,000／¥6,000</li>
            <li><strong>P-515（旧モデル）</strong>: 掲示なし（個別査定）</li>
          </ul>
          <p className="text-xs text-warm-gray">金額は<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=P-225&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>の掲示額（美品／良品／並品・2026年12月27日確認）です。ヤマハのPシリーズ製品一覧に載っている現行モデルはP-525/P-225/P-145で、P-515・P-125は掲載がありません（2026年10月31日確認）。</p>

          <CtaBox />

          <UrielVisitBanner />


          <h2 id="roland">Roland電子ピアノの買取相場</h2>

          <p>Rolandは独自のモデリング音源技術で知られ、電子ピアノ市場でYAMAHAと並ぶ人気メーカーです。特にHPシリーズとLXシリーズは中古市場での評価が高く、安定した買取価格がつきます。</p>

          <h3>HPシリーズ</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">モデル</th>
                  <th className="px-4 py-3 text-left font-medium">発売年</th>
                  <th className="px-4 py-3 text-left font-medium">買取相場</th>
                  <th className="px-4 py-3 text-left font-medium">特徴</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">HP704</td><td className="px-4 py-3">2019</td><td className="px-4 py-3 text-gold-dark font-bold">30,000円</td><td className="px-4 py-3 text-warm-gray">PHA-50鍵盤搭載・現行モデル</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">HP702</td><td className="px-4 py-3">2019</td><td className="px-4 py-3 text-gold-dark font-bold">28,000円</td><td className="px-4 py-3 text-warm-gray">スタンダードモデル・現行モデル</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">HP605</td><td className="px-4 py-3">2016</td><td className="px-4 py-3 text-gold-dark font-bold">19,000〜20,000円</td><td className="px-4 py-3 text-warm-gray">旧世代上位（販売完了）</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">HP603</td><td className="px-4 py-3">2016</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">旧世代スタンダード（販売完了）</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-warm-gray -mt-4 mb-6">買取相場は<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>（2026年10月更新・2026年12月27日確認）の額です。古いHPシリーズは、HP506が13,000円、HP505が12,000円、HP305が6,000円と掲載されています。</p>

          <h3>LXシリーズ（最上位ライン）</h3>

          <p>LXシリーズはRolandの電子ピアノ最上位ラインで、ハイブリッド・グランド鍵盤を搭載。アコースティックピアノに最も近い弾き心地を実現しています。中古でも高額です。</p>

          <ul>
            <li><strong>LX708</strong>: 66,000円（旧世代のフラッグシップ・販売完了）</li>
            <li><strong>LX706</strong>: 34,000円（旧世代・販売完了）</li>
            <li><strong>LX705</strong>: 19,000〜30,000円（色で異なる。旧世代・販売完了）</li>
            <li><strong>LX-17（旧モデル）</strong>: 掲示なし（個別査定）</li>
          </ul>
          <p className="text-xs text-warm-gray">金額はピアノワンの参考表（2026年10月更新・2026年12月27日確認）の額です。現行のLXシリーズはLX-9/LX-6/LX-5です。LX708/LX706/LX705/LX-17はローランドの製品ページに「販売完了」と表示されています（2026年10月31日確認）。</p>

          <h3>RPシリーズ / FPシリーズ</h3>

          <ul>
            <li><strong>RP701</strong>: 10,000円（エントリーモデル・現行）</li>
            <li><strong>RP501R</strong>: 6,000円（旧世代エントリー・販売完了）</li>
            <li><strong>RP401R</strong>: 3,000円（旧世代）</li>
            <li><strong>FP-90X（現行）</strong>: ¥70,000／¥60,000／¥50,000</li>
            <li><strong>FP-60X（現行）</strong>: 掲示なし（個別査定）</li>
            <li><strong>FP-60（旧モデル・2017年〜）</strong>: ¥30,000／¥24,000／¥18,000</li>
            <li><strong>FP-30X（現行）</strong>: ¥30,000／¥25,000／¥20,000</li>
            <li><strong>FP-10</strong>: ¥20,000／¥18,000／¥15,000</li>
          </ul>
          <p className="text-xs text-warm-gray">RPシリーズはピアノワンの参考表、FPシリーズは<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=FP-30X&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>の掲示額（美品／良品／並品）です（2026年12月27日確認）。FP-90X/FP-60X/FP-30XとRP701はローランドの現行製品一覧に掲載されています（2026年10月31日確認）。</p>

          <CtaBox />

          <h2 id="kawai">KAWAI電子ピアノの買取相場</h2>

          <p>KAWAIはアコースティックピアノメーカーとしての技術を活かし、特に鍵盤のタッチ感にこだわった電子ピアノを製造しています。木製鍵盤搭載モデルの評価が特に高いメーカーです。</p>

          <h3>CAシリーズ（Concert Artistシリーズ）</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">モデル</th>
                  <th className="px-4 py-3 text-left font-medium">発売年</th>
                  <th className="px-4 py-3 text-left font-medium">買取相場</th>
                  <th className="px-4 py-3 text-left font-medium">特徴</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">CA901</td><td className="px-4 py-3">2023</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">最上位・SK-EX音源・現行モデル</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">CA701</td><td className="px-4 py-3">2023</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">木製鍵盤グランドフィール・現行モデル</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">CA501</td><td className="px-4 py-3">2023</td><td className="px-4 py-3 text-gold-dark font-bold">掲示なし（個別査定）</td><td className="px-4 py-3 text-warm-gray">木製鍵盤エントリー・現行モデル</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">CA99/CA79</td><td className="px-4 py-3">2020</td><td className="px-4 py-3 text-gold-dark font-bold">CA79 53,000円</td><td className="px-4 py-3 text-warm-gray">旧世代上位</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">CA49</td><td className="px-4 py-3">2020</td><td className="px-4 py-3 text-gold-dark font-bold">20,000〜23,000円</td><td className="px-4 py-3 text-warm-gray">旧世代スタンダード</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray -mt-4 mb-6">買取相場は<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>（2026年10月更新・2026年12月27日確認）の額です。古い機種は、CA48が15,000〜17,000円、CA67が10,000円、CA97が7,000円、CA15が2,000円と掲載されています。現行のCAシリーズはCA401/CA501/CA701/CA901で、CA99/CA79/CA49は河合楽器製作所の現行製品一覧に掲載がありません（2026年10月31日確認）。</p>

          <h3>CNシリーズ</h3>

          <ul>
            <li><strong>CN301</strong>: 掲示なし（個別査定）。公式で生産終了と表示</li>
            <li><strong>CN201</strong>: 11,000〜14,000円（色で異なる。公式で生産終了と表示）</li>
            <li><strong>CN39</strong>: 掲示なし（個別査定）。旧世代</li>
            <li><strong>CN29</strong>: 2,000〜4,000円（旧世代エントリー）</li>
          </ul>

          <h3>ESシリーズ（ポータブル）</h3>

          <ul>
            <li><strong>ES120 Filo（現行）</strong>: ¥24,000／¥20,000／¥16,000</li>
            <li><strong>ES920（現行）</strong>: 掲示なし（個別査定）</li>
            <li><strong>ES520・ES110（旧モデル）</strong>: 掲示なし（個別査定）</li>
          </ul>
          <p className="text-xs text-warm-gray">CNシリーズはピアノワンの参考表、ES120 Filoは<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ES120&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>の掲示額（美品／良品／並品）です（2026年12月27日確認）。河合楽器製作所のESシリーズ製品一覧に載っている現行モデルはES920/ES120 Filo/ES60で、ES520・ES110は掲載がありません。CNシリーズはCN301/CN201とも一覧で「生産終了」と表示されています（2026年10月31日確認）。</p>

          <CtaBox />

          <div className="bg-gold/10 border border-warm-border rounded-xl p-5 my-8">
            <p className="font-bold text-sm mb-1">ローランドの電子ピアノを売るなら専用ガイドへ</p>
            <p className="text-sm text-warm-gray mb-2">LX・HP・RP・FPシリーズ別の査定ポイントと、据置型の分解搬出・出張買取の流れを専用ページで詳しく解説しています。</p>
            <Link href="/articles/roland-denshi-piano-kaitori/" className="text-accent font-medium text-sm hover:underline">ローランド電子ピアノの買取ガイドを見る →</Link>
          </div>

          <h2 id="comparison">電子ピアノ買取おすすめ3社比較</h2>

          <p>電子ピアノの買取は、タイプ（据え置き型かポータブル型か）によって最適な売り方が変わります。以下の3社を上手に使い分けてください。</p>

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
                <tr className="bg-white"><td className="px-4 py-3 font-medium">据え置き型</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">出張対応</td><td className="px-4 py-3">出張対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">ポータブル型</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">宅配/店頭も可</td><td className="px-4 py-3">出張対応</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">分解・搬出</td><td className="px-4 py-3">業者次第</td><td className="px-4 py-3">対応</td><td className="px-4 py-3">対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3 text-gold-dark font-bold">価格比較に</td><td className="px-4 py-3 text-gold-dark font-bold">手軽さ重視</td><td className="px-4 py-3 text-gold-dark font-bold">大型モデルに</td></tr>
              </tbody>
            </table>
          </div>

          <p>電子ピアノの買取で最も重要なのは<strong>スピード</strong>です。電子ピアノは年々新モデルが出るため、売ると決めたら早めに行動してください。まずはヒカカク！で複数社の査定を取り、最も条件の良い業者を選ぶのがおすすめです。</p>

          {/* 買取の流れ */}
          <h2 id="flow">電子ピアノ買取の流れ</h2>

          <p>電子ピアノは大型家具に近いサイズのため、買取方法を事前に確認しておいてください。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">型番を確認して査定申し込み</h3><p className="text-sm text-warm-gray">背面や底面のラベルに記載されている型番（例: CLP-745、HP704など）を確認。型番と製造年がわかれば、より正確な仮査定額が出ます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">仮査定額の確認</h3><p className="text-sm text-warm-gray">ヒカカク！で一括査定すれば、複数業者から概算額が届きます。電子ピアノは業者間の差が大きいため、必ず比較してください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">出張買取で搬出</h3><p className="text-sm text-warm-gray">電子ピアノは重量があるため出張買取がおすすめです。ウリエルなら自宅で査定から搬出まで一括対応してくれます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">その場で現金または後日振込。キャンセルも無料のため、金額に納得できなければお断りいただけます。</p></div>
            </div>
          </div>

          <CtaBox />

          <h2 id="age">年式による価格差 ── 電子ピアノは「鮮度」が命</h2>

          <p>電子ピアノの買取価格は、年式によって大きく変動します。これはアコースティックピアノとの最大の違いです。アコースティックピアノは50年前のモデルでも価値がありますが、電子ピアノは技術の進化により旧モデルの価値が急速に下がります。</p>

          <h3>同じシリーズでの世代ごとの価格差</h3>

          <p>ピアノワンの参考表で、ヤマハのクラビノーバ（CLP）の同じ中位・入門クラスを世代順に並べると、新しい機種ほど額が高くなっています。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">機種</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考表の額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CLP-735</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">CLP-645</td><td className="px-3 py-2">23,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CLP-545</td><td className="px-3 py-2">13,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">CLP-340</td><td className="px-3 py-2">4,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CLP-330</td><td className="px-3 py-2">2,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mb-6">出典：<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>（2026年10月更新・2026年12月27日確認）</p>

          <h3>製造からの年数で受付が変わる</h3>

          <ul>
            <li><strong>島村楽器（出張買取）</strong>: 製造から8年以上経過しているものは買取不可</li>
            <li><strong>高く売れるドットコム</strong>: 製造から5年ほどが目安。人気シリーズは年数が経っていても値段が付く場合がある</li>
          </ul>
          <p className="text-xs text-warm-gray mb-6">出典：<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>・<a href="https://www.takakuureru.com/gakki/denshi-piano/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム</a>（2026年12月27日確認）。製造年がわかる買取実績は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。</p>

          <p><strong>使わなくなった電子ピアノは、1日でも早く売却することが最も高く売るコツです。</strong>迷っている間にも価値は下がり続けます。</p>

          <CtaBox />

          <h2 id="faq">電子ピアノ買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            {[
              { q: "電子ピアノの買取相場はいくらですか？", a: "メーカー・モデル・年式によって異なります。ピアノワンの買取価格参考表では、ヤマハ CLP-735が30,000円、ローランド HP704が30,000円、カワイ CA79が53,000円、CA49が20,000〜23,000円です（2026年10月更新・2026年12月27日確認）。" },
              { q: "古い電子ピアノでも売れますか？", a: "店によって年数の条件が違います。島村楽器の出張買取は製造から8年以上経過したものを買取不可とし、高く売れるドットコムは製造から5年ほどを目安としています。ピアノワンの参考表では、ヤマハ CLP-320が3,000円、CLP-340が4,000円と、古い機種にも額が掲載されています。" },
              { q: "電子ピアノの搬出は大変ですか？", a: "多くの電子ピアノは組み立て式のため分解して搬出できます。出張買取ならスタッフが分解・搬出まで対応してくれるので安心です。" },
              { q: "電子ピアノは宅配買取できますか？", a: "ポータブルタイプ（YAMAHA Pシリーズ等）は宅配買取可能です。据え置き型は重量があるため出張買取の方が適しています。" },
              { q: "木製鍵盤と樹脂鍵盤で買取価格は変わりますか？", a: "鍵盤の素材だけでは決まりません。ピアノワンの参考表では、樹脂鍵盤のヤマハ CLP-735と、上位機種だった旧世代のCLP-675が同じ30,000円です。素材より、機種の新しさとグレードを合わせて見てください。" },
            ].map((faq) => (
              <details key={faq.q} className="bg-white rounded-xl border border-warm-border overflow-hidden">
                <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                  <span className="pr-4">{faq.q}</span>
                  <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <h2>まとめ：電子ピアノは早く売るほど高く売れる</h2>

          <p>電子ピアノの買取で最も重要なのは<strong>スピード</strong>です。アコースティックピアノと違い、電子ピアノは年々価値が下がるため、使わなくなったら早めに売却してください。</p>

          <ul>
            <li><strong>価格を比較したい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナ（ポータブルなら宅配も可）</li>
            <li><strong>据え置き型を売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="denshi-piano-kaitori"
          relatedSlugs={["electone-shobun", "yamaha-clavinova-kaitori", "roland-denshi-piano-kaitori", "kawai-piano-kaitori", "piano-kaitori", "keyboard-kaitori", "midi-keyboard-kaitori", "yamaha-kaitori", "kawai-kaitori", "casio-kaitori", "roland-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "denshi-gakki-kaitori", "denshi-piano-jumyou", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-osaka", "denshi-piano-kaitori-fukuoka", "denshi-piano-hakobu", "denshi-piano-kaitori-tokyo", "denshi-piano-kaitori-kanagawa", "denshi-piano-kaitori-chiba", "denshi-piano-kaitori-hiroshima", "denshi-piano-kaitori-kyoto", "denshi-piano-kaitori-saitama", "denshi-piano-kaitori-kumamoto", "denshi-piano-kaitori-okayama", "denshi-piano-kaitori-gunma", "denshi-piano-kaitori-oita", "denshi-piano-kaitori-nara", "denshi-piano-kaitori-shiga", "denshi-piano-kaitori-niigata", "denshi-piano-kaitori-ibaraki", "denshi-piano-kaitori-shizuoka"]}
        />
      </article>
    </>
  );
}
