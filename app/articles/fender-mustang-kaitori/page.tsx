import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  title: "フェンダー ムスタングの買取相場｜今週の実勢中央値・高く売るコツ【2027年1月最新】",
  description: "フェンダー ムスタングの買取価格を、島村楽器の掲示額（Made in Japan Traditional 60s で39,000〜70,000円、American Performer で58,000〜103,000円・2027年1月2日確認）とヤフオク落札の中央値（毎週更新）でまとめました。高く売るコツも解説します。",
  keywords: "フェンダー ムスタング,Fender Mustang 買取,Fender Mustang 相場,Fender 買取",
  alternates: { canonical: "/articles/fender-mustang-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "フェンダー ムスタングの買取相場｜今週の実勢中央値・高く売るコツ【2027年1月最新】",
    description: "フェンダー ムスタングの買取相場・高く売るコツ・おすすめ業者を実勢データで解説します。",
    url: "/articles/fender-mustang-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"フェンダー ムスタングの買取相場はいくらですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"2027年1月2日時点で、島村楽器が公開している買取価格は、Made in Japan Traditional 60s Mustang が39,000〜70,000円、American Performer Mustang が58,000〜103,000円、Player Mustang が30,000〜53,000円です（いずれもC〜Aランク・税込）。金額は型番・状態・付属品で変わります。本ページの相場カードで、ヤフオク落札の実勢中央値（毎週自動更新）を確認できます。正確な査定額は無料査定でご確認ください。\"}}, {\"@type\": \"Question\", \"name\": \"古いフェンダー ムスタングでも買い取ってもらえますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"はい、フェンダー ムスタングは中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。\"}}, {\"@type\": \"Question\", \"name\": \"フェンダー ムスタングを高く売るにはどうすればよいですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"(1)複数業者で一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"フェンダー ムスタングの買取相場と高く売るコツ（実勢データ付き）\", \"datePublished\": \"2026-07-16\", \"dateModified\": \"2027-01-02\", \"author\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"ギター買取\", \"item\": \"https://gakkikaitori-biyori.com/articles/guitar-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"フェンダー ムスタング買取\", \"item\": \"https://gakkikaitori-biyori.com/articles/fender-mustang-kaitori/\"}]}" }} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <Schema />
      <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
        <ol className="flex flex-wrap items-center text-xs text-warm-gray">
          <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/guitar-kaitori/" className="hover:text-accent transition-colors">ギター買取</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">フェンダー ムスタング買取</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-eguitar-offset.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-eguitar-offset-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">フェンダー ムスタング買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2027年1月最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">フェンダー ムスタングの買取相場と高く売るコツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">フェンダー ムスタングの買取価格を、島村楽器の型番別の掲示額とヤフオク落札の中央値でまとめました。シリーズごとの金額差と、高く売るコツも解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2027年1月2日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">フェンダー ムスタングの掲示買取価格（2027年1月2日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">島村楽器が公開している買取価格は、<strong>Made in Japan Traditional 60s Mustang で 39,000〜70,000円、American Performer Mustang で 58,000〜103,000円</strong>（C〜Aランク・税込）です。Player Mustang は 30,000〜53,000円で、シリーズによって差があります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Aランク</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Bランク</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cランク</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">American Performer Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥103,000</td><td className="px-3 py-2 whitespace-nowrap">¥83,000</td><td className="px-3 py-2 whitespace-nowrap">¥58,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Vintera II 70s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥89,000</td><td className="px-3 py-2 whitespace-nowrap">¥73,000</td><td className="px-3 py-2 whitespace-nowrap">¥50,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Vintera 60s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥76,000</td><td className="px-3 py-2 whitespace-nowrap">¥62,000</td><td className="px-3 py-2 whitespace-nowrap">¥43,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Made in Japan Char Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥79,000</td><td className="px-3 py-2 whitespace-nowrap">¥64,000</td><td className="px-3 py-2 whitespace-nowrap">¥44,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Made in Japan Traditional 60s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥70,000</td><td className="px-3 py-2 whitespace-nowrap">¥57,000</td><td className="px-3 py-2 whitespace-nowrap">¥39,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Made in Japan Traditional 70s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥59,000</td><td className="px-3 py-2 whitespace-nowrap">¥48,000</td><td className="px-3 py-2 whitespace-nowrap">¥33,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Player Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥53,000</td><td className="px-3 py-2 whitespace-nowrap">¥44,000</td><td className="px-3 py-2 whitespace-nowrap">¥30,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Japan Exclusive Classic 70s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥43,000</td><td className="px-3 py-2 whitespace-nowrap">¥34,000</td><td className="px-3 py-2 whitespace-nowrap">¥24,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Squier Classic Vibe 60s Mustang</td><td className="px-3 py-2 whitespace-nowrap">¥31,000</td><td className="px-3 py-2 whitespace-nowrap">¥25,000</td><td className="px-3 py-2 whitespace-nowrap">¥17,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">American Performer Mustang Bass（ベース）</td><td className="px-3 py-2 whitespace-nowrap">¥110,000</td><td className="px-3 py-2 whitespace-nowrap">¥90,000</td><td className="px-3 py-2 whitespace-nowrap">¥62,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Mustang Bass PJ（ベース）</td><td className="px-3 py-2 whitespace-nowrap">¥53,000</td><td className="px-3 py-2 whitespace-nowrap">¥43,000</td><td className="px-3 py-2 whitespace-nowrap">¥29,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">フェンダーには同じ「Mustang」の名前のギターアンプ（Mustang LT 25・GTX 100 など）もあり、Aランクの掲示額は LT 25 が10,000円、GTX 100 が28,000円です。査定を申し込むときは型番まで伝えてください。製造年を1960〜70年代と示したヴィンテージ品は、この検索結果に見当たりませんでした。</p>
          <p className="text-xs text-warm-gray leading-relaxed">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Mustang&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2027年1月2日確認）。Aランクは新品同様、Bランクは多少の傷や汚れ、Cランクは使用感があり傷や汚れが目立つ状態で、いずれも機能に問題がないものです。掲示額は目安で、付属品の欠品や修理・調整の費用は差し引かれ、最終的な価格は現物の確認後に決まります。</p>
        </section>

        <ModelSpotPriceCard slug="fender-mustang-kaitori" modelName="Fender Mustang" />

        <section id="souba" className="mb-10 mt-8">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">フェンダー ムスタングの買取相場（実勢データの見方）</h2>
          <p className="text-foreground/90 leading-relaxed mb-4">相場カードは、ヤフオク！の落札実績から算出した中央値（毎週自動更新）です。年式・状態・付属品の有無で実際の査定額は上下します。特に純正ケース・保証書・オリジナルパーツの有無は評価に大きく影響します。相場はあくまで目安で、買取額を保証するものではありません。</p>
        </section>

        <section id="factors" className="mb-10">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">買取価格を左右するポイント</h2>
          <ul className="space-y-2 text-foreground/90 leading-relaxed list-disc list-inside">
            <li><strong>年式・製造国</strong>: 同型でも製造年・製造国で評価が変わります</li>
            <li><strong>状態</strong>: 打痕・塗装剥がれ・電気系トラブルの有無</li>
            <li><strong>付属品</strong>: 純正ケース・保証書・オリジナルパーツ</li>
            <li><strong>改造の有無</strong>: 非純正パーツへの交換は評価が下がる場合があります</li>
          </ul>
        </section>

        <section id="tips" className="mb-10">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">フェンダー ムスタングを高く売るコツ</h2>
          <ol className="space-y-2 text-foreground/90 leading-relaxed list-decimal list-inside">
            <li><strong>複数業者で相見積もり</strong>: 一括査定で最高値を引き出す</li>
            <li><strong>付属品を揃える</strong>: ケース・保証書・元箱で査定アップ</li>
            <li><strong>軽く清掃</strong>: 見た目の印象を整える（分解清掃は不要）</li>
            <li><strong>需要期に売る</strong>: 新生活前（1〜3月）は買取が活発</li>
          </ol>
          <p className="text-foreground/90 leading-relaxed mt-4">まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent-dark underline">ヒカカク！の一括査定</a>で複数業者の見積もりを比較し、その金額を基準に専門店の個別査定と組み合わせるのがおすすめです。</p>
        </section>

        <RelatedArticles currentSlug="fender-mustang-kaitori" relatedSlugs={["guitar-kaitori", "fender-kaitori", "souba-ranking", "takaku-uru-kotsu", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
