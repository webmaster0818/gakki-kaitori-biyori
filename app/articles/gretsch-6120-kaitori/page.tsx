import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gretsch-6120-kaitori/' },
  title: "【2026年最新】グレッチ 6120買取相場｜年代・仕様別の価値とフルアコの査定ポイント",
  description: "グレッチ 6120の買取価格は、G6120ナッシュビルが9.5万〜17.0万円、G6120T-55が10.7万〜19.0万円、G6120SSLが11.9万〜21.3万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。15モデルの比較表、オリジナル年代の扱い、おすすめ3社を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">グレッチ 6120買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "グレッチ6120の買取相場は？", acceptedAnswer: { "@type": "Answer", text: "G6120 ナッシュビル（2004年頃〜）が9.5万〜17.0万円、G6120T-55 ヴィンテージセレクトが10.7万〜19.0万円、G6120SSL が11.9万〜21.3万円です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。1950〜60年代のオリジナルは掲示がなく、個別の査定です。" } },
      { "@type": "Question", name: "日本製とUSA製で評価は違いますか？", acceptedAnswer: { "@type": "Answer", text: "店の掲示額は、製造国ではなく型番ごとに決まっています。たとえば125周年のカスタムショップ製は24.5万〜30.5万円、G6120T プレイヤーズエディションは8.8万〜15.7万円です。ラベルの型番を確かめてください。" } },
      { "@type": "Question", name: "ビグスビーの不調があっても売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。ビグスビー（トレモロ）は定番パーツのため、軽度の不調であれば大きな減額要因にはなりにくいと考えられます。" } },
      { "@type": "Question", name: "フルアコのボディ割れは減額になりますか？", acceptedAnswer: { "@type": "Answer", text: "割れ・剥がれは減額要因です。ただし人気機種のため、状態を正確に伝えれば値はつきます。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】グレッチ 6120買取相場｜年代・仕様別の価値とフルアコの査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】グレッチ 6120買取相場｜年代・仕様別の価値とフルアコの査定ポイント", item: "https://gakkikaitori-biyori.com/articles/gretsch-6120-kaitori/" },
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

export default function Gretsch6120KaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-semi.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-semi-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">グレッチ 6120買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】グレッチ 6120買取相場｜年代・仕様別の価値とフルアコの査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Gretsch 6120（6120）を売りたい方へ。Chet Atkinsモデルに端を発するオレンジのフルアコで、ロカビリーやカントリー、ロックで愛される名機です。本記事ではUSA製と日本製（FUJIGEN期）の違い、ヴィンテージの評価、Filter'Tronピックアップやビグスビーの状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">グレッチ 6120の買取価格表（2社の掲示・2026年12月27日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3"><strong>グレッチ 6120の買取価格は、G6120 ナッシュビルが9.5万〜17.0万円、G6120T-55 ヴィンテージセレクトが10.7万〜19.0万円、ブライアン・セッツァーモデルの G6120SSL が11.9万〜21.3万円</strong>です（島村楽器・イシバシ楽器の掲示。状態の悪い側から良い側まで）。型番の後ろの文字で仕様が変わるため、ボディ内のラベルを確かめてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120T-55 ヴィンテージセレクト</td><td className="px-3 py-2">¥190,000／¥154,000／¥107,000</td><td className="px-3 py-2">¥190,000／¥171,000／¥150,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120T-59 ヴィンテージセレクト</td><td className="px-3 py-2">¥190,000／¥154,000／¥107,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120TG プレイヤーズエディション</td><td className="px-3 py-2">¥195,000／¥158,000／¥110,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120T プレイヤーズエディション</td><td className="px-3 py-2">¥157,000／¥127,000／¥88,000</td><td className="px-3 py-2">¥140,000／¥128,000／¥115,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120TFM プレイヤーズエディション</td><td className="px-3 py-2">¥176,000／¥143,000／¥98,000</td><td className="px-3 py-2">¥115,000／¥103,000／¥92,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120-1959LTV</td><td className="px-3 py-2">¥200,000／¥163,000／¥113,000</td><td className="px-3 py-2">¥190,000／¥170,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120SSL ブライアン・セッツァー</td><td className="px-3 py-2">¥213,000／¥173,000／¥119,000</td><td className="px-3 py-2">¥180,000／¥165,000／¥145,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120T-HR ブライアン・セッツァー ホットロッド</td><td className="px-3 py-2">¥164,000／¥133,000／¥92,000</td><td className="px-3 py-2">¥150,000／¥134,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120T-BSSMK ブライアン・セッツァー スモーク</td><td className="px-3 py-2">¥209,000／¥170,000／¥118,000</td><td className="px-3 py-2">¥205,000／¥184,000／¥161,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120EC エディ・コクラン</td><td className="px-3 py-2">¥171,000／¥139,000／¥96,000</td><td className="px-3 py-2">¥135,000／¥121,000／¥108,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">G6120DE デュアン・エディ</td><td className="px-3 py-2">¥209,000／¥170,000／¥118,000</td><td className="px-3 py-2">¥110,000／¥99,000／¥89,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120 ナッシュビル</td><td className="px-3 py-2">¥170,000／¥138,000／¥95,000</td><td className="px-3 py-2">¥150,000／¥135,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">6120 ナッシュビル（〜2003年）</td><td className="px-3 py-2">¥109,000／¥88,000／¥61,000</td><td className="px-3 py-2">¥150,000／¥135,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">G6120JR2 ナッシュビル ジュニア</td><td className="px-3 py-2">¥113,000／¥91,000／¥63,000</td><td className="px-3 py-2">¥95,000／¥85,000／¥76,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">125周年 カスタムショップ</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥305,000／¥274,000／¥245,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=6120&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索（6120）</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=6120&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <ModelSpotPriceCard slug="gretsch-6120-kaitori" modelName="Gretsch 6120" />

        <div className="article-body">

          <h2 id="souba">6120の買取相場の見方</h2>
          <p>島村楽器の買取価格検索には、名前に6120が付くグレッチが72件あり、Aランク（新品同様）の中央値は176,000円、いちばん低い 6120 が109,000円、いちばん高い G6120T-SW が291,000円です（2026年12月27日確認）。同じ個体でも、使用感が目立つ Cランクになると、G6120T-55 で190,000円が107,000円まで下がります。</p>
          <p>1950〜60年代に作られたオリジナルの6120は、島村楽器・イシバシ楽器とも掲示額がありませんでした。年代の分かる写真（ラベル・ピックアップ・ヘッド裏）を添えて、個別に査定を受けてください。125周年のカスタムショップ製は、イシバシ楽器で24.5万〜30.5万円の掲示があります。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>グレッチ 6120を売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造国（USAは高評価、日本製プロラインは中〜上位）と製造年</li>
            <li>ヴィンテージ（1950〜60年代のオリジナルは高額）</li>
            <li>Filter'Tron/DynaSonic等オリジナルピックアップとビグスビーの保持</li>
            <li>フルアコ特有のボディ割れ・バインディング・トップの状態</li>
            <li>純正ケース・カラー（オレンジ等）・改造の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>グレッチ 6120の売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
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

          <h2 id="faq">グレッチ 6120買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">グレッチ6120の買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">G6120 ナッシュビル（2004年頃〜）が9.5万〜17.0万円、G6120T-55 ヴィンテージセレクトが10.7万〜19.0万円、G6120SSL が11.9万〜21.3万円です（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。1950〜60年代のオリジナルは掲示がなく、個別の査定です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">日本製とUSA製で評価は違いますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">店の掲示額は、製造国ではなく型番ごとに決まっています。たとえば125周年のカスタムショップ製は24.5万〜30.5万円、G6120T プレイヤーズエディションは8.8万〜15.7万円です。ラベルの型番を確かめてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ビグスビーの不調があっても売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。ビグスビー（トレモロ）は定番パーツのため、軽度の不調であれば大きな減額要因にはなりにくいと考えられます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">フルアコのボディ割れは減額になりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">割れ・剥がれは減額要因です。ただし人気機種のため、状態を正確に伝えれば値はつきます。</div>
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

        <RelatedArticles currentSlug="gretsch-6120-kaitori" relatedSlugs={["guitar-kaitori", "gibson-es335-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
