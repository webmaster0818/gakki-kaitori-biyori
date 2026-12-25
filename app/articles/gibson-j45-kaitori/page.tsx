import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gibson-j45-kaitori/' },
  title: "ギブソン J-45の買取相場｜Standard・50s・60sなど掲示価格170型番と年代別の落札額【2026年12月】",
  description: "ギブソン J-45の買取価格を島村楽器の掲示170型番で比較。J-45 Standardは状態により12.3万〜20.1万円、50s Originalは13.9万〜22.8万円（2026年12月25日確認）。1950〜70年代のヴィンテージの落札額、エピフォン版との差、状態ランクによる下がり幅も整理しました。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ギブソン J-45買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ギブソンJ-45の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示（2026年12月25日確認）では、J-45 Standardが123,000〜201,000円、50s J-45 Originalが139,000〜228,000円です（Cランク〜Aランク）。ギブソンのJ-45 170型番のAランク中央値は157,000円です。" } },
      { "@type": "Question", name: "ヴィンテージのJ-45は高いですか？", acceptedAnswer: { "@type": "Answer", text: "年代によって大きく違います。ヤフオクの落札額（2026年6月〜12月）では、1952年製が880,000円と704,000円、1963年製が425,000円、1976年製のJ-45/50が137,666円でした。業者の買取額とは異なります。" } },
      { "@type": "Question", name: "ブリッジ剥がれがあっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ブリッジ剥がれ・トップ割れは減額要因ですが、修復前提でも需要があります。" } },
      { "@type": "Question", name: "ピックアップを付けていると不利ですか？", acceptedAnswer: { "@type": "Answer", text: "致命的ではありませんが、オリジナル状態が最も高評価です。後付けの場合は申告してください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "ギブソン J-45の買取相場｜Standard・50s・60sなど掲示価格170型番と年代別の落札額【2026年12月】", datePublished: "2026-06-05", dateModified: "2026-12-25", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ギブソン J-45の買取相場｜Standard・50s・60sなど掲示価格170型番と年代別の落札額【2026年12月】", item: "https://gakkikaitori-biyori.com/articles/gibson-j45-kaitori/" },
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

export default function GibsonJ45KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-acoustic-guitar.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-acoustic-guitar-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ギブソン J-45買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">ギブソン J-45の買取相場｜Standard・50s・60sなど掲示価格170型番と年代別の落札額【2026年12月】</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ギブソン J-45を売りたい方へ。島村楽器が掲示している J-45 170型番の買取価格を、Standard・50s/60s・Studio などモデル別に整理しました。1950〜70年代のヴィンテージの落札額と、状態による査定額の差もまとめています。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月25日</p>
        </header>

        <ModelSpotPriceCard slug="gibson-j45-kaitori" modelName="Gibson J-45" />

        <div className="article-body">

          <h2 id="souba">ギブソン J-45の買取価格（170型番の掲示・2026年12月25日確認）</h2>
          <p><strong>現行の J-45 Standard の掲示買取価格は、状態のよい順に201,000円・167,000円・123,000円</strong>です（島村楽器のA・B・Cランク）。ギブソンの J-45 は170型番が掲示されていて、Aランクの中央値は157,000円、範囲は81,000円〜556,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番（掲示の表記）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A（新品同様）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">B（多少の傷）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">C（使用感あり）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">1942 Banner J-45 Heavy Aged</td><td className="px-3 py-2">¥556,000</td><td className="px-3 py-2">¥463,000</td><td className="px-3 py-2">¥340,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Custom</td><td className="px-3 py-2">¥371,000</td><td className="px-3 py-2">¥309,000</td><td className="px-3 py-2">¥227,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Standard Rosewood</td><td className="px-3 py-2">¥258,000</td><td className="px-3 py-2">¥215,000</td><td className="px-3 py-2">¥157,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">50s J-45 Original（EB）</td><td className="px-3 py-2">¥228,000</td><td className="px-3 py-2">¥190,000</td><td className="px-3 py-2">¥139,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">60s J-45 Original AJ（EB）</td><td className="px-3 py-2">¥214,000</td><td className="px-3 py-2">¥178,000</td><td className="px-3 py-2">¥130,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Standard</td><td className="px-3 py-2">¥201,000</td><td className="px-3 py-2">¥167,000</td><td className="px-3 py-2">¥123,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Standard（EB）</td><td className="px-3 py-2">¥175,000</td><td className="px-3 py-2">¥146,000</td><td className="px-3 py-2">¥107,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Faded 50s</td><td className="px-3 py-2">¥172,000</td><td className="px-3 py-2">¥143,000</td><td className="px-3 py-2">¥104,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">1960s J-45 Adjustable Saddle（VCS）</td><td className="px-3 py-2">¥172,000</td><td className="px-3 py-2">¥143,000</td><td className="px-3 py-2">¥105,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Studio Rosewood（ANT）</td><td className="px-3 py-2">¥160,000</td><td className="px-3 py-2">¥133,000</td><td className="px-3 py-2">¥98,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">2019 Model J-45 Standard（VS）</td><td className="px-3 py-2">¥155,000</td><td className="px-3 py-2">¥129,000</td><td className="px-3 py-2">¥94,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Studio Walnut（ANT）</td><td className="px-3 py-2">¥154,000</td><td className="px-3 py-2">¥128,000</td><td className="px-3 py-2">¥94,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 Special</td><td className="px-3 py-2">¥139,000</td><td className="px-3 py-2">¥116,000</td><td className="px-3 py-2">¥85,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">1950s J-45（TB）</td><td className="px-3 py-2">¥136,000</td><td className="px-3 py-2">¥113,000</td><td className="px-3 py-2">¥83,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">2013 J-45 Standard（VS）</td><td className="px-3 py-2">¥134,000</td><td className="px-3 py-2">¥112,000</td><td className="px-3 py-2">¥82,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">J-45 True Vintage（VS）</td><td className="px-3 py-2">¥106,000</td><td className="px-3 py-2">¥89,000</td><td className="px-3 py-2">¥65,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Gibson</td><td className="px-3 py-2">2019 Model J-45 Studio（WNB）</td><td className="px-3 py-2">¥105,000</td><td className="px-3 py-2">¥88,000</td><td className="px-3 py-2">¥64,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Epiphone</td><td className="px-3 py-2">Masterbilt J-45</td><td className="px-3 py-2">¥43,000</td><td className="px-3 py-2">¥35,000</td><td className="px-3 py-2">¥24,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Epiphone</td><td className="px-3 py-2">J-45</td><td className="px-3 py-2">¥36,000</td><td className="px-3 py-2">¥29,000</td><td className="px-3 py-2">¥20,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Orville by Gibson</td><td className="px-3 py-2">J-45</td><td className="px-3 py-2">¥59,000</td><td className="px-3 py-2">¥53,000</td><td className="px-3 py-2">¥48,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=J-45&num=100&pg=1" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 買取価格検索（J-45）</a>（2026年12月25日確認・検索結果203件のうちギブソン170件・エピフォン18件・オービル2件ほかから主な20件）。税込の目安で買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。付属品の欠品や修理・調整が必要な場合は減額されます。</p>
          <ul>
            <li><strong>状態による差</strong>：ギブソン170件の中央値で、BランクはAランクの約83%、Cランクは約61%です。</li>
            <li><strong>同じ「J-45 Standard」でも金額が違う</strong>：色や年式の表記が付いた行は別の金額で、「J-45 Standard」は201,000円、「J-45 Standard（EB）」は175,000円、「2013 J-45 Standard（VS）」は134,000円です（Aランク）。ラベルの型番・製造年・色を伝えると、査定額のずれを減らせます。</li>
            <li><strong>「50s」「1960s」は復刻モデルの名前</strong>：表の50s・1950s・60s・1960sは、その年代の仕様を再現したモデルです。当時作られた個体の金額ではありません。</li>
          </ul>

          <h2 id="vintage">ヴィンテージの J-45 はいくらか（年代別の落札額）</h2>
          <p>実際に1950〜70年代に作られた個体は、店の掲示価格の一覧に載っていません。ヤフオクで落札された J-45 は、<strong>1952年製が880,000円と704,000円、1963年製が425,000円、1976年製（J-45/50）が137,666円</strong>でした（2026年6月28日〜12月25日の落札・当サイト調べ）。個人間の取引価格なので、業者の買取額とは異なります。</p>
          <p>ほかの機種を含む年代別の集計は<Link href="/articles/gibson-kaitori/" className="text-accent-dark underline">ギブソンの買取価格一覧</Link>に掲載しています。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ギブソン J-45を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造年（1950年代・1960年代の個体と、その年代の名を付けた復刻モデルは別の扱い）</li>
            <li>トップの割れ・ブリッジ剥がれ・ネックの状態</li>
            <li>オリジナル度（リフィニッシュ・パーツ交換・修理歴）</li>
            <li>サンバースト/ナチュラル等のカラー、付属ケース</li>
            <li>ピックアップ後付けの有無（オリジナルが高評価）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ギブソン J-45の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭買取に対応しています（宅配買取は一時停止中・2026年12月15日確認）。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … 業者により査定額は数千〜数万円変わります。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ギブソン J-45買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ギブソンJ-45の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示（2026年12月25日確認）では、J-45 Standardが123,000〜201,000円、50s J-45 Originalが139,000〜228,000円です（Cランク〜Aランク）。ギブソンのJ-45 170型番のAランク中央値は157,000円です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヴィンテージのJ-45は高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">年代によって大きく違います。ヤフオクの落札額（2026年6月〜12月）では、1952年製が880,000円と704,000円、1963年製が425,000円、1976年製のJ-45/50が137,666円でした。業者の買取額とは異なります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ブリッジ剥がれがあっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ブリッジ剥がれ・トップ割れは減額要因ですが、修復前提でも需要があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ピックアップを付けていると不利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">致命的ではありませんが、オリジナル状態が最も高評価です。後付けの場合は申告してください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲載3社は査定・出張・送料・キャンセルすべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="gibson-j45-kaitori" relatedSlugs={["gibson-kaitori", "acoustic-guitar-kaitori", "martin-d28-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
