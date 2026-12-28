import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/boss-kaitori/' },
  title: "【2026年12月 週次相場更新】BOSS買取相場ガイド｜全モデル査定額・高く売るコツ",
  description: "BOSS（ボス）の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。GT-1000CORE（2020年〜）は島村で21,000〜37,000円、DD-8（2019年〜）は島村で6,000〜10,000円。査定のポイントとおすすめ業者3社も紹介します。",
  openGraph: { images: ["/og-image.png"], title: "【2026年12月 週次相場更新】BOSS買取相場ガイド｜全モデル査定額・高く売るコツ", description: "BOSS（ボス）の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。GT-1000CORE（2020年〜）は島村で21,000〜37,000円、DD-8（2019年〜）は島村で6,000〜10,000円。査定のポイントとおすすめ業者3社も紹介します。" },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"BOSS\u306e\u53e4\u3044\u30e2\u30c7\u30eb\u3067\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001BOSS\uff08\u30dc\u30b9\uff09\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u9700\u8981\u304c\u3042\u308b\u30d6\u30e9\u30f3\u30c9\u3067\u3059\u3002\u88fd\u9020\u5f8c10\u5e74\u301c\u6570\u5341\u5e74\u7d4c\u904e\u3057\u305f\u30e2\u30c7\u30eb\u3067\u3082\u3001\u72b6\u614b\u6b21\u7b2c\u3067\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u3002\u7279\u306b\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u4fa1\u5024\u304c\u3042\u308b\u30e2\u30c7\u30eb\u306f\u65b0\u54c1\u3088\u308a\u9ad8\u5024\u306b\u306a\u308b\u3053\u3068\u3082\u3042\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"BOSS\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u3044\u3068\u8cb7\u53d6\u3067\u304d\u307e\u305b\u3093\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u304c\u3001\u7d14\u6b63\u30b1\u30fc\u30b9\u30fb\u53d6\u6271\u8aac\u660e\u66f8\u30fb\u4fdd\u8a3c\u66f8\u306a\u3069\u304c\u3042\u308c\u3070\u4e00\u7dd2\u306b\u51fa\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u4ed8\u5c5e\u54c1\u306e\u6271\u3044\u306f\u5e97\u306b\u3088\u3063\u3066\u9055\u3046\u306e\u3067\u3001\u7533\u3057\u8fbc\u3080\u3068\u304d\u306b\u6b20\u54c1\u3092\u4f1d\u3048\u308b\u3068\u3001\u5f8c\u306e\u6e1b\u984d\u3092\u907f\u3051\u3084\u3059\u304f\u306a\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"BOSS\u3092\u9ad8\u304f\u58f2\u308b\u30bf\u30a4\u30df\u30f3\u30b0\u306f\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u65b0\u751f\u6d3b\u524d\uff081\u301c3\u6708\uff09\u3001\u6587\u5316\u796d\u30b7\u30fc\u30ba\u30f3\uff089\u301c10\u6708\uff09\u304c\u4e2d\u53e4\u9700\u8981\u306e\u30d4\u30fc\u30af\u3002\u307e\u305f\u3001\u65b0\u6a5f\u7a2e\u767a\u8868\u524d\u306f\u65e7\u30e2\u30c7\u30eb\u4fa1\u683c\u304c\u4e0b\u304c\u308b\u524d\u306b\u58f2\u5374\u3059\u308b\u306e\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u6545\u969c\u3057\u3066\u3044\u308bBOSS\u3067\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u72b6\u614b\u306b\u3088\u308a\u307e\u3059\u3002\u52d5\u4f5c\u3059\u308b\u72b6\u614b\u306a\u3089\u8cb7\u53d6\u53ef\u80fd\u3001\u660e\u3089\u304b\u306a\u6545\u969c\u3067\u3082\u4fee\u7406\u5de5\u623f\u3092\u6301\u3064\u8cb7\u53d6\u696d\u8005\u306a\u3089\u90e8\u54c1\u53d6\u308a\u76ee\u7684\u3067\u8cb7\u53d6\u3057\u3066\u304f\u308c\u308b\u3053\u3068\u304c\u3042\u308a\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"BOSS\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"BOSS買取相場と高く売るガイド\", \"item\": \"https://gakkikaitori-biyori.com/articles/boss-kaitori/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
        <ol className="flex flex-wrap items-center text-xs text-warm-gray">
          <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">BOSS買取</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-effector.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-effector-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">エフェクター</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">BOSS買取相場と高く売るガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">BOSS（ボス）はエフェクターカテゴリで世界的に高い評価を持つメーカーです。コンパクトエフェクター、マルチエフェクターなど、ラインナップが幅広く、中古市場でも安定した需要があります。本記事ではBOSS（ボス）の買取相場・モデル別査定額・高く売るコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">BOSS（ボス）の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。コンパクトエフェクターは数千円〜、マルチや年代物は高めです。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">GT-1000CORE（2020年〜）</td><td className="px-3 py-2">¥37,000／¥30,000／¥21,000</td><td className="px-3 py-2">¥40,000／¥34,000／¥28,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GT-1000（2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥60,000／¥52,000／¥43,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RC-600（2022年〜）</td><td className="px-3 py-2">¥36,000／¥31,000／¥25,000</td><td className="px-3 py-2">¥33,000／¥28,000／¥24,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">DD-8（2019年〜）</td><td className="px-3 py-2">¥10,000／¥8,000／¥6,000</td><td className="px-3 py-2">¥9,000／¥8,100／¥7,200</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RV-6（2015年〜）</td><td className="px-3 py-2">¥9,000／¥7,000／¥5,000</td><td className="px-3 py-2">¥10,500／¥9,000／¥7,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">OD-3（1997年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥6,000／¥5,200／¥4,300</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">DM-2（前期型・MN3005）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥30,000／¥26,000／¥22,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">KATANA-100/212</td><td className="px-3 py-2">¥15,000／¥11,000／¥6,000</td><td className="px-3 py-2">¥20,000／¥17,000／¥15,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=BOSS&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=BOSS&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/boss-bd2-kaitori/" className="text-accent-dark underline">BOSS BD-2 Blues Driverの買取相場</a></li>
              <li><a href="/articles/boss-ds1-kaitori/" className="text-accent-dark underline">BOSS DS-1の買取相場</a></li>
            </ul>
          </div>

        <h2>1. BOSSのブランド概要</h2>
        <p>BOSS（ボス）は、エフェクターカテゴリで長年にわたり愛されてきたメーカーです。コンパクトエフェクター、マルチエフェクターを製造し、プロからアマチュアまで幅広い層に支持されています。</p>
        <p>中古市場でのBOSSは、入門モデルから最上位プロモデルまで価格帯が広く、ヴィンテージ価値のあるモデルは新品以上の値段がつくことも珍しくありません。</p>

        <h2>2. BOSSの人気モデル別買取相場</h2>
        <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">DD-500（2015年〜）</td><td className="px-3 py-2">¥20,000／¥17,000／¥11,000</td><td className="px-3 py-2">¥17,000／¥14,500／¥12,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">DM-2W（2015年〜）</td><td className="px-3 py-2">¥12,000／¥9,000／¥6,000</td><td className="px-3 py-2">¥11,000／¥9,500／¥8,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">DS-1（日本製・1979〜1981年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥15,000／¥12,800／¥10,500</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">SY-1000</td><td className="px-3 py-2">¥51,000／¥43,000／¥35,000</td><td className="px-3 py-2">¥54,000／¥46,000／¥38,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RC-505</td><td className="px-3 py-2">¥18,000／¥14,000／¥11,000</td><td className="px-3 py-2">¥25,000／¥21,000／¥18,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">CE-1（1976〜1984年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥60,000／¥51,000／¥42,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">KATANA-Artist</td><td className="px-3 py-2">¥17,000／¥13,000／¥7,000</td><td className="px-3 py-2">¥24,000／¥21,000／¥17,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=BOSS&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=BOSS&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

        <h2>3. 状態別の査定額目安</h2>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>状態</th><th>査定額比率</th></tr></thead>
            <tbody>
              <tr><td>新品同様</td><td>100%</td></tr>
              <tr><td>非常に良い</td><td>80〜90%</td></tr>
              <tr><td>良い</td><td>60〜75%</td></tr>
              <tr><td>並</td><td>40〜55%</td></tr>
              <tr><td>難あり</td><td>10〜30%</td></tr>
            </tbody>
          </table>
        </div>

        <h2>4. BOSSを高く売る5つのコツ</h2>
        <ol>
          <li><strong>純正ケース・付属品を揃える</strong>: 取扱説明書・保証書・購入時の領収書まで</li>
          <li><strong>軽い清掃で見た目を整える</strong>: 深いクリーニングは業者に任せる</li>
          <li><strong>複数業者で相見積もり</strong>: 1社の査定額を鵜呑みにしない</li>
          <li><strong>需要期に売る</strong>: 1〜3月（新生活前）、9〜10月（文化祭前）</li>
          <li><strong>エフェクター専門業者を選ぶ</strong>: BOSSを正しく評価できる業者を選ぶ</li>
        </ol>

        <h2>5. BOSS買取のおすすめ業者3社</h2>
        <ul>
          <li><strong>ヒカカク！</strong>: 一括査定。複数業者から見積もり比較で最高値を引き出せる</li>
          <li><strong>ウリエル</strong>: 出張買取が中心。大型楽器も自宅で査定</li>
          <li><strong>ティファナ</strong>: 全国の楽器店ネットワークでの査定・即現金化</li>
        </ul>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">BOSSの買取価格を無料で確認</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

        <h2>6. よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">BOSSの古いモデルでも買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">はい、BOSS（ボス）は中古市場で需要があるブランドです。製造後10年〜数十年経過したモデルでも、状態次第で買取可能です。特にヴィンテージ価値があるモデルは新品より高値になることもあります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">BOSSの付属品がないと買取できませんか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">本体のみでも買取可能ですが、純正ケース・取扱説明書・保証書などがあれば一緒に出してください。付属品の扱いは店によって違うので、申し込むときに欠品を伝えると、後の減額を避けやすくなります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">BOSSを高く売るタイミングは？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">新生活前（1〜3月）、文化祭シーズン（9〜10月）が中古需要のピーク。また、新機種発表前は旧モデル価格が下がる前に売却するのがおすすめです。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">故障しているBOSSでも買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">状態によります。動作する状態なら買取可能、明らかな故障でも修理工房を持つ買取業者なら部品取り目的で買取してくれることがあります。</p></details>

        <BrandSpotPrices brand="boss" />

        <RelatedArticles
          currentSlug="boss-kaitori"
          relatedSlugs={["effector-kaitori", "guitar-kaitori", "marshall-kaitori", "vox-kaitori", "fender-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori"]}
        />
        </div>
      </article>
    </>
  );
}
