import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/mercari-vs-gyosha/' },
  title: "【2026年版】楽器を売るならメルカリvs買取業者どっちが得？",
  description: "楽器を売るならメルカリ（フリマアプリ）と買取業者どちらがお得？手数料・送料・トラブルリスク・売却スピードなど7項目で比較します。楽器の種類別おすすめ売却方法も解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年版】楽器を売るならメルカリvs買取業者どっちが得？",
    description: "メルカリvs買取業者、楽器売却はどっちが得？7項目で比較します。",
  },
};

function Breadcrumb() {
  const items = [{ name: "ホーム", href: "/" }, { name: "メルカリvs業者", href: "/articles/mercari-vs-gyosha/" }];
  return (<nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3"><ol className="flex flex-wrap items-center text-xs text-warm-gray">{items.map((item, i) => (<li key={item.href} className="flex items-center">{i > 0 && <span className="breadcrumb-sep" />}{i === items.length - 1 ? (<span className="text-foreground font-medium">{item.name}</span>) : (<Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>)}</li>))}</ol></nav>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">楽器の買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "メルカリと買取業者、どちらが高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "機種と状態によります。American Professional II Stratocaster では、落札額の中央値158,000円で売れたと仮定するとメルカリの手取りは140,300円（自分で梱包・160サイズ）、買取の掲示額は最上位の状態で130,000〜140,000円でした（2026年12月29日確認）。傷や使用感があると掲示額は下がり、差が開きます。" } },
      { "@type": "Question", name: "メルカリで楽器を売る際の注意点は？", acceptedAnswer: { "@type": "Answer", text: "梱包を丁寧に行う（配送中の破損防止）、写真を詳細に撮る、傷や不具合を正確に記載する、送料を正確に計算する、の4つが重要です。" } },
      { "@type": "Question", name: "大型楽器（ピアノ、ドラム）はメルカリで売れますか？", acceptedAnswer: { "@type": "Answer", text: "送れる大きさに上限があります。らくらくメルカリ便は200サイズ・30kgまで、梱包も任せられるたのメル便は450サイズ（33,000円）までで、複数の荷物に分かれるセット商品はたのメル便では送れません（2026年12月29日確認）。大型の楽器は出張買取が現実的です。" } },
      { "@type": "Question", name: "エフェクターはメルカリと業者どちらがお得？", acceptedAnswer: { "@type": "Answer", text: "メルカリの方が多く残る例があります。BOSS GT-1000CORE は落札額の中央値が60,000円で、手数料10%・送料1,050円（100サイズの場合）・振込手数料200円を引いて52,750円、買取の掲示額は37,000〜40,000円でした。売れるまでの時間と梱包の手間は別にかかります。" } },
      { "@type": "Question", name: "すぐに現金が必要な場合はどうすべきですか？", acceptedAnswer: { "@type": "Answer", text: "買取業者の利用がおすすめです。店頭買取や出張買取には、査定に納得すればその場で現金を受け取れる業者があります。宅配買取の入金日は業者ごとに違うため、申込み前に確認してください。メルカリは売れるまでの日数が読めません。" } }
  ]};
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年版】楽器を売るならメルカリvs買取業者どっちが得？", datePublished: "2026-04-26", dateModified: "2026-12-29", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年版】楽器を売るならメルカリvs買取業者どっちが得？\", \"item\": \"https://gakkikaitori-biyori.com/articles/mercari-vs-gyosha/\"}]}" }} /></>);
}

export default function Page() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-mercari-vs-gyosha.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-mercari-vs-gyosha-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">メルカリvs業者</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年版】楽器を売るならメルカリvs買取業者どっちが得？</h1>
          <p className="text-warm-gray text-sm leading-relaxed">楽器を売るならメルカリ（フリマアプリ）と買取業者どちらがお得？手数料・送料・トラブルリスク・売却スピードなど7項目で比較します。楽器の種類別おすすめ売却方法も解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月29日</p>
        </header>

        <div className="article-body">

          <h2 id="overview">メルカリと買取業者、どっちが得？</h2>
          <p>楽器を売る方法として、メルカリ（メルカリ・ラクマ等のフリマアプリ）と買取業者の2つの選択肢があります。「メルカリの方が高く売れる」というイメージを持つ方も多いですが、<strong>実際には楽器の種類や状況によって最適な方法が異なります</strong>。</p>
          <p>本記事では、手数料・送料・手間・リスク・スピードなど7項目でメルカリと買取業者を比較し、楽器の種類別におすすめの売却方法を解説します。</p>

          <h2 id="comparison">7項目で比較</h2>
          <div className="table-wrapper mb-6"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">比較項目</th><th className="px-4 py-3 text-left font-medium">メルカリ</th><th className="px-4 py-3 text-left font-medium">買取業者</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-4 py-3 font-medium">販売価格</td><td className="px-4 py-3">自分で設定（高く設定可能）</td><td className="px-4 py-3">業者の査定額</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3 text-red-600">販売価格の10%</td><td className="px-4 py-3 text-gold-dark font-bold">無料</td></tr>
            <tr className="bg-white"><td className="px-4 py-3 font-medium">送料</td><td className="px-4 py-3 text-red-600">出品者が払うのが一般的。らくらくメルカリ便は60〜200サイズで750〜2,500円、梱包も任せる「たのメル便」はギターが目安の160サイズで3,400円</td><td className="px-4 py-3 text-gold-dark font-bold">無料の業者が多い（申込み前に公式で確認）</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">梱包の手間</td><td className="px-4 py-3 text-red-600">自分で梱包（たのメル便なら任せられる）</td><td className="px-4 py-3 text-gold-dark font-bold">不要（出張買取の場合）</td></tr>
            <tr className="bg-white"><td className="px-4 py-3 font-medium">売却スピード</td><td className="px-4 py-3">数日〜数ヶ月（売れない場合も）</td><td className="px-4 py-3 text-gold-dark font-bold">最短即日</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">トラブルリスク</td><td className="px-4 py-3 text-red-600">説明と違うと、返品や送料の負担を当事者で話し合う</td><td className="px-4 py-3 text-gold-dark font-bold">査定で状態を確認してから売買が成立</td></tr>
            <tr className="bg-white"><td className="px-4 py-3 font-medium">大型楽器の対応</td><td className="px-4 py-3 text-red-600">らくらくメルカリ便は200サイズ・30kgまで。たのメル便は450サイズまで（33,000円）</td><td className="px-4 py-3 text-gold-dark font-bold">出張買取で対応可能</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://help.jp.mercari.com/guide/articles/65/" target="_blank" rel="nofollow noopener" className="underline">メルカリの手数料</a>・<a href="https://jp-news.mercari.com/more/rakuraku-mercari" target="_blank" rel="nofollow noopener" className="underline">らくらくメルカリ便</a>・<a href="https://jp-news.mercari.com/more/tanomeru/" target="_blank" rel="nofollow noopener" className="underline">梱包・発送たのメル便</a>・<a href="https://help.jp.mercari.com/guide/articles/625/" target="_blank" rel="nofollow noopener" className="underline">商品の返品手順</a>（いずれもメルカリ公式・2026年12月29日確認。送料は全国一律・税込）。</p>

          <h2 id="calculation">実際の手取り額を計算してみよう</h2>
          <h3>メルカリで10万円で売れた場合</h3>
          <p>メルカリの公式の料金で計算すると、10万円で売れたギターの手元に残るのは<strong>86,400〜88,100円</strong>です。自分で梱包する場合は、ここから箱や緩衝材の代金も引かれます。</p>
          <div className="table-wrapper mb-3"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium">項目</th><th className="px-3 py-2 text-left font-medium">自分で梱包（らくらくメルカリ便）</th><th className="px-3 py-2 text-left font-medium">梱包も任せる（たのメル便）</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-3 py-2 font-medium">販売価格</td><td className="px-3 py-2">100,000円</td><td className="px-3 py-2">100,000円</td></tr>
            <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">販売手数料（10%）</td><td className="px-3 py-2">-10,000円</td><td className="px-3 py-2">-10,000円</td></tr>
            <tr className="bg-white"><td className="px-3 py-2 font-medium">送料（160サイズ）</td><td className="px-3 py-2">-1,700円</td><td className="px-3 py-2">-3,400円</td></tr>
            <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">売上金の振込手数料</td><td className="px-3 py-2">-200円</td><td className="px-3 py-2">-200円</td></tr>
            <tr className="bg-white"><td className="px-3 py-2 font-medium">手元に残る額</td><td className="px-3 py-2"><strong>88,100円</strong>（梱包材費は別）</td><td className="px-3 py-2"><strong>86,400円</strong></td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">らくらくメルカリ便の160サイズは3辺合計160cm・25kgまでです。ハードケース入りなどで160cmを超えると、180サイズが2,100円、200サイズが2,500円になり、この2つは営業所への持ち込みか集荷に限られます（集荷は1回100円）。たのメル便の料金は標準的なサイズの目安で、形状によって変わる場合があります。</p>
          <h3>同じ機種で買取の掲示額と比べた場合</h3>
          <p>フェンダーの American Professional II Stratocaster は、Yahoo!オークションの落札額の中央値が158,000円でした。メルカリでも同じ額で売れたと仮定すると、手元に残るのは<strong>140,300円</strong>（自分で梱包・160サイズ）です。買取店の掲示額とは、状態のよい品なら近く、傷や使用感のある品では差が開きます。</p>
          <div className="table-wrapper mb-3"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium">売り方</th><th className="px-3 py-2 text-left font-medium">金額</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-3 py-2 font-medium">メルカリ（158,000円で売れたと仮定）</td><td className="px-3 py-2">手元に残る額 140,300円（たのメル便なら138,600円）</td></tr>
            <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">島村楽器の掲示額（A／B／C）</td><td className="px-3 py-2">140,000円／113,000円／79,000円</td></tr>
            <tr className="bg-white"><td className="px-3 py-2 font-medium">イシバシ楽器の掲示額（美品／良品／並品）</td><td className="px-3 py-2">130,000円／118,000円／105,000円</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Stratocaster&amp;num=100&amp;pg=2" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=American%20Professional%20II%20Stratocaster&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>・<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=American%20Professional%20II%20Stratocaster" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場</a>（2026年12月29日確認）。落札額は2026年7月12日〜12月26日の27件（133,298〜203,500円）で、部品・未使用新品・左利き用・70周年モデル・Roasted Pine を題名で除き、HSS仕様は含めています。落札品の状態はさまざまで、メルカリで同じ額で売れることを示すものではありません。掲示額も目安で、現物の査定で変わります。</p>
          <p>小型の機材では差が大きい例もあります。BOSS GT-1000CORE は落札額の中央値が60,000円で、10%の手数料と送料（100サイズなら1,050円）・振込手数料を引いても52,750円が残り、買取の掲示額（島村楽器37,000円・イシバシ楽器40,000円）を上回りました。集計の内訳は<Link href="/articles/gakki-kaitori-vs-kojin-baibai/" className="text-accent underline hover:text-accent-dark">楽器買取と個人売買の比較</Link>に載せています。</p>
          <p>つまり、<strong>金額だけなら、売れた場合のメルカリのほうが手元に多く残る例があります</strong>。買取店には、売れるまで待つ必要がなく、梱包や購入者とのやり取りもいらない利点があります。</p>

          <CtaBox />
          <p className="text-sm">一括査定サービスそのものの評判や注意点（キャンセル方法・電話連絡・個人情報）は <Link href="/articles/hikakaku-gakki-kaitori-kuchikomi/" className="text-accent underline hover:text-accent-dark">ヒカカクの楽器買取 口コミ・評判</Link> で公式クチコミの傾向を出典付きで整理しています。</p>

          <h2 id="type">楽器の種類別おすすめ売却方法</h2>
          <h3>買取業者がおすすめの楽器</h3>
          <ul>
            <li><strong>ピアノ・電子ピアノ</strong>: らくらくメルカリ便の上限（200サイズ・30kg）を超えやすく、自分での発送は困難。出張買取が適しています</li>
            <li><strong>ドラムセット</strong>: 同上。出張買取が最適</li>
            <li><strong>アンプ</strong>: 重いものは送料が上がり、30kgを超えるとらくらくメルカリ便では送れない。出張買取がおすすめ</li>
            <li><strong>高額ヴィンテージ楽器</strong>: 配送中の破損リスクが高い。出張買取が安心</li>
            <li><strong>壊れた楽器・ジャンク品</strong>: メルカリでは売りにくい。業者なら査定可能</li>
          </ul>
          <h3>メルカリが有利な場合（限定的）</h3>
          <ul>
            <li><strong>小型のエフェクター・アクセサリー</strong>: 送料が安く、フリマの方が高値がつくことも</li>
            <li><strong>限定品・レアモデル</strong>: コレクター同士の競争で高値になることがある</li>
            <li><strong>低価格帯の楽器</strong>: 業者の査定が低くなるため、フリマの方が高いことも</li>
          </ul>

          <h2 id="risk">メルカリで楽器を売る際のリスク</h2>
          <h3>配送中の破損リスク</h3>
          <p>楽器は繊細な製品です。梱包が不十分だと、配送中にネックが折れたり、ボディに傷がついたりする可能性があります。自分で梱包するのが不安な場合は、集荷のときに配送会社が梱包する「梱包・発送たのメル便」も選べます。</p>
          <h3>返品・クレームのリスク</h3>
          <p>「傷がある」「音が違う」「写真と違う」など、購入者からのクレーム・返品要求のリスクがあります。メルカリの<a href="https://help.jp.mercari.com/guide/articles/625/" target="_blank" rel="nofollow noopener" className="underline">返品の手順</a>では、返品には出品者と購入者の合意が必要で、匿名返品サービスを使わない場合は、返品の送料をどちらが負担するかも当事者で決めます。</p>
          <h3>売れるまでの時間</h3>
          <p>メルカリでは、適正価格を設定しても売れるまでに数日〜数ヶ月かかることがあります。<strong>すぐに現金化したい場合は買取業者の方が確実</strong>です。</p>

          <CtaBox />

          <h2 id="best">買取業者が向く人・メルカリが向く人</h2>
          <p>手元に残る額を優先し、売れるまで待てるならメルカリ、<strong>早く確実に手放したいなら買取業者</strong>が向いています。買取業者が向くのは次のような場合です。</p>
          <ul>
            <li>大型・重量のある楽器を売りたい（出張買取なら自宅から運び出してもらえる）</li>
            <li>売れる時期が読めないのは困る</li>
            <li>梱包や、購入者との連絡・返品の話し合いを避けたい</li>
            <li>傷や不具合があり、説明文だけで状態を伝えるのが難しい</li>
          </ul>
          <p>迷うときは、先にヒカカク！の一括査定などで買取業者の査定額を確かめ、メルカリで売れそうな価格から手数料10%・送料・振込手数料200円を引いた額と比べてください。</p>

          <h2 id="faq">よくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">メルカリと買取業者、どちらが高く売れますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">機種と状態によります。American Professional II Stratocaster では、落札額の中央値158,000円で売れたと仮定するとメルカリの手取りは140,300円（自分で梱包・160サイズ）、買取の掲示額は最上位の状態で130,000〜140,000円でした（2026年12月29日確認）。傷や使用感があると掲示額は下がり、差が開きます。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">メルカリで楽器を売る際の注意点は？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">梱包を丁寧に行う（配送中の破損防止）、写真を詳細に撮る、傷や不具合を正確に記載する、送料を正確に計算する、の4つが重要です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">大型楽器（ピアノ、ドラム）はメルカリで売れますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">送れる大きさに上限があります。らくらくメルカリ便は200サイズ・30kgまで、梱包も任せられるたのメル便は450サイズ（33,000円）までで、複数の荷物に分かれるセット商品はたのメル便では送れません（2026年12月29日確認）。大型の楽器は出張買取が現実的です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">エフェクターはメルカリと業者どちらがお得？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">メルカリの方が多く残る例があります。BOSS GT-1000CORE は落札額の中央値が60,000円で、手数料10%・送料1,050円（100サイズの場合）・振込手数料200円を引いて52,750円、買取の掲示額は37,000〜40,000円でした。売れるまでの時間と梱包の手間は別にかかります。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">すぐに現金が必要な場合はどうすべきですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">買取業者の利用がおすすめです。店頭買取や出張買取には、査定に納得すればその場で現金を受け取れる業者があります。宅配買取の入金日は業者ごとに違うため、申込み前に確認してください。メルカリは売れるまでの日数が読めません。</div></details>
          </div>

          <h2>まとめ</h2>
          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取</li>
            <li><strong>自宅で完結したい</strong> → ウリエルで出張買取</li>
          </ul>
          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="mercari-vs-gyosha"
          relatedSlugs={["hikakaku-gakki-kaitori-kuchikomi", "piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "gakki-kaitori-vs-kojin-baibai", "senmonten-vs-recycle", "kaitori-houhou-hikaku", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu"]}
        />
      </article>
    </>
  );
}
