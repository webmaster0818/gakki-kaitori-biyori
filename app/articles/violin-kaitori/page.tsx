import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/violin-kaitori/' },
  title: "【2026年最新】バイオリン買取おすすめ3社比較｜相場・鑑定書の重要性",
  description:
    "バイオリン・弦楽器買取のおすすめ業者3社を比較します。バイオリン・ビオラ・チェロ・コントラバスの買取相場、Stradivarius・YAMAHA・Suzuki・Karl Hofnerなどブランド別の相場目安、鑑定書の有無による価格差まで解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】バイオリン買取おすすめ3社比較｜相場・鑑定書の重要性",
    description: "バイオリン・弦楽器買取のおすすめ業者3社を比較します。種類別・ブランド別の買取相場から鑑定書の重要性まで解説します。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "バイオリン買取おすすめ", href: "/articles/violin-kaitori/" },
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
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のバイオリンの買取価格を今すぐチェック</p>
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
      { "@type": "Question", name: "バイオリンの買取相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: "島村楽器が掲示するバイオリン386型番では、新品同様のAランクが4,000〜924,000円、中央値は89,000円です。スズキ No.230（4/4）は15,000円、No.540（4/4）は47,000円、カールヘフナー #115Vは73,000円です（2026年12月27日確認）。オールド楽器や製作家の作品は個別の査定になります。" } },
      { "@type": "Question", name: "鑑定書がないバイオリンでも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、鑑定書がなくても売却は可能です。ただし、鑑定書がないと製作者や年代の証明が難しくなるため、査定額が下がる可能性があります。特にオールド楽器は影響が大きくなります。購入時の領収書や店舗の記録があれば、一緒に提出してください。" } },
      { "@type": "Question", name: "弓だけでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、弓は単体でも買取可能です。高く売れるドットコムの実績では、「E SARTORY A PARIS」と書かれたバイオリン用の弓が20,000円（2026年10月3日・埼玉県）、コントラバス用の弓が2,000〜30,000円でした（2026年12月27日確認）。名工の弓は個別の査定になるため、鑑定書や購入時の記録があれば一緒に出してください。" } },
      { "@type": "Question", name: "子供用のバイオリンも売れますか？", acceptedAnswer: { "@type": "Answer", text: "はい、子供用（分数サイズ）のバイオリンも買取対象です。フルサイズ（4/4）より低く、島村楽器の掲示ではスズキ No.230 の4/4が15,000円／12,000円／8,000円、分数サイズが5,000円／2,000円／1,000円（A／B／C・製造5年以内）です（2026年12月27日確認）。" } },
      { "@type": "Question", name: "バイオリン買取にかかる費用はありますか？", acceptedAnswer: { "@type": "Answer", text: "本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。" } },
    ],
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "【2026年最新】バイオリン買取おすすめ3社比較｜相場・鑑定書の重要性",
    datePublished: "2026-04-18",
    dateModified: "2026-12-31",
    author: { "@type": "Organization", name: "楽器買取びより" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年最新】バイオリン買取おすすめ3社比較｜相場・鑑定書の重要性を解説\", \"item\": \"https://gakkikaitori-biyori.com/articles/violin-kaitori/\"}]}" }} />
    </>
  );
}

export default function ViolinKaitoriPage() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-violin.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-violin-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">バイオリン買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">弦楽器</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
            【2026年最新】バイオリン買取おすすめ3社比較｜相場・鑑定書の重要性を解説
          </h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            バイオリンやチェロなどの弦楽器を売りたいものの、適正価格がわからない方へ。本記事では、バイオリン・弦楽器買取の人気3サービスを比較し、初心者用からプロ用・オールド楽器までの買取相場、ビオラ・チェロ・コントラバスの相場、ブランド別の価格目安、そして鑑定書の有無による価格差について詳しく解説します。バイオリンは楽器の中でも特に価格帯が幅広く、適正な査定を受けるためには専門知識を持つ業者選びが極めて重要です。
          </p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月31日</p>
        </header>

          <div className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
            <p className="font-bold text-sm mb-2">バイオリン・弦楽器の公開されている買取価格</p>
            <p className="text-sm leading-relaxed mb-3">島村楽器が掲示するバイオリン386型番の買取価格は、<strong>新品同様のAランクで4,000〜924,000円、中央値は89,000円</strong>です。スズキ No.230（4/4）は15,000円、No.540（4/4）は47,000円、カールヘフナー #115Vは73,000円です。分数サイズは低く、中央値は9,000円です。</p>
            <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">楽器</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示・実績の範囲</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">内容</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">バイオリン</td><td className="px-3 py-2">4,000〜924,000円</td><td className="px-3 py-2">島村楽器のAランク・386型番</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ビオラ</td><td className="px-3 py-2">23,000〜534,000円</td><td className="px-3 py-2">島村楽器のAランク・29型番（中央値207,000円）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">チェロ</td><td className="px-3 py-2">34,000〜1,188,000円</td><td className="px-3 py-2">島村楽器のAランク・231型番（中央値218,000円）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">コントラバス</td><td className="px-3 py-2">3,000〜213,000円</td><td className="px-3 py-2">高く売れるドットコムの買取実績（2026年5〜11月）</td></tr>
              </tbody>
            </table>
          </div>
            <p className="text-xs text-warm-gray leading-relaxed">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>、<a href="https://www.takakuureru.com/gakki/stringed-instrument/kontrabass/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム「コントラバス買取」</a>（2026年12月27日確認）。範囲と中央値は当サイトが掲示を集計しました。</p>
          </div>

        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#violin-price" className="hover:underline">バイオリン買取相場（レベル別）</a></li>
            <li><a href="#strings-price" className="hover:underline">弦楽器全般の買取相場（ビオラ・チェロ・コントラバス）</a></li>
            <li><a href="#comparison" className="hover:underline">おすすめ3社比較表</a></li>
            <li><a href="#brand-price" className="hover:underline">ブランド別買取相場</a></li>
            <li><a href="#certificate" className="hover:underline">鑑定書の有無による価格差</a></li>
            <li><a href="#flow" className="hover:underline">バイオリン買取の流れ</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="violin-price">バイオリン買取相場（初心者用〜プロ用・オールド）</h2>

          <p>バイオリンの買取価格は、楽器のランク（入門用・中級・上級・プロ用）、製作者、産地、年代、状態によって大きく異なります。他の楽器と比べて<strong>価格帯が極めて幅広い</strong>のがバイオリンの特徴で、島村楽器の掲示だけでも4,000〜924,000円（Aランク）の開きがあります。</p>

          <h3>入門用バイオリンの買取相場</h3>

          <p>入門用バイオリンは量産品が中心で、買取価格は低めです。スズキ（鈴木バイオリン）は、島村楽器が製造5年以内の型番に掲示額を出しています。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スズキ No.230 4/4</td><td className="px-3 py-2">¥15,000／¥12,000／¥8,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">スズキ No.230 分数サイズ（1/16〜3/4）</td><td className="px-3 py-2">¥5,000／¥2,000／¥1,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スズキ No.300 4/4</td><td className="px-3 py-2">¥24,000／¥19,000／¥13,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">スズキ No.500 4/4</td><td className="px-3 py-2">¥34,000／¥26,000／¥19,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イーストマン SVL80セット 4/4</td><td className="px-3 py-2">¥17,000／¥13,000／¥9,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">イーストマン VL100セット 4/4</td><td className="px-3 py-2">¥41,000／¥34,000／¥27,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ Braviol（V5・V7など）</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Carlo Giordano VS-1／VS-2</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月27日確認）。A／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、いずれも機能に問題がないものの額です。掲示額は目安で、現物の状態で変わります。スズキの額は製造5年以内のものに限られます。</p>

          <p>製造から5年を超えたものやノーブランドの量産品は、この表に当てはまりません。高く売れるドットコムは、スズキの量産機・ヤマハ・中国製の工房品の目安を「数千円〜3万円前後」としています（<a href="https://www.takakuureru.com/gakki/violin/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム「バイオリン買取」</a>・2026年12月27日確認）。</p>

          <h3>中級〜上級バイオリンの買取相場</h3>

          <p>島村楽器の掲示を、メーカー・工房ごとに集計しました（新品同様のAランク）。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">メーカー・工房</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">掲示数</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">中央値</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">範囲</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カールヘフナー</td><td className="px-3 py-2">12型番</td><td className="px-3 py-2">97,500円</td><td className="px-3 py-2">71,000〜475,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル</td><td className="px-3 py-2">20型番</td><td className="px-3 py-2">111,500円</td><td className="px-3 py-2">9,000〜356,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ローデリヒ・ペゾルト</td><td className="px-3 py-2">21型番</td><td className="px-3 py-2">72,000円</td><td className="px-3 py-2">23,000〜186,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ピグマリウス</td><td className="px-3 py-2">22型番</td><td className="px-3 py-2">87,000円</td><td className="px-3 py-2">28,000〜401,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イーストマン</td><td className="px-3 py-2">43型番</td><td className="px-3 py-2">17,000円</td><td className="px-3 py-2">4,000〜198,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GEWA</td><td className="px-3 py-2">10型番</td><td className="px-3 py-2">53,000円</td><td className="px-3 py-2">28,000〜89,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">グリガ</td><td className="px-3 py-2">9型番</td><td className="px-3 py-2">38,000円</td><td className="px-3 py-2">21,000〜80,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">クレメント</td><td className="px-3 py-2">9型番</td><td className="px-3 py-2">346,000円</td><td className="px-3 py-2">178,000〜924,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">オベール・リューテリエ</td><td className="px-3 py-2">6型番</td><td className="px-3 py-2">329,000円</td><td className="px-3 py-2">167,000〜434,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月27日確認）。分数サイズやセット品を含みます。日本人製作家の作品や、表にない工房の作品は個別の査定になります。</p>

          <h3>プロ用・オールドバイオリンの買取相場</h3>

          <p>プロ用やオールド（概ね100年以上前に製作されたもの）のバイオリンは、<strong>鑑定書の有無が買取価格を決定的に左右</strong>します。高く売れるドットコムは、グレードごとの目安を次のように公開しています。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">グレード</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取価格の目安</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">海外の工房・手工モデル（カール・ヘフナー、イーストマンなど）</td><td className="px-3 py-2">3万〜30万円前後</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヨーロッパの工房・モダンの名器（ドイツ・フランス・イタリア）</td><td className="px-3 py-2">30万〜数百万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">オールド・名器級（ストラディバリウス・ガルネリなど）</td><td className="px-3 py-2">数百万円〜（要個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.takakuureru.com/gakki/violin/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム「バイオリン買取」</a>（2026年8月時点の目安・2026年12月27日確認）。状態・付属品・弓の有無で変わると書かれています。</p>

          <p><strong>注意：</strong>「Stradivarius」のラベルが貼られたバイオリンの多くはコピー品（レプリカ）です。「Antonius Stradivarius Cremonenfis」のラベルがあっても、本物である可能性は極めて低いため、過度な期待は禁物です。高く売れるドットコムの実績でも、「Petrus Guarneriu 1695」と書かれた4/4サイズのバイオリンは4,000円でした（2026年10月3日・埼玉県）。一方、「Laberte&amp;Magnie」のフランス製は30,100円です（2026年8月31日・福岡県）。ラベルの名前だけで価格は決まりません。</p>

          <CtaBox />

          <h2 id="strings-price">弦楽器全般の買取相場（ビオラ・チェロ・コントラバス）</h2>

          <h3>ビオラの買取相場</h3>

          <p>ビオラはバイオリンより一回り大きい弦楽器で、オーケストラや室内楽で重要な役割を担います。島村楽器の掲示は29型番で、Aランクの中央値は207,000円です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イーストマン VA80セット</td><td className="px-3 py-2">¥23,000／¥18,000／¥13,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ VA7SG155</td><td className="px-3 py-2">¥38,000／¥29,000／¥21,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イーストマン VA-501セット（39.5cm）</td><td className="px-3 py-2">¥95,000／¥79,000／¥63,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カールヘフナー HS-205</td><td className="px-3 py-2">¥148,000／¥123,000／¥99,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W2</td><td className="px-3 py-2">¥207,000／¥173,000／¥138,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ハインリッヒ・ギル W7（39.5cm）</td><td className="px-3 py-2">¥462,000／¥385,000／¥308,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">オールド・製作家の作品</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=viola&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月27日確認）。A／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、いずれも機能に問題がないものの額です。掲示額は目安で、現物の状態で変わります。</p>

          <h3>チェロの買取相場</h3>

          <p>チェロは大型の弦楽器で、運搬が大変なため出張買取の利用がおすすめです。島村楽器の掲示は231型番で、Aランクの中央値は218,000円と、バイオリンの2倍以上です。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">島村楽器（A／B／C）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スズキ No.72（製造5年以内）</td><td className="px-3 py-2">¥38,000／¥29,000／¥21,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">スズキ No.72f 4/4（製造5年以内）</td><td className="px-3 py-2">¥49,000／¥38,000／¥27,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">グリガ GEMS</td><td className="px-3 py-2">¥63,000／¥49,000／¥35,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">イーストマン VC100 4/4</td><td className="px-3 py-2">¥95,000／¥79,000／¥63,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カールヘフナー #5 4/4</td><td className="px-3 py-2">¥95,000／¥79,000／¥63,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">カールヘフナー HS-301</td><td className="px-3 py-2">¥297,000／¥247,000／¥198,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">カールヘフナー HS-308</td><td className="px-3 py-2">¥1,128,000／¥940,000／¥752,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">オールド・製作家の作品</td><td className="px-3 py-2">掲示なし（個別査定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=cello&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2026年12月27日確認）。A／B／Cは「新品同様／多少の傷や汚れ／使用感があり傷や汚れが目立つ」で、いずれも機能に問題がないものの額です。掲示額は目安で、現物の状態で変わります。</p>

          <p>古いチェロは額が下がります。高く売れるドットコムの実績では、1977年のスズキ No.72（訳あり）が16,000円でした（2026年9月13日・岡山県、<a href="https://www.takakuureru.com/gakki/violin/suzuki-violin/" target="_blank" rel="nofollow noopener" className="underline">鈴木バイオリン買取</a>・2026年12月27日確認）。</p>

          <h3>コントラバスの買取相場</h3>

          <p>コントラバスはオーケストラやジャズで使用される最も大型の弦楽器です。運搬が非常に困難なため、<strong>ウリエルなどの出張買取が最も適しています</strong>。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">商品</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">実績の日付・地域</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">HOLZLECHNER Modell 3（3/4）</td><td className="px-3 py-2">213,000円</td><td className="px-3 py-2">2026年5月10日・北海道</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">オリエンテ HO-38</td><td className="px-3 py-2">150,000円</td><td className="px-3 py-2">2026年8月30日・兵庫県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ SLB200（サイレントベース）</td><td className="px-3 py-2">120,000円</td><td className="px-3 py-2">2026年11月24日・東京都</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">オリエンテ HO-30</td><td className="px-3 py-2">65,000円</td><td className="px-3 py-2">2026年5月23日・千葉県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">オリエンテ HO-20（2001年製）</td><td className="px-3 py-2">23,000円</td><td className="px-3 py-2">2026年10月31日・千葉県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">UNIVERSAL SB-80（3/4）</td><td className="px-3 py-2">8,000円</td><td className="px-3 py-2">2026年5月11日・神奈川県</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">スズキ No.81（4/4）</td><td className="px-3 py-2">4,500円</td><td className="px-3 py-2">2026年10月27日・岐阜県</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">メーカー不明（スタンド付き）</td><td className="px-3 py-2">3,000円</td><td className="px-3 py-2">2026年10月27日・東京都</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.takakuureru.com/gakki/stringed-instrument/kontrabass/" target="_blank" rel="nofollow noopener" className="underline">高く売れるドットコム「コントラバス買取」</a>の買取実績（2026年12月27日確認）。1件ごとの実績で、同じ額で買い取るという意味ではありません。島村楽器・イシバシ楽器の買取価格検索では、コントラバスの掲示を確認できませんでした。</p>

          <CtaBox />

          <h2 id="comparison">バイオリン・弦楽器買取おすすめ3社を比較</h2>

          <p>バイオリンの買取は、楽器の真贋鑑定力が求められるため、<strong>弦楽器の専門知識を持つ業者を選ぶことが極めて重要</strong>です。</p>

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
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">対応地域</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国</td><td className="px-4 py-3">全国主要都市</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">査定スピード</td><td className="px-4 py-3">最短即日（複数社）</td><td className="px-4 py-3">最短即日</td><td className="px-4 py-3">最短即日</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">手数料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">無料</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">弦楽器対応</td><td className="px-4 py-3">バイオリン/ビオラ/チェロ</td><td className="px-4 py-3">バイオリン/ビオラ/チェロ</td><td className="px-4 py-3">全弦楽器対応</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">特徴</td><td className="px-4 py-3 text-gold-dark font-bold">専門業者を比較できる</td><td className="px-4 py-3 text-gold-dark font-bold">出張・店頭・宅配の3方式</td><td className="px-4 py-3 text-gold-dark font-bold">大型楽器に対応</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">おすすめ</td><td className="px-4 py-3">高額楽器の最高値を知りたい人</td><td className="px-4 py-3">手軽に売りたい人</td><td className="px-4 py-3">チェロ・コントラバスを売りたい人</td></tr>
              </tbody>
            </table>
          </div>

          <h3>ヒカカク！ ── 一括査定で弦楽器専門業者を比較</h3>
          <ServiceCapture id="hikakaku" />

          <p>ヒカカク！では複数の買取業者に一括で査定依頼ができます。バイオリンは業者の専門知識によって査定額が大きく変わるため、<strong>弦楽器専門の業者を含む複数社を比較できる</strong>点は、非常に大きなメリットです。特にオールド楽器やイタリア製作家の作品は、専門業者を含めて比べることをおすすめします。</p>

          <h3>ティファナ ── 3つの方法から選べる総合買取</h3>
          <ServiceCapture id="tifana" />
          <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>

          <p>ティファナは出張・店頭・宅配の3方式に対応。バイオリンはケースに入れてコンパクトに持ち運べるため、店頭買取や宅配買取との相性が良い楽器です。入門用〜中級のバイオリンを手軽に売りたい場合に最適です。</p>

          <h3>ウリエル ── 出張買取でチェロ・コントラバスも安心</h3>
          <ServiceCapture id="uriel" />

          <p>ウリエルの出張買取は、チェロやコントラバスなど<strong>大型の弦楽器を自宅から安全に売却できる</strong>のが最大のメリットです。運搬時の破損リスクがないため、高額楽器の売却にも安心して利用できます。</p>

          <CtaBox />

          <h2 id="brand-price">主要ブランド別 バイオリン買取相場ガイド</h2>

          <h3>Stradivarius（ストラディヴァリウス）について</h3>

          <p>Antonio Stradivari（1644-1737）は、イタリア・クレモナの弦楽器製作家です。クレモナのバイオリン博物館は、ストラディヴァリの工房に由来する図面・道具・型など710点を収蔵しています（<a href="https://museodelviolino.org/collezioni/" target="_blank" rel="nofollow noopener" className="underline">Museo del Violino 公式サイト</a>・イタリア語・2026年12月31日確認）。オールド楽器は店の掲示額がなく、1本ごとの個別の査定になります。</p>

          <p><strong>重要な注意点：</strong>「Stradivarius」のラベルが入っていても、ラベルだけで本物とは判断できません。このページの前半で紹介したとおり、名工の名前が書かれたバイオリンが4,000円で買い取られた実績もあります。鑑定書や購入時の記録があれば、一緒に査定に出してください。</p>

          <h3>YAMAHA（ヤマハ）のバイオリン買取相場</h3>

          <ul>
            <li><strong>Braviol（V25GA・V20G・V10G・V7SG・V5SAなど）</strong>: 掲示なし（個別査定）</li>
            <li><strong>サイレントバイオリン SV250</strong>: ¥50,000／¥42,000／¥34,000</li>
            <li><strong>サイレントバイオリン SV-200</strong>: ¥20,000／¥16,500／¥13,000</li>
            <li><strong>サイレントバイオリン SV120</strong>: ¥18,000／¥15,000／¥12,000</li>
            <li><strong>サイレントバイオリン SV130</strong>: ¥13,000／¥11,800／¥9,800</li>
          </ul>

          <p className="text-xs text-warm-gray leading-relaxed mb-6">サイレントバイオリンの額は<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=Silent%20Violin&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の買取価格検索</a>の掲示（美品／良品／並品・2026年12月27日確認）です。Braviolのバイオリンは、島村楽器・イシバシ楽器とも掲示がありませんでした。高く売れるドットコムの実績では、SV-120が18,000円（2026年10月20日・埼玉県）と27,000円（2026年8月25日・東京都）です。</p>

          <h3>Suzuki（鈴木バイオリン）の買取相場</h3>

          <p>Suzuki（鈴木バイオリン製造）は、1887年（明治20年）創業の日本の弦楽器メーカーです（<a href="https://www.suzukiviolin.co.jp/corporate/" target="_blank" rel="nofollow noopener" className="underline">会社概要</a>・2026年12月31日確認）。島村楽器の掲示額は次のとおりです。</p>

          <ul>
            <li><strong>No.1100 3/4</strong>: ¥31,000／¥21,000／¥10,000</li>
            <li><strong>No.540 4/4</strong>: ¥47,000／¥36,000／¥26,000</li>
            <li><strong>No.500 4/4</strong>: ¥34,000／¥26,000／¥19,000</li>
            <li><strong>No.300 4/4</strong>: ¥24,000／¥19,000／¥13,000</li>
            <li><strong>No.246 4/4</strong>: ¥17,000／¥13,000／¥9,000</li>
            <li><strong>No.230 4/4</strong>: ¥15,000／¥12,000／¥8,000</li>
            <li><strong>No.230 分数サイズ</strong>: ¥5,000／¥2,000／¥1,000</li>
          </ul>

          <p className="text-xs text-warm-gray leading-relaxed mb-6">金額は<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>の掲示（A／B／C・2026年12月27日確認）で、いずれも製造5年以内のものです。古いものは下がり、高く売れるドットコムの実績では1977年の No.360（1/2）が4,500円でした（2026年9月23日・千葉県）。</p>

          <h3>Karl Hofner（カール・ヘフナー）の買取相場</h3>

          <p>Karl Hofnerはドイツの弦楽器メーカーです。島村楽器の掲示額は次のとおりで、型番によって差があります。</p>

          <ul>
            <li><strong>HS-108</strong>: ¥475,000／¥396,000／¥316,000</li>
            <li><strong>HS-107</strong>: ¥270,000／¥225,000／¥180,000</li>
            <li><strong>HS-105</strong>: ¥133,000／¥111,000／¥89,000</li>
            <li><strong>HS-102</strong>: ¥71,000／¥59,000／¥47,000</li>
            <li><strong>#215V</strong>: ¥118,000／¥99,000／¥79,000</li>
            <li><strong>#205V</strong>: ¥92,000／¥77,000／¥61,000</li>
            <li><strong>#115V</strong>: ¥73,000／¥61,000／¥49,000</li>
            <li><strong>#68V 4/4</strong>: ¥89,000／¥74,000／¥59,000</li>
          </ul>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=violin&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（A／B／C・2026年12月27日確認）。#75〜#86など表にない型番は掲示がなく、個別の査定になります。</p>

          <CtaBox />

          <h2 id="certificate">鑑定書の有無による価格差</h2>

          <p>バイオリンの買取において、<strong>鑑定書（Certificate of Authenticity）の有無は買取価格に決定的な影響</strong>を与えます。特に高額な楽器ほど、鑑定書の重要性は増します。</p>

          <h3>鑑定書がある場合のメリット</h3>

          <ul>
            <li><strong>製作者の証明</strong>: 誰が製作した楽器かが明確になり、適正な評価が可能</li>
            <li><strong>年代の証明</strong>: 製作年代が特定されることで、ヴィンテージ価値が正確に反映される</li>
            <li><strong>真贋の保証</strong>: 偽物でないことの証明になり、買い手側の安心感につながる</li>
            <li><strong>国際的な通用性</strong>: 海外オークションや国際取引でも有効</li>
          </ul>

          <h3>鑑定書の有無による価格差の目安</h3>

          <p>島村楽器・イシバシ楽器・高く売れるドットコムの公開ページには、鑑定書の有無で分けた価格は載っていません（2026年12月27日確認）。高く売れるドットコムは、ラベルと鑑定書の有無を査定の重要な判断材料に挙げています。入門用の量産品では影響が小さく、製作者や年代で評価が決まるオールド楽器ほど影響が大きくなります。</p>

          <p>鑑定書は、信頼できる鑑定機関や著名な弦楽器ディーラーが発行したものが有効です。購入時に付属していた鑑定書は、必ず保管しておいてください。<strong>鑑定書を紛失した場合でも、購入時の領収書やお店の記録が残っていれば、査定の参考になります。</strong></p>

          <CtaBox />

          {/* 買取の流れ */}
          <h2 id="flow">バイオリン・弦楽器 買取の流れ</h2>

          <p>バイオリンなどの弦楽器は繊細な楽器のため、適切な方法で査定に出すことが重要です。</p>

          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h3 className="font-bold text-sm mb-1">楽器の情報を整理</h3><p className="text-sm text-warm-gray">メーカー名（ラベルで確認）、購入先、購入年、鑑定書の有無を整理します。鑑定書があれば、製作者や年代の確認に使えます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h3 className="font-bold text-sm mb-1">複数社に査定依頼</h3><p className="text-sm text-warm-gray">弦楽器は業者の専門知識によって査定額が大きく変わります。ヒカカク！で一括査定して、弦楽器に詳しい業者を見つけてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h3 className="font-bold text-sm mb-1">本査定（実物確認）</h3><p className="text-sm text-warm-gray">出張買取で自宅に来てもらうか、宅配でケースごと送付。表板・裏板の状態、ネックの歪み、弓の毛の状態などを確認します。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h3 className="font-bold text-sm mb-1">買取成立・支払い</h3><p className="text-sm text-warm-gray">金額に納得したら買取成立。出張ならその場で現金化。弓やケースも合わせて査定してもらうと総額アップが期待できます。</p></div>
            </div>
          </div>

          <CtaBox />

          <h2 id="faq">バイオリン買取に関するよくある質問</h2>

          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">バイオリンの買取相場はいくらですか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                島村楽器が掲示するバイオリン386型番では、新品同様のAランクが4,000〜924,000円、中央値は89,000円です。スズキ No.230（4/4）は15,000円、No.540（4/4）は47,000円、カールヘフナー #115Vは73,000円です（2026年12月27日確認）。オールド楽器や製作家の作品は個別の査定になります。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">鑑定書がないバイオリンでも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、鑑定書がなくても売却は可能です。ただし、鑑定書がないと製作者や年代の証明が難しくなるため、査定額が下がる可能性があります。特にオールド楽器は影響が大きくなります。購入時の領収書や店舗の記録があれば、一緒に提出してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">弓だけでも買い取ってもらえますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、弓は単体でも買取可能です。高く売れるドットコムの実績では、「E SARTORY A PARIS」と書かれたバイオリン用の弓が20,000円（2026年10月3日・埼玉県）、コントラバス用の弓が2,000〜30,000円でした（2026年12月27日確認）。名工の弓は個別の査定になるため、鑑定書や購入時の記録があれば一緒に出してください。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">子供用のバイオリンも売れますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                はい、子供用（分数サイズ）のバイオリンも買取対象です。フルサイズ（4/4）より低く、島村楽器の掲示ではスズキ No.230 の4/4が15,000円／12,000円／8,000円、分数サイズが5,000円／2,000円／1,000円（A／B／C・製造5年以内）です（2026年12月27日確認）。
              </div>
            </details>

            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold">
                <span className="pr-4">バイオリン買取にかかる費用はありますか？</span>
                <svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">
                本記事で紹介している3社（ヒカカク！・ティファナ・ウリエル）はすべて査定料・出張料・送料が無料です。買取が成立しなかった場合もキャンセル料はかかりません。無料で利用できます。
              </div>
            </details>
          </div>

          <h2>まとめ：バイオリン売却は専門知識のある業者選びが鍵</h2>

          <p>バイオリンの買取は、楽器の専門知識と真贋鑑定力が求められるため、<strong>業者選びが他の楽器以上に重要</strong>です。特にオールド楽器や名工の作品は、一般的な買取業者では適正な評価ができない場合があります。</p>

          <ul>
            <li><strong>高額楽器の最高値を知りたい</strong> → ヒカカク！で専門業者を含む一括査定</li>
            <li><strong>入門用〜中級を手軽に売りたい</strong> → ティファナで店頭/宅配買取</li>
            <li><strong>チェロ・コントラバスなど大型楽器</strong> → ウリエルで出張買取</li>
          </ul>

          <p>鑑定書がある場合は必ず一緒に提出し、購入時の記録もあれば添えてください。査定は無料のため、まずは相場をご確認ください。</p>

          <CtaBox />
        </div>

        <RelatedArticles
          currentSlug="violin-kaitori"
          relatedSlugs={["cello-kaitori", "contrabass-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "piano-kaitori", "guitar-kaitori", "saxophone-kaitori", "drum-kaitori"]}
        />
      </article>
    </>
  );
}
