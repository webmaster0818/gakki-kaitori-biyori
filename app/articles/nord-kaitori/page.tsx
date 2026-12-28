import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/nord-kaitori/' },
  title: "【2026年最新】Nord（ノード）買取おすすめ3社比較｜シンセ・ステージピアノの相場",
  description: "Nord（ノード）の買取価格を、島村楽器とイシバシ楽器の掲示額（2026年12月28日確認）でモデル別にまとめました。Nord Electro 6D 73は島村で123,000〜185,000円、Nord Grandは島村で99,000〜169,000円。査定のポイントとおすすめ業者3社も紹介します。",
};

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/#brand" className="hover:text-accent transition-colors">ブランド</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">Nord買取</span></li>
      </ol>
    </nav>
  );
}

function FaqSchema() {
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "Nordの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "モデルで変わります。2026年12月28日時点の掲示額は、Nord Electro 6D 73 が島村楽器で123,000〜185,000円（C〜Aランク）、イシバシ楽器で115,000〜165,000円（並品〜美品）、Nord Grand が島村楽器で99,000〜169,000円、イシバシ楽器で130,000〜180,000円です。掲示が無いモデルは個別査定になります。" } },
      { "@type": "Question", name: "古い世代でも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい。動作すれば需要があります。新しい世代ほど高評価です。" } },
      { "@type": "Question", name: "Nord Stageは高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "プロ需要が高く、中古市場でも安定した高評価です。" } },
      { "@type": "Question", name: "電源アダプタは必要ですか？", acceptedAnswer: { "@type": "Answer", text: "あると有利です。なくても買取可能な場合があります。" } },
      { "@type": "Question", name: "費用はかかりますか？", acceptedAnswer: { "@type": "Answer", text: "掲載3社はすべて無料です。" } }
  ] };
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年最新】Nord（ノード）買取おすすめ3社比較｜シンセ・ステージピアノの相場", datePublished: "2026-06-05", dateModified: "2026-12-28", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "【2026年最新】Nord（ノード）買取おすすめ3社比較｜シンセ・ステージピアノの相場", item: "https://gakkikaitori-biyori.com/articles/nord-kaitori/" },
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

export default function NordKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-keyboard.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-keyboard-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Nord買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年最新】Nord（ノード）買取おすすめ3社比較｜シンセ・ステージピアノの相場</h1>
          <p className="text-warm-gray text-sm leading-relaxed">Nord（Clavia）のキーボードを売りたい方へ。Nord Stage・Electro・Lead・Piano などシリーズ別の価値、世代（2/3/4等）による評価、状態による査定差を解説します。赤い筐体で知られるプロ定番ブランドです。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">Nord（ノード）の掲示買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">買取価格を公開している島村楽器とイシバシ楽器の掲示額です。Stage・Electro・Piano・Lead のどれか、何世代目かで大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Stage 4 88</td><td className="px-3 py-2">¥418,000／¥362,000／¥279,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Stage 3 88</td><td className="px-3 py-2">¥184,000／¥154,000／¥107,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Electro 6D 73</td><td className="px-3 py-2">¥185,000／¥160,000／¥123,000</td><td className="px-3 py-2">¥165,000／¥140,000／¥115,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Electro 5D 61</td><td className="px-3 py-2">¥67,000／¥56,000／¥39,000</td><td className="px-3 py-2">¥100,000／¥85,000／¥70,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Grand</td><td className="px-3 py-2">¥169,000／¥141,000／¥99,000</td><td className="px-3 py-2">¥180,000／¥155,000／¥130,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Lead A1</td><td className="px-3 py-2">¥60,000／¥50,000／¥40,000</td><td className="px-3 py-2">¥65,000／¥55,000／¥46,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Nord&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Nord&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>
        </section>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/nord-stage-kaitori/" className="text-accent-dark underline">ノード ステージの買取相場</a></li>
              <li><a href="/articles/nord-stage3-kaitori/" className="text-accent-dark underline">ノード ステージ3買取相場</a></li>
            </ul>
          </div>


          <h2 id="souba">買取相場の目安</h2>
          <p>ページ上部の表に無いモデルの掲示額です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Piano 5 88</td><td className="px-3 py-2">¥307,000／¥271,000／¥217,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Wave 2</td><td className="px-3 py-2">¥215,000／¥186,000／¥143,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Electro 7 73</td><td className="px-3 py-2">¥271,000／¥237,000／¥186,000</td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Electro 4 HP</td><td className="px-3 py-2">¥100,000／¥84,000／¥58,000</td><td className="px-3 py-2">¥78,000／¥66,000／¥55,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Nord Lead 4</td><td className="px-3 py-2">¥50,000／¥40,000／¥25,000</td><td className="px-3 py-2">¥75,000／¥64,000／¥53,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Nord Lead 2X（2003年〜）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">¥40,000／¥34,000／¥28,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Nord&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Nord&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。</p>

          <h2 id="points">査定額を左右するポイント</h2>
          <p>Nordを売る際、以下のポイントが査定額に影響します。売却前にチェックしておいてください。</p>
          <ul>
            <li>シリーズ（Stage・Electro・Lead・Piano）</li>
            <li>世代（新しいほど高評価）</li>
            <li>鍵盤・ノブ・端子の動作</li>
            <li>外装の傷・日焼け</li>
            <li>純正ケース・電源・付属品の有無</li>
          </ul>

          <CtaBox />

          <h2 id="osusume">おすすめ買取サービス3社</h2>
          <p>Nordの売却には、以下の3サービスの活用がおすすめです。いずれも査定料・送料・キャンセル料が無料です。</p>
          <ul>
            <li><strong>ヒカカク！</strong> … 最大20社へ一括で査定を依頼できます。専門業者を含めて査定額を比較できます。</li>
            <li><strong>ウリエル</strong> … 出張買取に対応しています。大型楽器やまとめ売りに適しており、出張費・査定料は無料です。</li>
            <li><strong>ティファナ</strong> … 店頭・宅配に対応しています。</li>
          </ul>
          <p>まずはヒカカク！で相場を把握し、最も条件のよい業者に売却することをおすすめします。</p>

          <h2 id="kotsu">高く売るためのコツ</h2>
          <ol>
            <li><strong>複数社で相見積もりを取る</strong> … たとえば Nord Electro 6D 73（Aランク／美品）は、島村楽器が185,000円、イシバシ楽器が165,000円と、掲示額が20,000円違います（2026年12月28日確認）。</li>
            <li><strong>付属品・ケースを揃える</strong> … 純正ケース・保証書があると評価が上がります。</li>
            <li><strong>状態を正確に伝える</strong> … 不具合の申告は信頼につながり、結果的に有利です。</li>
            <li><strong>早めに売る</strong> … 楽器は時間とともに状態が劣化しやすいため、売ると決めたら早めの売却をおすすめします。</li>
            <li><strong>専門知識のある業者を選ぶ</strong> … 楽器に詳しい業者ほど適正評価が期待できます。</li>
          </ol>

          <CtaBox />

          <h2 id="faq">Nord買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Nordの買取相場は？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">モデルで変わります。2026年12月28日時点の掲示額は、Nord Electro 6D 73 が島村楽器で123,000〜185,000円（C〜Aランク）、イシバシ楽器で115,000〜165,000円（並品〜美品）、Nord Grand が島村楽器で99,000〜169,000円、イシバシ楽器で130,000〜180,000円です。掲示が無いモデルは個別査定になります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">古い世代でも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい。動作すれば需要があります。新しい世代ほど高評価です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">Nord Stageは高く売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">プロ需要が高く、中古市場でも安定した高評価です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">電源アダプタは必要ですか？</span>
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

        <RelatedArticles currentSlug="nord-kaitori" relatedSlugs={["synthesizer-kaitori", "keyboard-kaitori", "roland-kaitori", "korg-kaitori", "souba-ichiran"]} />
      </article>
    </>
  );
}
