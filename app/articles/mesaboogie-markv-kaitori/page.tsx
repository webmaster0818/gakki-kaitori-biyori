import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";

export const metadata: Metadata = {
  title: "メサブギー マークVの買取相場｜今週の実勢中央値・高く売るコツ【2027年1月最新】",
  description: "メサブギー マークVの買取価格を、島村楽器の掲示額（Mark V Medium Head で45,000〜110,000円、1x12 Combo で49,000〜119,000円・2027年1月2日確認）とヤフオク落札の中央値（毎週更新）でまとめました。高く売るコツも解説します。",
  keywords: "メサブギー マークV,Mesa Boogie Mark V 買取,Mesa Boogie Mark V 相場,Mesa Boogie 買取",
  alternates: { canonical: "/articles/mesaboogie-markv-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "メサブギー マークVの買取相場｜今週の実勢中央値・高く売るコツ【2027年1月最新】",
    description: "メサブギー マークVの買取相場・高く売るコツ・おすすめ業者を実勢データで解説します。",
    url: "/articles/mesaboogie-markv-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"メサブギー マークVの買取相場はいくらですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"2027年1月2日時点で、島村楽器が公開している買取価格は、Mark V Medium Head が45,000〜110,000円、Mark V 1x12 Combo が49,000〜119,000円です（C〜Aランク・税込）。金額は型番・状態・付属品で変わります。本ページの相場カードで、ヤフオク落札の実勢中央値（毎週自動更新）を確認できます。正確な査定額は無料査定でご確認ください。\"}}, {\"@type\": \"Question\", \"name\": \"古いメサブギー マークVでも買い取ってもらえますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"はい、メサブギー マークVは中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。\"}}, {\"@type\": \"Question\", \"name\": \"メサブギー マークVを高く売るにはどうすればよいですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"(1)複数業者で一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"メサブギー マークVの買取相場と高く売るコツ（実勢データ付き）\", \"datePublished\": \"2026-07-16\", \"dateModified\": \"2027-01-02\", \"author\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"アンプ買取\", \"item\": \"https://gakkikaitori-biyori.com/articles/guitar-amp-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"メサブギー マークV買取\", \"item\": \"https://gakkikaitori-biyori.com/articles/mesaboogie-markv-kaitori/\"}]}" }} />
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
          <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/guitar-amp-kaitori/" className="hover:text-accent transition-colors">アンプ買取</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">メサブギー マークV買取</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-guitar-amp.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-guitar-amp-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">メサブギー マークV買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2027年1月最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">メサブギー マークVの買取相場と高く売るコツ</h1>
          <p className="text-warm-gray text-sm leading-relaxed">メサブギー マークVの買取価格を、島村楽器の型番別の掲示額とヤフオク落札の中央値でまとめました。ヘッドとコンボ、Mark V:25／:35 の金額差と、高く売るコツも解説します。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2027年1月2日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">メサブギー マークVの掲示買取価格（2027年1月2日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">島村楽器が公開している買取価格は、<strong>Mark V Medium Head で 45,000〜110,000円、Mark V 1x12 Combo で 49,000〜119,000円</strong>（C〜Aランク・税込）です。Mark V:25 Head は 36,000〜88,000円、別モデルの Mark VII Head は 87,000〜175,000円です。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Aランク</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Bランク</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cランク</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V 1x12 Combo</td><td className="px-3 py-2 whitespace-nowrap">¥119,000</td><td className="px-3 py-2 whitespace-nowrap">¥89,000</td><td className="px-3 py-2 whitespace-nowrap">¥49,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V Medium Head</td><td className="px-3 py-2 whitespace-nowrap">¥110,000</td><td className="px-3 py-2 whitespace-nowrap">¥82,000</td><td className="px-3 py-2 whitespace-nowrap">¥45,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V:25 1x10 Combo</td><td className="px-3 py-2 whitespace-nowrap">¥100,000</td><td className="px-3 py-2 whitespace-nowrap">¥75,000</td><td className="px-3 py-2 whitespace-nowrap">¥41,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V:25 Head</td><td className="px-3 py-2 whitespace-nowrap">¥88,000</td><td className="px-3 py-2 whitespace-nowrap">¥66,000</td><td className="px-3 py-2 whitespace-nowrap">¥36,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V:35 1x12 Combo</td><td className="px-3 py-2 whitespace-nowrap">¥95,000</td><td className="px-3 py-2 whitespace-nowrap">¥71,000</td><td className="px-3 py-2 whitespace-nowrap">¥39,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark V:35 Short Head</td><td className="px-3 py-2 whitespace-nowrap">¥83,000</td><td className="px-3 py-2 whitespace-nowrap">¥62,000</td><td className="px-3 py-2 whitespace-nowrap">¥34,000</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark VII 1x12 Combo</td><td className="px-3 py-2 whitespace-nowrap">¥193,000</td><td className="px-3 py-2 whitespace-nowrap">¥151,000</td><td className="px-3 py-2 whitespace-nowrap">¥96,000</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium min-w-[9rem]">Mark VII Head</td><td className="px-3 py-2 whitespace-nowrap">¥175,000</td><td className="px-3 py-2 whitespace-nowrap">¥137,000</td><td className="px-3 py-2 whitespace-nowrap">¥87,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed">出典：<a href="https://www.shimamura.co.jp/used/search.html?cat=&amp;inst=&amp;brand=&amp;model=Mark%20V&amp;num=100&amp;pg=1" target="_blank" rel="nofollow noopener" className="underline">島村楽器の買取価格検索</a>（2027年1月2日確認）。Aランクは新品同様、Bランクは多少の傷や汚れ、Cランクは使用感があり傷や汚れが目立つ状態で、いずれも機能に問題がないものです。掲示額は目安で、付属品の欠品や修理・調整の費用は差し引かれ、最終的な価格は現物の確認後に決まります。</p>
        </section>

        <ModelSpotPriceCard slug="mesaboogie-markv-kaitori" modelName="Mesa Boogie Mark V" />

        <section id="souba" className="mb-10 mt-8">
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">メサブギー マークVの買取相場（実勢データの見方）</h2>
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
          <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">メサブギー マークVを高く売るコツ</h2>
          <ol className="space-y-2 text-foreground/90 leading-relaxed list-decimal list-inside">
            <li><strong>複数業者で相見積もり</strong>: 一括査定で最高値を引き出す</li>
            <li><strong>付属品を揃える</strong>: ケース・保証書・元箱で査定アップ</li>
            <li><strong>軽く清掃</strong>: 見た目の印象を整える（分解清掃は不要）</li>
            <li><strong>需要期に売る</strong>: 新生活前（1〜3月）は買取が活発</li>
          </ol>
          <p className="text-foreground/90 leading-relaxed mt-4">まずは<a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="text-accent-dark underline">ヒカカク！の一括査定</a>で複数業者の見積もりを比較し、その金額を基準に専門店の個別査定と組み合わせるのがおすすめです。</p>
        </section>

        <RelatedArticles currentSlug="mesaboogie-markv-kaitori" relatedSlugs={["guitar-amp-kaitori", "guitar-amp-kaitori", "souba-ranking", "takaku-uru-kotsu", "kaitori-houhou-hikaku"]} />
      </article>
    </>
  );
}
