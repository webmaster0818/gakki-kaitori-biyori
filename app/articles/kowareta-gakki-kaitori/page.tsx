import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/kowareta-gakki-kaitori/' },
  title: "【2026年最新】壊れた楽器・古い楽器の買取｜ジャンク品でも売れる？相場と業者3選",
  description:
    "壊れた楽器・古い楽器・ジャンク品は買取できる？ネック折れ・音が出ない・キズありの楽器でも売れる理由と買取相場を解説します。ジャンク楽器の買取に対応したおすすめ業者3社を比較します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】壊れた楽器・古い楽器の買取｜ジャンク品でも売れる？",
    description: "壊れた楽器・ジャンク品の買取相場と対応業者3社を比較します。売れる理由と高額査定のコツ。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "壊れた楽器の買取", href: "/articles/kowareta-gakki-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">壊れた楽器でもまずは無料査定</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">
          一括査定で価格を調べる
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
      { "@type": "Question", name: "壊れた楽器でも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、多くの買取業者は壊れた楽器でも査定可能です。ネック折れ・音が出ない・キズ・サビなどがあっても、修理可能な場合やパーツに価値がある場合は買取してもらえます。ネック折れの Gibson Les Paul Classic が50,000円で買い取られた実績があります（高く売れるドットコムの公開実績・2024年10月）。一方、島村楽器の店舗のように、音が出ない楽器を原則受け付けない店もあります。" } },
      { "@type": "Question", name: "壊れた楽器の買取相場はどのくらいですか？", acceptedAnswer: { "@type": "Answer", text: "ブランドと壊れ方で変わります。高く売れるドットコムが公開しているネック折れギターの買取実績は18件で750〜50,500円です（2026年12月28日確認）。Gibson は12,000〜50,500円、Epiphone の Les Paul Standard は750円でした。電装系の不具合や管楽器の故障品は、まとまった公開実績を確認できず、個別査定になります。" } },
      { "@type": "Question", name: "古い楽器は買取してもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、古い楽器は「ヴィンテージ」として高い価値を持つ場合があります。特に1950〜70年代のギター、管楽器、アコースティックピアノは、古いからこそ高額になる場合が少なくありません。年代物の楽器は、むしろ新品より高く売れることもあります。" } },
      { "@type": "Question", name: "どんな状態の楽器なら買取不可になりますか？", acceptedAnswer: { "@type": "Answer", text: "一般的に買取不可になるケースは、(1)ノーブランドの楽器で修理不能、(2)部品が大幅に欠損している、(3)カビや腐食が激しく衛生面で問題がある、などです。ただし、業者によって基準が異なるため、まずは査定に出してみることをおすすめします。" } },
      { "@type": "Question", name: "壊れた楽器を少しでも高く売るには？", acceptedAnswer: { "@type": "Answer", text: "壊れた楽器を高く売るには、(1)複数業者に査定依頼する（ヒカカク！で一括査定）、(2)壊れている箇所以外はクリーニングする、(3)付属品（ケース・保証書等）があれば揃える、(4)修理せずそのまま査定に出す（自己修理は逆効果の場合も）、の4つがポイントです。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】壊れた楽器・古い楽器の買取｜ジャンク品でも売れる？",
    datePublished: "2026-04-18",
    dateModified: "2026-12-28",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】壊れた楽器・古い楽器の買取｜ジャンク品でも売れる？相場とおすすめ業者3選\", \"item\": \"https://gakkikaitori-biyori.com/articles/kowareta-gakki-kaitori/\"}]}" }} />
    </>
  );
}

export default function KowaretaGakkiKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-kowareta-gakki.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-kowareta-gakki-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">壊れた楽器</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】壊れた楽器・古い楽器の買取｜ジャンク品でも売れる？相場とおすすめ業者3選
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            「壊れているから売れないだろう」と考えている方もいらっしゃいますが、ネック折れ・音が出ない・キズだらけの楽器でも買い取ってもらえるケースは多いのです。本記事では、壊れた楽器・古い楽器・ジャンク品が売れる理由、楽器別の買取相場、おすすめ業者3社を解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">壊れた楽器の買取例と、店ごとの扱い（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ネック折れの Gibson は、公開されている買取実績で<strong>12,000〜50,500円</strong>です。店によっては、音が出ない楽器を受け付けません。先に店の扱いを確認してください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">壊れた楽器の扱い（公式の案内）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">島村楽器（店舗）</td><td className="px-3 py-2">音が出ない、修理が必要など、通常の使用に支障がある楽器は店舗買取ができない。状態によっては買取できる場合もある</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">イシバシ楽器</td><td className="px-3 py-2">壊れてしまった楽器も、まずは相談を受け付ける</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">楽器の買取屋さん</td><td className="px-3 py-2">ジャンク楽器も買取。買い取れない物は処分代が必要になる場合がある</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ウリエル</td><td className="px-3 py-2">弦が壊れた楽器や保存状態が悪い楽器の相談を受け付ける</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/flow/shop/" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>・<a href="https://www.ishibashi.co.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器</a>・<a href="https://gakkikaitori.co.jp/faq/" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さん</a>・<a href="https://www.uriel-cuore.co.jp/instrument/" target="_blank" rel="nofollow noopener" className="underline">ウリエル</a>（2026年12月28日確認）。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#why" className="hover:underline">壊れた楽器が売れる3つの理由</a></li>
            <li><a href="#price" className="hover:underline">壊れた楽器の買取相場（楽器別）</a></li>
            <li><a href="#old" className="hover:underline">古い楽器・ヴィンテージ品の価値</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ買取業者3社比較</a></li>
            <li><a href="#tips" className="hover:underline">壊れた楽器を少しでも高く売るコツ</a></li>
            <li><a href="#ng" className="hover:underline">買取不可になるケース</a></li>
            <li><a href="#flow" className="hover:underline">壊れた楽器の買取の流れ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="why">壊れた楽器が売れる3つの理由</h2>

          <p>「壊れているのに売れるなんて信じられない」と思うかもしれませんが、楽器買取業界ではジャンク品の買取は珍しいことではありません。その理由は主に3つあります。</p>

          <h3>理由1: 修理して再販できる</h3>
          <p>買取業者には提携のリペアショップがあり、<strong>ネック折れやフレットの打ち替え、電装系の修理などを低コストで対応</strong>できます。修理後に中古品として再販することで利益が出るため、壊れた楽器でも買取可能なのです。特にGibsonのヘッド折れは修理技術が確立されており、修理後も十分な価値があります。</p>

          <h3>理由2: パーツ単体に価値がある</h3>
          <p>楽器本体が演奏不可能でも、<strong>ピックアップ、ペグ、ブリッジ、ネック、ボディなどのパーツ単体で需要</strong>があります。特にGibsonの純正PAFピックアップやFenderのヴィンテージパーツは、パーツ単体でも探している人がいます。</p>

          <h3>理由3: 海外市場での需要</h3>
          <p>日本国内で売れない状態の楽器でも、<strong>海外（特に東南アジア・南米）では需要が高い</strong>ケースがあります。現地では修理して安く販売する市場が成り立っているため、日本の買取業者が海外に輸出する場合もあります。</p>

          <CtaBox />

          <h2 id="price">壊れた楽器の買取相場（楽器別）</h2>

          <h3>ギター（ネック折れの買取実績）</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">楽器・状態</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取日</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson Firebird（ネック折れ・補修済み）</td><td className="px-3 py-2">50,000円</td><td className="px-3 py-2">2026年9月15日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson Les Paul Standard 1995年（ネック折れ・要修理）</td><td className="px-3 py-2">40,000円</td><td className="px-3 py-2">2026年8月17日</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Ibanez PS120（ネック折れ）</td><td className="px-3 py-2">5,000円</td><td className="px-3 py-2">2026年6月14日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson Les Paul Standard 1995年（ネック折れ）</td><td className="px-3 py-2">20,000円</td><td className="px-3 py-2">2025年1月18日</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson Les Paul Classic（ネック折れ）</td><td className="px-3 py-2">50,000円</td><td className="px-3 py-2">2024年10月31日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson ES-335（ネック折れ）</td><td className="px-3 py-2">50,000円</td><td className="px-3 py-2">2024年5月12日</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Martin D-35 1979年（ネック折れ）</td><td className="px-3 py-2">10,000円</td><td className="px-3 py-2">2015年9月24日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Epiphone Les Paul Standard（ネック折れ）</td><td className="px-3 py-2">750円</td><td className="px-3 py-2">2015年8月27日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.takakuureru.com/keyword/%E3%83%8D%E3%83%83%E3%82%AF%E6%8A%98%E3%82%8C%E3%80%80%E3%82%AE%E3%82%BF%E3%83%BC/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコムの買取実績（ネック折れ ギター）</a>（2026年12月28日確認）。同じページの18件は750〜50,500円でした。過去の実績なので、いまの査定額を約束するものではありません。</p>

          <h3>ピアノ（傷みのある個体の買取実績）</h3>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">ピアノ・状態</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U100 1994年製（鼠の被害）</td><td className="px-3 py-2">75,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ B113 2010年製（鼠の被害）</td><td className="px-3 py-2">30,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U3H 1976年製（鼠の被害）</td><td className="px-3 py-2">10,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U1H 1972年製（カビ）</td><td className="px-3 py-2">2,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U1H 1974年製（戻らない鍵盤あり）</td><td className="px-3 py-2">2,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カワイ AT22 1993年製（消音装置の接触不良）</td><td className="px-3 py-2">2,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：ピアノワンの買取実績（<a href="https://piano1.jp/item/old/" target="_blank" rel="nofollow noopener" className="underline">古いピアノ</a>・<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">アップライト</a>・<a href="https://piano1.jp/kanagawa/" target="_blank" rel="nofollow noopener" className="underline">神奈川</a>・<a href="https://piano1.jp/aichi/" target="_blank" rel="nofollow noopener" className="underline">愛知</a>。2026年12月28日確認）。古い機種は「有料引取費用」と書かれ、引き取りに費用がかかる場合もあります。</p>

          <h3>管楽器</h3>

          <p>キーの動作不良や凹みがある管楽器の買取額は、公開された実績を確認できませんでした。掲示なし（個別査定）です。型番と不具合の箇所を写真で伝えて、受け付けるかどうかから確認してください。</p>

          <CtaBox />

          <h2 id="old">古い楽器・ヴィンテージ品の価値</h2>

          <p>「古い＝価値がない」というのは大きな誤解です。楽器の世界では、<strong>古いからこそ価値が高くなる</strong>ケースが数多くあります。</p>

          <h3>ヴィンテージとして価値が高い楽器</h3>

          <ul>
            <li><strong>1950〜60年代のGibson・Fender</strong>: 年代物として扱われる代表例</li>
            <li><strong>戦前のMartin・Gibsonアコギ</strong>: 収集の対象になる</li>
            <li><strong>ヴィンテージのSelmerサックス</strong>: Mark VI など</li>
            <li><strong>ヴィンテージシンセサイザー</strong>: Roland、KORG、Moogなどのアナログシンセ</li>
          </ul>

          <p>年代物の金額は、個体ごとの差が大きいので個別査定で確認してください。</p>

          <h3>古くても価値がつきにくい楽器</h3>

          <ul>
            <li>ノーブランドの入門用楽器</li>
            <li>大量生産の安価なモデル</li>
            <li>重大な破損があり修理困難なもの</li>
            <li>カビや腐食が激しいもの</li>
          </ul>

          <p>判断に迷う場合は、<strong>まずはヒカカク！で無料査定を依頼</strong>してください。意外な高額査定がつくことがあります。</p>

          <CtaBox />

          <h2 id="comparison">壊れた楽器・ジャンク品の買取おすすめ3社</h2>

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
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ジャンク品対応</td><td className="px-4 py-3">業者による</td><td className="px-4 py-3">対応（状態問わず）</td><td className="px-4 py-3">対応（状態問わず）</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">複数社比較で最高値</td><td className="px-4 py-3 text-gold-dark font-bold">状態を問わず査定に対応</td><td className="px-4 py-3 text-gold-dark font-bold">壊れた大型楽器も出張</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 壊れた楽器こそ複数社比較が重要</h3>
          <ServiceCapture id="hikakaku" />
          <p>壊れた楽器は業者によって査定基準が大きく異なります。修理して再販できると判断する業者と、パーツ取りとしてしか評価しない業者では、<strong>査定額が変わります</strong>。ヒカカク！で一括査定し、最も高く評価してくれる業者を見つけてください。</p>

          <h3>ティファナ ── 状態を問わず気軽に査定</h3>
          <ServiceCapture id="tifana" />
          <p>ティファナは状態を問わず査定を受け付けており、<strong>壊れた楽器やジャンク品でも気軽に査定依頼</strong>できます。「値段がつくかわからない」という楽器こそ、まずティファナに相談してください。</p>

          <h3>ウリエル ── 壊れた大型楽器も出張対応</h3>
          <ServiceCapture id="uriel" />
          <p>壊れたピアノやドラムセットなど、<strong>運搬が難しい壊れた大型楽器はウリエルの出張買取が最適</strong>です。搬出も査定士が行ってくれるため、自分で運ぶ必要がありません。</p>

          <CtaBox />

          <h2 id="tips">壊れた楽器を少しでも高く売るための4つのコツ</h2>

          <h3>コツ1: 自分で修理しない</h3>
          <p><strong>素人修理は逆効果になる場合が多くあります</strong>。特にギターのネック折れを自分で接着したり、管楽器の凹みを自分で直そうとすると、修理跡が残って余計に価値が下がります。壊れた状態のまま査定に出してください。</p>

          <h3>コツ2: 壊れていない部分はクリーニング</h3>
          <p>壊れた楽器でも、<strong>壊れていない部分をきれいにする</strong>ことで印象が良くなります。ホコリを拭き取り、ケースの中もきれいにしておいてください。</p>

          <h3>コツ3: 付属品を揃える</h3>
          <p>壊れた楽器でも、<strong>純正ケース・保証書・付属品があれば査定額がアップ</strong>します。特にGibsonやFenderの純正ハードケースは、ケースだけでも価値があります。</p>

          <h3>コツ4: 必ず複数社に査定を依頼</h3>
          <p>壊れた楽器は特に業者間で評価が分かれるため、<strong>ヒカカク！で一括査定して最低3社は比較</strong>してください。「買取不可」の業者と「数万円つく」業者が混在することは珍しくありません。</p>

          <CtaBox />

          <h2 id="ng">買取不可になるケース</h2>

          <p>壊れた楽器でも多くの場合は買取可能ですが、以下のケースは買取不可になる可能性があります。</p>

          <ul>
            <li><strong>ノーブランドで修理不能</strong>: 修理費用が楽器の価値を上回る場合</li>
            <li><strong>部品が大幅に欠損</strong>: ネック・ボディなど主要パーツがない場合</li>
            <li><strong>カビ・腐食が激しい</strong>: 衛生面で問題がある場合</li>
            <li><strong>盗品の疑い</strong>: シリアルナンバーが削られている等</li>
          </ul>

          <p>ただし、これらの基準は業者によって異なるため、<strong>諦める前にまずは査定に出してみること</strong>をおすすめします。ヒカカク！なら無料で複数業者に一括査定依頼ができます。</p>

          {/* 買取の流れ */}
          <h2 id="flow">壊れた楽器の買取の流れ</h2>

          <p>壊れた楽器やジャンク品でも、通常の楽器と同じ流れで買取に出せます。特別な手続きは不要です。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">破損状態を正確に伝えて査定申し込み</h3><p className="text-sm text-warm-gray">「ネックが折れている」「音が出ない」「鍵盤が動かない」など、破損状態を具体的に伝えてください。写真を添えるとより正確な仮査定額が出ます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">複数社の見積もりを比較</h3><p className="text-sm text-warm-gray">ジャンク品は業者によって評価が大きく異なります。ヒカカク！で一括査定し、壊れた楽器の買取に強い業者を見つけてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定・買取成立</h3><p className="text-sm text-warm-gray">実物確認で修理可能かどうかを判断。パーツ取りとしての価値もあるため、壊れていても、0円になることは多くありません。</p></div>
            </div>
          </div>

          <p>壊れた楽器を<strong>捨てる前に必ず査定に出してください</strong>。処分費用がかかる大型楽器（ピアノ、ドラムセットなど）の場合、買い取ってもらえるだけでも大きなメリットです。</p>

          <CtaBox />

          <h2 id="faq">壊れた楽器の買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れた楽器でも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、多くの買取業者は壊れた楽器でも査定可能です。修理可能な場合やパーツに価値がある場合は買取してもらえます。ネック折れの Gibson Les Paul Classic が50,000円で買い取られた実績があります（高く売れるドットコムの公開実績・2024年10月）。一方、島村楽器の店舗のように、音が出ない楽器を原則受け付けない店もあります。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れた楽器の買取相場はどのくらいですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                ブランドと壊れ方で変わります。高く売れるドットコムが公開しているネック折れギターの買取実績は18件で750〜50,500円です（2026年12月28日確認）。Gibson は12,000〜50,500円、Epiphone の Les Paul Standard は750円でした。電装系の不具合や管楽器の故障品は、まとまった公開実績を確認できず、個別査定になります。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古い楽器は買取してもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、古い楽器は「ヴィンテージ」として高い価値を持つ場合があります。特に1950〜70年代のギター、管楽器、アコースティックピアノは、古いからこそ高額になる場合が少なくありません。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">どんな状態の楽器なら買取不可ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                ノーブランドの楽器で修理不能、部品が大幅に欠損、カビや腐食が激しいなどの場合は買取不可になることがあります。ただし基準は業者により異なるため、まずは査定に出してみることをおすすめします。
              </div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れた楽器を少しでも高く売るには？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                (1)複数業者に査定依頼する、(2)壊れている箇所以外はクリーニングする、(3)付属品があれば揃える、(4)自分で修理せずそのまま査定に出す、の4つがポイントです。特に自己修理は逆効果になることが多いので注意。
              </div>
            </details>
          </div>

          <h2>まとめ：壊れた楽器も捨てずにまず査定を</h2>

          <p>壊れた楽器・古い楽器・ジャンク品でも、<strong>ブランドやモデルによっては驚くほどの価値がある</strong>ことがあります。「どうせ売れないだろう」と捨ててしまう前に、まずは無料査定を試してください。</p>

          <ul>
            <li><strong>複数社で比較したい</strong> → ヒカカク！で一括査定</li>
            <li><strong>状態が悪くても相談したい</strong> → ティファナで査定</li>
            <li><strong>壊れた大型楽器を売りたい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定は無料。壊れた楽器があれば、諦める前にまず一度査定に出してください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="kowareta-gakki-kaitori"
          relatedSlugs={["kabi-gakki-kaitori", "ihin-gakki-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "guitar-kaitori", "saxophone-kaitori", "drum-kaitori", "furui-denshi-piano-kaitori"]}
        />
      </article>
    </>
  );
}
