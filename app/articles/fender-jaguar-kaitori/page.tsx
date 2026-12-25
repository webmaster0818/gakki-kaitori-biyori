import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/fender-jaguar-kaitori/' },
  title: "フェンダー ジャガーの買取相場｜American・日本製・Playerなど買取価格64型番【2026年12月】",
  description: "フェンダー ジャガーの買取価格を島村楽器の掲示64型番で比較。American Vintage 65は17.3万円、日本製 Traditional 60sは7.4万円、Player IIは5.5万円、カート・コバーンモデルは10.9万〜12.8万円（2026年12月25日確認）。ジャグスタングの扱いも記載。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">フェンダー ジャガー買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ジャガーの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示（2026年12月25日確認・Aランク）では、名前に American が付くモデルが97,000〜173,000円、日本製が53,000〜83,000円、Player 系が38,000〜77,000円です。Cランクになると、Aランクの約56%になります。" } },
      { "@type": "Question", name: "ショートスケールは査定で不利ですか？", acceptedAnswer: { "@type": "Answer", text: "いいえ。ジャガー固有の仕様であり、不利にはなりません。むしろこのモデルを求める層が一定数いるため需要は安定しています。" } },
      { "@type": "Question", name: "スイッチの接触不良があっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ジャガーは多機能スイッチが特徴で接触不良が出やすい箇所ですが、軽度であれば査定額への影響は限定的です。" } },
      { "@type": "Question", name: "Kurt Cobainモデルなどシグネチャーも対象ですか？", acceptedAnswer: { "@type": "Answer", text: "はい。島村楽器の掲示（Aランク）では、Kurt Cobain Jaguar が109,000円、同 NOS が128,000円、Johnny Marr Jaguar が152,000円です。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "フェンダー ジャガーの買取相場｜American・日本製・Playerなど買取価格64型番【2026年12月】", datePublished: "2026-06-05", dateModified: "2026-12-25", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "フェンダー ジャガーの買取相場｜American・日本製・Playerなど買取価格64型番【2026年12月】", item: "https://gakkikaitori-biyori.com/articles/fender-jaguar-kaitori/" },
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

export default function FenderJaguarKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-offset.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-offset-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">フェンダー ジャガー買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">フェンダー ジャガーの買取相場｜American・日本製・Playerなど買取価格64型番【2026年12月】</h1>
          <p className="text-warm-gray text-sm leading-relaxed">フェンダー ジャガーを売りたい方へ。島村楽器が掲示しているジャガー64型番の買取価格を、American・日本製・Player などシリーズ別に整理しました。シグネチャーモデルやジャグスタングの扱い、スイッチ類やブリッジの状態が査定に与える影響もまとめています。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月25日</p>
        </header>

        <ModelSpotPriceCard slug="fender-jaguar-kaitori" modelName="Fender Jaguar" />

        <div className="article-body">

          <h2 id="souba">ジャガーの買取価格（64型番の掲示・2026年12月25日確認）</h2>
          <p><strong>状態のよいジャガーの掲示買取価格は、名前に American が付くモデルが97,000円〜173,000円、日本製（Made in Japan など）が53,000円〜83,000円、Player 系が38,000円〜77,000円</strong>です（島村楽器のAランク＝新品同様）。スクワイヤーのジャガーは18,000円〜35,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番（掲示の表記）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">A（新品同様）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">B（多少の傷）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">C（使用感あり）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">60th Anniversary Ultra Luxe Jaguar</td><td className="px-3 py-2">¥180,000</td><td className="px-3 py-2">¥146,000</td><td className="px-3 py-2">¥101,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">American Vintage 65 Jaguar</td><td className="px-3 py-2">¥173,000</td><td className="px-3 py-2">¥141,000</td><td className="px-3 py-2">¥97,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Johnny Marr Jaguar</td><td className="px-3 py-2">¥152,000</td><td className="px-3 py-2">¥123,000</td><td className="px-3 py-2">¥85,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">American Original 60s Jaguar</td><td className="px-3 py-2">¥133,000</td><td className="px-3 py-2">¥108,000</td><td className="px-3 py-2">¥74,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Kurt Cobain Jaguar NOS</td><td className="px-3 py-2">¥128,000</td><td className="px-3 py-2">¥104,000</td><td className="px-3 py-2">¥72,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">American Vintage 62 Jaguar</td><td className="px-3 py-2">¥116,000</td><td className="px-3 py-2">¥94,000</td><td className="px-3 py-2">¥65,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Kurt Cobain Jaguar</td><td className="px-3 py-2">¥109,000</td><td className="px-3 py-2">¥89,000</td><td className="px-3 py-2">¥61,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Vintera II 70s Jaguar（BLK）</td><td className="px-3 py-2">¥98,000</td><td className="px-3 py-2">¥79,000</td><td className="px-3 py-2">¥55,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">American Professional Jaguar</td><td className="px-3 py-2">¥97,000</td><td className="px-3 py-2">¥79,000</td><td className="px-3 py-2">¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Vintera 60s Jaguar</td><td className="px-3 py-2">¥86,000</td><td className="px-3 py-2">¥70,000</td><td className="px-3 py-2">¥48,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Made in Japan Traditional Late 60s Jaguar（Black）</td><td className="px-3 py-2">¥79,000</td><td className="px-3 py-2">¥64,000</td><td className="px-3 py-2">¥44,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Classic Player Jaguar Special</td><td className="px-3 py-2">¥77,000</td><td className="px-3 py-2">¥62,000</td><td className="px-3 py-2">¥43,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Made in Japan Traditional 60s Jaguar</td><td className="px-3 py-2">¥74,000</td><td className="px-3 py-2">¥60,000</td><td className="px-3 py-2">¥41,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Jaguar Special</td><td className="px-3 py-2">¥66,000</td><td className="px-3 py-2">¥53,000</td><td className="px-3 py-2">¥37,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Japan Exclusive Classic 60s Jaguar</td><td className="px-3 py-2">¥57,000</td><td className="px-3 py-2">¥46,000</td><td className="px-3 py-2">¥32,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Player II Jaguar（3 Color Sunburst）</td><td className="px-3 py-2">¥55,000</td><td className="px-3 py-2">¥45,000</td><td className="px-3 py-2">¥31,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Made in Japan Hybrid 60s Jaguar</td><td className="px-3 py-2">¥53,000</td><td className="px-3 py-2">¥43,000</td><td className="px-3 py-2">¥30,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Fender</td><td className="px-3 py-2">Player Series Jaguar</td><td className="px-3 py-2">¥52,000</td><td className="px-3 py-2">¥43,000</td><td className="px-3 py-2">¥29,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Squier</td><td className="px-3 py-2">Classic Vibe 70s Jaguar LRL</td><td className="px-3 py-2">¥35,000</td><td className="px-3 py-2">¥28,000</td><td className="px-3 py-2">¥18,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Squier</td><td className="px-3 py-2">Vintage Modified Jaguar</td><td className="px-3 py-2">¥24,000</td><td className="px-3 py-2">¥19,000</td><td className="px-3 py-2">¥13,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=Jaguar&num=100&pg=1" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 買取価格検索（Jaguar）</a>（2026年12月25日確認・全83件のうちベースなどを除くギター64件〔フェンダー50・スクワイヤー14〕から主な20件）。税込の目安で買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。付属品の欠品や修理・調整が必要な場合は減額されます。</p>
          <ul>
            <li><strong>状態による差</strong>：フェンダー50件の中央値で、BランクはAランクの約81%、Cランクは約56%です。</li>
            <li><strong>シグネチャーモデル</strong>：Kurt Cobain Jaguar は NOS が128,000円、通常版が109,000円、Johnny Marr Jaguar は152,000円（Aランク）です。</li>
            <li><strong>ジャガーベース</strong>：American Standard Jaguar Bass が125,000円、Player Jaguar Bass が49,000円（Aランク）で掲示されています。</li>
            <li><strong>ジャグスタング（Jag-Stang）</strong>：島村楽器の検索では該当がなく、掲示価格はありません（「Jagstang」「Jag-Stang」とも0件・同日確認）。複数の業者に査定を依頼して金額を比べてください。</li>
            <li><strong>1960年代のオリジナル</strong>：店の掲示価格の一覧には載っていません。「American Vintage 65」などは復刻モデルなので、オリジナルの個体は現物の査定で金額を確認してください。</li>
          </ul>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>フェンダー ジャガーを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズと製造国（掲示価格は American 系が高く、日本製・Player 系が続く）</li>
            <li>リイシューかヴィンテージか（オリジナル1960年代は大きく加点）</li>
            <li>コントロール・スイッチ類の動作（接触不良は減額要因）</li>
            <li>ブリッジ・ミュート機構などオリジナルパーツの保持</li>
            <li>ボディカラー（希少色は加点）・付属ケースの有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>フェンダー ジャガーの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">フェンダー ジャガー買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ジャガーの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示（2026年12月25日確認・Aランク）では、名前に American が付くモデルが97,000〜173,000円、日本製が53,000〜83,000円、Player 系が38,000〜77,000円です。Cランクになると、Aランクの約56%になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ショートスケールは査定で不利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">いいえ。ジャガー固有の仕様であり、不利にはなりません。むしろこのモデルを求める層が一定数いるため需要は安定しています。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">スイッチの接触不良があっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ジャガーは多機能スイッチが特徴で接触不良が出やすい箇所ですが、軽度であれば査定額への影響は限定的です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Kurt Cobainモデルなどシグネチャーも対象ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。島村楽器の掲示（Aランク）では、Kurt Cobain Jaguar が109,000円、同 NOS が128,000円、Johnny Marr Jaguar が152,000円です。</div>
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

        <RelatedArticles currentSlug="fender-jaguar-kaitori" relatedSlugs={["fender-jazzmaster-kaitori", "fender-kaitori", "guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
