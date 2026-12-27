import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/esp-kaitori/' },
  title: "【2026年最新】ESP買取おすすめ3社比較｜エレキギター・ベースの相場と価値",
  description: "ESPの買取価格をライン別に比較。島村楽器の掲示（Aランク・ギターの中央値）はESPが203,000円、E-IIが86,000円、EDWARDSが48,000円、LTDが42,500円、GrassRootsが21,000円（2026年12月27日確認）。型番別の比較表とおすすめ3社を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ESP買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ESPの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器の掲示（Aランク・ギター、2026年12月27日確認）の中央値は、ESP が203,000円、E-II が86,000円、EDWARDS が48,000円、LTD が42,500円、GrassRoots が21,000円です。同じラインでも型番と状態で差があります。" } },
      { "@type": "Question", name: "カスタムオーダー品は高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "1本ごとに仕様が違うため、店の掲示価格はなく個別査定です。オーダーシートや納品書があれば、木材やパーツの仕様を伝えられるので一緒に出してください。" } },
      { "@type": "Question", name: "LTDでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。LTD も掲示があり、KH-602（黒）は島村楽器の Aランクが61,000円、イシバシ楽器の美品が38,000円です（2026年12月27日確認）。" } },
      { "@type": "Question", name: "改造품（パーツ交換）でも買取できますか？", acceptedAnswer: { "@type": "Answer", text: "可能ですが、純正からの変更は評価が下がる場合があります。純正パーツがあれば一緒に。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】ESP買取おすすめ3社比較｜エレキギター・ベースの相場と価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】ESP買取おすすめ3社比較｜エレキギター・ベースの相場と価値", item: "https://gakkikaitori-biyori.com/articles/esp-kaitori/" },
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

export default function EspKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-superstrat.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-superstrat-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ESP買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】ESP買取おすすめ3社比較｜エレキギター・ベースの相場と価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ESP（およびE-II・LTD・EDWARDS・GrassRoots）を売りたい方へ。ラインによる価値の違い、Original Series・カスタムオーダー品の評価、状態による査定差を解説します。ESPは国産ハイエンドとして中古でも高い人気があります。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/esp-horizon-kaitori/" className="text-accent-dark underline">ESP ホライゾンの買取相場</a></li>
            </ul>
          </div>


          <h2 id="souba">ESPの買取価格（ライン別・2026年12月27日確認）</h2>
          <p><strong>ESPの買取価格は、どのラインかで大きく変わります。島村楽器の掲示（Aランク＝新品同様）の中央値は、ギターで ESP が203,000円、E-II が86,000円、EDWARDS が48,000円、LTD が42,500円、GrassRoots が21,000円</strong>です。まずヘッドのロゴで、どのラインかを確かめてください。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">ライン</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器 ギター Aランク中央値（範囲）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器 ベース Aランク中央値</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器 美品の中央値（範囲）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ESP</td><td className="px-3 py-2">203,000円（13,000円〜990,000円・604型番）</td><td className="px-3 py-2">197,500円（218型番）</td><td className="px-3 py-2">68,000円（10,000円〜450,000円・421件）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">E-II</td><td className="px-3 py-2">86,000円（56,000円〜145,000円・178型番）</td><td className="px-3 py-2">72,500円（24型番）</td><td className="px-3 py-2">77,500円（40,000円〜170,000円・64件）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">EDWARDS</td><td className="px-3 py-2">48,000円（11,000円〜150,000円・509型番）</td><td className="px-3 py-2">26,000円（161型番）</td><td className="px-3 py-2">25,000円（5,400円〜110,000円・407件）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">LTD</td><td className="px-3 py-2">42,500円（13,000円〜89,000円・74型番）</td><td className="px-3 py-2">39,000円（8型番）</td><td className="px-3 py-2">34,000円（11,000円〜115,000円・52件）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">GrassRoots</td><td className="px-3 py-2">21,000円（10,000円〜37,000円・248型番）</td><td className="px-3 py-2">24,000円（134型番）</td><td className="px-3 py-2">12,500円（2,700円〜30,000円・112件）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：島村楽器の買取価格検索（<a href="https://www.shimamura.co.jp/used/search.html" target="_blank" rel="nofollow noopener" className="underline">検索ページ</a>でブランドを指定）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ESP&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認・中央値は当サイト集計）。イシバシ楽器の件数はギターとベース、アクセサリーを含みます。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。</p>
          <h3>代表的な型番の掲示額</h3>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ESP HORIZON-III</td><td className="px-3 py-2">¥251,000／¥204,000／¥141,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ESP SNAPPER-AL/M</td><td className="px-3 py-2">¥150,000／¥122,000／¥84,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ESP M-II CTM FR/E</td><td className="px-3 py-2">¥242,000／¥196,000／¥136,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ESP AMAZE-CTM（ベース）</td><td className="px-3 py-2">¥213,000／¥173,000／¥119,000</td><td className="px-3 py-2">¥140,000／¥120,000／¥100,000（2016年〜）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">E-II ARROW</td><td className="px-3 py-2">¥80,000／¥60,000／¥33,000</td><td className="px-3 py-2">¥50,000／¥45,000／¥37,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">E-II HORIZON FR-II</td><td className="px-3 py-2">¥82,000／¥62,000／¥34,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">EDWARDS E-LP-CTM</td><td className="px-3 py-2">¥58,000／¥45,000／¥27,000</td><td className="px-3 py-2">¥60,000／¥54,000／¥48,000（2023年〜）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">EDWARDS E-LP-130ALC</td><td className="px-3 py-2">¥50,000／¥41,000／¥28,000</td><td className="px-3 py-2">¥50,000／¥45,000／¥39,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">EDWARDS E-SN-120</td><td className="px-3 py-2">¥46,000／¥37,000／¥26,000</td><td className="px-3 py-2">¥40,000／¥36,000／¥31,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">LTD KH-602（黒）</td><td className="px-3 py-2">¥61,000／¥46,000／¥25,000</td><td className="px-3 py-2">¥38,000／¥34,000／¥30,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">LTD EC-407J</td><td className="px-3 py-2">¥30,000／¥22,000／¥12,000</td><td className="px-3 py-2">¥20,000／¥17,000／¥14,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GrassRoots G-LP-60S</td><td className="px-3 py-2">¥23,000／¥19,000／¥13,000</td><td className="px-3 py-2">¥18,000／¥16,000／¥13,000（〜2023年）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">GrassRoots G-LP-50C</td><td className="px-3 py-2">¥15,000／¥13,000／¥9,000</td><td className="px-3 py-2">¥16,000／¥14,000／¥10,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：同じ2社の買取価格検索（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は同じ型番の掲示を確認していないものです。</p>
          <p>島村楽器のほうが高い型番が多い一方、GrassRoots の G-LP-50C や EDWARDS の E-LP-CTM のように、2社の差が数千円に収まる型番もあります。ホライゾンは仕様が細かく分かれるので、<Link href="/articles/esp-horizon-kaitori/" className="text-accent-dark underline">ESP ホライゾンの買取相場</Link>も見てください。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ESPを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>ライン（ESP/E-II＞EDWARDS＞LTD/GrassRootsの順で高評価）</li>
            <li>モデル（Horizon・Snapper・M-II・カスタム等）</li>
            <li>カスタムオーダー・限定品か</li>
            <li>フレット・ネック・電装系の状態</li>
            <li>純正ケース・保証書の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ESPの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">ESP買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ESPの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器の掲示（Aランク・ギター、2026年12月27日確認）の中央値は、ESP が203,000円、E-II が86,000円、EDWARDS が48,000円、LTD が42,500円、GrassRoots が21,000円です。同じラインでも型番と状態で差があります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">カスタムオーダー品は高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">1本ごとに仕様が違うため、店の掲示価格はなく個別査定です。オーダーシートや納品書があれば、木材やパーツの仕様を伝えられるので一緒に出してください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">LTDでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。LTD も掲示があり、KH-602（黒）は島村楽器の Aランクが61,000円、イシバシ楽器の美品が38,000円です（2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">改造품（パーツ交換）でも買取できますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能ですが、純正からの変更は評価が下がる場合があります。純正パーツがあれば一緒に。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">費用はかかりますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">掲載3社はすべて無料です。</div>
            </details>
          </div>
        </div>

        <RelatedArticles currentSlug="esp-kaitori" relatedSlugs={["guitar-kaitori", "gibson-kaitori", "fender-kaitori", "ibanez-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
