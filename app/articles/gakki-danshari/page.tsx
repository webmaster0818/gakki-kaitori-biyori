import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gakki-danshari/' },
  title: "【2026年最新】楽器の断捨離・整理術｜売る・譲る・捨ての判断基準と実践ステップ",
  description: "楽器の断捨離に悩む方へ。売る・譲る・捨ての判断基準、ミニマリスト視点での楽器整理、買取で得られる金額の目安、断捨離後に後悔しないコツまで完全解説。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】楽器の断捨離・整理術｜売る・譲る・捨ての判断基準と実践ステップ",
    description: "楽器の断捨離に悩む方へ。売る・譲る・捨ての判断基準、ミニマリスト視点での楽器整理、買取で得られる金額の目安、断捨離後に後悔しないコツまで完全解説。",
  },
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">シチュエーション</span></li>
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">まずは無料査定で買取価格をチェック</p>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u65ad\u6368\u96e2\u3057\u305f\u5f8c\u306b\u5f8c\u6094\u3057\u305f\u3089\u3069\u3046\u3057\u3088\u3046\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u8ff7\u3046\u697d\u5668\u306f\u300c\u4fdd\u7559\u300d\u306b\u3057\u3066\u3001\u624b\u653e\u3059\u306e\u306f3\u5e74\u30671\u5ea6\u3082\u5f3e\u3044\u3066\u3044\u306a\u3044\u3082\u306e\u304b\u3089\u306b\u3059\u308b\u3068\u9078\u3073\u3084\u3059\u304f\u306a\u308a\u307e\u3059\u3002\u305d\u308c\u3067\u3082\u4e0d\u5b89\u306a\u3089\u3001\u5199\u771f\u3092\u64ae\u3063\u3066\u6b8b\u3057\u3066\u304a\u304f\u3068\u5fc3\u7406\u7684\u8ca0\u62c5\u304c\u8efd\u6e1b\u3055\u308c\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u58f2\u308c\u306a\u3044\u697d\u5668\u306f\u3069\u3046\u3059\u308c\u3070\u3044\u3044\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u30b8\u30e2\u30c6\u30a3\u30fc\u3067\u300c\u7121\u6599\u3067\u5f15\u304d\u53d6\u308a\u5e0c\u671b\u300d\u3092\u52df\u96c6 \u2192 \u305d\u308c\u3067\u3082\u898b\u3064\u304b\u3089\u306a\u3051\u308c\u3070\u4e0d\u7528\u54c1\u56de\u53ce\u696d\u8005\u304b\u7c97\u5927\u30b4\u30df\u3078\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u697d\u5668\u3092\u5168\u90e8\u51e6\u5206\u3059\u308b\u3079\u304d\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u5168\u90e8\u51e6\u5206\u3059\u308b\u5fc5\u8981\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u300c3\u5e74\u306710\u56de\u4ee5\u4e0a\u6f14\u594f\u300d\u3057\u305f\u697d\u5668\u306f\u6b8b\u3059\u4fa1\u5024\u3042\u308a\u3067\u3059\u3002\u6b8b\u3059\u697d\u5668\u3092\u7d5e\u308b\u3053\u3068\u3067\u3001\u3088\u308a\u5927\u5207\u306b\u6271\u3048\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u697d\u5668\u306e\u65ad\u6368\u96e2\u30fb\u6574\u7406\u8853\uff5c\u58f2\u308b\u30fb\u8b72\u308b\u30fb\u6368\u3066\u306e\u5224\u65ad\u57fa\u6e96\u3068\u5b9f\u8df5\u30b9\u30c6\u30c3\u30d7\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-30\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"楽器の断捨離・整理術｜売る・譲る・捨ての判断基準と実践ステップ\", \"item\": \"https://gakkikaitori-biyori.com/articles/gakki-danshari/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-gakki-danshari.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-gakki-danshari-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">シチュエーション</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">楽器の断捨離・整理術｜売る・譲る・捨ての判断基準と実践ステップ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">「使わないものの捨てるには忍びない」——楽器の断捨離は、思い入れと現実のせめぎ合いです。本記事では、楽器の断捨離における判断基準、実践的なステップ、そして手放した後に後悔しないコツを解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月30日</p>
        </header>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#why" className="hover:underline">なぜ楽器の断捨離は難しいのか</a></li>
            <li><a href="#kijun" className="hover:underline">売る・譲る・捨ての3つの判断基準</a></li>
            <li><a href="#steps" className="hover:underline">実践：楽器断捨離の5ステップ</a></li>
            <li><a href="#benefits" className="hover:underline">断捨離で得られる3つのメリット</a></li>
            <li><a href="#partner" className="hover:underline">おすすめ買取サービス</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
        <h2 id="why">なぜ楽器の断捨離は難しいのか</h2>
        <ul><li><strong>思い入れ</strong>: 過去の趣味や青春の象徴で、感情的な価値が高い</li><li><strong>金銭的価値</strong>: 数万円〜数百万円の楽器を「ゴミ」として捨てるのは抵抗がある</li><li><strong>「いつか再開する」幻想</strong>: 演奏再開の可能性をゼロにしたくない</li><li><strong>運搬の手間</strong>: 大型楽器は処分の物理的負担が大きい</li></ul>
        <p>これらの心理的・物理的なハードルを下げるためには、<strong>「処分」ではなく「次の持ち主への引き継ぎ」</strong>として捉え直すことが有効です。</p>

        <h2 id="kijun">売る・譲る・捨ての3つの判断基準</h2>
        <h3>基準1: 過去3年で何回演奏したか</h3>
        <p>3年で0回 → 手放す候補。3年で1〜5回 → 保留。10回以上 → 残す。</p>
        <h3>基準2: 中古市場で値段がつくか</h3>
        <p>ヤマハ、フェンダー、ギブソンなど大手ブランドは値段がつきやすい。無名ブランド・破損品は譲渡・処分が現実的。</p>
        <h3>基準3: 置いている間に売れなくならないか</h3>
        <p>電子ピアノは、ブックオフが製造から5年以上、島村楽器が8年以上のものを買い取っていません。売れずに粗大ごみに出すと、<strong>名古屋市で2,000円、岐阜市で1,680円（戸別収集）、大阪市で1,000円</strong>の手数料がかかります。置き場所に困っている大型の楽器ほど、先に製造年を確かめてください。</p>
        <p className="text-xs text-warm-gray">出典：<a href="https://www.bookoff.co.jp/sell/electronic/music/" target="_blank" rel="nofollow noopener" className="underline">ブックオフ</a>・<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>・<a href="https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1012185.html" target="_blank" rel="nofollow noopener" className="underline">名古屋市</a>・<a href="https://www1.g-reiki.net/gifu/reiki_honbun/i700RG00000428.html" target="_blank" rel="nofollow noopener" className="underline">岐阜市</a>・<a href="https://www.city.osaka.lg.jp/kankyo/page/0000384507.html" target="_blank" rel="nofollow noopener" className="underline">大阪市</a>（2026年12月30日確認）。名古屋市は脚付きの電子ピアノの金額です。ほかの市は<Link href="/articles/denshi-piano-sodaigomi/" className="text-accent underline">電子ピアノの粗大ごみ</Link>で比べています。</p>

        <h2 id="steps">実践：楽器断捨離の5ステップ</h2>
        <ol><li><strong>所有楽器のリスト化</strong>: 全楽器の写真とメーカー・型番をスプレッドシートにまとめる</li><li><strong>判断基準を適用</strong>: 上記の3基準で「売る・譲る・残す」を仕分け</li><li><strong>一括査定で売却額を把握</strong>: ヒカカク！等で売却候補の概算額を取得</li><li><strong>実行（売却・譲渡・処分）</strong>: 1ヶ月以内に完了させる</li><li><strong>残した楽器の整理</strong>: 残した楽器をすぐ弾ける状態に整え、保管環境も整備</li></ol>

        <h2 id="benefits">断捨離で得られる3つのメリット</h2>
        <ol><li><strong>金銭的メリット</strong>: 機種と状態によっては現金になる（ギターは島村楽器などが型番ごとの買取価格を公開）</li><li><strong>スペースのメリット</strong>: 部屋が広くなり、生活の質が向上</li><li><strong>精神的メリット</strong>: 「使ってない」罪悪感から解放され、残した楽器に集中できる</li></ol>

        <h2 id="partner">おすすめ買取サービス</h2>
        <ul><li><strong>ヒカカク！（一括査定）</strong>: 複数業者を比較したい人に</li><li><strong>ウリエル（出張買取）</strong>: 大型・重量物の楽器がある人に</li><li><strong>ティファナ（店頭買取）</strong>: 即金化したい人に</li></ul>

        <h2 id="faq">よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">断捨離した後に後悔したらどうしよう？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">迷う楽器は「保留」にして、手放すのは3年で1度も弾いていないものからにすると選びやすくなります。それでも不安なら、写真を撮って残しておくと心理的負担が軽減されます。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">売れない楽器はどうすればいい？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">ジモティーで「無料で引き取り希望」を募集 → それでも見つからなければ不用品回収業者か粗大ゴミへ。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">楽器を全部処分するべきですか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">全部処分する必要はありません。「3年で10回以上演奏」した楽器は残す価値ありです。残す楽器を絞ることで、より大切に扱えます。</p></details>

          <CtaBox />

          <RelatedArticles
            currentSlug="gakki-danshari"
            relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "gakki-shobun-houhou", "hikkoshi-gakki-shobun", "souko-seiri-gakki", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu"]}
          />
        </div>
      </article>
    </>
  );
}
