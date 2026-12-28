import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import UrielVisitBanner from "@/components/UrielVisitBanner";

export const metadata: Metadata = {
  title: "【2026年最新】ヤマハ U3の買取相場｜高く売るコツ・おすすめ業者",
  description: "ヤマハ U3の買取価格を、ピアノワンの公開額（2026年12月28日確認）で型番別にまとめました。参考額はU3Hが60,000円、U3Mが95,000円、U3Aが150,000円、U30Aが240,000円。2026年の買取実績と、型番の確認方法、高く売るコツも紹介します。",
  keywords: "ヤマハ U3,U3買取,ヤマハ アップライト 買取,U3 相場,中古ピアノ 買取",
  alternates: { canonical: "/articles/yamaha-u3-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】ヤマハ U3の買取相場｜高く売るコツ・おすすめ業者",
    description: "ヤマハ U3の買取相場・特徴・高く売るコツ・おすすめ業者を解説します。",
    url: "/articles/yamaha-u3-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"\u30e4\u30de\u30cf U3\u306e\u8cb7\u53d6\u76f8\u5834\u306f\u3044\u304f\u3089\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u578b\u756a\u3067\u5909\u308f\u308a\u307e\u3059\u3002\u30d4\u30a2\u30ce\u30ef\u30f3\u306e\u516c\u958b\u984d\uff082026\u5e7412\u670828\u65e5\u78ba\u8a8d\uff09\u3067\u306f\u3001\u53c2\u8003\u984d\u304c U3H 60,000\u5186\u3001U3M 95,000\u5186\u3001U3A 150,000\u5186\u3001U30A 240,000\u5186\u3067\u3059\u30022026\u5e74\u306e\u8cb7\u53d6\u5b9f\u7e3e\u306f U3H \u304c10,000\u301c75,000\u5186\uff081973\u301c1980\u5e74\u88fd\u30fb34\u4ef6\uff09\u3001U3A \u304c70,000\u301c190,000\u5186\uff081983\u301c1990\u5e74\u88fd\u30fb25\u4ef6\uff09\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u53e4\u3044\u30e4\u30de\u30cf U3\u3067\u3082\u8cb7\u3044\u53d6\u3063\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u306f\u3044\u3001\u30e4\u30de\u30cf U3\u306f\u4e2d\u53e4\u5e02\u5834\u3067\u9700\u8981\u304c\u3042\u308b\u305f\u3081\u3001\u5e74\u5f0f\u304c\u53e4\u304f\u3066\u3082\u72b6\u614b\u6b21\u7b2c\u3067\u8cb7\u53d6\u306e\u5bfe\u8c61\u3068\u306a\u308b\u5834\u5408\u304c\u591a\u304f\u3042\u308a\u307e\u3059\u3002\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u4fa1\u5024\u304c\u8a55\u4fa1\u3055\u308c\u308b\u500b\u4f53\u3082\u3042\u308a\u307e\u3059\u3002\u307e\u305a\u306f\u7121\u6599\u67fb\u5b9a\u306b\u51fa\u3057\u3066\u307f\u308b\u3053\u3068\u3092\u304a\u3059\u3059\u3081\u3057\u307e\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30e4\u30de\u30cf U3\u3092\u9ad8\u304f\u58f2\u308b\u306b\u306f\u3069\u3046\u3059\u308c\u3070\u3088\u3044\u3067\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"(1)\u8907\u6570\u696d\u8005\u306b\u4e00\u62ec\u67fb\u5b9a\u3057\u3066\u76f8\u898b\u7a4d\u3082\u308a\u3092\u53d6\u308b\u3001(2)\u7d14\u6b63\u30b1\u30fc\u30b9\u30fb\u4ed8\u5c5e\u54c1\u30fb\u4fdd\u8a3c\u66f8\u3092\u63c3\u3048\u308b\u3001(3)\u8efd\u3044\u6e05\u6383\u3067\u898b\u305f\u76ee\u3092\u6574\u3048\u308b\u3001(4)\u9700\u8981\u304c\u9ad8\u307e\u308b\u6642\u671f\u306b\u58f2\u308b\u3001\u306e4\u70b9\u304c\u57fa\u672c\u3067\u3059\u3002\u6df1\u3044\u4fee\u7406\u30fb\u6539\u9020\u306f\u81ea\u5206\u3067\u884c\u308f\u305a\u696d\u8005\u306b\u4efb\u305b\u3066\u304f\u3060\u3055\u3044\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30e4\u30de\u30cf U3\u306e\u4ed8\u5c5e\u54c1\u304c\u306a\u304f\u3066\u3082\u67fb\u5b9a\u3057\u3066\u3082\u3089\u3048\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u672c\u4f53\u306e\u307f\u3067\u3082\u67fb\u5b9a\u30fb\u8cb7\u53d6\u306f\u53ef\u80fd\u3067\u3059\u304c\u3001\u7d14\u6b63\u30b1\u30fc\u30b9\u3084\u4ed8\u5c5e\u54c1\u304c\u63c3\u3063\u3066\u3044\u308b\u3068\u67fb\u5b9a\u984d\u304c\u4e0a\u304c\u308b\u50be\u5411\u304c\u3042\u308a\u307e\u3059\u3002\u53ef\u80fd\u306a\u7bc4\u56f2\u3067\u63c3\u3048\u3066\u304b\u3089\u67fb\u5b9a\u306b\u51fa\u3059\u306e\u304c\u304a\u3059\u3059\u3081\u3067\u3059\u3002\"}}, {\"@type\": \"Question\", \"name\": \"\u30e4\u30de\u30cf U3\u306e\u6b63\u78ba\u306a\u67fb\u5b9a\u984d\u306f\u3069\u3053\u3067\u5206\u304b\u308a\u307e\u3059\u304b\uff1f\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"\u76f8\u5834\u306f\u3042\u304f\u307e\u3067\u76ee\u5b89\u3067\u3059\u3002\u30e4\u30de\u30cf U3\u306e\u72b6\u614b\u306f\u500b\u4f53\u3054\u3068\u306b\u7570\u306a\u308b\u305f\u3081\u3001\u6b63\u78ba\u306a\u91d1\u984d\u306f\u30d4\u30a2\u30ce\u8cb7\u53d6\u30fbYAMAHA\u306b\u5bfe\u5fdc\u3057\u305f\u8cb7\u53d6\u696d\u8005\u306e\u7121\u6599\u67fb\u5b9a\u3067\u78ba\u8a8d\u3059\u308b\u306e\u304c\u78ba\u5b9f\u3067\u3059\u3002\u4e00\u62ec\u67fb\u5b9a\u306a\u3089\u8907\u6570\u793e\u306e\u91d1\u984d\u3092\u6bd4\u8f03\u3067\u304d\u307e\u3059\u3002\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30e4\u30de\u30cf U3\u306e\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-28\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u30d4\u30a2\u30ce\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/piano-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"YAMAHA\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/yamaha-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"\u30e4\u30de\u30cf U3\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/yamaha-u3-kaitori/\"}]}" }} />
    </>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/piano-kaitori/" className="hover:text-accent transition-colors">ピアノ買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/yamaha-kaitori/" className="hover:text-accent transition-colors">YAMAHA買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ヤマハ U3買取</span></li>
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
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-piano.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-piano-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">ヤマハU3買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">ヤマハ U3の買取相場と高く売るコツガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">ヤマハ U3は高さ131cmの大型アップライトピアノで、豊かな音量と響きから一般家庭・音楽教室・学校で長く愛されてきた定番モデルです。中古市場でも流通量・需要ともに多く、アップライトの代表的な買取対象です。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="kakaku" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">ヤマハ U3系の買取価格（2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">ピアノ買取のピアノワンが公開している参考額と、2026年の買取実績です。同じU3でも、型番で大きく変わります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">型番</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">参考額</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">買取実績（2026年）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U3H</td><td className="px-3 py-2">60,000円</td><td className="px-3 py-2">10,000〜75,000円（1973〜1980年製・35件）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U3M</td><td className="px-3 py-2">95,000円</td><td className="px-3 py-2">80,000〜120,000円（1980〜1982年製・8件）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U3A</td><td className="px-3 py-2">150,000円</td><td className="px-3 py-2">70,000〜190,000円（1983〜1990年製・25件）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ U30Bl</td><td className="px-3 py-2">180,000円</td><td className="px-3 py-2">190,000〜205,000円（1987〜1989年製・3件）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">ヤマハ U30A</td><td className="px-3 py-2">240,000円</td><td className="px-3 py-2">110,000〜280,000円（1991〜1993年製・11件）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ヤマハ YU3</td><td className="px-3 py-2">掲示なし（個別査定）</td><td className="px-3 py-2">290,000〜360,000円（1998〜2001年製・5件）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：ピアノ買取ピアノワンの<a href="https://piano1.jp/item/uprightpiano/" target="_blank" rel="nofollow noopener" className="underline">アップライトの買取価格参考表と買取実績</a>（参考表は2026年1月更新）・<a href="https://piano1.jp/brand/yamaha/" target="_blank" rel="nofollow noopener" className="underline">ヤマハの買取実績</a>・<a href="https://piano1.jp/item/old/" target="_blank" rel="nofollow noopener" className="underline">古いピアノの買取実績</a>（いずれも2026年12月28日確認）。実績は掲載された事例の最安〜最高で、状態や搬出の状況で上下します。</p>
        </section>

        <ModelSpotPriceCard slug="yamaha-u3-kaitori" modelName="YAMAHA U3" />


        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#souba" className="hover:underline">ヤマハ U3の買取相場（年式・状態別の目安）</a></li>
            <li><a href="#spec" className="hover:underline">ヤマハ U3の特徴と人気の理由</a></li>
            <li><a href="#factors" className="hover:underline">買取価格を左右するポイント</a></li>
            <li><a href="#tips" className="hover:underline">ヤマハ U3を高く売るコツ</a></li>
            <li><a href="#vendors" className="hover:underline">おすすめ買取業者</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="souba">ヤマハ U3の買取相場（年式・状態別の目安）</h2>
          <p>型番は、鍵盤のふたを開けた内側か、上のふたを開けた内部で確認できます。ピアノワンの買取実績は、U3H（1973〜1980年製・35件）が10,000〜75,000円、U3A（1983〜1990年製・25件）が70,000〜190,000円です。古い型番では、U3F（1971年製・2件）が5,000〜10,000円、U3E（1965〜1967年製・2件）が1,000〜2,000円でした。型番ごとの額はページ上部の表で確認してください。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">ヤマハ U3の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

          <UrielVisitBanner />


          <h2 id="spec">ヤマハ U3の特徴と人気の理由</h2>
          <p>U3はヤマハのアップライトの中でも高さ131cmと背が高く、その分だけ弦長と響板面積が大きいため、コンパクトモデルより豊かでよく響く音量が得られます。</p>
          <p>兄弟機の<strong>U1（高さ121cm）</strong>と比べると、U3はパワーと低音の伸びで上回り、レッスン用・発表会用として支持されてきました。世代によりU3A・U3H・U3M・U30A など枝番が付きます。</p>
          <p>鍵盤・アクションの耐久性が高く、製造から数十年経っても整調・整音で実用レベルに戻せるため、中古でも継続的に需要があります。</p>

          <h2 id="factors">買取価格を左右するポイント（年式・製造国・カスタム・付属品）</h2>
          <p>ヤマハ U3の査定額は、次のようなポイントで変動します。査定前にチェックしておくと、適正価格での売却につながります。</p>
          <ul>
            <li><strong>製造年・製造番号</strong>: ヤマハは本体内部・フレームの製造番号から年代を特定できます。新しいほど高評価。</li>
            <li><strong>外装の状態</strong>: 黒艶出し塗装の傷・退色、屋根や鍵盤蓋の状態。</li>
            <li><strong>鍵盤・象牙の有無</strong>: 古い個体は象牙鍵盤の場合があり、取引が制限されることがあります（要確認）。</li>
            <li><strong>付属品</strong>: 専用椅子・取扱説明書・調律記録があると印象が上がります。</li>
            <li><strong>搬出環境</strong>: 階数・エレベーター有無・クレーン要否で搬出費の扱いが変わる場合があります。</li>
          </ul>

          <h3>状態ランク別の査定額の目安</h3>
          <p>多くの買取業者は、外観・動作・付属品などを総合して状態ランクを判定します。同じヤマハ U3でも、状態によって査定額は次のように差が出やすい傾向があります（あくまで一般的な目安です）。</p>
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
          <p className="text-xs text-warm-gray">※比率は同型同年式を基準とした一般的な目安で、ヤマハ U3の実際の査定額を示すものではありません。最終的な金額は実物確認で決まります。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">ヤマハ U3の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h2 id="tips">ヤマハ U3を高く売るコツ</h2>
          <ol>
            <li><strong>複数業者で相見積もりを取る</strong>: 1社だけで決めず、一括査定で最高値を比較してください。</li>
            <li><strong>純正ケース・付属品・保証書を揃える</strong>: オリジナルの付属品が揃うほど査定はプラスに働きます。</li>
            <li><strong>軽い清掃で見た目を整える</strong>: ほこり・指紋を拭き取る程度に。深い修理や改造は自分で行わず業者に任せます。</li>
            <li><strong>正確な型番・製造番号を伝える</strong>: ヤマハ U3は仕様・年式で価格が変わるため、製造番号やシリアルを確認しておいてください。</li>
            <li><strong>需要が高まる時期に売る</strong>: 新生活前（1〜3月）や文化祭シーズン（9〜10月）は中古需要が高まりやすい傾向があります。</li>
          </ol>

          <h2 id="vendors">ヤマハ U3のおすすめ買取業者</h2>
          <p>ヤマハ U3を売るなら、楽器の専門知識を持つ業者を選ぶことが大切です。以下の3社は手数料無料で査定でき、当サイトでも案内している買取サービスです。</p>

        <h3>ヒカカク！ ── 一括査定で最高値を見つける</h3>
        <ServiceCapture id="hikakaku" />
        <p>ヒカカク！は複数の買取業者に一度に査定を依頼できる一括査定サービスです。ヤマハ U3は専門業者ごとに評価が分かれるため、相見積もりで最高値を引き出せます。</p>
        <h3>ウリエル ── 大型・繊細な楽器も出張買取</h3>
        <ServiceCapture id="uriel" />
        <p>ウリエルは出張買取に対応しており、ピアノ・アンプ・ドラムなど運搬が難しい楽器も自宅で査定・搬出してもらえます。</p>
        <h3>ティファナ ── 店頭・宅配で手軽に現金化</h3>
        <ServiceCapture id="tifana" />
        <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>お知らせ：</strong>一時停止していたティファナの宅配買取は、受付を再開しています（公式サイト・2026年12月26日確認）。宅配で売る場合は、申し込む前に公式サイトで買い取れる品目を確認してください。</p>
        <p>ティファナの店舗は東京都と埼玉県だけで、公式の「店舗一覧」では19店舗（東京都16・埼玉県3）です。このうち店頭買取ができるのは公式の「買取店舗一覧」（店頭買取ページ）の17店舗（東京都15・埼玉県2〔川口店・イオンモール上尾店〕。Reuse&amp;Vintage 豪徳寺店とイオンモール川口前川店は販売のみ。2026年10月24日確認）で、予約不要・その場で現金払い。店頭・宅配での査定に対応しています。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">ヤマハ U3の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h3>ヤマハ U3買取の基本的な流れ</h3>
          <p>ヤマハ U3を売却するときは、次のステップで進めるとスムーズです。</p>
          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h4 className="font-bold text-sm mb-1">型番・製造番号と状態を確認</h4><p className="text-sm text-warm-gray">ヤマハ U3は仕様・年式で評価が変わります。本体の型番や製造番号、傷・動作の状態、付属品の有無を整理しておいてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h4 className="font-bold text-sm mb-1">一括査定で複数社に依頼</h4><p className="text-sm text-warm-gray">ヒカカク！などで複数業者に一括査定を依頼し、概算額を比較します。1社だけの提示額で判断しないことが大切です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h4 className="font-bold text-sm mb-1">買取方法を選ぶ（出張・店頭・宅配）</h4><p className="text-sm text-warm-gray">大型・繊細な楽器は出張買取、手軽さ重視なら店頭・宅配など、ヤマハ U3に合った方法を選びます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h4 className="font-bold text-sm mb-1">実物査定・買取成立</h4><p className="text-sm text-warm-gray">実物確認の上で正式な査定額が提示されます。金額に納得できれば買取成立。複数社の最高値を基準に交渉するのがおすすめです。</p></div>
            </div>
          </div>

          <h2 id="faq">ヤマハ U3買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">ヤマハ U3の買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">型番で変わります。ピアノワンの公開額（2026年12月28日確認）では、参考額が U3H 60,000円、U3M 95,000円、U3A 150,000円、U30A 240,000円です。2026年の買取実績は U3H が10,000〜75,000円（1973〜1980年製・35件）、U3A が70,000〜190,000円（1983〜1990年製・25件）です。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">古いヤマハ U3でも買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、ヤマハ U3は中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。まずは無料査定に出してみることをおすすめします。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">ヤマハ U3を高く売るにはどうすればよいですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">(1)複数業者に一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">ヤマハ U3の付属品がなくても査定してもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">本体のみでも査定・買取は可能ですが、純正ケースや付属品が揃っていると査定額が上がる傾向があります。可能な範囲で揃えてから査定に出すのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">ヤマハ U3の正確な査定額はどこで分かりますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">相場はあくまで目安です。ヤマハ U3の状態は個体ごとに異なるため、正確な金額はピアノ買取・YAMAHAに対応した買取業者の無料査定で確認するのが確実です。一括査定なら複数社の金額を比較できます。</div>
            </details>
          </div>

          <h2>まとめ：ヤマハ U3は相場の把握と複数社比較が高額売却の鍵</h2>
          <p>ヤマハ U3は中古市場でも需要があり、年式・状態・付属品の条件が揃えば手堅い査定が期待できます。ただし掲載した相場はあくまで目安です。正確な金額は無料査定で確認し、複数社を比較して最高値を狙ってください。</p>
          <p>より広い視点での相場や売り方は、親カテゴリの<Link href="/articles/piano-kaitori/" className="text-accent hover:underline">ピアノ買取ガイド</Link>と、メーカー別の<Link href="/articles/yamaha-kaitori/" className="text-accent hover:underline">YAMAHA買取相場ガイド</Link>もあわせてご覧ください。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">ヤマハ U3の買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>
        </div>
          <DealerComparisonTable heading="YAMAHA U3 の買取で見積もりを取るべき主要7社" intro="中古アップライトピアノ（YAMAHA U3）は人気が高く、業者により査定額に差が出やすいモデルです。複数社の公式公開情報を比較しました。" />


        <RelatedArticles currentSlug="yamaha-u3-kaitori" relatedSlugs={["yamaha-piano-seizou-bangou", "piano-kaitori", "yamaha-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "satei-yomikata", "gakki-kaitori-sagi"]} />
      </article>
    </>
  );
}
