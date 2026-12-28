import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/musicman-stingray-kaitori/' },
  title: "【2026年最新】ミュージックマン スティングレイ買取相場｜年代・仕様別の価値と査定ポイント",
  description: "ミュージックマン スティングレイの買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でまとめました。StingRay 4（〜2017年）はイシバシ楽器で120,000〜140,000円、2018年以降のSpecial 4は140,000〜180,000円。5弦やHHの額も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ミュージックマン スティングレイ買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "スティングレイの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "2026年12月28日時点の掲示額は、StingRay 4（〜2017年）がイシバシ楽器で120,000〜140,000円（並品〜美品）、島村楽器で68,000〜122,000円（C〜Aランク）です。2018年以降の StingRay Special 4（1H）は、イシバシ楽器で140,000〜180,000円、島村楽器で94,000〜175,000円です。Pre-EB は掲示が無く、現物査定になります。" } },
      { "@type": "Question", name: "アクティブ回路が不調でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "売却可能です。プリアンプの不調は減額要因になり得ますが、定番機のため需要は安定しています。" } },
      { "@type": "Question", name: "2バンドと3バンドEQで評価は違いますか？", acceptedAnswer: { "@type": "Answer", text: "仕様の違いで好みが分かれ、年代の指標にもなります。型番・年式をご確認ください。" } },
      { "@type": "Question", name: "HH（2ハム）仕様は高いですか？", acceptedAnswer: { "@type": "Answer", text: "仕様による需要差はありますが、査定額には状態と年式の方が大きく影響します。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社は査定・出張・送料・キャンセルすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ミュージックマン スティングレイ買取相場｜年代・仕様別の価値と査定ポイント", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ミュージックマン スティングレイ買取相場｜年代・仕様別の価値と査定ポイント", item: "https://gakkikaitori-biyori.com/articles/musicman-stingray-kaitori/" },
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

export default function MusicmanStingrayKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-bass.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-bass-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ミュージックマン スティングレイ買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ミュージックマン スティングレイ買取相場｜年代・仕様別の価値と査定ポイント</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Music Man StingRay（スティングレイ）を売りたい方へ。パワフルなアクティブサウンドと独特のミュート感で、ファンク／ロックを中心に定番のエレキベースです。本記事では年代・仕様（2バンド/3バンドEQ、H/HH）別の価値、プリアンプの状態が査定に与える影響を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">スティングレイの掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。2018年以降の Special とそれ以前のモデルで差が出ます。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">StingRay 4（〜2017年）</td><td className="px-3 py-2">¥122,000／¥99,000／¥68,000</td><td className="px-3 py-2">¥140,000／¥130,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">StingRay 4 HH</td><td className="px-3 py-2">¥127,000／¥103,000／¥72,000</td><td className="px-3 py-2">¥140,000／¥130,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">StingRay Special 4（1H・2018年〜）</td><td className="px-3 py-2">¥175,000／¥140,000／¥94,000</td><td className="px-3 py-2">¥180,000／¥160,000／¥140,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Classic StingRay 4（2009〜2020年）</td><td className="px-3 py-2">¥128,000／¥103,000／¥72,000</td><td className="px-3 py-2">¥190,000／¥170,000／¥150,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">StingRay 5 HS（〜2017年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥140,000／¥130,000／¥120,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">StingRay 5 Special（1H・2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥200,000／¥180,000／¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RAY4（Sterling by Music Man）</td><td className="px-3 py-2">¥26,000／¥21,000／¥14,000</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=STINGRAY&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=StingRay&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。島村楽器の Classic と Special はローズ指板の行です。</p>
        </section>

        <ModelSpotPriceCard slug="musicman-stingray-kaitori" modelName="Music Man StingRay" />

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Retro 70s StingRay Bass（2023年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥230,000／¥210,000／¥180,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Short Scale StingRay（2021年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥150,000／¥135,000／¥120,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">StingRay 4 HS</td><td className="px-3 py-2">¥129,000／¥105,000／¥73,000</td><td className="px-3 py-2">¥130,000／¥120,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">StingRay EX</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥110,000／¥99,000／¥87,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Sabre Bass（1978〜1991年）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥210,000／¥188,200／¥164,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=STINGRAY&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=StingRay&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <p>1970年代後半〜80年代前半の Pre-EB の StingRay は、2社の検索で掲示を確認できませんでした。現物査定で確認してください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ミュージックマン スティングレイを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>製造年（Pre-EBやEBMM初期は加点傾向、現行も需要安定）</li>
            <li>仕様（ピックアップ配列H/HH、2バンド/3バンドEQ）</li>
            <li>アクティブ回路・プリアンプの動作</li>
            <li>ネック・フレットの状態、ボディの打痕</li>
            <li>純正ケース・カラー・改造の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ミュージックマン スティングレイの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … StingRay 4（〜2017年）の掲示額（美品／Aランク）は、イシバシ楽器が140,000円、島村楽器が122,000円です（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">ミュージックマン スティングレイ買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">スティングレイの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">2026年12月28日時点の掲示額は、StingRay 4（〜2017年）がイシバシ楽器で120,000〜140,000円（並品〜美品）、島村楽器で68,000〜122,000円（C〜Aランク）です。2018年以降の StingRay Special 4（1H）は、イシバシ楽器で140,000〜180,000円、島村楽器で94,000〜175,000円です。Pre-EB は掲示が無く、現物査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">アクティブ回路が不調でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">売却可能です。プリアンプの不調は減額要因になり得ますが、定番機のため需要は安定しています。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">2バンドと3バンドEQで評価は違いますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">仕様の違いで好みが分かれ、年代の指標にもなります。型番・年式をご確認ください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">HH（2ハム）仕様は高いですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">仕様による需要差はありますが、査定額には状態と年式の方が大きく影響します。</div>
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

        <RelatedArticles currentSlug="musicman-stingray-kaitori" relatedSlugs={["bass-kaitori", "fender-jazzbass-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
