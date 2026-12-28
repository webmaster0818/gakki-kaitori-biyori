import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gakki-kaitori-vs-kojin-baibai/' },
  title: "【2026年最新】楽器買取 vs 個人売買どちらが得？メリット・デメリット完全比較",
  description: "楽器を売る時、業者買取と個人売買（メルカリ・ヤフオク・ジモティー）どちらがお得？手数料・手間・スピード・リスクを比較します。状況別の最適な選び方も解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】楽器買取 vs 個人売買どちらが得？メリット・デメリット完全比較",
    description: "楽器を売る時、業者買取と個人売買（メルカリ・ヤフオク・ジモティー）どちらがお得？手数料・手間・スピード・リスクを比較します。状況別の最適な選び方も解説します。",
  },
};

function Schema() {
  return (
    <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u697d\u5668\u8cb7\u53d6 vs \u500b\u4eba\u58f2\u8cb7\u3001\u3069\u3061\u3089\u304c\u5f97\uff1f\u30e1\u30ea\u30c3\u30c8\u30fb\u30c7\u30e1\u30ea\u30c3\u30c8\u5b8c\u5168\u6bd4\u8f03\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"楽器買取 vs 個人売買、どちらが得？メリット・デメリット完全比較\", \"item\": \"https://gakkikaitori-biyori.com/articles/gakki-kaitori-vs-kojin-baibai/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"楽器買取と個人売買、どちらが高く売れますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"機種で変わります。BOSS GT-1000CORE の例では、買取の掲示額が37,000〜40,000円、Yahoo!オークションの落札額の中央値が60,000円でした（2026年12月28日確認）。個人売買は手数料と送料が引かれ、出品や梱包の手間もかかるため、手取りと手間を合わせて比べてください。\"}}, {\"@type\": \"Question\", \"name\": \"メルカリで楽器を売るときの注意点は？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"送料・販売手数料（10%）が引かれます。また、楽器は破損リスクが高いため、梱包は専用ハードケース＋ダンボール二重で行い、配送は楽天SAL便・ヤマト便など補償付きを選んでください。\"}}, {\"@type\": \"Question\", \"name\": \"個人売買のデメリットは何ですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"売れるまで時間がかかる、値下げ交渉や質問対応に時間を取られる、配送中の破損・受取拒否トラブルなどが起こり得ます。高額楽器ほどリスクが高いため、買取業者を選ぶ方も少なくありません。\"}}, {\"@type\": \"Question\", \"name\": \"ジモティーで楽器を売るのは安全ですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"手渡し・直接取引が基本のため詐欺リスクは低めですが、相手が冷やかしや無断キャンセルすることもあります。公共の場（駅前など）での待ち合わせ、現金での即時取引を心がけてください。\"}}, {\"@type\": \"Question\", \"name\": \"どちらを選ぶべきか判断基準を教えてください。\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"高く売りたい・時間がある・梱包に自信がある → 個人売買。早く売りたい・手間を避けたい・確実に売却したい → 買取業者。10万円以上の高額楽器は個人売買のリスクが高いため買取業者がおすすめです。\"}}]}" }} />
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
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">比較・FAQ</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-gakki-kaitori-vs-kojin-baibai.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-gakki-kaitori-vs-kojin-baibai-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">比較・FAQ</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">楽器買取 vs 個人売買、どちらが得？メリット・デメリット完全比較</h1>
          <p className="text-warm-gray text-sm leading-relaxed">楽器を売る方法は大きく2つ。業者買取と個人売買です。それぞれに長所と短所があり、自分の状況に合った方法を選ぶことが重要。本記事では両者を比較し、最適な売り方を提案します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <div className="article-body">
        <h2 id="kakaku">買取の掲示額と落札額の実例（2026年12月28日確認）</h2>
        <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">機種</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取の掲示額（美品どうし）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Yahoo!オークションの落札額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">BOSS GT-1000CORE</td><td className="px-3 py-2">島村楽器 37,000円・イシバシ楽器 40,000円</td><td className="px-3 py-2">中央値60,000円（61件・51,100〜82,500円）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ローランド JUNO-DS61</td><td className="px-3 py-2">島村楽器 40,000円・イシバシ楽器 40,000円</td><td className="px-3 py-2">中央値52,125円（48件・39,050〜83,300円）</td></tr>
              </tbody>
            </table>
          </div>
        <p>この2機種では、落札額の中央値が買取の掲示額より12,125〜23,000円高くなりました。ただし、個人売買ではここから販売手数料と送料が引かれます。手数料を10%とすると、手元に残るのは GT-1000CORE が54,000円、JUNO-DS61 が46,912円で、送料と梱包材はさらに別です。</p>
        <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=GT-1000CORE&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=GT-1000CORE&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>、Yahoo!オークションの落札相場（<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=BOSS%20GT-1000CORE" target="_blank" rel="nofollow noopener" className="underline">GT-1000CORE</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=JUNO-DS61" target="_blank" rel="nofollow noopener" className="underline">JUNO-DS61</a>。2026年7月6日〜12月28日の落札分から、新品・ジャンク・セットを題名で除いて集計）。掲示額は島村楽器がAランク、イシバシ楽器が美品です。2機種だけの例で、ほかの楽器に当てはまるとは限りません。</p>
        <h3>売却方法の基本比較</h3>
        <div className="table-wrapper"><table><thead><tr><th>項目</th><th>業者買取</th><th>個人売買</th></tr></thead><tbody><tr><td>手取り額</td><td>店の買取額がそのまま手取り（掲示額は上の表）</td><td>売れた額から手数料と送料を引いた額</td></tr><tr><td>手数料</td><td>0円</td><td><a href="https://help.jp.mercari.com/guide/articles/65/" target="_blank" rel="nofollow noopener" className="underline">メルカリは販売価格の10%</a>。ほかは各サービスの案内を確認</td></tr><tr><td>スピード</td><td>最短即日</td><td>1週間〜数ヶ月</td></tr><tr><td>手間</td><td>少ない</td><td>多い</td></tr><tr><td>トラブルリスク</td><td>低（業者保証あり）</td><td>中〜高（個人間）</td></tr><tr><td>梱包・発送</td><td>業者対応</td><td>自分で対応</td></tr><tr><td>大型楽器対応</td><td>出張買取で対応</td><td>発送が難しい</td></tr></tbody></table></div>
        <div className="table-wrapper"><table><thead><tr><th>状況</th><th>おすすめ</th></tr></thead><tbody><tr><td>大型楽器（ピアノ・ドラム等）</td><td>業者買取が適しています（出張買取）</td></tr><tr><td>高額楽器（50万円以上）</td><td>業者買取（個人売買はトラブルリスク大）</td></tr><tr><td>時間がない（急ぎ）</td><td>業者買取（即日対応可）</td></tr><tr><td>手間を惜しまず高く売りたい</td><td>個人売買（メルカリ・ヤフオク）</td></tr><tr><td>ジャンク・難ありの楽器</td><td>業者買取（個人売買は売れにくい）</td></tr><tr><td>珍しい・マニアック楽器</td><td>個人売買（特定マニアに高値で売れる）</td></tr></tbody></table></div>

          <h2 id="select" className="font-display text-xl font-bold text-foreground mt-8 mb-3">どちらを選ぶべきか</h2>
          <p className="leading-relaxed mb-4"><strong>手間と安心を取るなら業者買取、手間をかけても手取りを最大化したいなら個人売買</strong>——これが基本の判断軸です。手数料0円で梱包・発送も任せられ、トラブルリスクも低い業者買取に対し、メルカリ・ヤフオク等の個人売買は手数料と送料が引かれるものの、買取の掲示額より高く売れることがあります。</p>
          <ul className="list-disc pl-5 space-y-1 mb-4 leading-relaxed">
            <li><strong>業者買取が向く</strong>：大型楽器、高額品、急ぎ、ジャンク・難あり、梱包が面倒。</li>
            <li><strong>個人売買が向く</strong>：手間を惜しまない、珍しい・マニアックな機種を高く売りたい。</li>
          </ul>
          <p className="leading-relaxed mb-4">個人売買特有のトラブル例と回避策は <Link href="/articles/gakki-kaitori-sagi" className="text-accent underline">買取トラブル・詐欺の回避策</Link>、業者買取の進め方は <Link href="/articles/kaitori-nagare" className="text-accent underline">楽器買取の流れ</Link> を参考にしてください。</p>
          <p className="text-xs text-warm-gray mb-2">※ メルカリの手数料は2026年12月28日に公式ページで確認しました。実際の条件は各サービス・楽器により異なります。</p>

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

          <RelatedArticles
            currentSlug="gakki-kaitori-vs-kojin-baibai"
            relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "mercari-vs-gyosha", "senmonten-vs-recycle", "kaitori-houhou-hikaku", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu"]}
          />
        </div>
      </article>
    </>
  );
}
