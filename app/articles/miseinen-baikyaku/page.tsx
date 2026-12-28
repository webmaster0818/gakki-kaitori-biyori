import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/miseinen-baikyaku/' },
  title: "【2026年最新】未成年でも楽器を売れる？親の同意・手続き・注意点まとめ",
  description: "18歳未満の未成年が楽器を売却する方法と注意点を解説します。親権者の同意の必要性、必要書類、業者の対応状況、トラブル回避のコツまで。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】未成年でも楽器を売れる？親の同意・手続き・注意点まとめ",
    description: "18歳未満の未成年が楽器を売却する方法と注意点を解説します。親権者の同意の必要性、必要書類、業者の対応状況、トラブル回避のコツまで。",
  },
};

function Schema() {
  return (
    <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u672a\u6210\u5e74\u3067\u3082\u697d\u5668\u3092\u58f2\u308c\u308b\uff1f\u624b\u7d9a\u304d\u3068\u6ce8\u610f\u70b9\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"未成年でも楽器を売れる？手続きと注意点\", \"item\": \"https://gakkikaitori-biyori.com/articles/miseinen-baikyaku/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"未成年でも楽器を売ることはできますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"18歳未満は、楽器店の買取では本人だけで売れません。島村楽器の店頭は保護者同伴、楽器の買取屋さんの宅配は保護者の申し込みが必要です。メルカリは親権者などの包括的な同意があれば利用でき、Yahoo!オークションの出品は満18歳以上です（2026年12月28日確認）。\"}}, {\"@type\": \"Question\", \"name\": \"親の同意書はどう書けばよいですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"「○○（買取業者名）における楽器買取に同意します」と本文、本人と親権者の氏名・住所・続柄・日付・押印を記載します。多くの業者がフォーマットを提供しているので事前にダウンロードしてください。\"}}, {\"@type\": \"Question\", \"name\": \"未成年が黙って親の楽器を売るとどうなりますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"民法により親権者は契約取消権を行使でき、買取代金を返金して楽器を取り戻すことができます。発覚すると業者からブラックリスト登録され、損害賠償請求されることもあります。\"}}, {\"@type\": \"Question\", \"name\": \"親が立ち会えば未成年でも売れますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"店によります。島村楽器の店頭買取は、18歳未満は保護者同伴で、身分証と買取申込書は保護者のものになります。ハードオフも保護者との来店を案内しています（2026年12月28日確認）。\"}}, {\"@type\": \"Question\", \"name\": \"18歳の誕生日を迎えれば自由に売れますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"2022年4月の成年年齢引下げにより、18歳から親の同意なしで契約できます。ただし楽器の買取屋さんの宅配買取は、高校を卒業した18歳以上が対象です（2026年12月28日確認）。店の決まりを事前に確認してください。\"}}]}" }} />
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
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">比較・FAQ</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-miseinen-baikyaku.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-miseinen-baikyaku-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">比較・FAQ</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">未成年でも楽器を売れる？手続きと注意点</h1>
          <p className="text-warm-gray text-sm leading-relaxed">「親に内緒で楽器を売りたい」「学生で時間がないので一人で買取に行きたい」——未成年が楽器を売る場合、原則として親権者の同意が必要です。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <div className="article-body">
        <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">売り先</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">18歳未満の扱い（公式の記載）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">島村楽器（店頭）</td><td className="px-3 py-2">保護者同伴で来店。身分証と買取申込書は保護者のもの。高校生以下を含む</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">島村楽器（WEB受付）</td><td className="px-3 py-2">18歳未満（高校生以下を含む）は申し込めない</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">楽器の買取屋さん（宅配）</td><td className="px-3 py-2">18歳未満と高校生は受け付けず、親権者・保護者が申し込む</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">ハードオフ</td><td className="px-3 py-2">18歳未満からは買い取らない。保護者と来店する</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">メルカリ</td><td className="px-3 py-2">利用できる。事前に親権者など法定代理人の包括的な同意が必要</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">Yahoo!オークション（出品）</td><td className="px-3 py-2">満18歳以上だけが出品できる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed mb-6">出典：<a href="https://www.shimamura.co.jp/used/flow/shop/" target="_blank" rel="nofollow noopener" className="underline">島村楽器の店舗買取</a>・<a href="https://gakkikaitori.co.jp/faq/" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さんのよくある質問</a>・<a href="https://www.hardoff.co.jp/faq/" target="_blank" rel="nofollow noopener" className="underline">ハードオフのよくある質問</a>・<a href="https://static.jp.mercari.com/tos" target="_blank" rel="nofollow noopener" className="underline">メルカリ利用規約</a>・<a href="https://auctions.yahoo.co.jp/special/html/guidelines_pc.html" target="_blank" rel="nofollow noopener" className="underline">Yahoo!オークションガイドライン</a>（2026年12月28日確認）。</p>

          <p className="leading-relaxed mt-6 mb-5"><strong>18歳未満は、楽器店の買取では本人だけで売れず、保護者の同伴か、保護者名義での申し込みが必要</strong>です。メルカリは保護者の同意があれば未成年も利用できますが、Yahoo!オークションに出品できるのは満18歳以上です。</p>

          <h2 id="why" className="font-display text-xl font-bold text-foreground mt-8 mb-3">なぜ親の同意が必要なのか</h2>
          <p className="leading-relaxed mb-4">民法では、未成年が親権者の同意なく行った契約は<strong>あとから取り消せる</strong>とされています（未成年者取消権）。そのため買取業者は、トラブル回避のために未成年単独との取引を断る・同意を求めるのが一般的です。なお2022年の成年年齢引き下げで<strong>18歳・19歳は成人</strong>となり、親の同意なしで契約できます。ただし店の決まりは別で、楽器の買取屋さんの宅配買取は、18歳でも高校生のうちは本人の申し込みを受け付けていません（2026年12月28日確認）。</p>

          <h2 id="need" className="font-display text-xl font-bold text-foreground mt-8 mb-3">未成年が売るときに必要なもの</h2>
          <ul className="list-disc pl-5 space-y-1 mb-4 leading-relaxed">
            <li>親権者の同意書（業者所定の様式がある場合あり）</li>
            <li>親権者の本人確認書類</li>
            <li>本人（未成年）の本人確認書類（学生証・保険証など）</li>
            <li>親権者が同伴できると最もスムーズ</li>
          </ul>

          <h2 id="caution" className="font-display text-xl font-bold text-foreground mt-8 mb-3">トラブルを避けるために</h2>
          <ul className="list-disc pl-5 space-y-1 mb-4 leading-relaxed">
            <li>「親に内緒で」はおすすめしません。後で取消・返品トラブルにつながるおそれがあります。</li>
            <li>高額な楽器ほど、同意・同伴を求められます。</li>
            <li>必要書類は <Link href="/articles/hitsuyou-shorui" className="text-accent underline">必要な書類リスト</Link>・<Link href="/articles/mibunsho-hitsuyou" className="text-accent underline">身分証ガイド</Link> も参照。</li>
          </ul>
          <p className="text-xs text-warm-gray mb-2">※ 未成年の受付可否・必要書類は業者により異なります。詳細は各業者へご確認ください。</p>

          <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
            <p className="font-bold text-base mb-4 text-center text-accent-dark">まずは無料査定で買取価格をチェック</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
              <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
            </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
          </div>

          <RelatedArticles
            currentSlug="miseinen-baikyaku"
            relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "mibunsho-hitsuyou", "hitsuyou-shorui", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu", "souba-ichiran"]}
          />
        </div>
      </article>
    </>
  );
}
