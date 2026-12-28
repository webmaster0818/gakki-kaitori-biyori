import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/takaku-uru-kotsu/' },
  title: "楽器を高く売る5つのコツ｜買取額を上げるための準備",
  description:
    "楽器を高く売る方法は状態を整える・付属品をそろえる・店に持ち込む/下取りにする・相見積もりの4つ。島村楽器のA/B/C掲示額の差や持ち込み5%UP・下取り10%UPなど公式の根拠と5つのコツを解説。",
  openGraph: { images: ["/og-image.png"], 
    title: "楽器を高く売る5つのコツ｜買取額を上げるための準備",
    description: "楽器買取額をアップさせる5つの実践的なコツを解説します。相見積もり・付属品・クリーニング・タイミング・方法選びのポイント。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "楽器を高く売るコツ", href: "/articles/takaku-uru-kotsu/" },
  ];
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center">
            {i > 0 && <span className="breadcrumb-sep" />}
            {i === items.length - 1 ? (
              <span className="text-foreground font-medium">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">楽器の買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
      </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
    </div>
  );
}

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "楽器を高く売るために最も効果的なことは何ですか？", acceptedAnswer: { "@type": "Answer", text: "最も効果的なのは複数の買取業者に相見積もりを取ることです。たとえば Gibson Les Paul Standard 50s の掲示額は、島村楽器の Aランクが143,000円、イシバシ楽器の美品が190,000円です（2026年12月28日確認）。ヒカカク！を使えば一度の入力で複数業者に査定依頼でき、査定額を比較できます。" } },
      { "@type": "Question", name: "楽器の付属品がない場合、買取価格はどのくらい下がりますか？", acceptedAnswer: { "@type": "Answer", text: "下がる割合を公表している店は、当サイトでは確認できていません。クロサワ楽器は公式のQ&Aで、付属品が無いとその分査定が減額になると案内しています（2026年12月28日確認）。ケースや保証書、電源アダプターが残っていれば、必ず一緒に査定に出してください。" } },
      { "@type": "Question", name: "楽器を売るのに最適な時期はいつですか？", acceptedAnswer: { "@type": "Answer", text: "需要が高まる2〜3月（新学期前）とボーナス時期（6〜7月、12月）が高く売れる傾向にあります。ただし、電子楽器は技術の進化で時間が経つほど価値が下がるため、使わなくなったら早めに売ることが最も重要です。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "楽器を高く売る5つのコツ｜買取額を上げるための準備",
    datePublished: "2026-04-18",
    dateModified: "2026-12-28",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"楽器を高く売る5つのコツ｜買取額を上げるための準備を解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/takaku-uru-kotsu/\"}]}" }} />
    </>
  );
}

export default function TakakuUruKotsuPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-takaku-uru-kotsu.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-takaku-uru-kotsu-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">高く売るコツ</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">ガイド</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            楽器を高く売る5つのコツ｜買取額を上げるための準備を解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            「もっと高く売れたのに...」と後悔しないために。同じ楽器でも、売り方ひとつで買取額が数万円変わることがあります。この記事では、ギター・ピアノ・管楽器など、すべての楽器に使える「高く売るための5つの実践的なコツ」を詳しく解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#answer" className="hover:underline">高く売る方法の要点（公式の根拠）</a></li>
            <li><a href="#tip1" className="hover:underline">コツ1: 複数業者に相見積もりを取る</a></li>
            <li><a href="#tip2" className="hover:underline">コツ2: 付属品をすべて揃える</a></li>
            <li><a href="#tip3" className="hover:underline">コツ3: クリーニングして見た目を整える</a></li>
            <li><a href="#tip4" className="hover:underline">コツ4: 売却のタイミングを見極める</a></li>
            <li><a href="#tip5" className="hover:underline">コツ5: 最適な買取方法を選ぶ</a></li>
            <li><a href="#services" className="hover:underline">3社の使い分けガイド</a></li>
            <li><a href="#by-instrument" className="hover:underline">楽器別ワンポイント</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <section id="answer" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">楽器を高く売る方法：買取店の公式の掲示・案内で確かめられること</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">楽器を高く売るには、①傷・汚れを減らし動作を確認して状態ランクを上げる、②付属品をそろえる、③店に持ち込む・買い替えなら下取りにする、④複数の店で見積もりを取り支払い方法も比べる、の4つです。楽器店の公式の掲示・案内で確かめられる根拠は次のとおりです（2026年12月28日確認）。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">方法</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">公式の掲示・案内</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium whitespace-nowrap">状態を整える</td><td className="px-3 py-2">島村楽器の掲示買取価格は状態でA・B・Cの3段階。例：Gibson Les Paul Standard 50s（ゴールドトップ）は A ¥143,000／C ¥80,000、Standard 60s（アイスティー）は A ¥124,000／C ¥70,000（<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Les%20Paul%20Standard&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">買取価格検索</a>）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium whitespace-nowrap">付属品をそろえる</td><td className="px-3 py-2">クロサワ楽器のQ&amp;A：「付属品が欠品している場合はその分査定が減額」（<a href="https://www.kurosawagakki.com/kaikuro/" target="_blank" rel="nofollow noopener" className="underline">楽器買取ページ</a>）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium whitespace-nowrap">店に持ち込む・下取りにする</td><td className="px-3 py-2">島村楽器：店舗への持ち込みで査定額5%UP、島村楽器で買った商品は5%UP（保証書やレシートが必要）、買い替え時の下取りは10%UP（アップライトピアノは5%UP、グランドピアノは対象外）（<a href="https://www.shimamura.co.jp/used/" target="_blank" rel="nofollow noopener" className="underline">買取案内</a>）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium whitespace-nowrap">支払い方法を確かめる</td><td className="px-3 py-2">イシバシ楽器の店頭買取はその場で現金（鑑定合計50万円以上は振込）（<a href="https://www.ishibashi.co.jp/kaitori/tentou/" target="_blank" rel="nofollow noopener" className="underline">店頭買取ページ</a>）。島村楽器は銀行振込のみ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※島村楽器のランク：A＝新品同様で傷や汚れがなく機能に問題がない、B＝多少の傷や汚れがあるが機能に問題がない、C＝使用感があり傷や汚れが目立つが機能に問題がない。査定額アップの条件・支払い方法は店ごとに違うため、申し込む前に各店の公式ページで確認してください。</p>
        </section>

        <div className="article-body">
          <p>楽器の買取価格は、楽器そのものの価値だけでなく、<strong>「どう売るか」によっても大きく変わります</strong>。掲示額だけを見ても、Gibson Les Paul Standard 50s は島村楽器の Aランクが143,000円、イシバシ楽器の美品が190,000円と、店で47,000円違います（2026年12月28日確認）。</p>

          <h2 id="tip1">コツ1: 複数業者に相見積もりを取る</h2>

          <p>これは楽器買取において<strong>最も重要で、最も効果が大きいコツ</strong>です。買取業者にはそれぞれ得意なジャンルや販売ルートがあり、同じ楽器でも業者によって査定額に大きな差がつきます。</p>

          <h3>なぜ業者によって査定額が違うのか？</h3>

          <ul>
            <li><strong>販売ルートの違い</strong>: 国内のみで販売する業者と海外にも輸出する業者では、同じ楽器の価値が異なります。例えばYAMAHAピアノは海外需要が高いため、海外輸出ルートを持つ業者の方が高い査定額を出せます。</li>
            <li><strong>在庫状況</strong>: 特定のモデルの在庫が少ない業者は、仕入れのために高い査定額を提示することがあります。</li>
            <li><strong>専門性</strong>: ギター専門店はギターの価値を正確に評価できますが、総合買取店では過小評価されることがあります。逆もまた然りです。</li>
            <li><strong>時期・キャンペーン</strong>: 買取強化キャンペーンを実施している業者は、通常より高い査定額を出すことがあります。</li>
          </ul>

          <h3>相見積もりの実践方法</h3>

          <ol>
            <li><strong>ヒカカク！で一括査定</strong>: まず一度の入力で複数業者から見積もりを取得。最高値と最低値の差を把握します。</li>
            <li><strong>専門店にも直接問い合わせ</strong>: ギターならギター専門店、ピアノならピアノ専門店にも査定を依頼します。</li>
            <li><strong>最低3社、できれば5社以上</strong>: 比較する業者が多いほど、適正な相場がわかります。</li>
            <li><strong>査定額だけでなく条件も比較</strong>: 搬出費用、振込手数料、キャンセル料などもご確認ください。</li>
          </ol>

          <h3>掲示額の比較例: Gibson Les Paul Standard</h3>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">モデル</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">イシバシ楽器（美品／良品／並品）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">Les Paul Standard 50s（2019年〜）</td><td className="px-3 py-2">¥143,000／¥116,000／¥80,000</td><td className="px-3 py-2">¥190,000／¥175,000／¥155,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Les Paul Standard 60s（2019年〜）</td><td className="px-3 py-2">¥124,000／¥101,000／¥70,000</td><td className="px-3 py-2">¥180,000／¥165,000／¥145,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Les%20Paul%20Standard&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>・<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Les%20Paul%20Standard&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>（2026年12月28日確認）。島村楽器のA／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」、イシバシ楽器は美品／良品／並品です。掲示額は目安で、実際の査定額は現物の状態と時期で変わります。「—」は掲示を確認していないものです。島村楽器は色ごとに行が分かれていて、50s はゴールドトップ、60s はアイスティーの行です。</p>

          <h2 id="tip2">コツ2: 付属品をすべて揃える</h2>

          <p>楽器の買取価格は、本体だけでなく<strong>付属品の有無によっても大きく変わります</strong>。買取業者は中古品として再販する際、付属品が揃っているほうが高値で販売できるため、買取価格に影響します。クロサワ楽器も、付属品が無いとその分査定が減額になると案内しています。</p>

          <h3>楽器別の重要な付属品チェックリスト</h3>

          <h4>ギター・ベース</h4>
          <ul>
            <li>純正ハードケース / ギグバッグ（純正品は捨てずに一緒に出す）</li>
            <li>保証書・購入証明書（正規品の証明。並行輸入品と正規品で査定が変わる）</li>
            <li>トレモロアーム、レンチ、六角レンチ</li>
            <li>取扱説明書</li>
            <li>純正の弦やピック（おまけ程度だが印象は良い）</li>
          </ul>

          <h4>ピアノ</h4>
          <ul>
            <li>椅子（純正品は特に重要）</li>
            <li>ピアノカバー</li>
            <li>保証書・購入時の領収書</li>
            <li>調律記録（調律師のカードや履歴書）</li>
            <li>メトロノーム、補助ペダル</li>
          </ul>

          <h4>管楽器</h4>
          <ul>
            <li>純正ケース（最重要）</li>
            <li>マウスピース（純正＋追加購入分も）</li>
            <li>リガチャー、スワブ、クリーニングクロス</li>
            <li>保証書・購入証明書</li>
            <li>リード（新品であれば）</li>
          </ul>

          <h4>電子楽器</h4>
          <ul>
            <li>電源アダプター（動作確認に必要）</li>
            <li>専用スタンド・ペダル</li>
            <li>取扱説明書</li>
            <li>USB ケーブル等の接続ケーブル</li>
          </ul>

          <h2 id="tip3">コツ3: クリーニングして見た目を整える</h2>

          <p>査定士も人間です。きれいに手入れされた楽器は「大切に使われてきた」という印象を与え、査定額にプラスの影響があります。逆に、ホコリまみれで汚れた楽器は、実際の状態より低く評価されることがあります。</p>

          <h3>楽器別のクリーニング方法</h3>

          <h4>ギター・ベース</h4>
          <ul>
            <li><strong>ボディ</strong>: 楽器用ポリッシュで拭き上げ（ラッカー塗装注意）</li>
            <li><strong>フレットボード</strong>: レモンオイルで保湿クリーニング</li>
            <li><strong>弦</strong>: 錆びた弦は新品に交換（コスト500〜1,000円で印象大幅改善）</li>
            <li><strong>金属パーツ</strong>: ペグ、ブリッジ、ピックアップカバーを専用クロスで磨く</li>
            <li><strong>フレット</strong>: 専用の磨き粉で曇りを取る</li>
          </ul>

          <h4>ピアノ</h4>
          <ul>
            <li><strong>塗装面</strong>: 柔らかい布で乾拭き（研磨剤NG）</li>
            <li><strong>鍵盤</strong>: 中性洗剤を薄めた液で拭き取り</li>
            <li><strong>内部</strong>: 蓋を開けてホコリを除去（無理に掃除しない）</li>
          </ul>

          <h4>管楽器</h4>
          <ul>
            <li><strong>外観</strong>: シルバーポリッシュまたはラッカーポリッシュで磨く</li>
            <li><strong>内部</strong>: スワブで水分・汚れを除去</li>
            <li><strong>キイ</strong>: キイオイルを差して動きを滑らかに</li>
          </ul>

          <p><strong>注意:</strong> クリーニングはあくまで「きれいにする」程度にとどめてください。深いキズを研磨で消そうとすると、かえってダメージを与えることがあります。</p>

          <h2 id="tip4">コツ4: 売却のタイミングを見極める</h2>

          <p>楽器の買取需要は時期によって変動します。需要が高い時期に売却することで、通常よりも高い買取額を得られる可能性があります。</p>

          <h3>高く売れやすい時期</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">時期</th>
                  <th className="px-4 py-3 text-left font-medium">理由</th>
                  <th className="px-4 py-3 text-left font-medium">特に需要が高い楽器</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">2〜3月</td><td className="px-4 py-3">新学期・新生活で楽器を始める人が増加</td><td className="px-4 py-3 text-warm-gray">ギター、電子ピアノ、管楽器</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">6〜7月</td><td className="px-4 py-3">夏のボーナスで中古楽器の購入が増加</td><td className="px-4 py-3 text-warm-gray">高額ギター、アンプ</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">9〜10月</td><td className="px-4 py-3">文化祭シーズン。バンド活動の需要増</td><td className="px-4 py-3 text-warm-gray">エレキギター、ベース、ドラム</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">12月</td><td className="px-4 py-3">冬のボーナスとクリスマス需要</td><td className="px-4 py-3 text-warm-gray">全般</td></tr>
              </tbody>
            </table>
          </div>

          <h3>避けた方がいい時期</h3>

          <ul>
            <li><strong>年末年始（12月末〜1月初旬）</strong>: 買取業者の繁忙期で対応が遅れがち</li>
            <li><strong>お盆（8月中旬）</strong>: 同上</li>
            <li><strong>ゴールデンウィーク</strong>: 査定スタッフが減る時期</li>
          </ul>

          <p><strong>ただし、最も重要なのは「使わなくなったら早く売る」ことです。</strong>特に電子楽器は時間が経つほど価値が下がるため、「最適なタイミングを待つ」よりも「今すぐ売る」方が、結果的に高く売れる場合が多くなります。</p>

          <h2 id="tip5">コツ5: 最適な買取方法を選ぶ</h2>

          <p>楽器の種類やご自身の状況によって、最適な買取方法は異なります。間違った方法を選ぶと、本来の価値よりも低い金額になってしまうことがあります。</p>

          <h3>4つの買取方法の特徴</h3>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">方法</th>
                  <th className="px-4 py-3 text-left font-medium">メリット</th>
                  <th className="px-4 py-3 text-left font-medium">デメリット</th>
                  <th className="px-4 py-3 text-left font-medium">向いている楽器</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">一括査定</td><td className="px-4 py-3">最高値が見つかる</td><td className="px-4 py-3">複数業者からの連絡</td><td className="px-4 py-3 text-warm-gray">全般（特に高額品）</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">出張買取</td><td className="px-4 py-3">運搬不要・即日現金</td><td className="px-4 py-3">日程調整が必要</td><td className="px-4 py-3 text-warm-gray">ピアノ、大型楽器</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">店頭買取</td><td className="px-4 py-3">その場で現金化</td><td className="px-4 py-3">自分で持ち込む必要</td><td className="px-4 py-3 text-warm-gray">小型楽器（ギター等）</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">宅配買取</td><td className="px-4 py-3">自宅で完結</td><td className="px-4 py-3">梱包の手間・輸送リスク</td><td className="px-4 py-3 text-warm-gray">小型・軽量楽器</td></tr>
              </tbody>
            </table>
          </div>

          <h3>楽器別のおすすめ売り方</h3>

          <ul>
            <li><strong>高額ギター（Gibson/Fender/PRS等）</strong>: ヒカカク！で一括査定 → 最高値業者に出張買取</li>
            <li><strong>一般的なギター</strong>: ティファナに店頭買取 or 宅配買取</li>
            <li><strong>グランドピアノ・アップライト</strong>: ウリエルで出張買取（搬出込み）</li>
            <li><strong>電子ピアノ（据え置き型）</strong>: ウリエルで出張買取</li>
            <li><strong>電子ピアノ（ポータブル）</strong>: ティファナで宅配 or 店頭買取</li>
            <li><strong>管楽器</strong>: ヒカカク！で一括査定（専門店に繋がる可能性大）</li>
            <li><strong>まとめ売り</strong>: ウリエルで出張買取（一度に全部引き取り）</li>
          </ul>

          <CtaBox />
          <p className="text-sm">一括査定サービスそのものの評判や注意点（キャンセル方法・電話連絡・個人情報）は <Link href="/articles/hikakaku-gakki-kaitori-kuchikomi/" className="text-accent underline hover:text-accent-dark">ヒカカクの楽器買取 口コミ・評判</Link> で公式クチコミの傾向を出典付きで整理しています。</p>

          <h2 id="services">3社の使い分けガイド</h2>

          <p>ここまでの5つのコツを踏まえ、おすすめ3社の最適な使い分け方をまとめます。</p>

          <h3>ヒカカク！ ── まず最初に使うべきサービス</h3>
          <ServiceCapture id="hikakaku" />

          <p>どの楽器を売る場合でも、<strong>まずはヒカカク！で一括査定</strong>を取ることをおすすめします。複数業者の査定額を比較することで、自分の楽器の「本当の価値」がわかります。これが「コツ1: 相見積もり」を最も効率的に実践する方法です。</p>

          <p>特に高額楽器（ギターで5万円以上、ピアノで10万円以上が期待できるもの）では、業者間の査定額の差が大きくなるため、一括査定のメリットが最大化されます。</p>

          <h3>ティファナ ── 手軽さを重視する場合</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>「査定額よりも手軽さを重視したい」「できるだけ早く売りたい」という場合はティファナがおすすめです。出張・店頭・宅配の3方式から選べるため、自分の都合に合わせやすいのが強みです。</p>

          <p>楽器に限らず幅広いジャンルに対応しているため、「楽器と一緒にオーディオ機器やCDも売りたい」といったケースにも便利です。</p>

          <h3>ウリエル ── 大型楽器・まとめ売りに最適</h3>
          <ServiceCapture id="uriel" />

          <p>ピアノやドラムセットなどの大型楽器、または複数の楽器をまとめて売りたい場合はウリエルの出張買取が最適です。自宅に来てくれるため、重い楽器を運ぶ必要がありません。</p>

          <p>「引っ越し前に楽器を全部処分したい」「趣味をやめたので機材一式を売りたい」といったケースでも、一度の出張ですべて完了します。</p>

          <CtaBox />

          {/* 楽器別ワンポイント */}
          <h2 id="by-instrument">楽器別 高く売るためのワンポイントアドバイス</h2>

          <p>楽器のジャンルによって、特に気をつけるべきポイントが異なります。お持ちの楽器に該当する項目をチェックしてください。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">楽器</th>
                  <th className="px-4 py-3 text-left font-medium">高く売るポイント</th>
                  <th className="px-4 py-3 text-left font-medium">詳細記事</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ギター</td><td className="px-4 py-3 text-warm-gray">弦交換・フレットボード清掃。改造パーツは純正に戻す</td><td className="px-4 py-3"><Link href="/articles/guitar-kaitori/" className="text-accent hover:underline">ギター買取ガイド</Link></td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">ピアノ</td><td className="px-4 py-3 text-warm-gray">調律記録があれば提示。搬出環境を事前に確認</td><td className="px-4 py-3"><Link href="/articles/piano-kaitori/" className="text-accent hover:underline">ピアノ買取ガイド</Link></td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">管楽器</td><td className="px-4 py-3 text-warm-gray">オーバーホール歴があれば伝える。マウスピースも一緒に</td><td className="px-4 py-3"><Link href="/articles/saxophone-kaitori/" className="text-accent hover:underline">管楽器買取ガイド</Link></td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">バイオリン</td><td className="px-4 py-3 text-warm-gray">鑑定書があれば必ず添付。弓も一緒に査定に出す</td><td className="px-4 py-3"><Link href="/articles/violin-kaitori/" className="text-accent hover:underline">弦楽器買取ガイド</Link></td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">ドラム</td><td className="px-4 py-3 text-warm-gray">スタンド・ペダル・シンバルもセットで。出張買取推奨</td><td className="px-4 py-3"><Link href="/articles/drum-kaitori/" className="text-accent hover:underline">ドラム買取ガイド</Link></td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">電子ピアノ</td><td className="px-4 py-3 text-warm-gray">早めに売る（年式が新しいほど高い）。椅子・ペダル付き</td><td className="px-4 py-3"><Link href="/articles/denshi-piano-kaitori/" className="text-accent hover:underline">電子ピアノ買取ガイド</Link></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">よくある質問</h2>

          <div className="space-y-4 mt-6">
            {[
              { q: "楽器を高く売るために最も効果的なことは何ですか？", a: "最も効果的なのは複数の買取業者に相見積もりを取ることです。たとえば Gibson Les Paul Standard 50s の掲示額は、島村楽器の Aランクが143,000円、イシバシ楽器の美品が190,000円です（2026年12月28日確認）。ヒカカク！を使えば一度の入力で複数業者に査定依頼でき、査定額を比較できます。" },
              { q: "楽器の付属品がない場合、買取価格はどのくらい下がりますか？", a: "下がる割合を公表している店は、当サイトでは確認できていません。クロサワ楽器は公式のQ&Aで、付属品が無いとその分査定が減額になると案内しています（2026年12月28日確認）。ケースや保証書、電源アダプターが残っていれば、必ず一緒に査定に出してください。" },
              { q: "楽器を売るのに最適な時期はいつですか？", a: "需要が高まる2〜3月（新学期前）とボーナス時期（6〜7月、12月）が高く売れる傾向にあります。ただし、電子楽器は時間が経つほど価値が下がるため、使わなくなったら早めに売ることが最も重要です。" },
            ].map((faq) => (
              <details key={faq.q} className="bg-white rounded-xl border border-warm-border overflow-hidden">
                <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                  <span className="pr-4">{faq.q}</span>
                  <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <h2>まとめ：5つのコツを実践して買取額を最大化</h2>

          <p>楽器を高く売るための5つのコツをおさらいします。</p>

          <ol>
            <li><strong>相見積もり</strong> — 複数業者に査定を依頼し、最高値を見つける（ヒカカク！で一括査定）</li>
            <li><strong>付属品を揃える</strong> — ケース・保証書・説明書をすべて添える</li>
            <li><strong>クリーニング</strong> — 見た目をきれいにして第一印象アップ</li>
            <li><strong>タイミング</strong> — 需要が高い時期を狙う（ただし早めの売却も重要）</li>
            <li><strong>方法選び</strong> — 楽器の種類に合った最適な買取方法を選ぶ</li>
          </ol>

          <p>この中で最も効果が大きいのは、圧倒的に<strong>「相見積もり」</strong>です。まずはヒカカク！で一括査定を取り、お持ちの楽器の本当の価値を知ることから始めてください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="takaku-uru-kotsu"
          relatedSlugs={["hikakaku-gakki-kaitori-kuchikomi", "piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "souba-ichiran", "kaitori-houhou-hikaku", "satei-yomikata", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "gakki-case-kaitori"]}
        />
      </article>
    </>
  );
}
