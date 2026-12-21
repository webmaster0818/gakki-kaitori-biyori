import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/shibuya-gakki-kaitori/' },
  title: "渋谷の楽器買取はどこがいい？道玄坂・近くの店への持ち込みと出張・宅配の選び方【2026年12月】",
  description:
    "渋谷で楽器を持ち込みで売るなら？イシバシ楽器・クロサワG-CLUB・イケシブリユース・中古楽器堂の駅徒歩・営業時間・買取品目を公式で確認した早見表と、出張・宅配の選び方、おすすめ3社の比較を解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "渋谷の楽器買取はどこがいい？道玄坂・近くの店への持ち込みと出張・宅配の選び方【2026年12月】",
    description: "渋谷で楽器を持ち込みで売るなら？イシバシ楽器・クロサワG-CLUB・イケシブリユース・中古楽器堂の駅徒歩・営業時間・買取品目を公式で確認した早見表と、出張・宅配の選び方、おすすめ3社の比較を解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "楽器買取 渋谷", href: "/articles/shibuya-gakki-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">渋谷で楽器の買取価格を今すぐチェック</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">
          一括査定で最高値を調べる
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">
          出張買取を申し込む
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
        <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">
          近くの店舗を探す
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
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
      { "@type": "Question", name: "渋谷で楽器を高く売れる買取業者はどこですか？", acceptedAnswer: { "@type": "Answer", text: "渋谷で楽器を高く売るには、ヒカカク！の一括査定で複数業者を比較するのがおすすめです。一括査定で相場を把握してから売却先を決めると、損をしにくくなります。" } },
      { "@type": "Question", name: "渋谷で出張買取に来てくれる業者はありますか？", acceptedAnswer: { "@type": "Answer", text: "はい、ウリエルは東京都を出張買取の対応エリアにしています（一部対応できない市町村があります）。ティファナも渋谷区を出張買取の対応エリアにしています。ご自宅まで査定士が訪問し、その場で査定・買取が可能です。大型楽器やピアノの売却に便利です。" } },
      { "@type": "Question", name: "渋谷の楽器買取相場はどのくらいですか？", acceptedAnswer: { "@type": "Answer", text: "楽器の買取相場はブランド・モデル・状態によって異なります。Gibson Les Paul Standardで10万〜30万円、YAMAHA アップライトピアノで3万〜15万円、Fender Stratocaster USAで5万〜20万円が一般的な目安です。正確な金額は複数業者に査定依頼してご確認ください。" } },
      { "@type": "Question", name: "壊れた楽器でも渋谷で買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、壊れた楽器やジャンク品でも査定可能です。ティファナは「汚れている、音が出ないなど状態が悪い楽器も相談可」としており、ブランド品は壊れていても値段がつくことがあります。" } },
      { "@type": "Question", name: "渋谷から宅配買取で楽器を送れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、ティファナの宅配買取なら渋谷から楽器を送って査定を受けられます。なお、ティファナの宅配買取は2026年12月15日時点で一時停止中です（公式のお知らせ）。送料・宅配キットは無料で、査定料・キャンセル料もかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】楽器買取 渋谷おすすめ3選｜出張・店頭・宅配を比較",
    datePublished: "2026-04-26",
    dateModified: "2026-12-21",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】楽器買取 渋谷おすすめ3選｜出張・店頭・宅配を比較\", \"item\": \"https://gakkikaitori-biyori.com/articles/shibuya-gakki-kaitori/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/region-kanto-b.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-kanto-b-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">渋谷エリア</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            渋谷の楽器買取はどこがいい？道玄坂・近くの店への持ち込みと出張・宅配の選び方
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            渋谷で楽器を売りたいものの、どの買取業者を選べばよいかわからない方へ。本記事では、渋谷エリア対応の楽器買取おすすめ3社（ヒカカク！・ティファナ・ウリエル）を比較し、渋谷・原宿・恵比寿など主要エリアの買取事情から、高く売るコツまで詳しく解説します。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月21日</p>
        </header>

        <section id="hayami" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">渋谷で持ち込みできる楽器買取店の早見表</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">渋谷駅から歩ける主な実店舗は次の4店です（2026年11月15日に各店の公式で確認）。イシバシ楽器は予約なしでも受付と明記、中古楽器堂は要予約です（中古楽器堂は2026年12月21日に再確認）。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店名・所在地</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">駅から</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店頭の受付</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取品目</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">予約・支払い</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="https://www.ishibashi.co.jp/kaitori/tentou/shibuya.html" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器 渋谷店</a><br />宇田川町31-2 渋谷BEAM 2F</td><td className="px-3 py-2">渋谷駅 徒歩5分</td><td className="px-3 py-2">12:00〜20:00</td><td className="px-3 py-2">ギター・ベース・管楽器・シンセ・PA・DJ・ドラムほか</td><td className="px-3 py-2">予約なしで可。店頭は即日その場で現金（高額は振込・現金書留の場合あり）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="https://www.kurosawagakki.com/sh_gcshibuya/access/" target="_blank" rel="nofollow noopener" className="underline">クロサワ楽器 G-CLUB SHIBUYA</a><br />道玄坂2-29-17</td><td className="px-3 py-2">渋谷駅ハチ公口 徒歩5分</td><td className="px-3 py-2">平日・土 11:00〜20:00<br />日・祝 11:00〜19:00</td><td className="px-3 py-2">ギター・ベース・ウクレレの専門フロア（<a href="https://www.kurosawagakki.com/kaikuro/" target="_blank" rel="nofollow noopener" className="underline">KAIKURO</a>の買取対象は楽器類全般）</td><td className="px-3 py-2">問い合わせ・事前査定のあと持ち込み。<a href="https://www.kurosawagakki.com/sh_gcshibuya/kaitori2021/index.html" target="_blank" rel="nofollow noopener" className="underline">店頭は即現金</a>（高額は後日振込の場合あり）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="https://www.ikebe-gakki.com/Page/shopdetail/ikeshibu-reuse.aspx" target="_blank" rel="nofollow noopener" className="underline">イケシブリユース（イケベ楽器）</a><br />桜丘町24-2 第3富士商事ビル5〜6F</td><td className="px-3 py-2">JR渋谷駅西口 徒歩3分</td><td className="px-3 py-2">11:00〜20:00<br />元日を除き無休</td><td className="px-3 py-2">種類・ジャンルを問わず相談可（鍵盤・デジタル・レコーディング・DJ機材は原則お預かり）</td><td className="px-3 py-2">その場で支払い可（金額・店舗の状況で振込の場合あり。<a href="https://www.ikebe-gakki.com/Page/reuse_purchase_method.aspx" target="_blank" rel="nofollow noopener" className="underline">買取方法</a>）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="https://gakkidou.co.jp/shop/tokyo/dogenzaka/" target="_blank" rel="nofollow noopener" className="underline">中古楽器堂 渋谷店</a><br />道玄坂2-6-2 藤山恒産第一ビル5階</td><td className="px-3 py-2">渋谷駅ハチ公改札 約5分</td><td className="px-3 py-2">要予約<br />（電話は24時間）</td><td className="px-3 py-2">ギター・ベース・アンプ・ドラム・弦楽器・シンセ・DJ・PA／録音機器ほか</td><td className="px-3 py-2">来店は要予約。駐車場なし。支払い方法は店舗ページに記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">※各店の公式ページで2026年11月15日に確認。買取品目は各社公式の案内から抜粋し、対応は来店前に各店へ確認してください。支払い方法の出典：イシバシは<a href="https://www.ishibashi.co.jp/ec/sp/kaitori-flow/" target="_blank" rel="nofollow noopener" className="underline">買取の流れ</a>。セカンドストリート渋谷神南店は楽器買取の可否を確認できなかったため表に入れていません。</p>
          <p className="text-sm text-warm-gray leading-relaxed mt-3"><strong>「楽器の買取屋さん」</strong>は渋谷区内に店舗がありません。公式の<a href="https://gakkikaitori.co.jp/area/tokyo/" target="_blank" rel="nofollow noopener" className="underline">東京都の出張買取ページ</a>では東京都全域（渋谷区を含む）が出張買取の対象で、申し込みは電話（24時間受付）・フォーム・LINE、出張買取はその場で現金手渡しと案内しています。店頭に持ち込む場合は<a href="https://gakkikaitori.co.jp/kaitori/shop/" target="_blank" rel="nofollow noopener" className="underline">店舗一覧</a>の都内店（上野・池袋・板橋、10:00〜19:00）です（2026年11月15日確認）。</p>
        </section>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#hayami" className="hover:underline">持ち込みできる店の早見表</a></li>
            <li><a href="#overview" className="hover:underline">渋谷の楽器買取事情</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#area-guide" className="hover:underline">近くの店に持ち込み・店頭で売るには</a></li>
            <li><a href="#popular-instruments" className="hover:underline">渋谷で人気の楽器と買取相場</a></li>
            <li><a href="#tips" className="hover:underline">渋谷で楽器を高く売るコツ</a></li>
            <li><a href="#local-shops" className="hover:underline">渋谷の主要買取店ガイド</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="overview">渋谷の楽器買取事情 ── 音楽カルチャーの発信地</h2>

          <p>渋谷は日本の音楽カルチャーの発信地として知られるエリアです。渋谷O-EASTやWWW、duo MUSIC EXCHANGEなど多数のライブハウスが密集し、<strong>バンドシーンの中心地</strong>として長い歴史を持っています。</p>

          <p>渋谷周辺にはミュージシャンやバンドマンが多く住んでおり、エレキギター・ベース・エフェクター・アンプなどの楽器売買が活発です。また、DJカルチャーの影響でターンテーブルやミキサーなどのDJ機材の需要も高いエリアです。</p>

          <p>渋谷には大手楽器チェーンの店舗もありますが、御茶ノ水ほど楽器店が密集しているわけではありません。<strong>効率よく最高値を見つけるには、ヒカカク！の一括査定が最も確実</strong>です。</p>

          <h3>渋谷エリアで売れやすい楽器</h3>
          <ul>
            <li><strong>エレキギター</strong>: Gibson、Fender、PRSなどの定番ブランドは特に人気</li>
            <li><strong>ベース</strong>: Fender Jazz Bass、Music Manなど</li>
            <li><strong>エフェクター・アンプ</strong>: BOSSやStrymon、Marshall、Fenderアンプ</li>
            <li><strong>DJ機材</strong>: Technics SL-1200、Pioneer DJなど</li>
            <li><strong>シンセサイザー</strong>: ヴィンテージシンセは特に高額</li>
          </ul>

          <CtaBox />

          <h2 id="comparison">渋谷対応の楽器買取おすすめ3社を比較</h2>

          <p>渋谷エリアに対応している楽器買取3社を、買取方法・特徴・スピードの面から比較します。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">項目</th>
                  <th className="px-4 py-3 text-left font-medium">ヒカカク！</th>
                  <th className="px-4 py-3 text-left font-medium">ティファナ</th>
                  <th className="px-4 py-3 text-left font-medium">ウリエル</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">買取方式</td><td className="px-4 py-3">一括査定（複数業者）</td><td className="px-4 py-3">出張/店頭/宅配</td><td className="px-4 py-3">出張買取中心</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">渋谷対応</td><td className="px-4 py-3">全国対応（渋谷含む）</td><td className="px-4 py-3">渋谷区は出張エリア／宅配は全国</td><td className="px-4 py-3">東京都が出張エリア</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">査定スピード</td><td className="px-4 py-3">業者による</td><td className="px-4 py-3">最短即日（出張）</td><td className="px-4 py-3">最短翌日以降</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">最高値が見つかる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">自宅で完結</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">最高値で売りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">運搬が面倒な人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定で渋谷の最高値が見つかる</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！は複数の買取業者に一括で査定依頼できるサービスです。渋谷にいながら全国の買取業者に査定を出せるため、<strong>地元の楽器店だけでは得られない高額査定を受けられる可能性</strong>があります。楽器1点の情報を入力するだけで複数の査定額が届き、最も高い業者を選んで売却できます。</p>

          <h3>ティファナ ── 出張・店頭・宅配の3方式対応</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>注意：</strong>ティファナの宅配買取は、公式サイトのお知らせによると「リニューアルのため一時停止」しています（2026年12月15日確認・再開時期の記載なし）。宅配で売る場合は、申し込む前に公式サイトで受付状況を確認してください。</p>

          <p>ティファナは出張・店頭・宅配の3つの方法に対応する総合買取サービスです。渋谷区は出張買取の対応エリアで、宅配買取は送料・宅配キットが無料です。汚れている・音が出ないなど状態が悪い楽器も相談でき、「売れるかわからない」楽器も気軽に相談できます。</p>

          <h3>ウリエル ── 渋谷エリアの出張買取に対応</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルは出張買取を中心とするサービスで、東京都を出張の対応エリアにしています（一部対応できない市町村があります。訪問は最短で翌日以降）。ピアノやドラムセットなどの大型楽器は運搬が大変ですが、ウリエルなら<strong>自宅にいながら査定から買取まで完結</strong>します。買取成立後はその場で現金を受け取れます。</p>

          <CtaBox />

          <h2 id="area-guide">渋谷で「近くの楽器買取店」に持ち込み・店頭で売るには？<span id="chikaku"></span></h2>
          <p>「渋谷で近くの楽器買取店に持ち込んで、その場で現金化したい」という方もいらっしゃいます。渋谷は<strong>道玄坂・宇田川町周辺に楽器店やレコード店が集まる</strong>音楽の街で、店頭への持ち込み買取も選択肢になります。ただし店舗によって買取ジャンルや得意分野が異なるため、来店前に取り扱い楽器と買取受付の有無を確認しておくと安心です（店舗情報は各公式でご確認ください）。</p>
          <p>なお、楽器専門買取大手「楽器の買取屋さん」の都内の実店舗は上野店（台東区）・池袋店（豊島区）・板橋店（板橋区）で、渋谷区内にはありません（<a href="/articles/gakki-no-kaitoriyasan-hyoban/" className="text-accent-dark underline">楽器の買取屋さんの評判と店舗一覧</a>）。渋谷からは山手線で池袋・上野へ持ち込むか、<strong>自宅で完結する出張買取・宅配買取</strong>が現実的です。</p>
          <ul>
            <li><strong>近くの店に持ち込み（店頭買取）</strong>：ギター・エフェクター・管楽器など自分で運べる楽器向き。その場で査定し即日現金化できるのが利点です。</li>
            <li><strong>出張買取</strong>：ピアノ・ドラム・アンプなど大型楽器や、複数まとめ売り向き。自宅まで来てくれて搬出も任せられます。</li>
            <li><strong>宅配買取</strong>：急がない・店を回る時間がない場合向き。梱包して送るだけで完結します。</li>
          </ul>
          <p><strong>持ち込む前に「一括査定」で底値を知っておくのがコツ</strong>です。近くの1店だけで決めてしまうと、相場より安く手放してしまうこともあります。<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent-dark underline">ヒカカク！の一括査定</a>で渋谷対応の複数業者の見積もりを比較し、その金額を基準に店頭で交渉すれば、納得して売りやすくなります。</p>

          <h2 id="popular-instruments">渋谷で人気の楽器と買取相場</h2>

          <p>渋谷エリアで特に需要が高い楽器の買取相場をまとめました。以下は2026年現在の一般的な目安です。</p>

          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">楽器</th>
                  <th className="px-4 py-3 text-left font-medium">買取相場</th>
                  <th className="px-4 py-3 text-left font-medium">備考</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">Gibson Les Paul Standard</td><td className="px-4 py-3 text-gold-dark font-bold">10万〜30万円</td><td className="px-4 py-3 text-warm-gray">年式・状態で大幅変動</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Fender Stratocaster (USA)</td><td className="px-4 py-3 text-gold-dark font-bold">5万〜20万円</td><td className="px-4 py-3 text-warm-gray">Custom Shopは30万円超も</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">YAMAHA アップライトピアノ</td><td className="px-4 py-3 text-gold-dark font-bold">3万〜15万円</td><td className="px-4 py-3 text-warm-gray">U1/U3シリーズが定番</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Roland 電子ピアノ</td><td className="px-4 py-3 text-gold-dark font-bold">1万〜10万円</td><td className="px-4 py-3 text-warm-gray">上位機種ほど高額</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">Martin D-28</td><td className="px-4 py-3 text-gold-dark font-bold">10万〜25万円</td><td className="px-4 py-3 text-warm-gray">アコギの定番名機</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Pearl ドラムセット</td><td className="px-4 py-3 text-gold-dark font-bold">2万〜15万円</td><td className="px-4 py-3 text-warm-gray">シリーズにより変動</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">YAMAHA サックス</td><td className="px-4 py-3 text-gold-dark font-bold">3万〜15万円</td><td className="px-4 py-3 text-warm-gray">YAS-62以上は高め</td></tr>
              </tbody>
            </table>
          </div>

          <p>上記はあくまで目安です。<strong>正確な買取価格を知るには、複数の業者に査定をご依頼ください。</strong></p>

          <CtaBox />

          <h2 id="tips">渋谷で楽器を高く売る5つのコツ</h2>

          <h3>コツ1: 複数業者に相見積もりを取る</h3>
          <p>最も効果的なのが相見積もりです。ヒカカク！を使えば一度の入力で複数業者から査定額が届きます。業者によって得意ジャンルが異なるため、同じ楽器でも数万円の差が出ることがあります。</p>

          <h3>コツ2: 付属品を揃えて査定に出す</h3>
          <p>ケース・保証書・取扱説明書・アダプターなど、購入時の付属品は可能な限り揃えてください。特に純正ハードケースは数千円〜1万円のプラス評価になることもあります。</p>

          <h3>コツ3: クリーニングで第一印象アップ</h3>
          <p>査定前にボディを拭き、弦を張り替え、フレットボードを保湿してください。見た目の清潔感は査定額に直結します。管楽器は内部洗浄、ピアノは鍵盤の拭き掃除を行うと好印象です。</p>

          <h3>コツ4: 需要が高い時期に売る</h3>
          <p>2〜3月の新学期シーズンやボーナス時期（6〜7月、12月）は楽器の需要が高まり、買取価格も上がりやすい傾向があります。逆に年末年始やお盆は避けた方が無難です。</p>

          <h3>コツ5: 全国サービスも併用する</h3>
          <p>地元の楽器店だけでなく、ヒカカク！のような全国サービスもご活用ください。<strong>地元店の買取価格が全国相場より低いケースは少なくありません。</strong></p>

          <CtaBox />

          <h2 id="local-shops">渋谷の主要楽器買取店ガイド（店頭・出張・宅配）</h2>
          <p>渋谷で楽器を売れる主な買取店を、2026年12月時点で各社公式の店舗情報から整理しました。価格・在庫・担当状況は変わるため、来店・依頼前に各公式で最新をご確認ください。</p>
          <h3>イシバシ楽器 渋谷店 ── 宇田川町・渋谷BEAM 2F（渋谷駅徒歩5分）</h3>
          <p>買取方式：店頭/出張/宅配(EXPRESS買取・LINE査定)。渋谷区内に実店舗を持つ大手。ギター〜管楽器・DJ/PA・ドラムまで幅広い（<a href="https://www.ishibashi.co.jp/kaitori/tentou/shibuya.html" target="_blank" rel="nofollow noopener" className="underline">公式店舗情報</a>）</p>
          <h3>中古楽器堂 渋谷店 ── 道玄坂・渋谷駅ハチ公改札徒歩約5分</h3>
          <p>買取方式：店頭(要予約)/出張/宅配。楽器買取専門店。弦楽器〜PA/録音機器まで。電話受付は24時間対応（2026年12月21日確認・<a href="https://gakkidou.co.jp/shop/tokyo/dogenzaka/" target="_blank" rel="nofollow noopener" className="underline">公式店舗情報</a>）</p>
          <h3>クロサワ楽器 G-CLUB SHIBUYA（KAIKURO） ── 道玄坂・渋谷駅</h3>
          <p>買取方式：店頭/出張/宅配（KAIKURO）。所在地は渋谷区道玄坂2-29-17。買取対象はエレキギター・エレキベース・アンプ・エフェクター・アコースティックギター・ウクレレ・クラシックギター・デジタル機器・ピアノ/キーボード（<a href="https://www.kurosawagakki.com/sh_gcshibuya/kaitori2021/index.html" target="_blank" rel="nofollow noopener" className="underline">公式店舗情報</a>）</p>
          <h3>イケシブリユース（池部楽器店） ── 桜丘町・渋谷駅徒歩圏</h3>
          <p>買取方式：店頭(中古販売＆総合買取受付窓口)。〒150-0031 東京都渋谷区桜丘町24-2 第3富士商事ビル5〜6F。イケベ楽器店の買取総合受付店で、楽器の種類・ジャンルを問わず持ち込み相談に対応（<a href="https://www.ikebe-gakki.com/Page/shoplist.aspx" target="_blank" rel="nofollow noopener" className="underline">公式店舗一覧</a>／<a href="https://www.ikebe-gakki.com/Page/reuse_purchase_method.aspx" target="_blank" rel="nofollow noopener" className="underline">買取方法</a>）</p>
          <h3>セカンドストリート 渋谷神南店 ── 神南(渋谷/原宿圏)</h3>
          <p>買取方式：店頭。総合リユース店。楽器買取の可否は店舗により異なる(要確認)（<a href="https://www.2ndstreet.jp/" target="_blank" rel="nofollow noopener" className="underline">公式店舗情報</a>）</p>
          <h3>楽器の買取屋さん ── 渋谷区に常設店舗なし(全国出張)</h3>
          <p>買取方式：出張/宅配。出張買取が主力。公式は「最短30分でお伺い可能」としています（<a href="https://gakkikaitori.co.jp/area/tokyo/shibuya/" target="_blank" rel="nofollow noopener" className="underline">公式店舗情報</a>）</p>
          <p className="text-sm text-warm-gray">※ハードオフは渋谷区内に常設の楽器買取店なし(高座渋谷店は神奈川県大和市で別物)。島村楽器も渋谷区内店舗なし(買取受付のある近隣店は新宿PePe店・二子玉川ライズ・ショッピングセンター店など)。渋谷で確実に売れる実店舗はイシバシ/中古楽器堂/クロサワG-CLUB/イケシブリユースの4社で、道玄坂・宇田川町・桜丘町に集中。</p>

          <CtaBox />

          <h3>渋谷での「店頭・出張・宅配」の選び方</h3>
          <p>小型機材(エフェクター/ギター)は道玄坂・宇田川町のイシバシ/クロサワG-CLUB/中古楽器堂へ店頭持込が最速・その場現金化しやすい。ドラム/アンプ/大量機材はイシバシ・中古楽器堂(毎日9-20:30)・クロサワ・買取屋さんの出張が有利。型番明確な人気機種は宅配も可。中古楽器堂の店頭は完全予約制。</p>


          <h2 id="faq">渋谷の楽器買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">渋谷で楽器を高く売れる買取業者はどこですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">渋谷で楽器を高く売るには、ヒカカク！の一括査定で複数業者を比較するのがおすすめです。一括査定で相場を把握してから売却先を決めると、損をしにくくなります。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">渋谷で出張買取に来てくれる業者はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、ウリエルは東京都を出張買取の対応エリアにしています（一部対応できない市町村があります）。ティファナも渋谷区を出張買取の対応エリアにしています。ご自宅まで査定士が訪問し、その場で査定・買取が可能です。大型楽器やピアノの売却に便利です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">渋谷の楽器買取相場はどのくらいですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">楽器の買取相場はブランド・モデル・状態によって異なります。Gibson Les Paul Standardで10万〜30万円、YAMAHA アップライトピアノで3万〜15万円が目安です。正確な金額は複数業者に査定依頼してご確認ください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">壊れた楽器でも渋谷で買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、壊れた楽器やジャンク品でも査定可能です。ブランド品は壊れていても値段がつくことがあります。まずは無料査定でご確認ください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">渋谷から宅配買取で楽器を送れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、ティファナの宅配買取なら渋谷から楽器を送って査定を受けられます。なお、ティファナの宅配買取は2026年12月15日時点で一時停止中です（公式のお知らせ）。送料・宅配キットは無料で、査定料・キャンセル料もかかりません。</div>
            </details>
          </div>

          <h2>まとめ：渋谷の楽器買取は複数社の比較が基本</h2>

          <p>渋谷で楽器を売る際は、1社だけの査定で決めずに複数の業者を比較することが大切です。今回紹介した3社の使い分けをまとめます。</p>

          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取（宅配は一時停止中）</li>
            <li><strong>自宅で完結したい</strong> → ウリエルで出張買取</li>
          </ul>

          <p>査定はすべて無料です。まずはヒカカク！で渋谷エリアの買取相場をご確認ください。</p>

          <CtaBox />
        </div>

        {/* brand-consolidate-202607: 指名クエリ「楽器の買取屋さん」の評価を専用ページへ集約 */}
        <div className="my-8 rounded-lg border border-amber-200 bg-amber-50 p-5">
          <p className="mb-2 text-sm font-bold text-gray-900">「楽器の買取屋さん」について詳しく知りたい方へ</p>
          <p className="text-sm leading-relaxed text-gray-700">
            出張買取で全国対応している「楽器の買取屋さん」の運営会社・買取方法・手数料・実際の評判は、
            <Link href="/articles/gakki-no-kaitoriyasan-hyoban/" className="font-medium text-amber-700 underline hover:text-amber-900">
              楽器の買取屋さんの評判・口コミを検証した記事
            </Link>
            で出典付きに整理しています。
          </p>
        </div>
        {/* kaitoriyasan-link-202609 : 「楽器の買取屋さん」の指名クエリをこのページが拾っているため、専用ページへ送る */}
        <div className="bg-white border border-warm-200 p-5 my-8">
          <p className="text-xs font-medium text-warm-gray mb-2">業者を指名で調べている方へ</p>
          <p className="text-sm leading-relaxed mb-3">
            「楽器の買取屋さん」の運営会社・店頭買取の店舗一覧・出張の対応エリアを、公式サイトの公表内容だけで整理しています。
          </p>
          <Link href="/articles/gakki-no-kaitoriyasan/" className="text-sm text-accent underline hover:opacity-80">
            楽器の買取屋さんとは？運営会社・店舗一覧・対応エリアを見る
          </Link>
        </div>
        {/* dokogaii-link-202609 : 「楽器買取 どこがいい」で1ページ目に出ているが地域名のない問い。答えのページへ送る */}
        <div className="bg-white border border-warm-200 p-5 my-8">
          <p className="text-xs font-medium text-warm-gray mb-2">地域を問わず「どこがいい？」で迷っている方へ</p>
          <p className="text-sm leading-relaxed mb-3">
            買取方式（一括査定・出張・店頭）によって、得意な楽器も手間も変わります。3社を方式別に比較しています。
          </p>
          <Link href="/articles/gakki-kaitori-osusume/" className="text-sm text-accent underline hover:opacity-80">
            楽器買取はどこがいい？おすすめ業者3社の比較を見る
          </Link>
        </div>


        <RelatedArticles
          currentSlug="shibuya-gakki-kaitori"
          relatedSlugs={["tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "shinjuku-gakki-kaitori", "ikebukuro-gakki-kaitori", "piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]}
        />
      </article>
    </>
  );
}
