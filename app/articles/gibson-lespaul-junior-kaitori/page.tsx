import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/gibson-lespaul-junior-kaitori/' },
  title: "【2026年最新】ギブソン レスポール ジュニア買取相場｜年代・仕様別の価値と査定ポイント",
  description: "Gibson Les Paul Juniorの買取相場を年代・仕様別に解説します。P-90×1基のシンプルな名機の価値要因、ダブルカッタウェイ／シングルカッタウェイの違い、状態の査定差とおすすめ買取3社を比較します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ギブソン レスポール ジュニア買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "レスポール ジュニアの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "現行の Les Paul Junior は、島村楽器の掲示で5.5万〜9.7万円、イシバシ楽器の掲示で6万〜7.6万円です。Custom Shop の復刻は、イシバシ楽器の掲示で1957年型が21.8万〜27万円、1958年型ダブルカットが26万〜32万円（島村楽器は9.4万〜16.6万円）です（2026年12月26日確認）。1950年代のオリジナルは両店の検索で掲示が見つからないため、個別の査定になります。" } },
      { "@type": "Question", name: "P-90が1基だけでも需要はありますか？", acceptedAnswer: { "@type": "Answer", text: "はい。シンプルゆえの太いサウンドを好む層が多く、需要は安定しています。" } },
      { "@type": "Question", name: "ヘッド折れの修復歴があると売れませんか？", acceptedAnswer: { "@type": "Answer", text: "売却は可能ですが、ヘッド折れ・修復歴は減額要因です。修復品である旨を正確に伝え、複数社で査定するのがおすすめです。" } },
      { "@type": "Question", name: "TVモデルやスペシャルとの違いは？", acceptedAnswer: { "@type": "Answer", text: "TVイエロー塗装のものや2ピックアップのスペシャルは別評価です。仕様によって相場が変わるため、型番や年代をご確認ください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ギブソン レスポール ジュニア買取相場｜年代・仕様別の価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-26", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ギブソン レスポール ジュニア買取相場｜年代・仕様別の価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/gibson-lespaul-junior-kaitori/" },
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

export default function GibsonLespaulJuniorKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-singlecut.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-singlecut-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ギブソン レスポール ジュニア買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ギブソン レスポール ジュニア買取相場｜年代・仕様別の価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Gibson Les Paul Junior（レスポール ジュニア）を売りたい方へ。P-90を1基搭載したシンプルな構成で、太いサウンドと弾きやすさから根強い人気を誇る機種です。本記事ではシングル／ダブルカッタウェイの違い、年代別の価値、ヴィンテージ個体の評価、状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月26日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p><strong>現行の Les Paul Junior は、島村楽器の掲示（エボニー・ヴィンテージタバコバースト）で ¥55,000〜¥97,000、イシバシ楽器の掲示で ¥60,000〜¥76,000 です。Custom Shop の復刻は、イシバシ楽器の掲示で 1957年型が ¥218,000〜¥270,000、1958年型ダブルカットが ¥260,000〜¥320,000（島村楽器は ¥94,000〜¥166,000）です</strong>（2026年12月26日確認）。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Junior（エボニー）</td><td className="px-3 py-2">¥97,000／¥79,000／¥55,000</td><td className="px-3 py-2">¥76,000／¥68,000／¥60,000（2020年モデル）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Junior（ヴィンテージタバコバースト）</td><td className="px-3 py-2">¥97,000／¥79,000／¥55,000</td><td className="px-3 py-2">¥76,000／¥69,000／¥61,000（2019年モデル）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Junior 2018</td><td className="px-3 py-2">¥71,000／¥58,000／¥40,000</td><td className="px-3 py-2">¥50,000／¥45,000／¥40,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Junior Tribute DC 2019</td><td className="px-3 py-2">¥38,000／¥31,000／¥21,000</td><td className="px-3 py-2">¥90,000／¥80,000／¥70,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Junior（1986〜1992年・Tune-O-Matic）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥150,000／¥135,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Junior Double Cutaway（1986〜1992年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥150,000／¥136,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Custom Shop 1957 Single Cut VOS（2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥270,000／¥245,000／¥218,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Custom Shop 1958 Double Cut</td><td className="px-3 py-2">¥166,000／¥135,000／¥94,000（TVイエロー）</td><td className="px-3 py-2">¥320,000／¥290,000／¥260,000（VOS・2018年〜）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Junior&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Les%20Paul%20Junior&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月26日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認できなかったものです。島村楽器は現行モデルを色ごとに掲示しており、同じ Les Paul Junior でも色や年式で額が違います。</p>
          <h3>1950〜60年代のヴィンテージ</h3>
          <p>両店の検索では、1950〜60年代のオリジナルの掲示は見つかりませんでした。参考に、Yahoo!オークションで落札された例は次のとおりです。個人間などで売買された価格で、店の買取額ではありません。</p>
          <ul>
            <li>1956年製（リフィニッシュ）：¥800,000（2026年7月18日）</li>
            <li>1958〜1960年代と記載の個体：¥1,003,000（2026年6月30日）</li>
            <li>1963年製（SGボディ）：¥680,000（2026年12月7日）</li>
          </ul>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch?p=Gibson+Les+Paul+Junior" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションの落札相場</a>（2026年12月26日確認・年式と状態は出品タイトルの記載）。1台ごとの落札額で、同じ年式が同じ額になるという意味ではありません。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ギブソン レスポール ジュニアを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>年代（1950年代のオリジナルは希少で高額）とボディ形状（ダブルカッタウェイは人気）</li>
            <li>オリジナルのP-90・配線・ラップアラウンドブリッジの保持</li>
            <li>リフィニッシュ・改造の有無（オリジナル状態が高評価）</li>
            <li>ボディ・ネックの割れ、ヘッド折れ修復歴の有無</li>
            <li>純正ケース・カラー（TVイエロー/チェリー等の希少色は加点）</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ギブソン レスポール ジュニアの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">ギブソン レスポール ジュニア買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">レスポール ジュニアの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">現行の Les Paul Junior は、島村楽器の掲示で5.5万〜9.7万円、イシバシ楽器の掲示で6万〜7.6万円です。Custom Shop の復刻は、イシバシ楽器の掲示で1957年型が21.8万〜27万円、1958年型ダブルカットが26万〜32万円（島村楽器は9.4万〜16.6万円）です（2026年12月26日確認）。1950年代のオリジナルは両店の検索で掲示が見つからないため、個別の査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">P-90が1基だけでも需要はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。シンプルゆえの太いサウンドを好む層が多く、需要は安定しています。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ヘッド折れの修復歴があると売れませんか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却は可能ですが、ヘッド折れ・修復歴は減額要因です。修復品である旨を正確に伝え、複数社で査定するのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">TVモデルやスペシャルとの違いは？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">TVイエロー塗装のものや2ピックアップのスペシャルは別評価です。仕様によって相場が変わるため、型番や年代をご確認ください。</div>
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

        <RelatedArticles currentSlug="gibson-lespaul-junior-kaitori" relatedSlugs={["gibson-lespaul-standard-kaitori", "gibson-sg-kaitori", "gibson-kaitori", "takaku-uru-kotsu", "souba-ichiran"]} />
      </article>
    </>
  );
}
