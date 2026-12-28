import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/trombone-kaitori/' },
  title: "【2026年最新】トロンボーン買取相場ガイド｜メーカー別査定額・高く売るコツ・おすすめ業者3選",
  description: "トロンボーンの買取価格は、バック42Bが12.0万〜20.2万円、ヤマハYSL-882Oが8.9万〜20.0万円、コーン88HRが9.4万〜19.0万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。メーカー別17型番の比較表と高く売るコツ、おすすめ3社を解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】トロンボーン買取相場ガイド｜メーカー別査定額・高く売るコツ・おすすめ業者3選",
    description: "トロンボーンの買取価格は、バック42Bが12.0万〜20.2万円、ヤマハYSL-882Oが8.9万〜20.0万円、コーン88HRが9.4万〜19.0万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。メーカー別17型番の比較表と高く売るコツ、おすすめ3社を解説します。",
  },
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">トロンボーン買取</span></li>
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">トロンボーンの買取価格を無料で確認</p>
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

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u306f\u53e4\u304f\u3066\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u3082\u9700\u8981\u304c\u3042\u308b\u305f\u3081\u3001\u30e1\u30fc\u30ab\u30fc\u30fb\u72b6\u614b\u30fb\u5e74\u5f0f\u306b\u3088\u3063\u3066\u306f10\u5e74\u4ee5\u4e0a\u524d\u306e\u30e2\u30c7\u30eb\u3067\u3082\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u3002\u7279\u306b\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u3068\u3057\u3066\u8a55\u4fa1\u3055\u308c\u308b\u500b\u4f53\u306f\u3001\u65b0\u54c1\u3088\u308a\u3082\u9ad8\u5024\u306b\u306a\u308b\u30b1\u30fc\u30b9\u304c\u3042\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u3092\u9ad8\u304f\u58f2\u308b\u30bf\u30a4\u30df\u30f3\u30b0\u306f\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u65b0\u751f\u6d3b\u524d\uff081\u301c3\u6708\uff09\u3001\u6587\u5316\u796d\u30b7\u30fc\u30ba\u30f3\uff089\u301c10\u6708\uff09\u306f\u4e2d\u53e4\u9700\u8981\u304c\u9ad8\u307e\u308b\u6642\u671f\u3067\u3059\u3002\u307e\u305f\u3001\u30e1\u30fc\u30ab\u30fc\u304c\u65b0\u6a5f\u7a2e\u3092\u767a\u8868\u3059\u308b\u76f4\u524d\u306f\u65e7\u30e2\u30c7\u30eb\u306e\u76f8\u5834\u304c\u843d\u3061\u7740\u304f\u305f\u3081\u3001\u65e9\u3081\u306e\u58f2\u5374\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u3044\u5834\u5408\u3001\u8cb7\u53d6\u3067\u304d\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u8cb7\u53d6\u306f\u53ef\u80fd\u3067\u3059\u304c\u3001\u30b1\u30fc\u30b9\u30fb\u4fdd\u8a3c\u66f8\u30fb\u53d6\u6271\u8aac\u660e\u66f8\u30fb\u8cfc\u5165\u6642\u306e\u9818\u53ce\u66f8\u306a\u3069\u304c\u3042\u308c\u3070\u4e00\u7dd2\u306b\u51fa\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u4ed8\u5c5e\u54c1\u306e\u6271\u3044\u306f\u5e97\u306b\u3088\u3063\u3066\u9055\u3046\u306e\u3067\u3001\u7533\u3057\u8fbc\u3080\u3068\u304d\u306b\u6b20\u54c1\u3092\u4f1d\u3048\u308b\u3068\u3001\u5f8c\u306e\u6e1b\u984d\u3092\u907f\u3051\u3084\u3059\u304f\u306a\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u304c\u58ca\u308c\u3066\u3044\u3066\u3082\u8cb7\u53d6\u3067\u304d\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u7834\u640d\u306e\u7a0b\u5ea6\u306b\u3088\u308a\u307e\u3059\u3002\u52d5\u4f5c\u3059\u308b\u72b6\u614b\u3067\u3042\u308c\u3070\u8cb7\u53d6\u53ef\u80fd\u3001\u660e\u3089\u304b\u306a\u6545\u969c\u304c\u3042\u3063\u3066\u3082\u90e8\u54c1\u53d6\u308a\u76ee\u7684\u3067\u8cb7\u53d6\u3067\u304d\u308b\u696d\u8005\u3082\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u3067\u3054\u78ba\u8a8d\u304f\u3060\u3055\u3044\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30102026\u5e74\u6700\u65b0\u3011\u30c8\u30ed\u30f3\u30dc\u30fc\u30f3\u8cb7\u53d6\u76f8\u5834\u30ac\u30a4\u30c9\uff5c\u30e1\u30fc\u30ab\u30fc\u5225\u67fb\u5b9a\u984d\u30fb\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30fb\u304a\u3059\u3059\u3081\u696d\u80053\u9078\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-27\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"トロンボーンの買取相場と高く売るガイド\", \"item\": \"https://gakkikaitori-biyori.com/articles/trombone-kaitori/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-trombone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-trombone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">管楽器</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">トロンボーンの買取相場と高く売るガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">トロンボーン（Trombone）はテナー・テナーバス・バスの3種が主流。ジャズ・吹奏楽・オーケストラで需要。本記事では、メーカー別の買取相場、状態別の査定額、高く売る5つのコツ、おすすめ買取業者3社を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#summary" className="hover:underline">1. トロンボーンの特徴と市場概況</a></li>
            <li><a href="#brand-souba" className="hover:underline">2. メーカー別の買取相場</a></li>
            <li><a href="#state-price" className="hover:underline">3. 状態別の査定額目安</a></li>
            <li><a href="#how-to-sell" className="hover:underline">4. 高く売る5つのコツ</a></li>
            
            <li><a href="#partner" className="hover:underline">5. おすすめ買取業者3社</a></li>
            <li><a href="#faq" className="hover:underline">6. よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
        <h2 id="summary">1. トロンボーンの特徴と市場概況</h2>
        <p>トロンボーンはテナー・テナーバス・バスの3種が主流。ジャズ・吹奏楽・オーケストラで需要。管楽器カテゴリの中でも特に中古市場での需要が安定している楽器の一つです。</p>
        <p>店の掲示額（2026年12月27日確認）で見ると、ヤマハの入門モデル YSL-354 が25,000円〜37,000円、中級の YSL-620・YSL-640 が38,000円〜80,000円、バック 42B やヤマハ YSL-882 などの上位モデルが9万円前後〜21万円です。</p>
        <p>買取額を最大化するには、<strong>メーカー・モデル・状態・付属品</strong>の4要素が鍵となります。本記事では、それぞれの観点からトロンボーンの買取相場を整理します。</p>

        <h2 id="brand-souba">2. メーカー別の買取相場</h2>
        <p><strong>トロンボーンの買取価格は、バック 42B（GL）が12.0万〜20.2万円、ヤマハ YSL-882O が8.9万〜20.0万円、コーン 88HR が9.4万〜19.0万円</strong>です（島村楽器・イシバシ楽器の掲示。状態の悪い側から良い側まで）。同じ「トロンボーン」でも、テナーバスやバスの上位モデルと学校用のテナーでは5倍以上の開きがあります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バック</td><td className="px-3 py-2">42B（GL）</td><td className="px-3 py-2">¥202,000／¥165,000／¥128,000</td><td className="px-3 py-2">¥179,000／¥150,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バック</td><td className="px-3 py-2">42BO（GL）</td><td className="px-3 py-2">¥202,000／¥165,000／¥128,000</td><td className="px-3 py-2">¥179,000／¥150,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バック</td><td className="px-3 py-2">36B（GL）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥103,200／¥74,300／¥55,700</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">バック</td><td className="px-3 py-2">50A3（バス）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥380,000／¥315,000／¥254,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-882O</td><td className="px-3 py-2">¥140,000／¥115,000／¥89,000（2017年〜）</td><td className="px-3 py-2">¥200,000／¥165,000／¥133,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-882</td><td className="px-3 py-2">¥140,000／¥115,000／¥89,000（2017年〜）</td><td className="px-3 py-2">¥200,000／¥165,000／¥133,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-823G</td><td className="px-3 py-2">¥182,000／¥149,000／¥116,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-640</td><td className="px-3 py-2">¥60,000／¥49,000／¥38,000</td><td className="px-3 py-2">¥75,000／¥63,000／¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-620</td><td className="px-3 py-2">¥60,000／¥49,000／¥38,000</td><td className="px-3 py-2">¥80,000／¥68,000／¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-456G</td><td className="px-3 py-2">¥65,000／¥53,000／¥41,000</td><td className="px-3 py-2">¥60,000／¥50,000／¥40,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YSL-354</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥37,000／¥31,000／¥25,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">88HR</td><td className="px-3 py-2">¥190,000／¥155,000／¥121,000</td><td className="px-3 py-2">¥140,000／¥116,000／¥94,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">88HO</td><td className="px-3 py-2">¥88,000／¥72,000／¥56,000</td><td className="px-3 py-2">¥58,000／¥49,000／¥37,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">112HR（バス）</td><td className="px-3 py-2">¥188,000／¥154,000／¥119,000</td><td className="px-3 py-2">¥132,500／¥95,400／¥71,500</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ゲッツェン</td><td className="px-3 py-2">1047FR</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥102,500／¥73,800／¥55,300</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">シャイアーズ</td><td className="px-3 py-2">Q36GA（バス）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥257,000／¥213,000／¥165,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">XO</td><td className="px-3 py-2">1632GL-LT</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥65,000／¥46,800／¥35,100</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：島村楽器の買取価格検索（<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YSL&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">ヤマハ YSL</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=42B&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">バック 42B</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=8&amp;inst=&amp;brand=860&amp;model=&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">コーン</a>）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=TROMBONE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <h3>コーン（C.G.Conn）のトロンボーン</h3>
          <p>コーンは 88H の系統が中心で、末尾の記号で金額が変わります。島村楽器の Aランクは 88HO が88,000円、88HR が190,000円、88HRCL が271,000円です。62H や 112H の買取実績、古い 88H の落札額は<a href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）の買取価格</a>にまとめました。</p>
          <h3>バックのトロンボーン</h3>
          <p>バックは同じ 42B でも、ベルの素材や仕上げで掲示額が分かれます。詳しくは<a href="/articles/bach-42-trombone-kaitori/" className="text-accent-dark underline">バック 42 の買取相場</a>を見てください。</p>

        <h2 id="state-price">3. 状態別の査定額目安</h2>
        <p>同じモデルでも、状態によって査定額は大きく変わります。トロンボーンの状態別査定の目安は以下の通りです。</p>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>状態</th><th>査定額比率</th><th>説明</th></tr></thead>
            <tbody>
              <tr><td>新品同様（未使用）</td><td>100%</td><td>箱・付属品・保証書すべて揃い、傷・汚れなし</td></tr>
              <tr><td>非常に良い（中古A）</td><td>80〜90%</td><td>軽微な使用感のみ、動作に問題なし</td></tr>
              <tr><td>良い（中古B）</td><td>60〜75%</td><td>目に見える使用感あり、動作良好</td></tr>
              <tr><td>並（中古C）</td><td>40〜55%</td><td>傷・汚れあり、軽い不具合の可能性</td></tr>
              <tr><td>難あり（ジャンク）</td><td>10〜30%</td><td>故障・破損あり、修理が必要</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-to-sell">4. 高く売る5つのコツ</h2>
        <ol>
          <li><strong>付属品を揃える</strong>: ケース、取扱説明書、保証書、購入時の領収書を揃えて出す</li>
          <li><strong>クリーニングする</strong>: 軽い拭き取り清掃で見た目を整える。深いクリーニングは業者に任せる</li>
          <li><strong>複数業者で相見積もり</strong>: 1社の査定額を鵜呑みにせず、ヒカカク！等で複数業者を比較</li>
          <li><strong>繁忙期を狙う</strong>: 1〜3月（新生活前）、9〜10月（文化祭シーズン）は需要が高まる</li>
          <li><strong>専門業者を選ぶ</strong>: 管楽器に強い買取業者なら、適正価格で査定してくれる</li>
        </ol>

        <h2 id="partner">5. おすすめ買取業者3社</h2>
        <p>トロンボーンの買取で実績のある3社を紹介します。それぞれ強みが異なるため、自分の状況に合わせて選ぶのがおすすめです。</p>
        <ul>
          <li><strong>ヒカカク！</strong>: 一括査定サービス。1度の入力で複数業者から見積もりが届き、最高値を選べる</li>
          <li><strong>ウリエル</strong>: 出張買取が中心。大型・重量楽器（ピアノ・ハープ等）も自宅で査定を受けられる</li>
          <li><strong>ティファナ</strong>: 全国の楽器店ネットワーク。持ち込みで即現金化が可能</li>
        </ul>
        <p>まずは無料査定で、おおよそのトロンボーンの買取価格を確認してください。</p>

        <CtaBox />

        <h2 id="faq">6. よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">トロンボーンは古くても買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">はい、トロンボーンは中古市場でも需要があるため、メーカー・状態・年式によっては10年以上前のモデルでも買取可能です。特にヴィンテージとして評価される個体は、新品よりも高値になるケースがあります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">トロンボーンを高く売るタイミングは？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">新生活前（1〜3月）、文化祭シーズン（9〜10月）は中古需要が高まる時期です。また、メーカーが新機種を発表する直前は旧モデルの相場が落ち着くため、早めの売却がおすすめです。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">トロンボーンの付属品がない場合、買取できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">本体のみでも買取は可能ですが、ケース・保証書・取扱説明書・購入時の領収書などがあれば一緒に出してください。付属品の扱いは店によって違うので、申し込むときに欠品を伝えると、後の減額を避けやすくなります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">トロンボーンが壊れていても買取できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">破損の程度によります。動作する状態であれば買取可能、明らかな故障があっても部品取り目的で買取できる業者もあります。まずは無料査定でご確認ください。</p></details>

        <RelatedArticles
          currentSlug="trombone-kaitori"
          relatedSlugs={["kangakki-kaitori", "trumpet-kaitori", "saxophone-kaitori", "bach-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "guitar-kaitori", "drum-kaitori"]}
        />
        </div>
      </article>
    </>
  );
}
