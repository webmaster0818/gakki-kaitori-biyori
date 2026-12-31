import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/renshu-shinai-gakki/' },
  title: "【2026年最新】練習しない楽器はいつ売る？タイミング・判断基準と高値で売るコツ",
  description: "「いつか弾く」と思って手放せない楽器、本当に売り時はいつ？判断基準、売却のベストタイミング、価値が下がる前に売る理由、相場の動きまで詳しく解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】練習しない楽器はいつ売る？タイミング・判断基準と高値で売るコツ",
    description: "「いつか弾く」と思って手放せない楽器、本当に売り時はいつ？判断基準、売却のベストタイミング、価値が下がる前に売る理由、相場の動きまで詳しく解説します。",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u300c\u3044\u3064\u304b\u5f3e\u304f\u300d\u3068\u601d\u3063\u3066\u3044\u308b\u306e\u3067\u3059\u304c\u2026\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u300c2\u5e74\u4ee5\u5185\u306b\u5f3e\u304f\u5177\u4f53\u7684\u306a\u4e88\u5b9a\u300d\u304c\u3042\u308b\u304b\u3092\u76ee\u5b89\u306b\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u4e88\u5b9a\u304c\u306a\u3051\u308c\u3070\u3001\u5148\u306b\u67fb\u5b9a\u984d\u3060\u3051\u78ba\u304b\u3081\u3066\u3001\u6b8b\u3059\u304b\u58f2\u308b\u304b\u3092\u6c7a\u3081\u308b\u65b9\u6cd5\u304c\u3042\u308a\u307e\u3059\u3002\u96fb\u5b50\u30d4\u30a2\u30ce\u306f\u88fd\u9020\u304b\u30898\u5e74\u3067\u8cb7\u3044\u53d6\u3089\u306a\u304f\u306a\u308b\u5e97\u304c\u3042\u308b\u305f\u3081\u3001\u65e9\u3081\u306e\u78ba\u8a8d\u3092\u304a\u3059\u3059\u3081\u3057\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u58f2\u3063\u305f\u5f8c\u306b\u5f8c\u6094\u3057\u305f\u3089\u3069\u3046\u3059\u308c\u3070\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u697d\u5668\u306f\u540c\u3058\u30e2\u30c7\u30eb\u306a\u3089\u4e2d\u53e4\u5e02\u5834\u3067\u518d\u8cfc\u5165\u53ef\u80fd\u3067\u3059\u3002\u300c\u5fc5\u305a\u624b\u5143\u306b\u6b8b\u3057\u305f\u3044\u300d\u3068\u601d\u3046\u697d\u5668\u306f\u58f2\u3089\u305a\u3001\u305d\u308c\u4ee5\u5916\u3092\u58f2\u5374\u3059\u308b\u3053\u3068\u3092\u304a\u3059\u3059\u3081\u3057\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u58ca\u308c\u3066\u3044\u308b\u697d\u5668\u3067\u3082\u8cb7\u53d6\u3067\u304d\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u30e1\u30fc\u30ab\u30fc\u6b21\u7b2c\u3067\u3059\u304c\u3001\u90e8\u54c1\u53d6\u308a\u76ee\u7684\u3067\u8cb7\u53d6\u3057\u3066\u304f\u308c\u308b\u696d\u8005\u304c\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u3067\u3054\u78ba\u8a8d\u304f\u3060\u3055\u3044\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u7df4\u7fd2\u3057\u306a\u3044\u697d\u5668\u306f\u3044\u3064\u58f2\u308b\uff1f\u30bf\u30a4\u30df\u30f3\u30b0\u30fb\u5224\u65ad\u57fa\u6e96\u3068\u9ad8\u5024\u3067\u58f2\u308b\u30b3\u30c4\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2027-01-01\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"練習しない楽器はいつ売る？タイミング・判断基準と高値で売るコツ\", \"item\": \"https://gakkikaitori-biyori.com/articles/renshu-shinai-gakki/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-renshu-shinai-gakki.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-renshu-shinai-gakki-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">シチュエーション</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">練習しない楽器はいつ売る？タイミング・判断基準と高値で売るコツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">「いつか練習を再開するかも」「思い出があるから」——使わない楽器を手放せない理由は多々あります。しかし、楽器は保管しているだけでも価値が下がる場合があります。特に電子ピアノは、製造から8年で買い取らなくなる楽器店があります。本記事では、売却の判断基準と、売り時の決め方を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2027年1月1日</p>
        </header>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#decline" className="hover:underline">楽器は保管しているだけで価値が下がる</a></li>
            <li><a href="#kijun" className="hover:underline">売却の判断基準: 5つのサイン</a></li>
            <li><a href="#timing" className="hover:underline">売り時を決める3つの目安</a></li>
            <li><a href="#kotsu" className="hover:underline">高く売る5つのコツ</a></li>
            <li><a href="#partner" className="hover:underline">おすすめ買取サービス</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
        <h2 id="decline">楽器は保管しているだけで価値が下がる</h2>
        <p>「使ってないから新品同様」と思っていても、楽器は時間とともに以下の要因で価値が下がります。</p>
        <ul><li><strong>経年劣化</strong>: 木材・接着部分・電子部品の自然な劣化</li><li><strong>市場相場の変動</strong>: 同モデルの後継機が出ると、旧モデルの評価が下がる</li><li><strong>メーカーの新機種投入</strong>: 中古品の供給が増えて単価が下がる</li><li><strong>塗装・金属の酸化</strong>: 保管環境次第では見た目が劣化</li></ul>
        <p>下がり方は楽器の種類で違います。わかりやすいのが電子ピアノで、ピアノワンの参考表（2026年10月更新）では、同じヤマハのクラビノーバでも<strong>CLP-735 が30,000円、CLP-645 が23,000円、CLP-545 が13,000円、CLP-340 が4,000円</strong>と、世代が古いほど安くなっています。</p>
        <p>ギターは、傷や使用感の差が金額に出ます。島村楽器が掲示する Fender American Professional II Stratocaster は、新品同様で140,000円、多少の傷や汚れで113,000円、使用感が目立つと79,000円です。</p>
        <p className="text-xs text-warm-gray">出典：<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン 電子ピアノ買取価格参考表</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=4&amp;inst=&amp;brand=&amp;model=Professional%E2%85%A1&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月30日確認）。どちらも目安で、現物の査定で変わります。</p>

        <h2 id="kijun">売却の判断基準: 5つのサイン</h2>
        <ol><li><strong>過去2年で演奏0回</strong>: 「今後弾く」可能性が極めて低いサイン</li><li><strong>収納場所の問題</strong>: 場所を占有して生活の質が下がっている</li><li><strong>新しい楽器が欲しい</strong>: 売却額を新機材の予算に充当できる</li><li><strong>メンテ費がかかっている</strong>: 弦交換・調律・除湿剤代が毎年発生</li><li><strong>ライフステージの変化</strong>: 結婚・出産・引っ越し・退職など人生の転換期</li></ol>
        <p><strong>5項目のうち3つ以上当てはまるなら、売却を真剣に検討すべきタイミング</strong>です。</p>

        <h2 id="timing">売り時を決める3つの目安</h2>
        <h3>電子ピアノは製造から5年・8年になる前</h3>
        <p>ブックオフは製造から5年以上、島村楽器は製造から8年以上の電子ピアノを買い取っていません。本体のラベルで製造年を確かめ、この年数になる前に査定を受けると、相談できる店を減らさずに済みます。</p>
        <h3>買取アップのキャンペーン中</h3>
        <p>楽器店は、対象のブランドを決めて買取額を上げることがあります。たとえば島村楽器は2026年12月、Fender JAPAN・Rickenbacker・Suhr のエレキギターを10%アップの対象にしていました。これは12月31日で終わり、2027年1月1日時点のキャンペーン情報のページは「ただいま準備中です」の表示で、次の対象は載っていません。売りたい楽器が対象になっていないか、査定の前に公式サイトで確かめてください。</p>
        <h3>後継機が出る前</h3>
        <p>後継機が出ると、旧モデルは型落ちになります。売ると決めているなら、発表を待たずに査定を受けておくと比べやすくなります。</p>
        <p className="text-xs text-warm-gray">出典：<a href="https://www.bookoff.co.jp/sell/electronic/music/" target="_blank" rel="nofollow noopener" className="underline">ブックオフの買取対象外商品</a>・<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="nofollow noopener" className="underline">島村楽器 電子ピアノ出張買取</a>・<a href="https://www.shimamura.co.jp/used/campaign/" target="_blank" rel="nofollow noopener" className="underline">島村楽器のキャンペーン情報</a>（ブックオフと電子ピアノ出張買取は2026年12月30日、キャンペーン情報は2027年1月1日確認）。相場の週ごとの動きは<Link href="/articles/gakki-kaitori-jiki/" className="text-accent underline">楽器を売る時期</Link>で確認できます。</p>

        <h2 id="kotsu">高く売る5つのコツ</h2>
        <ol><li><strong>売却の1ヶ月前にメンテ</strong>: 弦交換、クリーニング、調律で見た目と性能を整える</li><li><strong>付属品を揃える</strong>: ケース、保証書、取扱説明書、購入時の領収書</li><li><strong>複数業者で相見積もり</strong>: 1社の見積もりだけで決めない</li><li><strong>キャンペーンを確認する</strong>: 対象ブランドの買取額が上がる期間がある</li><li><strong>写真を多数準備</strong>: ケース・付属品・楽器の全体・細部を撮影</li></ol>

        <h2 id="partner">おすすめ買取サービス</h2>
        <ul><li><strong>ヒカカク！</strong>: 複数業者比較で最高値を</li><li><strong>ウリエル</strong>: 出張査定で楽器の価値を即把握</li><li><strong>ティファナ</strong>: 持ち込み即現金化</li></ul>

        <h2 id="faq">よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">「いつか弾く」と思っているのですが…<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">「2年以内に弾く具体的な予定」があるかを目安にしてください。予定がなければ、先に査定額だけ確かめて、残すか売るかを決める方法があります。電子ピアノは製造から8年で買い取らなくなる店があるため、早めの確認をおすすめします。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">売った後に後悔したらどうすれば？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">楽器は同じモデルなら中古市場で再購入可能です。「必ず手元に残したい」と思う楽器は売らず、それ以外を売却することをおすすめします。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">壊れている楽器でも買取できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">メーカー次第ですが、部品取り目的で買取してくれる業者があります。まずは無料査定でご確認ください。</p></details>

          <CtaBox />

          <RelatedArticles
            currentSlug="renshu-shinai-gakki"
            relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "shumi-yameta-gakki", "daigaku-sotsugyo-gakki", "gakki-danshari", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu"]}
          />
        </div>
      </article>
    </>
  );
}
