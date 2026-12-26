import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import BrandSpotPrices from "@/components/BrandSpotPrices";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/kawai-kaitori/' },
  title: "【2026年12月 週次相場更新】KAWAI買取おすすめ3社比較｜ピアノ・電子ピアノの相場",
  description: "カワイ（KAWAI）ピアノの買取価格を型番別に掲載。K-3は8万〜12万円、RX-2は50万〜65万円、SK-2は180万〜200万円（ピアノ買取店の参考表）。古い型は数千円や有料引取の実績もあります。出張・持ち込みの違いも解説します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年12月 週次相場更新】KAWAI買取おすすめ3社比較｜ピアノ・電子ピアノの相場",
    description: "カワイのピアノの型番別の掲示買取価格（ピアノ買取店の参考表・実績）と、出張・持ち込みの違いを解説します。",
  },
};

function Breadcrumb() {
  const items = [{ name: "ホーム", href: "/" }, { name: "KAWAI買取", href: "/articles/kawai-kaitori/" }];
  return (<nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3"><ol className="flex flex-wrap items-center text-xs text-warm-gray">{items.map((item, i) => (<li key={item.href} className="flex items-center">{i > 0 && <span className="breadcrumb-sep" />}{i === items.length - 1 ? (<span className="text-foreground font-medium">{item.name}</span>) : (<Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>)}</li>))}</ol></nav>);
}

function CtaBox() {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
      <p className="font-bold text-base mb-4 text-center text-accent-dark">ご自身のKAWAI製品の買取価格を今すぐチェック</p>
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
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "KAWAIアップライトピアノの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "ピアノ買取店の掲示では、K-3が8万〜12万円、K-7が24万〜28万円、K-70が12万〜15.5万円です（ピアノワンの参考表）。2023年製のK400は40.5万円、K700は65万円の買取実績があります（未来ピアノガーデン）。一方、1980年代以前の古い型番は数千円〜1万円の実績や有料引取もあります（2026年11月9日確認）。年式・状態・モデルで大きく変動します。" } },
      { "@type": "Question", name: "KAWAI電子ピアノのCAシリーズの買取相場は？", acceptedAnswer: { "@type": "Answer", text: "CAシリーズは、ピアノワンの参考表（2026年10月更新）でCA79Aが5.3万円、CA49が2万〜2.3万円、CA48が1.5万〜1.7万円、CA97が7,000円です（2026年12月26日確認）。現行モデルはCA401/CA501/CA701/CA901です（河合楽器製作所の製品情報・2026年10月30日確認）。木製鍵盤搭載で人気が高く、中古市場でも安定した需要があります。" } },
      { "@type": "Question", name: "KAWAIピアノを高く売るコツは？", acceptedAnswer: { "@type": "Answer", text: "複数業者に査定を依頼する、椅子や付属品を揃える、クリーニングする、調律履歴を伝える、の4つが重要です。" } },
      { "@type": "Question", name: "大型のKAWAIピアノを出張買取できますか？", acceptedAnswer: { "@type": "Answer", text: "ウリエルの出張買取は出張料・査定料が無料で、大きい品物も買取可能としています（申し込み時におおよその大きさを伝える・後日の引き取りになる場合あり）。ただし、公式の楽器買取ページに挙がっている主な買取対象（ギター・ベース、弦楽器、管楽器、和楽器、デジタル楽器）にピアノは含まれていないため、グランドピアノ・アップライトピアノは申し込み時に対応できるかをご確認ください（2026年10月29日確認）。" } },
      { "@type": "Question", name: "古いKAWAIピアノでも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "はい、古いモデルでも買取可能です。KAWAIの旧モデル（BL・US・BSシリーズ等）は今でも需要があります。" } }
  ]};
  const articleData = { "@context": "https://schema.org", "@type": "Article", headline: "【2026年12月 週次相場更新】KAWAI買取おすすめ3社比較｜ピアノ・電子ピアノの相場", datePublished: "2026-04-26", dateModified: "2026-12-26", author: { "@type": "Organization", name: "楽器買取びより" }, publisher: { "@type": "Organization", name: "楽器買取びより" } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"【2026年12月 週次相場更新】KAWAI買取おすすめ3社比較｜ピアノ・電子ピアノの相場\", \"item\": \"https://gakkikaitori-biyori.com/articles/kawai-kaitori/\"}]}" }} /></>);
}

export default function Page() {
  return (
    <>
      <FaqSchema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">KAWAI買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">【2026年12月 週次相場更新】KAWAI買取おすすめ3社比較｜ピアノ・電子ピアノの相場</h1>
          <p className="text-warm-gray text-sm leading-relaxed">KAWAI（カワイ/河合楽器）のピアノ・電子ピアノを売りたい方へ。本記事では、KAWAI製品の買取に強い3社を比較し、グランドピアノ・アップライトピアノ・電子ピアノのシリーズ別買取相場、高く売るコツまで詳しく解説します。KAWAIは1927年創業の日本を代表するピアノメーカーで、YAMAHAと並ぶ国産ピアノの二大ブランドです。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月26日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">カワイ（KAWAI）ピアノの掲示買取価格（型番別）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ピアノ買取店が公開しているカワイの買取価格は次のとおりです（2026年11月9日確認）。同じシリーズでも型番と製造年で大きく変わり、アップライトの新しい型番は数十万円、古い型番は数千円の実績もあります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番（種類）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">ピアノワン 参考表</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">未来ピアノガーデン 実績</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">SK-2（グランド）</td><td className="px-3 py-2"><strong>¥1,800,000〜¥2,000,000</strong></td><td className="px-3 py-2">SK2L・2014年製 ¥2,300,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">RX-2（グランド）</td><td className="px-3 py-2"><strong>¥500,000〜¥650,000</strong></td><td className="px-3 py-2">RX2・2006年製 ¥670,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">RX-3（グランド）</td><td className="px-3 py-2"><strong>¥600,000〜¥700,000</strong></td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">GL10（グランド）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">2020年製 ¥720,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CA-40（グランド・旧型）</td><td className="px-3 py-2"><strong>¥250,000〜¥350,000</strong></td><td className="px-3 py-2">CA40・1989年製 ¥300,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">K-700（アップライト・現行）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">K700・2023年製 ¥650,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">K-400（アップライト・現行）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">K400・2023年製 ¥405,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">K-7（アップライト）</td><td className="px-3 py-2"><strong>¥240,000〜¥280,000</strong></td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">K-3（アップライト）</td><td className="px-3 py-2"><strong>¥80,000〜¥120,000</strong></td><td className="px-3 py-2">—</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">K-70（アップライト）</td><td className="px-3 py-2"><strong>¥120,000〜¥155,000</strong></td><td className="px-3 py-2">K70・1999年製 ¥160,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">US-7X（アップライト・旧型）</td><td className="px-3 py-2"><strong>¥100,000〜¥135,000</strong></td><td className="px-3 py-2">US7X・1992年製 ¥150,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">US-95（アップライト・旧型）</td><td className="px-3 py-2"><strong>¥80,000〜¥110,000</strong></td><td className="px-3 py-2">US95・1990年製 ¥200,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">BS20（アップライト・旧型）</td><td className="px-3 py-2">実績 BS20S・1988年製 ¥2,000</td><td className="px-3 py-2">1988年製 ¥10,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">K48・K20（アップライト・1960年代）</td><td className="px-3 py-2">—</td><td className="px-3 py-2">有料引取（K48・1967年製／K20・1962年製）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">出典：<a href="https://piano1.jp/brand/kawai/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「カワイピアノ買取価格参考表」</a>（参考表は2026年7月7日更新）・同ページの買取実績、<a href="https://miraipiano.co.jp/pianokaitori_brand/kawai/" target="_blank" rel="nofollow noopener" className="underline">未来ピアノガーデン「カワイピアノ買取実績」</a>。いずれも2026年11月9日に確認した各店の掲示で、買取を保証するものではありません。実績は1台ごとの金額で、同じ額で買い取るという意味ではありません。ピアノワンの参考表では、BL-11・KU-1・K-8 など古い型番の一部がマイナス付きの金額で掲載されています。SK-3〜SK-7・RX-5〜RX-7 は「随時確認」です。</p>
          <p className="text-xs text-warm-gray leading-relaxed mt-2">「CA-40」はカワイの旧型のグランドピアノの型番で、電子ピアノのCAシリーズ（CA401・CA501 など）とは別の製品です。</p>
          <h3 className="font-bold text-base mt-4 mb-2">持ち込みか出張か</h3>
          <ul className="text-sm text-warm-gray leading-relaxed list-disc pl-5 space-y-1">
            <li><strong>アップライト・グランドピアノは出張（自宅で引き取り）</strong>です。ピアノワンは引き取り当日に現金払い（高額は2営業日以内に振込）、未来ピアノガーデンは当日現金（高額は引き取りの翌営業日に振込）と案内しています。両社とも、当日に減額となった場合は無料でキャンセルできるとしています。</li>
            <li><a href="https://www.shimamura.co.jp/used/gakki/acoustic-piano/" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>はアップライト・グランドピアノの出張買取を全国で実施しています（一部地域と離島は別料金・代金は引き取りの1週間後を目安に振込）。</li>
            <li>電子ピアノは、<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="nofollow noopener" className="underline">島村楽器の電子ピアノ出張買取</a>が一部の地域で実施されています。製造から8年以上経ったものは買取の対象外です。</li>
            <li>店頭への持ち込みは電子ピアノ・キーボードなど運べるものに限られます。<a href="https://www.ishibashi.co.jp/kaitori/tentou/" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器の店頭買取</a>はアコースティックピアノを取り扱っていません。</li>
          </ul>
          <p className="text-xs text-warm-gray leading-relaxed mt-2">電子ピアノ（CA・CN・ES・NV）の型番別の掲示買取価格は、今回確認した店では見つかりませんでした（島村楽器の買取価格検索に該当なし）。</p>
        </section>

        <div className="article-body">

          {/* 2026-08-26 型番クエリの受け皿。ハブに着地していた型番検索を、型番ページへ振り分ける */}
          <div className="bg-warm-bg border border-warm-border rounded-xl p-5 my-6">
            <p className="font-bold mb-2">型番・モデルが決まっている方へ</p>
            <p className="text-sm text-warm-gray mb-3">お手持ちのモデルが分かっている場合は、下記の型番別ページのほうが相場を細かく確認できます。</p>
            <ul className="space-y-1 text-sm list-disc pl-5">
              <li><a href="/articles/kawai-k300-kaitori/" className="text-accent-dark underline">カワイ K-300の買取相場</a></li>
              <li><a href="/articles/kawai-piano-kaitori/" className="text-accent-dark underline">カワイピアノの買取相場ガイドグランド・アップライト・電子ピアノ別の査定ポイント</a></li>
              <li><a href="/articles/kawai-rx2-kaitori/" className="text-accent-dark underline">カワイ RX-2買取相場</a></li>
            </ul>
          </div>


          <h2 id="about">KAWAIブランドの特徴 ── 国産ピアノの名門</h2>
          <p>河合楽器製作所（KAWAI）は1927年に河合小市が静岡県浜松市で創業したピアノメーカーです。グランドピアノ「Shigeru Kawai」は<strong>世界のコンサートホールで採用される</strong>トップクラスの楽器であり、電子ピアノのCAシリーズは木製鍵盤による本格的なタッチ感で高い評価を受けています。</p>
          <p>KAWAIの特徴は、グランドピアノのアクションに<strong>カーボンファイバー入りの樹脂素材</strong>を用いるなど、独自の素材技術です（公式サイトの「ウルトラ・レスポンシブ・アクションⅡ」の説明）。</p>

          <CtaBox />

          <h2 id="grand">KAWAIグランドピアノの買取相場</h2>
          <div className="table-wrapper mb-6"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">シリーズ</th><th className="px-4 py-3 text-left font-medium">買取相場</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-4 py-3">Shigeru Kawai SK-2〜SK-7</td><td className="px-4 py-3 text-gold-dark font-bold">180万〜230万円（SK-2）</td><td className="px-4 py-3 text-warm-gray">最高級ライン。SK-3〜SK-7は掲示なし（参考表で「随時確認」）</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">GXシリーズ</td><td className="px-4 py-3 text-gold-dark font-bold">GX2・2021年製で95万円（実績）</td><td className="px-4 py-3 text-warm-gray">上位グランド。参考表に掲示なし</td></tr>
            <tr className="bg-white"><td className="px-4 py-3">GLシリーズ</td><td className="px-4 py-3 text-gold-dark font-bold">GL10・2020年製で72万円（実績）</td><td className="px-4 py-3 text-warm-gray">スタンダードグランド。参考表に掲示なし</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">GMシリーズ（旧モデル）</td><td className="px-4 py-3 text-gold-dark font-bold">1万〜35万円</td><td className="px-4 py-3 text-warm-gray">年式による（GM-1 15万〜20万円・GM-12 1万〜25万円の掲示、GM12・2010年製で35万円の実績）</td></tr>
          </tbody></table></div>

          <h2 id="upright">KAWAIアップライトピアノの買取相場</h2>
          <div className="table-wrapper mb-6"><table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden"><thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">シリーズ</th><th className="px-4 py-3 text-left font-medium">買取相場</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody className="divide-y divide-warm-border">
            <tr className="bg-white"><td className="px-4 py-3">Kシリーズ（K-200/K-300/K-500/K-800）</td><td className="px-4 py-3 text-gold-dark font-bold">3万〜65万円</td><td className="px-4 py-3 text-warm-gray">K-200/K-300/K-500は現行ライン（現行はほかにK-400/K-700）。K-800は公式の現行一覧に無い旧型番。サイズで変動</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">BLシリーズ（旧モデル）</td><td className="px-4 py-3 text-gold-dark font-bold">BL71・1979年製で1万円（実績）</td><td className="px-4 py-3 text-warm-gray">初心者向けの定番</td></tr>
            <tr className="bg-white"><td className="px-4 py-3">USシリーズ（旧モデル）</td><td className="px-4 py-3 text-gold-dark font-bold">2,000円〜20万円</td><td className="px-4 py-3 text-warm-gray">上位アップライト</td></tr>
            <tr className="bg-cream/50"><td className="px-4 py-3">BSシリーズ（旧モデル）</td><td className="px-4 py-3 text-gold-dark font-bold">2,000円〜1万円</td><td className="px-4 py-3 text-warm-gray">コンパクトモデル</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-gray -mt-4 mb-6">「旧モデル」と記したシリーズと K-800 は、河合楽器製作所の現行製品一覧に掲載がありません（2026年10月30日確認）。グランド・アップライトの金額は、冒頭の表の出典（ピアノワンの参考表・買取実績、未来ピアノガーデンの買取実績）に合わせて2026年11月9日に直しました。Kシリーズは K-2（2006年以降）3万〜7万円から K700（2023年製）65万円まで、USシリーズは US6X（1989年製）2,000円から US95（1990年製）20万円まで、BSシリーズは BS20S（1988年製）2,000円から BS20（1988年製）1万円までの幅です。Kシリーズの2本ペダルの古い型番などはマイナス付きの金額で掲載されています。</p>

          <h2 id="digital">KAWAI電子ピアノの買取相場</h2>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">シリーズ</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">公開されている買取価格</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">備考</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">CAシリーズ（木製鍵盤）</td><td className="px-3 py-2">CA79A ¥53,000／CA49 ¥20,000〜¥23,000／CA48 ¥15,000〜¥17,000／CA67A ¥10,000／CA97 ¥7,000</td><td className="px-3 py-2">旧世代の型番（現行はCA401/CA501/CA701/CA901）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">CNシリーズ</td><td className="px-3 py-2">CN201 ¥11,000〜¥14,000／CN29 ¥2,000〜¥4,000</td><td className="px-3 py-2">エントリー。CN201/CN301も公式で生産終了と表示</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ESシリーズ（ポータブル）</td><td className="px-3 py-2">ES120Filo ¥24,000／¥20,000／¥16,000（イシバシ楽器 美品／良品／並品）</td><td className="px-3 py-2">軽量。ES920の掲示は見つかりませんでした</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">MPシリーズ（ステージピアノ）</td><td className="px-3 py-2">MP11SE ¥114,000／¥96,000／¥70,000、MP7SE ¥70,000／¥59,000／¥43,000（島村楽器 A／B／C）</td><td className="px-3 py-2">鍵盤の重いステージ用</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">NVシリーズ（NOVUS）</td><td className="px-3 py-2">公開額なし</td><td className="px-3 py-2">ハイブリッドピアノ（現行はNV6/NV12）。個別の査定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mb-6">備考欄の型番には、現行モデルと旧世代の型番が混在しています。現行かどうかは河合楽器製作所の製品情報ページ（各シリーズの製品一覧・「生産終了」表示）で確認しました（2026年10月30日確認）。CA・CN の金額は<a href="https://piano1.jp/item/electronic/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「電子ピアノ買取価格参考表」</a>（2026年10月更新）、ES は<a href="https://reuse.ishibashi.co.jp/ja/search?search_text=ES120&amp;sort=desc" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器</a>、MP は<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=MP11&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器</a>の掲示です（いずれも2026年12月26日確認）。同じ型番でも色で額が違い、製造年と状態で変わる参考額です。</p>

          <p>KAWAIの電子ピアノは<strong>木製鍵盤のCAシリーズが特に人気</strong>で、中古市場でも安定した需要があります。ピアノ教室でも推奨されるモデルが多く、初心者〜上級者まで幅広い層に需要があります。</p>

          <CtaBox />

          <div className="bg-gold/10 border border-warm-border rounded-xl p-5 my-8">
            <p className="font-bold text-sm mb-1">カワイのピアノを売るなら専用ガイドへ</p>
            <p className="text-sm text-warm-gray mb-2">RX・GXグランド、Kシリーズアップライト、CA・CN・CL電子ピアノのシリーズ別査定ポイントを専用ページで詳しく解説しています。</p>
            <Link href="/articles/kawai-piano-kaitori/" className="text-accent font-medium text-sm hover:underline">カワイピアノの買取相場ガイドを見る →</Link>
          </div>

          <h2 id="tips">KAWAIピアノを高く売る5つのコツ</h2>
          <h3>コツ1: 複数業者に査定を依頼する</h3>
          <p>ヒカカク！で一括査定を行い、ピアノ専門の業者を含む複数社の査定額を比較してください。</p>
          <h3>コツ2: 椅子・カバー・取扱説明書を揃える</h3>
          <p>専用椅子、鍵盤カバー、トップカバー、取扱説明書、保証書を揃えてください。椅子があるだけで数千円のプラスになります。</p>
          <h3>コツ3: 鍵盤と外装をクリーニング</h3>
          <p>鍵盤を専用クリーナーで拭き、外装のホコリを除去してください。黒いピアノは指紋が目立つため、ピアノ用クロスで磨くと好印象です。</p>
          <h3>コツ4: 調律履歴を伝える</h3>
          <p>アコースティックピアノの場合、定期的に調律していたかどうかは重要な査定ポイントです。調律履歴がある場合は伝えてください。</p>
          <h3>コツ5: 大型ピアノは出張買取を活用</h3>
          <p>グランドピアノやアップライトピアノは運搬が困難なため、自宅で査定を受けられる出張買取が向いています。ウリエルは大きい品物も買取可能としていますが、ピアノは主な買取対象に挙がっていないため、申し込み時に対応できるかをご確認ください。ピアノを扱う業者は、ヒカカク！の一括査定でも探せます。</p>

          <h2 id="faq">KAWAI買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">KAWAIアップライトピアノの買取相場は？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ピアノ買取店の掲示では、K-3が8万〜12万円、K-7が24万〜28万円、K-70が12万〜15.5万円です（ピアノワンの参考表）。2023年製のK400は40.5万円、K700は65万円の買取実績があります（未来ピアノガーデン）。一方、1980年代以前の古い型番は数千円〜1万円の実績や有料引取もあります（2026年11月9日確認）。年式・状態・モデルで大きく変動します。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">KAWAI電子ピアノのCAシリーズの買取相場は？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">CAシリーズは、ピアノワンの参考表（2026年10月更新）でCA79Aが5.3万円、CA49が2万〜2.3万円、CA48が1.5万〜1.7万円、CA97が7,000円です（2026年12月26日確認）。現行モデルはCA401/CA501/CA701/CA901です（河合楽器製作所の製品情報・2026年10月30日確認）。木製鍵盤搭載で人気が高く、中古市場でも安定した需要があります。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">KAWAIピアノを高く売るコツは？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">複数業者に査定を依頼する、椅子や付属品を揃える、クリーニングする、調律履歴を伝える、の4つが重要です。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">大型のKAWAIピアノを出張買取できますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ウリエルの出張買取は出張料・査定料が無料で、大きい品物も買取可能としています（申し込み時におおよその大きさを伝える・後日の引き取りになる場合あり）。ただし、公式の楽器買取ページに挙がっている主な買取対象（ギター・ベース、弦楽器、管楽器、和楽器、デジタル楽器）にピアノは含まれていないため、グランドピアノ・アップライトピアノは申し込み時に対応できるかをご確認ください（2026年10月29日確認）。</div></details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden"><summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">古いKAWAIピアノでも買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、古いモデルでも買取可能です。KAWAIの旧モデル（BL・US・BSシリーズ等）は今でも需要があります。</div></details>
          </div>

          <h2>まとめ：KAWAI製品は複数業者の比較で高額買取を実現</h2>
          <ul>
            <li><strong>最高値で売りたい</strong> → ヒカカク！で一括査定</li>
            <li><strong>手軽に売りたい</strong> → ティファナで宅配/店頭買取</li>
            <li><strong>自宅で査定を受けたい</strong> → 出張買取（ウリエルはピアノの対応可否を申し込み時に確認）</li>
          </ul>
          <CtaBox />
        </div>

        <BrandSpotPrices brand="kawai" />

        <RelatedArticles
          currentSlug="kawai-kaitori"
          relatedSlugs={["kawai-piano-kaitori", "piano-kaitori", "grand-piano-kaitori", "denshi-piano-kaitori", "yamaha-kaitori", "steinway-kaitori", "bosendorfer-kaitori", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "osaka-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku"]}
        />
      </article>
    </>
  );
}
