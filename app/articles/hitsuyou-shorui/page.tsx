import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/hitsuyou-shorui/' },
  title: "【2026年最新】楽器買取に必要な書類リスト｜身分証・印鑑・領収書まで",
  description: "楽器買取に必要な書類を、島村楽器・イシバシ楽器・楽器の買取屋さんの公式案内（2026年12月28日確認）で店別にまとめました。使える身分証、宅配買取で求められる住民票、未成年の条件、領収書や保証書の扱いも紹介します。",
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】楽器買取に必要な書類リスト｜身分証・印鑑・領収書まで",
    description: "楽器買取に必要な書類を解説します。身分証、印鑑、領収書、保証書の必要性、未成年者の場合の追加書類、書類なしでも売れるケースまで。",
  },
};

// 店別の必要書類は 2026-12-28 に各社の公式ページで確認（島村 /used/flow/shop/・イシバシ /kaitori/tentou/・/kaitori/takuhai/・楽器の買取屋さん）。
// 法律は e-Gov（古物営業法15条・施行規則16条）。
const FAQ = [
  { q: "楽器買取に必要な書類は何ですか？", a: "住所・氏名・生年月日を確認できる本人確認書類です。運転免許証やマイナンバーカードのほか、店によって資格確認書やパスポートも使えます。宅配買取では、住民票の写しを求める店があります。銀行振込の店では、振込先がわかる通帳やキャッシュカードも用意してください。" },
  { q: "身分証なしで楽器を売ることはできますか？", a: "店に売る場合は、用意が必要です。古物営業法15条により、買取業者は相手の住所・氏名・職業・年齢を確認することになっています。対価が1万円未満の取引は法律上の確認が免除される場合がありますが、店の規定で本人確認書類を求められます。" },
  { q: "購入時の領収書や保証書は必要ですか？", a: "買取の必須書類ではありません。ただし、島村楽器で購入した商品の査定5%UPのように、保証書やレシートの提示が条件になる特典があります。付属品が無いと減額になる店もあるので、残っていれば一緒に出してください。" },
  { q: "印鑑は必要ですか？", a: "島村楽器とイシバシ楽器の買取案内では、店頭買取に必要なものとして印鑑の記載を確認できませんでした（2026年12月28日確認）。店によって違うので、申し込むときに確認してください。" },
  { q: "未成年でも書類を揃えれば売れますか？", a: "店で条件が違います。島村楽器の店舗買取は、18歳未満なら保護者の同伴が必要で、申込書と身分証は保護者のものになります。イシバシ楽器の店頭買取は、18歳未満と高校生に承諾書と電話確認を求めています。" },
];

function Schema() {
  return (
    <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u697d\u5668\u8cb7\u53d6\u306b\u5fc5\u8981\u306a\u66f8\u985e\u30ea\u30b9\u30c8\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-28\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"ホーム\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"記事一覧\", \"item\": \"https://gakkikaitori-biyori.com/articles/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"楽器買取に必要な書類リスト\", \"item\": \"https://gakkikaitori-biyori.com/articles/hitsuyou-shorui/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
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
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-hitsuyou-shorui.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-hitsuyou-shorui-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">比較・FAQ</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">楽器買取に必要な書類リスト</h1>
          <p className="text-warm-gray text-sm leading-relaxed">楽器買取を進める際、業者から「身分証を見せてください」と言われます。古物営業法により、買取業者は本人確認が義務付けられています。本記事では、必要な書類を店別・買取方法別にまとめます。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月28日</p>
        </header>

        <section id="answer" className="bg-white border border-warm-border rounded-xl p-5 mb-8">
          <h2 className="font-bold text-lg mb-2">楽器買取の必要書類（店別・2026年12月28日確認）</h2>
          <p className="text-sm text-warm-gray leading-relaxed mb-3">店頭なら<strong>現住所が載った本人確認書類</strong>が基本です。宅配買取では、<strong>発行から3か月以内の住民票の写し</strong>を求める店があります。</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店・買取方法</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">必要なもの</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">18歳未満・高校生</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">支払い</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium">島村楽器（店舗）</td><td className="px-3 py-2">顔写真・氏名・現住所・生年月日がそろった証明書1点。そろわない場合は2点</td><td className="px-3 py-2">18歳未満は保護者の同伴</td><td className="px-3 py-2">銀行振込のみ</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">イシバシ楽器（店頭）</td><td className="px-3 py-2">運転免許証・資格確認書・個人番号カード・障害者手帳・在留カード・学生証など</td><td className="px-3 py-2">承諾書と電話確認</td><td className="px-3 py-2">現金（合計50万円以上は振込）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">イシバシ楽器（宅配・直接発送）</td><td className="px-3 py-2">本人確認書類のコピー、宅配買取申込書、3か月以内の住民票の写し</td><td className="px-3 py-2">店に確認</td><td className="px-3 py-2">店に確認</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium">楽器の買取屋さん（宅配）</td><td className="px-3 py-2">住民票の写しの原本（発行3か月以内・現住所と一致・コピーは無効）</td><td className="px-3 py-2">保護者が申し込む</td><td className="px-3 py-2">店に確認</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium">楽器の買取屋さん（出張）</td><td className="px-3 py-2">楽器と身分証</td><td className="px-3 py-2">保護者が申し込む</td><td className="px-3 py-2">店に確認</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed ">出典：<a href="https://www.shimamura.co.jp/used/flow/shop/" target="_blank" rel="nofollow noopener" className="underline">島村楽器 店舗買取の流れ</a>・<a href="https://www.ishibashi.co.jp/kaitori/tentou/" target="_blank" rel="nofollow noopener" className="underline">イシバシ楽器 店頭買取</a>・<a href="https://www.ishibashi.co.jp/kaitori/takuhai/" target="_blank" rel="nofollow noopener" className="underline">同 宅配買取</a>・<a href="https://gakkikaitori.co.jp/faq/" target="_blank" rel="nofollow noopener" className="underline">楽器の買取屋さん よくある質問</a>（2026年12月28日確認）。「店に確認」は、当サイトが確認した範囲で条件を読み取れなかったものです。</p>
        </section>

        <div className="article-body">

          <p className="leading-relaxed mb-5">
            楽器買取で<strong>必ず必要なのは「本人確認書類」</strong>です。これは古物営業法で定められた義務で、どの業者でも提示を求められます。加えて、<strong>状況に応じて</strong>振込先情報・付属書類・委任状などが必要になります。スムーズに売るために、申込前に揃えておいてください。
          </p>

          <h2 id="must" className="font-display text-xl font-bold text-foreground mt-8 mb-3">必ず必要なもの</h2>
          <ul className="list-disc pl-5 space-y-1 mb-4 leading-relaxed">
            <li><strong>本人確認書類</strong>：運転免許証／マイナンバーカード／在留カード など。顔写真と現住所の両方が載っていないものは、2点の提示を求める店があります。</li>
            <li><strong>振込先口座の情報</strong>：宅配買取や後日振込の場合に必要（店頭・出張の現金払いでは不要なことも）。</li>
          </ul>

          <h2 id="case" className="font-display text-xl font-bold text-foreground mt-8 mb-3">状況に応じて必要なもの</h2>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead><tr className="bg-cream">
                <th className="border border-warm-border p-2 text-left">状況</th>
                <th className="border border-warm-border p-2 text-left">追加で必要なもの</th>
              </tr></thead>
              <tbody>
                <tr><td className="border border-warm-border p-2 font-medium">本人以外が売る（代理）</td><td className="border border-warm-border p-2">委任状＋代理人の本人確認書類（業者により対応可否が異なる）</td></tr>
                <tr><td className="border border-warm-border p-2 font-medium">未成年が売る</td><td className="border border-warm-border p-2">親権者の同意書＋親権者の本人確認（未成年不可の業者も多い）</td></tr>
                <tr><td className="border border-warm-border p-2 font-medium">高価な楽器・付属品がある</td><td className="border border-warm-border p-2">保証書・購入明細・付属パーツ（必須ではない。購入店の査定アップの条件になる場合がある）</td></tr>
                <tr><td className="border border-warm-border p-2 font-medium">宅配買取</td><td className="border border-warm-border p-2">本人確認書類のコピー、住民票の写し（発行3か月以内）、申込書など。店によって違う</td></tr>
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mb-4">身分証がなぜ必要かの法的背景は <Link href="/articles/mibunsho-hitsuyou/" className="text-accent underline">楽器買取に身分証は必要？古物営業法の解説</Link>、未成年の売却は <Link href="/articles/miseinen-baikyaku/" className="text-accent underline">未成年の楽器買取</Link> もご確認ください。</p>

          <h2 id="check" className="font-display text-xl font-bold text-foreground mt-8 mb-3">申込前チェックリスト</h2>
          <ul className="list-disc pl-5 space-y-1 mb-4 leading-relaxed">
            <li>☐ 現住所が載った本人確認書類を用意した</li>
            <li>☐ （宅配の場合）住民票の写しが必要か確認した</li>
            <li>☐ （宅配・振込の場合）振込先口座をメモした</li>
            <li>☐ 保証書・付属品をまとめた</li>
            <li>☐ （代理・未成年の場合）追加書類の要否を業者に確認した</li>
          </ul>
          <p className="text-xs text-warm-gray mb-2">※ 必要書類は業者や買取方式により異なります。最終的な必要書類は各業者の案内をご確認ください。</p>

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

          <h2 id="faq" className="font-display text-xl font-bold text-foreground mt-8 mb-3">よくある質問</h2>
          <div className="space-y-4 mb-8">
            {FAQ.map((f) => (
              <div key={f.q} className="bg-white border border-warm-border rounded-xl p-5">
                <h3 className="text-sm font-bold mb-2">{f.q}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <RelatedArticles
            currentSlug="hitsuyou-shorui"
            relatedSlugs={["piano-kaitori", "guitar-kaitori", "drum-kaitori", "saxophone-kaitori", "violin-kaitori", "denshi-piano-kaitori", "mibunsho-hitsuyou", "miseinen-baikyaku", "kaitori-nagare", "tokyo-gakki-kaitori", "ochanomizu-gakki-kaitori", "takaku-uru-kotsu"]}
          />
        </div>
      </article>
    </>
  );
}
