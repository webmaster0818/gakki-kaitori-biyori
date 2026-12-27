import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/horn-kaitori/' },
  title: "【2026年最新】フレンチホルン買取おすすめ3社比較｜相場とメーカー別の価値",
  description: "ホルンの買取価格は、アレキサンダー103MBLが45.0万〜87.9万円、ヤマハYHR-567Dが8.0万〜16.0万円、コーン8Dが7.6万〜39.8万円（島村楽器・イシバシ楽器の掲示、2026年12月27日確認）。シングルとダブルの差、おすすめ3社を解説します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#instrument" className="hover:text-accent transition-colors">楽器の種類</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ホルン買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "ホルンの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ヤマハ YHR-567D が8.0万〜16.0万円、YHR-869D が22.0万〜34.9万円、アレキサンダー 103MBL が45.0万〜87.9万円、シングルの YHR-314II が4.7万〜7.9万円です。" } },
      { "@type": "Question", name: "シングルホルンでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。ヤマハのシングルは、YHR-314II が4.7万〜7.9万円、YHR-322II が5.0万〜7.5万円で掲示されています（島村楽器・イシバシ楽器、2026年12月27日確認）。" } },
      { "@type": "Question", name: "Alexanderは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。103MBL は島村楽器の Aランクが879,000円、イシバシ楽器の美品が670,000円で掲示されています（2026年12月27日確認）。ベルの素材と仕上げで金額が分かれます。" } },
      { "@type": "Question", name: "ロータリーの動作不良は影響しますか？", acceptedAnswer: { "@type": "Answer", text: "減額要因になります。可能なら整備状況も伝えてください。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】フレンチホルン買取おすすめ3社比較｜相場とメーカー別の価値", datePublished: "2026-06-05", dateModified: "2026-12-27", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】フレンチホルン買取おすすめ3社比較｜相場とメーカー別の価値", item: "https://gakkikaitori-biyori.com/articles/horn-kaitori/" },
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

export default function HornKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-horn.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-horn-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ホルン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】フレンチホルン買取おすすめ3社比較｜相場とメーカー別の価値</h1>
          <p className="text-warm-gray text-sm leading-relaxed">フレンチホルンを売りたい方へ。YAMAHA・Alexander・Paxman・Holton などメーカー別の価値、シングル/ダブル/フルダブルの違い、状態による査定差を解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <div className="article-body">

          <h2 id="souba">ホルンの買取価格表（2社の掲示・2026年12月27日確認）</h2>
          <p><strong>ホルンの買取価格は、アレキサンダー 103MBL が45.0万〜87.9万円、ヤマハ YHR-567D が8.0万〜16.0万円、コーン 8D が7.6万〜39.8万円、シングルの YHR-314II が4.7万〜7.9万円</strong>です（島村楽器・イシバシ楽器の掲示。状態の悪い側から良い側まで）。シングルかフルダブルか、ベルが外せるかで金額が大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アレキサンダー</td><td className="px-3 py-2">103GL</td><td className="px-3 py-2">¥933,000／¥789,000／¥646,000（103GL 2012年〜）</td><td className="px-3 py-2">¥539,000／¥431,000／¥353,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">アレキサンダー</td><td className="px-3 py-2">103MBL</td><td className="px-3 py-2">¥879,000／¥744,000／¥608,000</td><td className="px-3 py-2">¥670,000／¥550,000／¥450,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">アレキサンダー</td><td className="px-3 py-2">103MB</td><td className="px-3 py-2">¥838,000／¥709,000／¥580,000</td><td className="px-3 py-2">¥620,000／¥500,000／¥400,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-869D</td><td className="px-3 py-2">¥349,000／¥291,000／¥233,000</td><td className="px-3 py-2">¥300,000／¥256,000／¥220,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-871D</td><td className="px-3 py-2">¥317,000／¥264,000／¥211,000</td><td className="px-3 py-2">¥310,000／¥255,000／¥204,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-671D</td><td className="px-3 py-2">¥242,000／¥202,000／¥161,000</td><td className="px-3 py-2">¥250,000／¥213,000／¥178,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-668D</td><td className="px-3 py-2">¥175,000／¥146,000／¥116,000（2002〜2016年）</td><td className="px-3 py-2">¥230,000／¥196,000／¥163,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-567D</td><td className="px-3 py-2">¥133,000／¥107,000／¥80,000（2015年〜）</td><td className="px-3 py-2">¥160,000／¥136,000／¥115,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-567</td><td className="px-3 py-2">¥107,000／¥86,000／¥64,000（2015年〜）</td><td className="px-3 py-2">¥145,000／¥120,000／¥96,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-322II（B♭シングル）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥75,000／¥64,000／¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ</td><td className="px-3 py-2">YHR-314II（Fシングル）</td><td className="px-3 py-2">¥79,000／¥63,000／¥47,000</td><td className="px-3 py-2">¥73,000／¥60,000／¥48,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">8D</td><td className="px-3 py-2">¥398,000／¥332,000／¥266,000</td><td className="px-3 py-2">¥116,000／¥101,000／¥76,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">8DS</td><td className="px-3 py-2">¥417,000／¥347,000／¥278,000</td><td className="px-3 py-2">¥280,000／¥240,000／¥200,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コーン</td><td className="px-3 py-2">6D</td><td className="px-3 py-2">¥328,000／¥274,000／¥219,000</td><td className="px-3 py-2">¥131,200／¥94,500／¥70,800</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ホルトン</td><td className="px-3 py-2">H179R</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥116,400／¥96,000／¥72,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ホルトン</td><td className="px-3 py-2">H175R</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥140,000／¥117,000／¥91,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：島村楽器の買取価格検索（<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=YHR&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">ヤマハ YHR</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=103&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">アレキサンダー 103</a>・<a href="https://www.shimamura.co.jp/used/search.html?cat=8&amp;inst=&amp;brand=860&amp;model=&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">コーン</a>）・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=HORN&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月27日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
          <ul>
            <li><strong>年式で差が出る</strong>：ヤマハ YHR-668D は、島村楽器の Aランクが2002〜2016年の個体で175,000円、それ以降の個体で235,000円です。製造番号も控えておいてください。</li>
            <li><strong>ベルの形</strong>：コーンはベルが外せる 8DS が 8D より19,000円、6DS が 6D より40,000円高く掲示されています（島村楽器の Aランク）。コーンの全型番と買取事例は<Link href="/articles/conn-kaitori/" className="text-accent-dark underline">コーン（C.G.Conn）の買取価格</Link>で確認できます。</li>
            <li><strong>店の差</strong>：アレキサンダー 103MB の上限は島村楽器が838,000円、イシバシ楽器が620,000円です。高額なモデルほど、2社以上の見積もりを比べる効果が大きくなります。</li>
          </ul>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>ホルンを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>メーカー（Alexander 103・Paxman等は高評価）</li>
            <li>タイプ（シングル/ダブル/フルダブル）</li>
            <li>仕上げ（ラッカー/ゴールドブラス等）と状態</li>
            <li>ロータリーの動作・凹みの有無</li>
            <li>ケース・マウスピースなど付属品</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>ホルンの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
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

          <h2 id="faq">ホルン買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ホルンの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">島村楽器とイシバシ楽器の掲示（2026年12月27日確認）では、ヤマハ YHR-567D が8.0万〜16.0万円、YHR-869D が22.0万〜34.9万円、アレキサンダー 103MBL が45.0万〜87.9万円、シングルの YHR-314II が4.7万〜7.9万円です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">シングルホルンでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。ヤマハのシングルは、YHR-314II が4.7万〜7.9万円、YHR-322II が5.0万〜7.5万円で掲示されています（島村楽器・イシバシ楽器、2026年12月27日確認）。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Alexanderは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。103MBL は島村楽器の Aランクが879,000円、イシバシ楽器の美品が670,000円で掲示されています（2026年12月27日確認）。ベルの素材と仕上げで金額が分かれます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ロータリーの動作不良は影響しますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">減額要因になります。可能なら整備状況も伝えてください。</div>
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

        <RelatedArticles currentSlug="horn-kaitori" relatedSlugs={["trumpet-kaitori", "trombone-kaitori", "yamaha-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
