import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/fender-precisionbass-kaitori/' },
  title: "【2026年最新】フェンダー プレシジョンベース買取相場｜製造国・年代別の価値と査定ポイント",
  description: "プレシジョンベース（Fender Precision Bass）の掲示買取価格は、Player（メキシコ）が島村楽器2.8万〜4.9万円・イシバシ楽器4.1万〜5.2万円、American Professional IIが7.9万〜14万円（2026年12月27日確認）。日本製・USA・ヴィンテージの価格も比較。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">フェンダー プレシジョンベース買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "プレシジョンベースの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器・イシバシ楽器の掲示買取価格（2026年12月27日確認）では、現行の日本製・メキシコ製（Player／Player II／Traditional II／2025 Collection）が2.8万〜7.9万円、USA現行（American Professional II／American Ultra II／American Vintage II）が7.9万〜19.8万円です。1950〜60年代のオリジナル個体は掲示がなく個別査定です。" } },
      { "@type": "Question", name: "ヴィンテージのプレベは高いですか？", acceptedAnswer: { "@type": "Answer", text: "1950〜60年代のオリジナル個体は、島村楽器・イシバシ楽器の買取価格検索に掲示がなく、個別の査定になります。1978年製は島村楽器に157,000円／128,000円／88,000円（A／B／C）の掲示があります。状態とオリジナル度で評価が変わるため、複数の専門店に見てもらってください。" } },
      { "@type": "Question", name: "ピックアップ交換していても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。オリジナルパーツが残っているほど評価は上がるため、外したパーツも一緒に査定へ。" } },
      { "@type": "Question", name: "フレットレス改造は不利ですか？", acceptedAnswer: { "@type": "Answer", text: "改造は基本的に減額要因ですが、需要もあります。オリジナルに戻せる場合は戻すと有利なこともあります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】フェンダー プレシジョンベース買取相場｜製造国・年代別の価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】フェンダー プレシジョンベース買取相場｜製造国・年代別の価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/fender-precisionbass-kaitori/" },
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

export default function FenderPrecisionbassKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-bass.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-bass-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">フェンダー プレシジョンベース買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】フェンダー プレシジョンベース買取相場｜製造国・年代別の価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Fender Precision Bass（プレシジョンベース／プレベ）を売りたい方へ。1951年登場、エレキベースの元祖にして王道の定番機です。本記事ではUSA・日本製・メキシコ製の製造国別の価値、ヴィンテージ個体の評価、スプリットコイルPUやネックの状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">プレシジョンベースの掲示買取価格（2026年12月27日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。現行の日本製・メキシコ製は2.8万〜7.9万円、USA現行は7.9万〜19.8万円。同じモデルでも店と状態で差があるので、売る前に比べてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Player Precision Bass（メキシコ）</td><td className="px-3 py-2">¥49,000／¥40,000／¥28,000</td><td className="px-3 py-2">¥52,000／¥47,000／¥41,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Player II Precision Bass（メキシコ）</td><td className="px-3 py-2">¥53,000／¥43,000／¥29,000</td><td className="px-3 py-2">¥58,000／¥53,000／¥47,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Made in Japan Traditional II 60s Precision Bass（日本）</td><td className="px-3 py-2">¥67,000／¥55,000／¥38,000</td><td className="px-3 py-2">¥50,000／¥45,000／¥40,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Made in Japan Traditional 2025 Collection '60s Precision Bass（日本）</td><td className="px-3 py-2">¥79,000／¥64,000／¥44,000</td><td className="px-3 py-2">¥75,000／¥68,000／¥60,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Professional II Precision Bass（USA）</td><td className="px-3 py-2">¥140,000／¥113,000／¥79,000</td><td className="px-3 py-2">¥120,000／¥110,000／¥100,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Ultra II Precision Bass（USA）</td><td className="px-3 py-2">¥182,000／¥148,000／¥102,000</td><td className="px-3 py-2">¥175,000／¥160,000／¥140,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">American Vintage II 1960 Precision Bass（USA）</td><td className="px-3 py-2">¥189,000／¥153,000／¥106,000</td><td className="px-3 py-2">¥190,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">American Vintage II 1954 Precision Bass（USA）</td><td className="px-3 py-2">¥198,000／¥161,000／¥111,000</td><td className="px-3 py-2">¥170,000／¥155,000／¥140,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">1978 Precision Bass（USA・ヴィンテージ）</td><td className="px-3 py-2">¥157,000／¥128,000／¥88,000</td><td className="px-3 py-2">掲示なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※2026年12月27日に<a href="https://www.shimamura.co.jp/used/search.html?cat=5&inst=&brand=&model=Precision%20Bass&num=100&pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索（エレキベース・Precision Bass）</a>と<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Fender%20Player%20Precision%20Bass&sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>で確認（他のモデルも同じ検索で型番を入れて確認）。両社とも目安で、買取価格を保証するものではなく、現物確認で決まり、予告なく変わります。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」です。</p>
          <p className="text-xs text-warm-gray leading-relaxed mt-2">※ 島村楽器の値は、Player は「Player Precision Bass」、Player II は通常カラーの Maple／Rosewood Fingerboard（Sparkle は ¥58,000／¥47,000／¥32,000）、Traditional II 60s は「TraditionalⅡ 60s Precision Bass Rose」、American Professional II は Maple・Rose 共通、American Vintage II は 1960 が「Rose」・1954 が「Maple」の掲示額です。イシバシ楽器の値は、Player が「Maple Fingerboard (2018-)」、Player II が「(2024-)」、Traditional II 60s が「(2020-)」、American Professional II が「(2020-)」、American Ultra II が「(2024-)」、American Vintage II の 1960・1954 が「(2022-)」の掲示額です。1950〜60年代のオリジナル個体は両社とも掲示がなく、個別査定です。</p>
        </section>

        <ModelSpotPriceCard slug="fender-precisionbass-kaitori" modelName="Fender Precision Bass" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>フェンダー プレシジョンベースの買取相場は、ブランド・モデル・状態によって大きく変わります。島村楽器・イシバシ楽器の掲示買取価格（2026年12月27日確認・<a href="#kakaku">上の表</a>）では、現行の日本製・メキシコ製で2.8万〜7.9万円、USA現行（American Professional II／Ultra II／Vintage II）で7.9万〜19.8万円です。1950〜60年代のオリジナル個体は掲示がなく個別査定になります。正確な査定額は楽器の状態や付属品、時期によって変動するため、無料査定で確認するのが確実です。</p>
          <p className="text-xs text-warm-gray">※相場は一般的な中古市場の目安であり、実際の買取額を保証するものではありません。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>フェンダー プレシジョンベースを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造国（USAは高評価、Japan/Mexicoは中位）と製造年（ヴィンテージは加点）</li>
            <li>オリジナルパーツ（スプリットコイルPU・ブリッジ・ペグ）の保持</li>
            <li>ネックの反り・フレットの減り・指板の状態</li>
            <li>ボディの打痕・塗装焼け、希少カラーの有無</li>
            <li>純正ケース・保証書・改造の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>フェンダー プレシジョンベースの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">フェンダー プレシジョンベース買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">プレシジョンベースの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器・イシバシ楽器の掲示買取価格（2026年12月27日確認）では、現行の日本製・メキシコ製（Player／Player II／Traditional II／2025 Collection）が2.8万〜7.9万円、USA現行（American Professional II／American Ultra II／American Vintage II）が7.9万〜19.8万円です。1950〜60年代のオリジナル個体は掲示がなく個別査定です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヴィンテージのプレベは高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">1950〜60年代のオリジナル個体は、島村楽器・イシバシ楽器の買取価格検索に掲示がなく、個別の査定になります。1978年製は島村楽器に157,000円／128,000円／88,000円（A／B／C）の掲示があります。状態とオリジナル度で評価が変わるため、複数の専門店に見てもらってください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ピックアップ交換していても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。オリジナルパーツが残っているほど評価は上がるため、外したパーツも一緒に査定へ。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">フレットレス改造は不利ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">改造は基本的に減額要因ですが、需要もあります。オリジナルに戻せる場合は戻すと有利なこともあります。</div>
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

        <RelatedArticles currentSlug="fender-precisionbass-kaitori" relatedSlugs={["fender-jazzbass-kaitori", "fender-kaitori", "bass-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
