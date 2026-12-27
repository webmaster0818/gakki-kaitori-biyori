import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  title: "【2026年最新】スタインウェイ B-211の買取相場｜高く売るコツ・おすすめ業者",
  description: "スタインウェイ B-211の買取相場を、ピアノ買取店2店の公開額（2011年製650万円・2003年製680万円・1989年製500万円）で整理しました。スタインウェイ B-211の特徴と人気の理由、価格を左右するポイント、高く売るコツ、おすすめ買取業者3社まで。正確な査定額は無料査定で確認できます。",
  keywords: "スタインウェイ B-211,Steinway B211 買取,グランドピアノ 買取,B-211 相場",
  alternates: { canonical: "/articles/steinway-b211-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】スタインウェイ B-211の買取相場｜高く売るコツ・おすすめ業者",
    description: "スタインウェイ B-211の買取相場・特徴・高く売るコツ・おすすめ業者を解説します。",
    url: "/articles/steinway-b211-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306e\u8cb7\u53d6\u76f8\u5834\u306f\u3044\u304f\u3089\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u30d4\u30a2\u30ce\u8cb7\u53d6\u5e97\u306e\u516c\u958b\u984d\u3067\u306f\u30012011\u5e74\u88fd\u304c650\u4e07\u5186\u30011989\u5e74\u88fd\u304c500\u4e07\u5186\uff08\u30d4\u30a2\u30ce\u30ef\u30f3\u306e\u53c2\u8003\u8868\u30fb2026\u5e7410\u6708\u66f4\u65b0\uff09\u30012003\u5e74\u88fd\u306eB211\u304c680\u4e07\u5186\uff08\u672a\u6765\u30d4\u30a2\u30ce\u30ac\u30fc\u30c7\u30f3\u306e\u5b9f\u7e3e\uff09\u3067\u3059\uff08\u3044\u305a\u308c\u30822026\u5e7412\u670827\u65e5\u78ba\u8a8d\uff09\u30021\u53f0\u3054\u3068\u306e\u516c\u958b\u984d\u3067\u3001\u72b6\u614b\u30fb\u5e74\u5f0f\u30fb\u642c\u51fa\u72b6\u6cc1\u306b\u3088\u3063\u3066\u5909\u308f\u308a\u307e\u3059\u3002\u6b63\u78ba\u306a\u67fb\u5b9a\u984d\u306f\u3001\u8cb7\u53d6\u5e97\u306e\u67fb\u5b9a\u3067\u3054\u78ba\u8a8d\u304f\u3060\u3055\u3044\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u53e4\u3044\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u3067\u3082\u8cb7\u3044\u53d6\u3063\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u9700\u8981\u304c\u3042\u308b\u305f\u3081\u3001\u5e74\u5f0f\u304c\u53e4\u304f\u3066\u3082\u72b6\u614b\u6b21\u7b2c\u3067\u8cb7\u53d6\u306e\u5bfe\u8c61\u3068\u306a\u308b\u5834\u5408\u304c\u591a\u304f\u3042\u308a\u307e\u3059\u3002\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u4fa1\u5024\u304c\u8a55\u4fa1\u3055\u308c\u308b\u500b\u4f53\u3082\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u306b\u51fa\u3057\u3066\u307f\u308b\u3053\u3068\u3092\u304a\u3059\u3059\u3081\u3057\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u3092\u9ad8\u304f\u58f2\u308b\u306b\u306f\u3069\u3046\u3059\u308c\u3070\u3088\u3044\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"(1)\u8907\u6570\u696d\u8005\u306b\u4e00\u62ec\u67fb\u5b9a\u3057\u3066\u76f8\u898b\u7a4d\u3082\u308a\u3092\u53d6\u308b\u3001(2)\u7d14\u6b63\u30b1\u30fc\u30b9\u30fb\u4ed8\u5c5e\u54c1\u30fb\u4fdd\u8a3c\u66f8\u3092\u63c3\u3048\u308b\u3001(3)\u8efd\u3044\u6e05\u6383\u3067\u898b\u305f\u76ee\u3092\u6574\u3048\u308b\u3001(4)\u9700\u8981\u304c\u9ad8\u307e\u308b\u6642\u671f\u306b\u58f2\u308b\u3001\u306e4\u70b9\u304c\u57fa\u672c\u3067\u3059\u3002\u6df1\u3044\u4fee\u7406\u30fb\u6539\u9020\u306f\u81ea\u5206\u3067\u884c\u308f\u305a\u696d\u8005\u306b\u4efb\u305b\u3066\u304f\u3060\u3055\u3044\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u304f\u3066\u3082\u67fb\u5b9a\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u67fb\u5b9a\u30fb\u8cb7\u53d6\u306f\u53ef\u80fd\u3067\u3059\u304c\u3001\u7d14\u6b63\u30b1\u30fc\u30b9\u3084\u4ed8\u5c5e\u54c1\u304c\u63c3\u3063\u3066\u3044\u308b\u3068\u67fb\u5b9a\u984d\u304c\u4e0a\u304c\u308b\u50be\u5411\u304c\u3042\u308a\u307e\u3059\u3002\u53ef\u80fd\u306a\u7bc4\u56f2\u3067\u63c3\u3048\u3066\u304b\u3089\u67fb\u5b9a\u306b\u51fa\u3059\u306e\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306e\u6b63\u78ba\u306a\u67fb\u5b9a\u984d\u306f\u3069\u3053\u3067\u5206\u304b\u308a\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u76f8\u5834\u306f\u3042\u304f\u307e\u3067\u76ee\u5b89\u3067\u3059\u3002\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306e\u72b6\u614b\u306f\u500b\u4f53\u3054\u3068\u306b\u7570\u306a\u308b\u305f\u3081\u3001\u6b63\u78ba\u306a\u91d1\u984d\u306f\u30b0\u30e9\u30f3\u30c9\u30d4\u30a2\u30ce\u8cb7\u53d6\u30fbSteinway\u306b\u5bfe\u5fdc\u3057\u305f\u8cb7\u53d6\u696d\u8005\u306e\u7121\u6599\u67fb\u5b9a\u3067\u78ba\u8a8d\u3059\u308b\u306e\u304c\u78ba\u5b9f\u3067\u3059\u3002\u4e00\u62ec\u67fb\u5b9a\u306a\u3089\u8907\u6570\u793e\u306e\u91d1\u984d\u3092\u6bd4\u8f03\u3067\u304d\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u306e\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-28\", \"dateModified\": \"2026-12-27\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u30b0\u30e9\u30f3\u30c9\u30d4\u30a2\u30ce\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/grand-piano-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Steinway\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/steinway-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"\u30b9\u30bf\u30a4\u30f3\u30a6\u30a7\u30a4 B-211\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/steinway-b211-kaitori/\"}]}" }} />
    </>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/grand-piano-kaitori/" className="hover:text-accent transition-colors">グランドピアノ買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/steinway-kaitori/" className="hover:text-accent transition-colors">Steinway買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">スタインウェイ B-211買取</span></li>
      </ol>
    </nav>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-grand-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-grand-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Steinway B-211買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">スタインウェイ B-211の買取相場と高く売るコツガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">スタインウェイ B-211（モデルB）は全長約211cmのグランドピアノで、コンサートグランドDに次ぐ表現力を持ち「完璧なピアノ」とも称される名機です。中古市場でも極めて高い価値を保ち、買取でも高額査定が期待できます。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月27日</p>
        </header>

        <ModelSpotPriceCard slug="steinway-b211-kaitori" modelName="Steinway B-211" />


        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#souba" className="hover:underline">スタインウェイ B-211の買取相場（買取店の公開額）</a></li>
            <li><a href="#spec" className="hover:underline">スタインウェイ B-211の特徴と人気の理由</a></li>
            <li><a href="#factors" className="hover:underline">買取価格を左右するポイント</a></li>
            <li><a href="#tips" className="hover:underline">スタインウェイ B-211を高く売るコツ</a></li>
            <li><a href="#vendors" className="hover:underline">おすすめ買取業者</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="souba">スタインウェイ B-211の買取相場（買取店の公開額）</h2>
          <p><strong>ピアノ買取店2店が公開しているB型（B-211）の額は、500万〜680万円です</strong>（2026年12月27日確認）。1台ごとの額のため、同じ製造年でも同じ額になるとは限りません。</p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">製造年</th><th className="px-4 py-3 text-left font-medium">公開額</th><th className="px-4 py-3 text-left font-medium">掲載元</th></tr></thead>
              <tbody className="divide-y divide-warm-border"><tr className="bg-white"><td className="px-4 py-3">2011年製（B型）</td><td className="px-4 py-3 text-gold-dark font-bold">6,500,000円</td><td className="px-4 py-3 text-warm-gray">ピアノワンの買取価格参考表（2026年10月更新）</td></tr><tr className="bg-cream/50"><td className="px-4 py-3">2003年製（B211）</td><td className="px-4 py-3 text-gold-dark font-bold">6,800,000円</td><td className="px-4 py-3 text-warm-gray">未来ピアノガーデンの買取・査定実績</td></tr><tr className="bg-white"><td className="px-4 py-3">1989年製（B型）</td><td className="px-4 py-3 text-gold-dark font-bold">5,000,000円</td><td className="px-4 py-3 text-warm-gray">ピアノワンの買取価格参考表（2026年10月更新）</td></tr></tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">出典：<a href="https://piano1.jp/brand/steinway/" target="_blank" rel="nofollow noopener" className="underline">ピアノワン「スタインウェイピアノ買取価格参考表」</a>、<a href="https://miraipiano.co.jp/pianokaitori_brand/steinway/" target="_blank" rel="nofollow noopener" className="underline">未来ピアノガーデン「スタインウェイピアノ買取・査定実績」</a>（いずれも2026年12月27日確認）。ピアノワンは、状態・年式・搬出状況などにより金額が大きく変動するとしています。両店とも、運送・搬出の費用を見込んだ額を提示すると案内しています。公開額の製造地（ハンブルク・ニューヨーク）は、2店とも表に記載がありません。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">スタインウェイ B-211の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

          <h2 id="spec">スタインウェイ B-211の特徴と人気の理由</h2>
          <p>モデルB（B-211）は全長約211cmのグランドピアノで、サロン・スタジオ・ホールで広く使われます。スタインウェイのラインの中でも完成度が高く評価され「the perfect piano」と称されることがあります。</p>
          <p>製造地は<strong>ハンブルク（ドイツ）とニューヨーク（米国）</strong>の2拠点があり、音色傾向・部材・評価が異なります。中古査定でも製造地の確認が重要です。</p>
          <p>スタインウェイは資産価値が高く、適切に整備された個体は経年しても高値を維持。オーバーホール（再生）履歴の有無が査定を大きく左右します。</p>

          <h2 id="factors">買取価格を左右するポイント（年式・製造国・カスタム・付属品）</h2>
          <p>スタインウェイ B-211の査定額は、次のようなポイントで変動します。査定前にチェックしておくと、適正価格での売却につながります。</p>
          <ul>
            <li><strong>製造地（ハンブルク／ニューヨーク）</strong>: 製造番号・銘板で確認。</li>
            <li><strong>製造年・製造番号</strong>: スタインウェイは番号から製造年を特定できます。</li>
            <li><strong>オーバーホール・修復履歴</strong>: 響板・弦・アクションの整備状態。</li>
            <li><strong>外装と内部の状態</strong>: 響板割れ・ピン緩みの有無。</li>
            <li><strong>付属品・証明書</strong>: 保証書・整備記録・専用椅子。</li>
          </ul>

          <h3>状態ランク別の査定額の目安</h3>
          <p>多くの買取業者は、外観・動作・付属品などを総合して状態ランクを判定します。同じスタインウェイ B-211でも、状態によって査定額は次のように差が出やすい傾向があります（あくまで一般的な目安です）。</p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">状態ランク</th><th className="px-4 py-3 text-left font-medium">目安となる評価比率</th><th className="px-4 py-3 text-left font-medium">主な状態</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">新品同様</td><td className="px-4 py-3 text-gold-dark font-bold">90〜100%</td><td className="px-4 py-3 text-warm-gray">使用感がほぼなく付属品も完備</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">非常に良い</td><td className="px-4 py-3 text-gold-dark font-bold">75〜90%</td><td className="px-4 py-3 text-warm-gray">わずかな使用感のみ。動作良好</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">良い</td><td className="px-4 py-3 text-gold-dark font-bold">55〜75%</td><td className="px-4 py-3 text-warm-gray">通常使用の傷あり。実用上問題なし</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">並</td><td className="px-4 py-3 text-gold-dark font-bold">35〜55%</td><td className="px-4 py-3 text-warm-gray">目立つ傷や経年劣化が見られる</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">難あり</td><td className="px-4 py-3 text-gold-dark font-bold">10〜35%</td><td className="px-4 py-3 text-warm-gray">要修理・付属品欠品など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※比率は同型同年式を基準とした一般的な目安で、スタインウェイ B-211の実際の査定額を示すものではありません。最終的な金額は実物確認で決まります。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">スタインウェイ B-211の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h2 id="tips">スタインウェイ B-211を高く売るコツ</h2>
          <ol>
            <li><strong>複数業者で相見積もりを取る</strong>: 1社だけで決めず、一括査定で最高値を比較してください。</li>
            <li><strong>純正ケース・付属品・保証書を揃える</strong>: オリジナルの付属品が揃うほど査定はプラスに働きます。</li>
            <li><strong>軽い清掃で見た目を整える</strong>: ほこり・指紋を拭き取る程度に。深い修理や改造は自分で行わず業者に任せます。</li>
            <li><strong>正確な型番・製造番号を伝える</strong>: スタインウェイ B-211は仕様・年式で価格が変わるため、製造番号やシリアルを確認しておいてください。</li>
            <li><strong>需要が高まる時期に売る</strong>: 新生活前（1〜3月）や文化祭シーズン（9〜10月）は中古需要が高まりやすい傾向があります。</li>
          </ol>

          <h2 id="vendors">スタインウェイ B-211のおすすめ買取業者</h2>
          <p>スタインウェイ B-211を売るなら、楽器の専門知識を持つ業者を選ぶことが大切です。以下の3社は手数料無料で査定でき、当サイトでも案内している買取サービスです。</p>

        <h3>ヒカカク！ ── 一括査定で最高値を見つける</h3>
        <ServiceCapture id="hikakaku" />
        <p>ヒカカク！は複数の買取業者に一度に査定を依頼できる一括査定サービスです。スタインウェイ B-211は専門業者ごとに評価が分かれるため、相見積もりで最高値を引き出せます。</p>
        <h3>ウリエル ── 大型・繊細な楽器も出張買取</h3>
        <ServiceCapture id="uriel" />
        <p>ウリエルは出張買取に対応しており、ピアノ・アンプ・ドラムなど運搬が難しい楽器も自宅で査定・搬出してもらえます。</p>
        <h3>ティファナ ── 店頭・宅配で手軽に現金化</h3>
        <ServiceCapture id="tifana" />
        <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>
        <p>ティファナの店舗は東京都と埼玉県だけで、公式の「店舗一覧」では19店舗（東京都16・埼玉県3）です。このうち店頭買取ができるのは公式の「買取店舗一覧」（店頭買取ページ）の17店舗（東京都15・埼玉県2〔川口店・イオンモール上尾店〕。Reuse&amp;Vintage 豪徳寺店とイオンモール川口前川店は販売のみ。2026年10月24日確認）で、予約不要・その場で現金払い。店頭・宅配での査定に対応しています。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">スタインウェイ B-211の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h3>スタインウェイ B-211買取の基本的な流れ</h3>
          <p>スタインウェイ B-211を売却するときは、次のステップで進めるとスムーズです。</p>
          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h4 className="font-bold text-sm mb-1">型番・製造番号と状態を確認</h4><p className="text-sm text-warm-gray">スタインウェイ B-211は仕様・年式で評価が変わります。本体の型番や製造番号、傷・動作の状態、付属品の有無を整理しておいてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h4 className="font-bold text-sm mb-1">一括査定で複数社に依頼</h4><p className="text-sm text-warm-gray">ヒカカク！などで複数業者に一括査定を依頼し、概算額を比較します。1社だけの提示額で判断しないことが大切です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h4 className="font-bold text-sm mb-1">買取方法を選ぶ（出張・店頭・宅配）</h4><p className="text-sm text-warm-gray">大型・繊細な楽器は出張買取、手軽さ重視なら店頭・宅配など、スタインウェイ B-211に合った方法を選びます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h4 className="font-bold text-sm mb-1">実物査定・買取成立</h4><p className="text-sm text-warm-gray">実物確認の上で正式な査定額が提示されます。金額に納得できれば買取成立。複数社の最高値を基準に交渉するのがおすすめです。</p></div>
            </div>
          </div>

          <h2 id="faq">スタインウェイ B-211買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">スタインウェイ B-211の買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">ピアノ買取店の公開額では、2011年製が650万円、1989年製が500万円（ピアノワンの参考表・2026年10月更新）、2003年製のB211が680万円（未来ピアノガーデンの実績）です（いずれも2026年12月27日確認）。1台ごとの公開額で、状態・年式・搬出状況によって変わります。正確な査定額は、買取店の査定でご確認ください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">古いスタインウェイ B-211でも買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、スタインウェイ B-211は中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。まずは無料査定に出してみることをおすすめします。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">スタインウェイ B-211を高く売るにはどうすればよいですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">(1)複数業者に一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">スタインウェイ B-211の付属品がなくても査定してもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">本体のみでも査定・買取は可能ですが、純正ケースや付属品が揃っていると査定額が上がる傾向があります。可能な範囲で揃えてから査定に出すのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">スタインウェイ B-211の正確な査定額はどこで分かりますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">相場はあくまで目安です。スタインウェイ B-211の状態は個体ごとに異なるため、正確な金額はグランドピアノ買取・Steinwayに対応した買取業者の無料査定で確認するのが確実です。一括査定なら複数社の金額を比較できます。</div>
            </details>
          </div>

          <h2>まとめ：スタインウェイ B-211は相場の把握と複数社比較が高額売却の鍵</h2>
          <p>スタインウェイ B-211は中古市場でも需要があり、年式・状態・付属品の条件が揃えば手堅い査定が期待できます。ただし掲載した公開額は1台ごとの額です。正確な金額は無料査定で確認し、複数社を比較して最高値を狙ってください。</p>
          <p>より広い視点での相場や売り方は、親カテゴリの<Link href="/articles/grand-piano-kaitori/" className="text-accent hover:underline">グランドピアノ買取ガイド</Link>と、メーカー別の<Link href="/articles/steinway-kaitori/" className="text-accent hover:underline">Steinway買取相場ガイド</Link>もあわせてご覧ください。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">スタインウェイ B-211の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>
        </div>

        <RelatedArticles currentSlug="steinway-b211-kaitori" relatedSlugs={["grand-piano-kaitori", "steinway-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "satei-yomikata", "gakki-kaitori-sagi"]} />
      </article>
    </>
  );
}
