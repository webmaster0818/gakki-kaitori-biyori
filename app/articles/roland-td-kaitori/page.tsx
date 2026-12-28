import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/roland-td-kaitori/' },
  title: "【2026年最新】Roland電子ドラム（V-Drums）買取おすすめ3社比較｜TDの相場",
  description: "ローランドの電子ドラム（V-Drums）の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。TD-02KV（2023年〜）は島村で9,000〜19,000円、TD-07KV（2020年〜）は島村で18,000〜37,000円。査定のポイントとおすすめ業者3社も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">Roland電子ドラム買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "Roland電子ドラムの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、TD-02KV（2023年〜）が島村楽器で9,000〜19,000円（C〜Aランク）、イシバシ楽器で14,000〜22,000円（並品〜美品）、TD-07KV（2020年〜）が島村楽器で18,000〜37,000円、イシバシ楽器で32,000〜50,000円です。掲示が無いモデルは個別査定になります。" } },
      { "@type": "Question", name: "古いモデルでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "動作すれば需要があります。新しいモジュールほど高評価です。" } },
      { "@type": "Question", name: "パッドだけでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "可能です。ただしセットの方が総額が伸びます。" } },
      { "@type": "Question", name: "ラックは必要ですか？", acceptedAnswer: { "@type": "Answer", text: "あると有利です。なくても買取可能な場合があります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】Roland電子ドラム（V-Drums）買取おすすめ3社比較｜TDの相場", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】Roland電子ドラム（V-Drums）買取おすすめ3社比較｜TDの相場", item: "https://gakkikaitori-biyori.com/articles/roland-td-kaitori/" },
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

export default function RolandTdKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-drum.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-drum-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Roland電子ドラム買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】Roland電子ドラム（V-Drums）買取おすすめ3社比較｜TDの相場</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Rolandの電子ドラム（V-Drums）を売りたい方へ。TD-1・TD-07・TD-17・TD-27・TD-50 などモジュール別の価値、メッシュパッド構成、世代による査定差を解説します。電子ドラムは中古需要が安定しています。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ローランドの電子ドラム（V-Drums）の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。型番の数字と、付属するパッドの構成で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-02K（2023年〜）</td><td className="px-3 py-2">¥15,000／¥11,000／¥7,000</td><td className="px-3 py-2">¥23,000／¥19,000／¥15,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-02KV（2023年〜）</td><td className="px-3 py-2">¥19,000／¥15,000／¥9,000</td><td className="px-3 py-2">¥22,000／¥18,000／¥14,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-07DMK（2021年〜）</td><td className="px-3 py-2">¥28,000／¥22,000／¥14,000</td><td className="px-3 py-2">¥30,000／¥27,000／¥24,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-07KV（2020年〜）</td><td className="px-3 py-2">¥37,000／¥29,000／¥18,000</td><td className="px-3 py-2">¥50,000／¥42,000／¥32,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-17KVX2（イシバシ楽器は MDS-Compact 付き）</td><td className="px-3 py-2">¥72,000／¥57,000／¥36,000</td><td className="px-3 py-2">¥85,000／¥70,000／¥55,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-27KV2（MDS-Standard2 付き）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥150,000／¥130,000／¥110,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-50K2-S</td><td className="px-3 py-2">¥91,000／¥64,000／¥27,000</td><td className="px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=TD-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=TD-&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-1DMK（2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥27,000／¥22,000／¥17,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-1KV（2014年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥20,000／¥16,000／¥12,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-17K-L-S（2018年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥38,000／¥31,000／¥24,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-30K-S（2012年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥120,000／¥100,000／¥75,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-50K2（MDS-GND2・KD-10 付き）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥160,000／¥134,000／¥110,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">TD-50K2（MDS-GND2・KD-140BC 付き）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥270,000／¥230,000／¥200,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">TD-11K-S（2012年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥30,000／¥26,000／¥22,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=TD-&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=TD-&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>Roland電子ドラムを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>モジュール（TD-50＞TD-27＞TD-17＞TD-07＞TD-1）</li>
            <li>パッド構成（メッシュ/ゴム）・シンバル数</li>
            <li>動作の正常性（センサー・モジュール）</li>
            <li>ラック・ハードウェアの状態</li>
            <li>純正電源・ケーブル・付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>Roland電子ドラムの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば TD-02K（2023年〜）は、島村楽器のAランクが15,000円、イシバシ楽器の美品が23,000円と、掲示額が8,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">Roland電子ドラム買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Roland電子ドラムの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、TD-02KV（2023年〜）が島村楽器で9,000〜19,000円（C〜Aランク）、イシバシ楽器で14,000〜22,000円（並品〜美品）、TD-07KV（2020年〜）が島村楽器で18,000〜37,000円、イシバシ楽器で32,000〜50,000円です。掲示が無いモデルは個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古いモデルでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">動作すれば需要があります。新しいモジュールほど高評価です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">パッドだけでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">可能です。ただしセットの方が総額が伸びます。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">ラックは必要ですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">あると有利です。なくても買取可能な場合があります。</div>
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

        <RelatedArticles currentSlug="roland-td-kaitori" relatedSlugs={["drum-kaitori", "roland-kaitori", "denshi-piano-kaitori", "souba-ichiran", "takaku-uru-kotsu"]} />
      </article>
    </>
  );
}
