import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/conn-kaitori/' },
  title: "【2026年最新】コーン（C.G.Conn）買取おすすめ3社比較｜管楽器の相場と価値",
  description: "コーン（C.G.Conn）の買取価格は、ホルン8Dが26.6万〜39.8万円、トロンボーン88HRが12.1万〜19.0万円（島村楽器の掲示・2026年12月27日確認）。イシバシ楽器との比較表、62H・88Hの買取実績、6M・10Mなどヴィンテージの落札額を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">コーン買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "コーンの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ホルン 8D が7.6万〜39.8万円、トロンボーン 88HR が9.4万〜19.0万円、トランペット 1B（銀メッキ）が5.4万〜9.1万円、アルトサックス CAS280 が4.5万〜6.2万円です。状態と店で変わります。" } },
      { "@type": "Question", name: "ヴィンテージは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "モデルと状態によります。6M・10M などは店の掲示価格がなく個別査定です。ヤフオクの落札額では、6M が7.6万〜13.6万円、10M が16.4万〜19.8万円でした（2026年7月〜12月。買取額ではありません）。" } },
      { "@type": "Question", name: "ラッカーが剥げていても売れますか？", acceptedAnswer: { "@type": "Answer", text: "ラッカーの剥がれは状態として査定に反映されますが、それだけで買取不可とは限りません。写真を添えて、塗り直しの有無も一緒に伝えてください。" } },
      { "@type": "Question", name: "マウスピースも査定対象ですか？", acceptedAnswer: { "@type": "Answer", text: "ヴィンテージのマウスピースは別途評価されることがあります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "査定は3社とも無料です。返送料など条件が業者で異なる項目は、申し込み前にご確認ください。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】コーン（C.G.Conn）買取おすすめ3社比較｜管楽器の相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】コーン（C.G.Conn）買取おすすめ3社比較｜管楽器の相場と価値", item: "https://gakkikaitori-biyori.com/articles/conn-kaitori/" },
  ] };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumb) }} />
  </>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">お持ちの楽器の買取価格を確認する</p>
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

export default function ConnKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-saxophone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-saxophone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">コーン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】コーン（C.G.Conn）買取おすすめ3社比較｜管楽器の相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">コーン（C.G. Conn）の管楽器を売りたい方へ。ヴィンテージサックス（6M・10M・Chu Berry等）、トロンボーン、トランペットの価値、状態や年代による査定差を解説します。アメリカの老舗管楽器メーカーで、ヴィンテージ個体に高い需要があります。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">コーン（C.G.Conn）の買取価格表（2社の掲示・2026年12月27日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">コーンの管楽器でいちばん高く掲示されているのは<strong>フレンチホルンで、8D は島村楽器の Aランクが398,000円</strong>です。トロンボーンの定番 88HR は島村楽器19万円・イシバシ楽器14万円、トランペットのヴィンテージワン（1B 系）は6万〜11万円、学生向けのアルトサックス CAS280 は6万2千円が上限の目安です。ホルンの 8D は、イシバシ楽器では 8D が116,000円、8D ER が182,500円と分かれていて、店によって20万円以上の差が出ます。1社だけで決めないことが大切です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">種類</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ホルン</td><td className="px-3 py-2">8D</td><td className="px-3 py-2">¥398,000／¥332,000／¥266,000</td><td className="px-3 py-2">¥116,000／¥101,000／¥76,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ホルン</td><td className="px-3 py-2">8D ER</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥182,500／¥131,400／¥98,500</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ホルン</td><td className="px-3 py-2">8DS（ベルが外せる）</td><td className="px-3 py-2">¥417,000／¥347,000／¥278,000</td><td className="px-3 py-2">¥280,000／¥240,000／¥200,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ホルン</td><td className="px-3 py-2">6D</td><td className="px-3 py-2">¥328,000／¥274,000／¥219,000</td><td className="px-3 py-2">¥131,200／¥94,500／¥70,800</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ホルン</td><td className="px-3 py-2">7DS</td><td className="px-3 py-2">¥382,000／¥318,000／¥254,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">88HR</td><td className="px-3 py-2">¥190,000／¥155,000／¥121,000</td><td className="px-3 py-2">¥140,000／¥116,000／¥94,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">88HRCL</td><td className="px-3 py-2">¥271,000／¥222,000／¥172,000</td><td className="px-3 py-2">¥131,000／¥94,300／¥70,700</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">88HO</td><td className="px-3 py-2">¥88,000／¥72,000／¥56,000</td><td className="px-3 py-2">¥58,000／¥49,000／¥37,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">88H</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥58,000／¥49,000／¥37,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">112HR（バス）</td><td className="px-3 py-2">¥188,000／¥154,000／¥119,000</td><td className="px-3 py-2">¥132,500／¥95,400／¥71,500</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">62HR（バス）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥148,700／¥107,100／¥80,300</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">100HY</td><td className="px-3 py-2">¥148,000／¥121,000／¥94,000</td><td className="px-3 py-2">¥77,500／¥55,800／¥41,800</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トロンボーン</td><td className="px-3 py-2">52HR</td><td className="px-3 py-2">¥153,000／¥125,000／¥97,000</td><td className="px-3 py-2">¥52,500／¥37,800／¥28,300</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トランペット</td><td className="px-3 py-2">1B ヴィンテージワン（銀メッキ）</td><td className="px-3 py-2">¥91,000／¥74,000／¥58,000</td><td className="px-3 py-2">¥74,000／¥64,000／¥54,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">トランペット</td><td className="px-3 py-2">1BR ヴィンテージワン</td><td className="px-3 py-2">¥90,000／¥74,000／¥57,000</td><td className="px-3 py-2">¥74,000／¥64,000／¥54,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">トランペット</td><td className="px-3 py-2">1BS（スターリングシルバーベル）</td><td className="px-3 py-2">¥111,000／¥91,000／¥70,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">フリューゲルホルン</td><td className="px-3 py-2">1FR</td><td className="px-3 py-2">¥113,000／¥93,000／¥72,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アルトサックス</td><td className="px-3 py-2">CAS280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥62,000／¥54,000／¥45,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">テナーサックス</td><td className="px-3 py-2">CTS280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥66,000／¥57,000／¥48,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ソプラノサックス</td><td className="px-3 py-2">CSS280R</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥69,000／¥59,000／¥49,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バリトンサックス</td><td className="px-3 py-2">CBS280</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥149,000／¥124,000／¥99,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=8&amp;inst=&amp;brand=860&amp;model=&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索（コーン・32件）</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=C.G.CONN&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。島村楽器の掲示にサックスはありませんでした。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">コーンの買取相場を種類別に見る</h2>
          <p>コーン（C.G.Conn）は、ホルン・トロンボーン・トランペット・サックスで査定の見られ方が違います。店の掲示額、公開されている買取事例、オークションの落札額を分けて整理しました。</p>

          <h3>トロンボーン（88H・62H・112H など）</h3>
          <p>88H は同じ「88」でも、88HO・88HR・88HRCL のように末尾の記号で仕様が分かれ、島村楽器の Aランクで88,000円〜293,000円まで開きます。申し込みのときは、ベルや管に刻まれた型番を記号まで伝えてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">公開されている価格・実績</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">出典</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">88HR 系</td><td className="px-3 py-2">中古品 ¥100,000／美品 ¥120,000／新品同様 ¥145,000</td><td className="px-3 py-2"><a href="https://www.gakkikaitori.com/price/wind/trombone.html" target="_blank" rel="nofollow noopener" className="underline">Qsic（クジック）の買取価格表</a></td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">112HR</td><td className="px-3 py-2">中古品 ¥127,500／美品 ¥159,500／新品同様 ¥185,500</td><td className="px-3 py-2"><a href="https://www.gakkikaitori.com/price/wind/trombone.html" target="_blank" rel="nofollow noopener" className="underline">Qsic の買取価格表</a></td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">62HR-CL</td><td className="px-3 py-2">中古品 ¥243,000／美品 ¥301,000／新品同様 ¥348,000</td><td className="px-3 py-2"><a href="https://www.gakkikaitori.com/price/wind/trombone.html" target="_blank" rel="nofollow noopener" className="underline">Qsic の買取価格表</a></td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">88H</td><td className="px-3 py-2">4.0万〜15.0万円（実績 13.0万円）</td><td className="px-3 py-2"><a href="https://synalish.com/brass_instrument/trombone/conn_trombone.html" target="_blank" rel="nofollow noopener" className="underline">シナリッシュ</a></td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">62H</td><td className="px-3 py-2">9.0万〜17.0万円（実績 15.0万円）</td><td className="px-3 py-2"><a href="https://synalish.com/brass_instrument/trombone/conn_trombone.html" target="_blank" rel="nofollow noopener" className="underline">シナリッシュ</a></td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">62H</td><td className="px-3 py-2">実績 ¥160,000（2026年12月6日・神奈川県）</td><td className="px-3 py-2"><a href="https://www.gakki-takakuureru.com/articles/356/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム</a></td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">88H</td><td className="px-3 py-2">実績 ¥100,000（2026年11月1日・広島県）</td><td className="px-3 py-2"><a href="https://www.gakki-takakuureru.com/articles/356/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム</a></td></tr>
              </tbody>
            </table>
          </div>
          <p>ほかのメーカーとの比較は<Link href="/articles/trombone-kaitori/" className="text-accent-dark underline">トロンボーンの買取相場</Link>で確認できます。</p>

          <h3>ホルン（8D・6D）</h3>
          <p>楽器の買取屋さんの買取事例では、コーンのホルンが167,000円（2025年3月・富山県）、148,000円（2024年1月・熊本県）、105,000円（2025年7月・愛知県）で成立しています。ベルが外せる 8DS・6DS は、同じ系統の外せない型より島村楽器の掲示額が19,000円〜40,000円高くなっています。アレキサンダーやヤマハの掲示額は<Link href="/articles/horn-kaitori/" className="text-accent-dark underline">ホルンの買取相場</Link>にまとめています。</p>

          <h3>ヴィンテージのサックス（6M・10M・New Wonder など）</h3>
          <p>6M・10M・12M などの古いサックスは、島村楽器・イシバシ楽器とも掲示価格がなく、個別の査定です。参考として、直近約半年のヤフオクの落札額を載せます。<strong>落札額は個人や業者が買った値段で、店の買取額ではありません</strong>。店は整備費と販売の利益を見込むため、買取額はこれより低くなるのが普通です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">落札日</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">6M（アルト）</td><td className="px-3 py-2">¥76,000・¥127,000・¥136,000</td><td className="px-3 py-2">2026年10月17日・8月22日・12月23日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">10M（テナー）</td><td className="px-3 py-2">¥163,900・¥198,000</td><td className="px-3 py-2">2026年7月15日・7月6日</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">12M（バリトン・銀）</td><td className="px-3 py-2">¥596,200</td><td className="px-3 py-2">2026年10月8日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">New Wonder II（アルト）</td><td className="px-3 py-2">¥152,001</td><td className="px-3 py-2">2026年9月13日</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Cメロディサックス</td><td className="px-3 py-2">¥68,530・¥155,000</td><td className="px-3 py-2">2026年12月24日・7月3日</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">88H（トロンボーン・ジャンク1件を除く20件）</td><td className="px-3 py-2">¥80,111〜¥311,410（中央値 約¥147,000）</td><td className="px-3 py-2">2026年7月〜12月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=CONN+6M" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場</a>（2026年12月27日確認）。状態・付属品・整備の有無は1点ごとに違います。</p>
          <p>現行に近いサックスの掲示額は<Link href="/articles/saxophone-kaitori/" className="text-accent-dark underline">サックスの買取相場</Link>、セルマーとの違いは<Link href="/articles/selmer-kaitori/" className="text-accent-dark underline">セルマーの買取価格</Link>を見てください。</p>

          <h3>楽器の買取屋さんの事例の幅</h3>
          <p><a href="https://gakkikaitori.co.jp/purchase/category/?maker=conn" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さん</a>には、コーンの管楽器が32件掲載されています。最低15,500円、中間72,000円、最高167,000円で、種類別の中間はホルン（9件）130,000円、トロンボーン（17件）69,250円です（2026年12月27日確認）。アルトサックスは63,000円（2025年6月・東京都）の事例がありました。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>コーンを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>機種・年代（ヴィンテージ6M/10M等は高評価）</li>
            <li>彫刻（エングレービング）・仕上げ</li>
            <li>凹み・詰まり・動作の正常性</li>
            <li>オリジナルラッカーの残存</li>
            <li>ケース・マウスピースなど付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>コーンの売却には、以下の3サービスの活用がおすすめです。いずれも査定は無料です。返送料など条件が業者で異なる項目は、申し込み前にご確認ください。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店舗は東京都・埼玉県のみです。宅配買取は2026年12月26日時点で受付中です（公式サイト）。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 同じ型番でも店によって掲示額に差があります。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">コーン買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">コーンの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ホルン 8D が7.6万〜39.8万円、トロンボーン 88HR が9.4万〜19.0万円、トランペット 1B（銀メッキ）が5.4万〜9.1万円、アルトサックス CAS280 が4.5万〜6.2万円です。状態と店で変わります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヴィンテージは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルと状態によります。6M・10M などは店の掲示価格がなく個別査定です。ヤフオクの落札額では、6M が7.6万〜13.6万円、10M が16.4万〜19.8万円でした（2026年7月〜12月。買取額ではありません）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ラッカーが剥げていても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ラッカーの剥がれは状態として査定に反映されますが、それだけで買取不可とは限りません。写真を添えて、塗り直しの有無も一緒に伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">マウスピースも査定対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ヴィンテージのマウスピースは別途評価されることがあります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">査定は3社とも無料です。返送料など条件が業者で異なる項目は、申し込み前にご確認ください。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="conn-kaitori" relatedSlugs={["saxophone-kaitori", "trumpet-kaitori", "trombone-kaitori", "selmer-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
