import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/fender-jazzmaster-kaitori/' },
  title: "【2026年最新】フェンダー ジャズマスター買取相場｜年代・製造国別の価値と高く売るコツ",
  description: "Fender Jazzmasterの買取相場を年代・製造国（USA/Japan/Mexico）別に解説します。オフセットボディの名機の価値要因、ヴィンテージ個体の評価、状態による査定差とおすすめ買取3社を比較します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">フェンダー ジャズマスター買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ジャズマスターの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器のAランクとイシバシ楽器の美品の掲示額は、Player（メキシコ）が45,000〜58,000円、日本製Traditional 60sが74,000〜77,000円、American Professional IIが130,000〜146,000円、American Ultraが150,000〜179,000円です（2026年12月27日確認）。1960年代のオリジナル個体は掲示がなく、個別の査定になります。" } },
      { "@type": "Question", name: "ヴィンテージのジャズマスターは高いですか？", acceptedAnswer: { "@type": "Answer", text: "1960年代のオリジナル個体は、島村楽器・イシバシ楽器の買取価格検索に掲示がなく、個別の査定になります。状態・カラー・オリジナルパーツの保持状況で評価が変わるため、複数の専門店に見てもらってください。1966年仕様の復刻モデル American Vintage II 1966 は、200,000〜215,000円の掲示があります。" } },
      { "@type": "Question", name: "改造（ピックアップ交換等）していても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ただしオリジナルパーツが残っているほど評価は上がります。外したオリジナルパーツがあれば一緒に査定に出してください。" } },
      { "@type": "Question", name: "トレモロやブリッジの不調があっても買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。フローティングトレモロやブリッジの弦落ちは定番の調整箇所のため、軽度であれば減額幅は小さく抑えられる傾向があります。状態を正確に伝えてください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社（ヒカカク！・ティファナ・ウリエル）は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】フェンダー ジャズマスター買取相場｜年代・製造国別の価値と高く売るコツ", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】フェンダー ジャズマスター買取相場｜年代・製造国別の価値と高く売るコツ", item: "https://gakkikaitori-biyori.com/articles/fender-jazzmaster-kaitori/" },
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

export default function FenderJazzmasterKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-offset.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-offset-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">フェンダー ジャズマスター買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】フェンダー ジャズマスター買取相場｜年代・製造国別の価値と高く売るコツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Fender Jazzmaster（ジャズマスター）を売りたい方へ。1958年登場のオフセットボディで、オルタナ／インディー系で再評価された名機です。本記事ではUSA・日本製・メキシコ製といった製造国別の価値、ヴィンテージ個体の評価、フローティングトレモロやバーサクシステムなど固有パーツの状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <ModelSpotPriceCard slug="fender-jazzmaster-kaitori" modelName="Fender Jazzmaster" />

        <div className="article-body">

          <h2 id="souba">ジャズマスターの買取価格（島村楽器・イシバシ楽器の掲示）</h2>
          <p><strong>掲示されている最高ランクの額は、メキシコ製のPlayerが45,000〜58,000円、日本製のTraditional 60sが74,000〜77,000円、USA製のAmerican Professional IIが130,000〜146,000円です</strong>（2026年12月27日確認）。American Vintage系は店による差が大きく、American Vintage 62は島村楽器のAランクが114,000円、イシバシ楽器の美品が210,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Player（メキシコ）</td><td className="px-3 py-2">¥45,000／¥37,000／¥25,000</td><td className="px-3 py-2">¥58,000／¥52,000／¥46,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Player II（メキシコ）</td><td className="px-3 py-2">¥55,000／¥45,000／¥31,000</td><td className="px-3 py-2">¥58,000／¥53,000／¥47,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Vintera 60s（メキシコ）</td><td className="px-3 py-2">¥81,000／¥66,000／¥46,000</td><td className="px-3 py-2">¥70,000／¥63,000／¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Vintera II 50s（メキシコ）</td><td className="px-3 py-2">¥98,000／¥79,000／¥55,000</td><td className="px-3 py-2">¥95,000／¥86,000／¥77,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Traditional 60s（日本）</td><td className="px-3 py-2">¥74,000／¥60,000／¥41,000</td><td className="px-3 py-2">¥77,000／¥67,000／¥57,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Hybrid II（日本）</td><td className="px-3 py-2">¥83,000／¥68,000／¥47,000</td><td className="px-3 py-2">¥75,000／¥68,000／¥60,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Heritage 60s（日本）</td><td className="px-3 py-2">¥112,000／¥91,000／¥62,000</td><td className="px-3 py-2">¥100,000／¥90,000／¥79,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Performer（USA）</td><td className="px-3 py-2">¥110,000／¥90,000／¥62,000</td><td className="px-3 py-2">¥85,000／¥77,000／¥68,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Professional（USA）</td><td className="px-3 py-2">¥95,000／¥77,000／¥53,000</td><td className="px-3 py-2">¥120,000／¥110,000／¥98,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Professional II（USA）</td><td className="px-3 py-2">¥146,000／¥119,000／¥82,000</td><td className="px-3 py-2">¥130,000／¥115,000／¥100,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Ultra（USA）</td><td className="px-3 py-2">¥179,000／¥146,000／¥101,000</td><td className="px-3 py-2">¥150,000／¥135,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Original 60s（USA）</td><td className="px-3 py-2">¥134,000／¥109,000／¥76,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Vintage 62（USA）</td><td className="px-3 py-2">¥114,000／¥92,000／¥64,000</td><td className="px-3 py-2">¥210,000／¥190,000／¥169,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Vintage 65（USA）</td><td className="px-3 py-2">¥166,000／¥134,000／¥93,000</td><td className="px-3 py-2">¥210,000／¥190,000／¥170,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Vintage II 1966（USA）</td><td className="px-3 py-2">¥215,000／¥175,000／¥121,000</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Kurt Cobain Jag-Stang（メキシコ・ジャグスタング）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥88,000／¥80,000／¥70,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Jazzmaster&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Fender%20Jazzmaster&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。イシバシ楽器の値は、Traditional 60sがTraditional II 60s（2020年〜）、American Vintage 62が2001〜2012年、American Vintage 65が2013〜2017年の掲示額です。</p>
          <p>1950〜60年代のオリジナル個体は両店の掲示になく、個別の査定になります。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>フェンダー ジャズマスターを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造国とシリーズ（American Vintage/Original・USAは高評価、Japan/Mexicoは中位）</li>
            <li>製造年（特に1960年代のヴィンテージは希少で高額）</li>
            <li>オリジナルパーツの保持（フローティングトレモロ・ピックアップ・ノブの欠品は減額）</li>
            <li>ボディのオフセット形状特有の打痕・塗装焼け・カラー（希少カラーは加点）</li>
            <li>純正ケース・保証書・改造の有無（オリジナル状態が高評価）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>フェンダー ジャズマスターの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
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

          <h2 id="faq">フェンダー ジャズマスター買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ジャズマスターの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器のAランクとイシバシ楽器の美品の掲示額は、Player（メキシコ）が45,000〜58,000円、日本製Traditional 60sが74,000〜77,000円、American Professional IIが130,000〜146,000円、American Ultraが150,000〜179,000円です（2026年12月27日確認）。1960年代のオリジナル個体は掲示がなく、個別の査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヴィンテージのジャズマスターは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">1960年代のオリジナル個体は、島村楽器・イシバシ楽器の買取価格検索に掲示がなく、個別の査定になります。状態・カラー・オリジナルパーツの保持状況で評価が変わるため、複数の専門店に見てもらってください。1966年仕様の復刻モデル American Vintage II 1966 は、200,000〜215,000円の掲示があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">改造（ピックアップ交換等）していても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ただしオリジナルパーツが残っているほど評価は上がります。外したオリジナルパーツがあれば一緒に査定に出してください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">トレモロやブリッジの不調があっても買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。フローティングトレモロやブリッジの弦落ちは定番の調整箇所のため、軽度であれば減額幅は小さく抑えられる傾向があります。状態を正確に伝えてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲載3社（ヒカカク！・ティファナ・ウリエル）は査定・出張・送料・キャンセルすべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="fender-jazzmaster-kaitori" relatedSlugs={["fender-stratocaster-kaitori", "fender-kaitori", "guitar-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
