import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/steinway-kaitori/' },
  title: "【2026年12月 週次相場更新】Steinway & Sons買取相場ガイド｜全モデル査定額・高く売るコツ",
  description: "Steinway & Sons（スタインウェイ）のグランドピアノ、アップライトピアノ買取相場、人気モデル別の査定額目安、高く売る5つのコツ、おすすめ買取業者3社を解説します。",
  openGraph: { images: ["/og-image.png"], title: "【2026年12月 週次相場更新】Steinway & Sons買取相場ガイド｜全モデル査定額・高く売るコツ", description: "Steinway & Sons（スタインウェイ）のグランドピアノ、アップライトピアノ買取相場、人気モデル別の査定額目安、高く売る5つのコツ、おすすめ買取業者3社を解説します。" },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Steinway & Sons\u306e\u53e4\u3044\u30e2\u30c7\u30eb\u3067\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001Steinway & Sons\uff08\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4\uff09\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u9700\u8981\u304c\u3042\u308b\u30d6\u30e9\u30f3\u30c9\u3067\u3059\u3002\u88fd\u9020\u5f8c10\u5e74\u301c\u6570\u5341\u5e74\u7d4c\u904e\u3057\u305f\u30e2\u30c7\u30eb\u3067\u3082\u3001\u72b6\u614b\u6b21\u7b2c\u3067\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u3002\u7279\u306b\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u4fa1\u5024\u304c\u3042\u308b\u30e2\u30c7\u30eb\u306f\u65b0\u54c1\u3088\u308a\u9ad8\u5024\u306b\u306a\u308b\u3053\u3068\u3082\u3042\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"Steinway & Sons\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u3044\u3068\u8cb7\u53d6\u3067\u304d\u307e\u305b\u3093\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u304c\u3001\u7d14\u6b63\u30b1\u30fc\u30b9\u30fb\u53d6\u6271\u8aac\u660e\u66f8\u30fb\u4fdd\u8a3c\u66f8\u306a\u3069\u304c\u63c3\u3063\u3066\u3044\u308b\u3068\u67fb\u5b9a\u3067\u8aac\u660e\u3057\u3084\u3059\u304f\u306a\u308a\u307e\u3059\u3002\u53ef\u80fd\u306a\u9650\u308a\u4ed8\u5c5e\u54c1\u3092\u63c3\u3048\u3066\u304f\u3060\u3055\u3044\u3002\"}}, {\"@type\": \"Question\", \"name\": \"Steinway & Sons\u3092\u9ad8\u304f\u58f2\u308b\u30bf\u30a4\u30df\u30f3\u30b0\u306f\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u65b0\u751f\u6d3b\u524d\uff081\u301c3\u6708\uff09\u3001\u6587\u5316\u796d\u30b7\u30fc\u30ba\u30f3\uff089\u301c10\u6708\uff09\u304c\u4e2d\u53e4\u9700\u8981\u306e\u30d4\u30fc\u30af\u3002\u307e\u305f\u3001\u65b0\u6a5f\u7a2e\u767a\u8868\u524d\u306f\u65e7\u30e2\u30c7\u30eb\u4fa1\u683c\u304c\u4e0b\u304c\u308b\u524d\u306b\u58f2\u5374\u3059\u308b\u306e\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u6545\u969c\u3057\u3066\u3044\u308bSteinway & Sons\u3067\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u72b6\u614b\u306b\u3088\u308a\u307e\u3059\u3002\u52d5\u4f5c\u3059\u308b\u72b6\u614b\u306a\u3089\u8cb7\u53d6\u53ef\u80fd\u3001\u660e\u3089\u304b\u306a\u6545\u969c\u3067\u3082\u4fee\u7406\u5de5\u623f\u3092\u6301\u3064\u8cb7\u53d6\u696d\u8005\u306a\u3089\u90e8\u54c1\u53d6\u308a\u76ee\u7684\u3067\u8cb7\u53d6\u3057\u3066\u304f\u308c\u308b\u3053\u3068\u304c\u3042\u308a\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"Steinway & Sons\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-26\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Steinway & Sons買取相場と高く売るガイド\", \"item\": \"https://gakkikaitori-biyori.com/articles/steinway-kaitori/\"}]}" }} />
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
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">Steinway & Sons買取</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-grand-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-grand-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ピアノ</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">Steinway & Sons買取相場と高く売るガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Steinway & Sons（スタインウェイ）はピアノカテゴリで世界的に高い評価を持つメーカーです。グランドピアノ、アップライトピアノなど、ラインナップが幅広く、中古市場でも安定した需要があります。本記事ではSteinway & Sons（スタインウェイ）の買取相場・モデル別査定額・高く売るコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月26日</p>
        </header>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/steinway-b211-kaitori/" className="text-accent-dark underline">スタインウェイ B-211の買取相場</a></li>
            </ul>
          </div>

        <h2>1. Steinway & Sonsのブランド概要</h2>
        <p>Steinway & Sons（スタインウェイ）は、ピアノカテゴリで長年にわたり愛されてきたメーカーです。グランドピアノ、アップライトピアノを製造し、プロからアマチュアまで幅広い層に支持されています。</p>
        <p>中古市場でのSteinway & Sonsは、入門モデルから最上位プロモデルまで価格帯が広く、ヴィンテージ価値のあるモデルは新品以上の値段がつくことも珍しくありません。</p>

        <h2>2. Steinway & Sonsの人気モデル別買取相場</h2>
        <p><strong>ピアノ買取店の公開額では、グランドのB型が500万〜680万円、O型が230万〜600万円、アップライトのK-132が90万〜220万円です</strong>（2026年12月26日確認）。同じ型でも製造年と店で大きく変わります。</p>
        <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">ピアノワンの参考表</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">未来ピアノガーデンの実績</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">B型（B-211）グランド</td><td className="px-3 py-2">2011年製 ¥6,500,000／1989年製 ¥5,000,000</td><td className="px-3 py-2">B211・2003年製 ¥6,800,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">O型 グランド</td><td className="px-3 py-2">2003年製 ¥3,000,000／1973年製 ¥2,300,000</td><td className="px-3 py-2">O180・2003年製 ¥6,000,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">D型 コンサートグランド</td><td className="px-3 py-2">1969年製 ¥2,500,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">A型 グランド</td><td className="px-3 py-2">—</td><td className="px-3 py-2">A188・1984年製 ¥3,800,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">S型 グランド</td><td className="px-3 py-2">1940年製 ¥1,400,000</td><td className="px-3 py-2">S155・1991年製 ¥4,000,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">M型 グランド</td><td className="px-3 py-2">1935年製 ¥900,000</td><td className="px-3 py-2">M170・1954年製 ¥1,900,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">K-132 アップライト</td><td className="px-3 py-2">2009年製 ¥2,200,000／1987年製 ¥900,000</td><td className="px-3 py-2">K132・2000年製 ¥2,100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">K-52 アップライト</td><td className="px-3 py-2">1996年製 ¥1,000,000</td><td className="px-3 py-2">K52・1984年製 ¥2,200,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">V-125 アップライト</td><td className="px-3 py-2">2002年製 ¥1,800,000</td><td className="px-3 py-2">V125・1992年製 ¥1,400,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Z型 アップライト</td><td className="px-3 py-2">1980年製 ¥900,000／1969年製 ¥400,000</td><td className="px-3 py-2">Z114・1974年製 ¥850,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">F型 アップライト</td><td className="px-3 py-2">1975年製 ¥300,000</td><td className="px-3 py-2">Model.F・1979年製 ¥450,000</td></tr>
              </tbody>
            </table>
          </div>
        <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://piano1.jp/brand/steinway/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「スタインウェイピアノ買取価格参考表」</a>（2026年10月更新）、<a href="https://miraipiano.co.jp/pianokaitori_brand/steinway/" target="_blank" rel="nofollow noopener" className="underline">未来ピアノガーデン「スタインウェイピアノ買取・査定実績」</a>（いずれも2026年12月26日確認）。1台ごとの公開額で、同じ型が同じ額になるという意味ではありません。両店とも、運送・搬出の費用を見込んだうえでの提示額が受け取る額になると案内しています。「—」は公開額を確認できなかったものです。C型の公開額は両店とも見つかりませんでした。</p>

        <h2>3. 製造年による差</h2>
        <p>ピアノワンの参考表で同じ型を比べると、新しい年式ほど高くなっています。</p>
        <ul>
          <li>B型：2011年製 ¥6,500,000、1989年製 ¥5,000,000</li>
          <li>O型：2003年製 ¥3,000,000、1973年製 ¥2,300,000</li>
          <li>K-132：2009年製 ¥2,200,000、1987年製 ¥900,000</li>
        </ul>
        <p>査定を頼むときは、型・製造番号・ペダルの本数を伝えると話が早く進みます。ピアノワンは、状態・年式・搬出状況で金額が大きく変わるとしています。</p>

        <h2>4. Steinway & Sonsを高く売る5つのコツ</h2>
        <ol>
          <li><strong>純正ケース・付属品を揃える</strong>: 取扱説明書・保証書・購入時の領収書まで</li>
          <li><strong>軽い清掃で見た目を整える</strong>: 深いクリーニングは業者に任せる</li>
          <li><strong>複数業者で相見積もり</strong>: 1社の査定額を鵜呑みにしない</li>
          <li><strong>需要期に売る</strong>: 1〜3月（新生活前）、9〜10月（文化祭前）</li>
          <li><strong>ピアノ専門業者を選ぶ</strong>: Steinway & Sonsを正しく評価できる業者を選ぶ</li>
        </ol>

        <h2>5. Steinway & Sons買取のおすすめ業者3社</h2>
        <ul>
          <li><strong>ヒカカク！</strong>: 一括査定。複数業者から見積もり比較で最高値を引き出せる</li>
          <li><strong>ウリエル</strong>: 出張買取が中心。大型楽器も自宅で査定</li>
          <li><strong>ティファナ</strong>: 全国の楽器店ネットワークでの査定・即現金化</li>
        </ul>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">Steinway & Sonsの買取価格を無料で確認</p>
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
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">Steinway & Sonsの古いモデルでも買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">はい、Steinway & Sons（スタインウェイ）は中古市場で需要があるブランドです。製造後10年〜数十年経過したモデルでも、状態次第で買取可能です。特にヴィンテージ価値があるモデルは新品より高値になることもあります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">Steinway & Sonsの付属品がないと買取できませんか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">本体のみでも買取可能ですが、純正ケース・取扱説明書・保証書などが揃っていると査定で説明しやすくなります。可能な限り付属品を揃えてください。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">Steinway & Sonsを高く売るタイミングは？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">新生活前（1〜3月）、文化祭シーズン（9〜10月）が中古需要のピーク。また、新機種発表前は旧モデル価格が下がる前に売却するのがおすすめです。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">故障しているSteinway & Sonsでも買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">状態によります。動作する状態なら買取可能、明らかな故障でも修理工房を持つ買取業者なら部品取り目的で買取してくれることがあります。</p></details>

        <BrandSpotPrices brand="steinway" />

        <RelatedArticles
          currentSlug="steinway-kaitori"
          relatedSlugs={["piano-kaitori", "grand-piano-kaitori", "bosendorfer-kaitori", "yamaha-kaitori", "kawai-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "guitar-kaitori"]}
        />
        </div>
      </article>
    </>
  );
}
