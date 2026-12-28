import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import UrielVisitBanner from "@/components/UrielVisitBanner";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/koto-kaitori/' },
  title: "【2026年最新】琴（こと）買取相場ガイド｜メーカー別査定額・高く売るコツ・おすすめ業者3選",
  description: "琴の買取額を公開している店は確認できず、個別査定です。参考にYahoo!オークションの落札額を集計しました。十三絃は756〜250,000円、十七絃は70,000〜92,000円（2026年12月28日確認）。島村楽器は和楽器の買取を扱っていません。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】琴（こと）買取相場ガイド｜メーカー別査定額・高く売るコツ・おすすめ業者3選",
    description: "琴の買取額を公開している店は確認できず、個別査定です。参考にYahoo!オークションの落札額を集計しました。十三絃は756〜250,000円、十七絃は70,000〜92,000円（2026年12月28日確認）。島村楽器は和楽器の買取を扱っていません。",
  },
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">琴（こと）買取</span></li>
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">琴（こと）の買取価格を無料で確認</p>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u7434\uff08\u3053\u3068\uff09\u306f\u53e4\u304f\u3066\u3082\u8cb7\u53d6\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001\u7434\uff08\u3053\u3068\uff09\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u3082\u9700\u8981\u304c\u3042\u308b\u305f\u3081\u3001\u30e1\u30fc\u30ab\u30fc\u30fb\u72b6\u614b\u30fb\u5e74\u5f0f\u306b\u3088\u3063\u3066\u306f10\u5e74\u4ee5\u4e0a\u524d\u306e\u30e2\u30c7\u30eb\u3067\u3082\u8cb7\u53d6\u53ef\u80fd\u3067\u3059\u3002\u7279\u306b\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u3068\u3057\u3066\u8a55\u4fa1\u3055\u308c\u308b\u500b\u4f53\u306f\u3001\u65b0\u54c1\u3088\u308a\u3082\u9ad8\u5024\u306b\u306a\u308b\u30b1\u30fc\u30b9\u304c\u3042\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u7434\uff08\u3053\u3068\uff09\u3092\u9ad8\u304f\u58f2\u308b\u30bf\u30a4\u30df\u30f3\u30b0\u306f\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u65b0\u751f\u6d3b\u524d\uff081\u301c3\u6708\uff09\u3001\u6587\u5316\u796d\u30b7\u30fc\u30ba\u30f3\uff089\u301c10\u6708\uff09\u306f\u4e2d\u53e4\u9700\u8981\u304c\u9ad8\u307e\u308b\u6642\u671f\u3067\u3059\u3002\u307e\u305f\u3001\u30e1\u30fc\u30ab\u30fc\u304c\u65b0\u6a5f\u7a2e\u3092\u767a\u8868\u3059\u308b\u76f4\u524d\u306f\u65e7\u30e2\u30c7\u30eb\u306e\u76f8\u5834\u304c\u843d\u3061\u7740\u304f\u305f\u3081\u3001\u65e9\u3081\u306e\u58f2\u5374\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u7434\uff08\u3053\u3068\uff09\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u3044\u5834\u5408\u3001\u8cb7\u53d6\u3067\u304d\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u8cb7\u53d6\u306f\u53ef\u80fd\u3067\u3059\u304c\u3001\u30b1\u30fc\u30b9\u30fb\u4fdd\u8a3c\u66f8\u30fb\u53d6\u6271\u8aac\u660e\u66f8\u30fb\u8cfc\u5165\u6642\u306e\u9818\u53ce\u66f8\u306a\u3069\u304c\u3042\u308c\u3070\u4e00\u7dd2\u306b\u51fa\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u4ed8\u5c5e\u54c1\u306e\u6271\u3044\u306f\u5e97\u306b\u3088\u3063\u3066\u9055\u3046\u306e\u3067\u3001\u7533\u3057\u8fbc\u3080\u3068\u304d\u306b\u6b20\u54c1\u3092\u4f1d\u3048\u308b\u3068\u3001\u5f8c\u306e\u6e1b\u984d\u3092\u907f\u3051\u3084\u3059\u304f\u306a\u308a\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u7434\uff08\u3053\u3068\uff09\u304c\u58ca\u308c\u3066\u3044\u3066\u3082\u8cb7\u53d6\u3067\u304d\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u7834\u640d\u306e\u7a0b\u5ea6\u306b\u3088\u308a\u307e\u3059\u3002\u52d5\u4f5c\u3059\u308b\u72b6\u614b\u3067\u3042\u308c\u3070\u8cb7\u53d6\u53ef\u80fd\u3001\u660e\u3089\u304b\u306a\u6545\u969c\u304c\u3042\u3063\u3066\u3082\u90e8\u54c1\u53d6\u308a\u76ee\u7684\u3067\u8cb7\u53d6\u3067\u304d\u308b\u696d\u8005\u3082\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u3067\u3054\u78ba\u8a8d\u304f\u3060\u3055\u3044\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30102026\u5e74\u6700\u65b0\u3011\u7434\uff08\u3053\u3068\uff09\u8cb7\u53d6\u76f8\u5834\u30ac\u30a4\u30c9\uff5c\u30e1\u30fc\u30ab\u30fc\u5225\u67fb\u5b9a\u984d\u30fb\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30fb\u304a\u3059\u3059\u3081\u696d\u80053\u9078\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"琴（こと）の買取相場と高く売るガイド\", \"item\": \"https://gakkikaitori-biyori.com/articles/koto-kaitori/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-koto.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-koto-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">和楽器</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">琴（こと）の買取相場と高く売るガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">琴（こと）（Koto）は13弦・17弦・20弦などがあり、桐材の樹齢と作り手の銘で価格が決まる。胴に「綾杉彫り」がある個体は高評価。本記事では、メーカー別の買取相場、状態別の査定額、高く売る5つのコツ、おすすめ買取業者3社を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">琴の落札例と買取の掲示（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">琴の買取額を公開している店は、確認できませんでした。参考に、Yahoo!オークションで実際に落札された額を載せます。買取額ではありません。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">琴の種類（出品の記載）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札日</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">十三絃・柾目・子持綾杉彫・紅木玉縁</td><td className="px-3 py-2">2026年12月6日</td><td className="px-3 py-2">250,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">十三絃・綾杉彫・くり甲（袋付き）</td><td className="px-3 py-2">2026年10月27日</td><td className="px-3 py-2">107,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">十三絃・綾杉彫・くり甲（箱付き・英光銘）</td><td className="px-3 py-2">2026年11月29日</td><td className="px-3 py-2">37,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">十三絃（在銘）</td><td className="px-3 py-2">2026年11月12日</td><td className="px-3 py-2">25,850円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">十三絃（油単・琴袋付き・現状品）</td><td className="px-3 py-2">2026年12月13日</td><td className="px-3 py-2">13,750円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">十七絃（6件）</td><td className="px-3 py-2">2026年7〜11月</td><td className="px-3 py-2">70,000〜92,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：Yahoo!オークションの落札相場（<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E7%AE%8F%20%E5%8D%81%E4%B8%89%E7%B5%83" target="_blank" rel="nofollow noopener" className="underline">箏 十三絃</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=%E5%8D%81%E4%B8%83%E7%B5%83%20%E7%AE%8F" target="_blank" rel="nofollow noopener" className="underline">十七絃 箏</a>。2026年12月28日確認）。同じ検索には、1,100円や756円で落札された琴もあります。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#summary" className="hover:underline">1. 琴（こと）の特徴と市場概況</a></li>
            <li><a href="#brand-souba" className="hover:underline">2. メーカー別の買取相場</a></li>
            <li><a href="#state-price" className="hover:underline">3. 状態別の査定額目安</a></li>
            <li><a href="#how-to-sell" className="hover:underline">4. 高く売る5つのコツ</a></li>
            <li><a href='#appraisal' className='hover:underline'>5. 真贋・査定のポイント</a></li>
            <li><a href="#partner" className="hover:underline">6. おすすめ買取業者3社</a></li>
            <li><a href="#faq" className="hover:underline">7. よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/koto-gakki-kaitori/" className="text-accent-dark underline">楽器買取 江東区おすすめ3選</a></li>
            </ul>
          </div>

        <h2 id="summary">1. 琴（こと）の特徴と市場概況</h2>
        <p>琴（こと）は13弦・17弦・20弦などがあり、桐材の樹齢と作り手の銘で価格が決まる。胴に「綾杉彫り」がある個体は高評価。和楽器カテゴリの中でも特に中古市場での需要が安定している楽器の一つです。</p>
        <p>琴の買取額の掲示は確認できず、個別査定になります。参考として、Yahoo!オークションでは十三絃の琴が756〜250,000円、十七絃が70,000〜92,000円で落札されています（2026年12月28日確認）。落札額は買取額ではありません。</p>
        <p>買取額を最大化するには、<strong>メーカー・モデル・状態・付属品</strong>の4要素が鍵となります。本記事では、それぞれの観点から琴（こと）の買取相場を整理します。</p>

        <UrielVisitBanner />


        <h2 id="brand-souba">2. メーカー別の買取相場</h2>
        <p>作り手や材質ごとの買取額を公開している店は、確認できませんでした。落札額は買い手が払った額で、買取額ではありません。店の買取額は、販売にかかる費用や利益を引いた額になります。</p>
        <p>「綾杉彫」とある十三絃でも、落札額は37,000円から250,000円まで開きがあります。甲の作り（くり甲・並甲）、彫り、銘、長さを伝えて査定を頼んでください。売れなかったときの手放し方は<a href="/articles/koto-shobun/" className="text-accent-dark underline">琴の処分</a>にまとめています。</p>
        <p>島村楽器は和楽器（琴、三味線、大正琴など）を「買取取り扱いのない楽器」、イシバシ楽器は和琴・大正琴を「買取の難しい楽器」の例としています（<a href="https://www.shimamura.co.jp/used/" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取案内</a>・<a href="https://www.ishibashi.co.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取案内</a>。2026年12月28日確認）。和楽器を受け付ける店に確認してください。業者ごとの対応は<a href="/articles/wagakki-kaitori/" className="text-accent-dark underline">和楽器の買取</a>にまとめています。</p>

        <h2 id="state-price">3. 状態別の査定額目安</h2>
        <p>同じモデルでも、状態によって査定額は大きく変わります。琴（こと）の状態別査定の目安は以下の通りです。</p>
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
          <li><strong>専門業者を選ぶ</strong>: 和楽器に強い買取業者なら、適正価格で査定してくれる</li>
        </ol>

        <h2 id="appraisal">琴（こと）の真贋・査定のポイント</h2>
        <p>琴（こと）は高額品ほど贋作・コピー品が市場に流通しています。買取査定では以下の点が重視されます:</p>
        <ul>
          <li><strong>製造番号（シリアル）</strong>: メーカーの正規シリアル番号と一致するか</li>
          <li><strong>刻印・ロゴ</strong>: 正規品とフォント・位置が同じか</li>
          <li><strong>材質</strong>: 表記された素材と実物が一致するか</li>
          <li><strong>仕上げの精度</strong>: 正規品レベルの仕上げか</li>
          <li><strong>付属品</strong>: 純正ケース・保証書・購入時の領収書</li>
        </ul>
        <p>不安な場合は、琴（こと）の専門知識を持つ買取業者で鑑定査定をご依頼ください。</p>

        <h2 id="partner">6. おすすめ買取業者3社</h2>
        <p>琴（こと）の買取で実績のある3社を紹介します。それぞれ強みが異なるため、自分の状況に合わせて選ぶのがおすすめです。</p>
        <ul>
          <li><strong>ヒカカク！</strong>: 一括査定サービス。1度の入力で複数業者から見積もりが届き、最高値を選べる</li>
          <li><strong>ウリエル</strong>: 出張買取が中心。大型・重量楽器（ピアノ・ハープ等）も自宅で査定を受けられる</li>
          <li><strong>ティファナ</strong>: 全国の楽器店ネットワーク。持ち込みで即現金化が可能</li>
        </ul>
        <p>まずは無料査定で、おおよその琴（こと）の買取価格を確認してください。</p>

        <CtaBox />

        <h2 id="faq">7. よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">琴（こと）は古くても買取してもらえますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">はい、琴（こと）は中古市場でも需要があるため、メーカー・状態・年式によっては10年以上前のモデルでも買取可能です。特にヴィンテージとして評価される個体は、新品よりも高値になるケースがあります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">琴（こと）を高く売るタイミングは？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">新生活前（1〜3月）、文化祭シーズン（9〜10月）は中古需要が高まる時期です。また、メーカーが新機種を発表する直前は旧モデルの相場が落ち着くため、早めの売却がおすすめです。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">琴（こと）の付属品がない場合、買取できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">本体のみでも買取は可能ですが、ケース・保証書・取扱説明書・購入時の領収書などがあれば一緒に出してください。付属品の扱いは店によって違うので、申し込むときに欠品を伝えると、後の減額を避けやすくなります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">琴（こと）が壊れていても買取できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">破損の程度によります。動作する状態であれば買取可能、明らかな故障があっても部品取り目的で買取できる業者もあります。まずは無料査定でご確認ください。</p></details>

        <RelatedArticles
          currentSlug="koto-kaitori"
          relatedSlugs={["wagakki-kaitori", "shamisen-kaitori", "shakuhachi-kaitori", "wadaiko-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "guitar-kaitori", "saxophone-kaitori", "taishogoto-kaitori", "koto-shobun"]}
        />
        </div>
      </article>
    </>
  );
}
