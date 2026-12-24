import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import SameGroupArticles from "@/components/SameGroupArticles";

export const metadata: Metadata = {
  alternates: { canonical: 'https://gakkikaitori-biyori.com/articles/yokohama-kohoku-gakki-kaitori/' },
  title: "横浜市港北区の楽器買取はどこがいい？近くの持ち込み店4つと出張の選び方【2026年12月】",
  description: "横浜市港北区から近い楽器買取店は、都筑区の島村楽器2店（モザイクモール港北・ららぽーと横浜、銀行振込のみ）。現金ならイシバシ楽器 横浜店や楽器の買取屋さん 横浜店。受付時間と支払い方法を公式で確認した早見表です。",
  openGraph: { images: ["/og-image.png"], title: "横浜市港北区の楽器買取はどこがいい？近くの持ち込み店4つと出張の選び方【2026年12月】", description: "横浜市港北区から近い楽器買取店は、都筑区の島村楽器2店（モザイクモール港北・ららぽーと横浜、銀行振込のみ）。現金ならイシバシ楽器 横浜店や楽器の買取屋さん 横浜店。受付時間と支払い方法を公式で確認した早見表です。" },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"横浜市港北区で出張買取は対応していますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"楽器の買取屋さん 横浜店は神奈川県全域を出張買取の対象にしています（2026年12月24日に公式で確認）。ウリエルは神奈川県を出張エリアとしていますが一部対応できない市町村があり、ティファナの出張は神奈川県の一部地域が対象です。どちらも港北区が対象かは申込時にご確認ください。ヒカカク！は一括査定のため、出張の可否は査定を出す業者によります。\"}}, {\"@type\": \"Question\", \"name\": \"横浜市港北区で地域密着の楽器買取店はありますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"近いのは隣の都筑区にある島村楽器 モザイクモール港北店とららぽーと横浜店です。どちらも銀行振込のみです。ハードオフの公式店舗検索では、港北区の店舗は0件でした（2026年12月24日確認）。\"}}, {\"@type\": \"Question\", \"name\": \"横浜市港北区から大型楽器（ピアノ・ドラム）の出張買取は可能ですか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"業者と品目によります。島村楽器は電子ピアノ・アップライトピアノ・グランドピアノ・防音室の出張買取を店舗を問わず受け付けています。ドラムは、神奈川県全域を対象とする楽器の買取屋さんなどに、申込時に品目を伝えて確認してください。\"}}, {\"@type\": \"Question\", \"name\": \"横浜市港北区で当日中に現金化できますか？\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"区から近い島村楽器2店は銀行振込のみです。現金で受け取りたい場合は、イシバシ楽器 横浜店（鑑定合計50万円以上は振込）か、楽器の買取屋さん 横浜店の店頭買取が候補です。\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"横浜市港北区の楽器買取はどこがいい？近くの持ち込み店4つと出張の選び方\", \"datePublished\": \"2026-05-17\", \"dateModified\": \"2026-12-24\", \"author\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"楽器買取びより\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Service\", \"areaServed\": {\"@type\": \"City\", \"name\": \"\u6a2a\u6d5c\u5e02\u6e2f\u5317\u533a\"}, \"serviceType\": \"\u697d\u5668\u8cb7\u53d6\", \"provider\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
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
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">楽器買取 横浜市港北区</span></li>
        </ol>
      </nav>
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/region-kanto-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/region-kanto-a-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">神奈川・地域</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">横浜市港北区の楽器買取はどこがいい？近くの持ち込み店4つと出張の選び方</h1>
          <p className="text-warm-gray text-sm leading-relaxed">横浜市港北区で楽器を売りたい方へ。区内から近い持ち込み先4店の所在地・受付時間・支払い方法を早見表にまとめ、出張買取・宅配買取を使う場合の注意点も整理しました。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月24日</p>
        </header>

        <div className="article-body">
        <h2 id="mochikomi">1. 港北区から近い、楽器を持ち込める店（早見表）</h2>
        <p><strong>港北区から近いのは、隣の都筑区にある島村楽器2店（モザイクモール港北・ららぽーと横浜）</strong>です。どちらも支払いは銀行振込のみなので、その日に現金で受け取りたいなら横浜駅西口のイシバシ楽器か、中区の楽器の買取屋さんが候補になります。ハードオフの公式店舗検索では、港北区の店舗は0件でした。</p>
        <div className="table-wrapper mb-3">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-3 py-2 text-left font-medium whitespace-nowrap">店</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">所在地（横浜市）</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">受付時間</th><th className="px-3 py-2 text-left font-medium whitespace-nowrap">持ち込み時の支払い</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="https://www.shimamura.co.jp/shop/kouhoku/used/" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 モザイクモール港北店</a></td><td className="px-3 py-2">都筑区中川中央1-31-1 モザイクモール港北3F</td><td className="px-3 py-2">10:00〜20:00（査定がスムーズなのは平日12:00〜16:00・土日祝12:00〜16:30）</td><td className="px-3 py-2">銀行振込のみ（10万円以上は1週間ほど）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="https://www.shimamura.co.jp/shop/l-yokohama/used/" target="_blank" rel="nofollow noopener noreferrer" className="underline">島村楽器 ららぽーと横浜店</a></td><td className="px-3 py-2">都筑区池辺町4035-1 ららぽーと横浜3F</td><td className="px-3 py-2">月〜金 10:00〜20:00／土日祝 10:00〜21:00（スムーズなのは14:00〜17:00）</td><td className="px-3 py-2">銀行振込のみ（10万円以上は1週間ほど）</td></tr>
                <tr className="bg-white"><td className="px-3 py-2 font-medium"><a href="https://www.ishibashi.co.jp/kaitori/tentou/yokohama.html" target="_blank" rel="nofollow noopener noreferrer" className="underline">イシバシ楽器 横浜店</a></td><td className="px-3 py-2">西区南幸2-17-1 相鉄南幸第7ビル（横浜駅西口 徒歩5分）</td><td className="px-3 py-2">12:00〜20:00（予約なしでも可）</td><td className="px-3 py-2">その場で現金（鑑定合計50万円以上は振込・2026年11月27日確認）</td></tr>
                <tr className="bg-cream/50"><td className="px-3 py-2 font-medium"><a href="https://gakkikaitori.co.jp/kaitori/shop/yokohama/" target="_blank" rel="nofollow noopener noreferrer" className="underline">楽器の買取屋さん 横浜店</a></td><td className="px-3 py-2">中区万代町1丁目2-3 座間ビル3F</td><td className="px-3 py-2">10:00〜19:00（来店前に連絡するとスムーズ）</td><td className="px-3 py-2">その場で現金</td></tr>
                </tbody>
            </table>
          </div>
        <p className="text-xs text-warm-gray">日付の記載がないものは、各店の公式ページで2026年12月24日に確認しました。</p>
        <ul>
          <li><strong>自宅まで来てほしい場合</strong>：楽器の買取屋さん 横浜店は神奈川県全域が出張買取の対象で、出張はその場で現金払いです。島村楽器の出張買取は電子ピアノ・ピアノ・防音室が対象です。</li>
          <li><strong>持ち込みで査定額アップ</strong>：島村楽器は店舗への持ち込みで5%、下取りで10%査定額が上がります（ピアノは対象外）。</li>
        </ul>
        <p>横浜駅周辺の専門店の違いや市内全体の比較は<Link href="/articles/yokohama-gakki-kaitori/" className="text-accent hover:underline">横浜の楽器買取おすすめと持ち込み店の早見表</Link>で紹介しています。</p>

        <h2>2. 横浜市港北区で利用できる買取方法3つ</h2>

        <h3>方法1: 出張買取（自宅まで査定）</h3>
        <p>業者が自宅まで査定士を派遣し、その場で査定・買取・引き取りを行う方法です。大型楽器（ピアノ・ドラム）・複数楽器のまとめ売りに適しています。出張の対応エリアは業者ごとに異なります。ウリエルは神奈川県を出張エリアとしていますが、一部対応できない市町村があります（横浜市港北区が対象かは申込時にご確認ください）。ティファナの出張は東京都・埼玉県・神奈川県・千葉県の一部地域です。ヒカカク！は一括査定のため、出張の可否は査定を出す業者によります。</p>

        <h3>方法2: 店頭買取（持ち込み即現金化）</h3>
        <p>自分で楽器を業者の店舗に持ち込んで査定を受ける方法です。本記事の3社のうち神奈川県内の店舗は、ウリエルの川崎 ラ チッタデッラ店（川崎市川崎区）のみです。ティファナの店舗は東京都・埼玉県のみです。地元の楽器店・リサイクルショップに持ち込む場合、支払い方法（現金か振込か）や買取条件は店舗ごとに異なるため、各店の公式ページでご確認ください。</p>

        <h3>方法3: 宅配買取（自宅から発送）</h3>
        <p>段ボールに梱包して業者に発送、後日入金される方法です。横浜市港北区から東京・大阪の業者へ送付しても送料無料の業者が多くあります。</p>

        <h2>3. 横浜市港北区の楽器買取おすすめ3社</h2>
        <p>横浜市港北区（神奈川県横浜市港北区）エリアで実績のある楽器買取サービス3社を紹介します。</p>

        <h3>① ヒカカク！（一括査定）</h3>
        <ServiceCapture id="hikakaku" />
        <ul>
          <li><strong>方式</strong>: Web入力で複数業者から査定が届く一括査定</li>
          <li><strong>強み</strong>: 業者間の競争が生まれ、最高値が出やすい</li>
          <li><strong>対応エリア</strong>: 横浜市港北区を含む全国</li>
          <li><strong>料金</strong>: 査定無料・キャンセル無料</li>
        </ul>

        <h3>② ウリエル（出張買取）</h3>
        <ServiceCapture id="uriel" />
        <ul>
          <li><strong>方式</strong>: 出張買取が中心。自宅まで査定士が訪問</li>
          <li><strong>強み</strong>: ピアノ・ドラム等の大型楽器にも対応。訪問時にその場で現金買取</li>
          <li><strong>対応エリア</strong>: 神奈川県（一部対応できない市町村あり。横浜市港北区が対象かは申込時に確認）</li>
          <li><strong>料金</strong>: 出張料・査定料無料</li>
        </ul>

        <h3>③ ティファナ（出張・宅配）</h3>
        <ServiceCapture id="tifana" />
        <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>注意：</strong>ティファナの宅配買取は、公式サイトのお知らせによると「リニューアルのため一時停止」しています（2026年12月15日確認・再開時期の記載なし）。宅配で売る場合は、申し込む前に公式サイトで受付状況を確認してください。</p>
        <ul>
          <li><strong>方式</strong>: 出張・宅配（神奈川県は出張エリアの一部地域。店舗は東京都・埼玉県のみ）</li>
          <li><strong>強み</strong>: 宅配買取は送料・宅配キット無料。ただし2026年12月15日時点は一時停止中（公式のお知らせ）</li>
          <li><strong>対応エリア</strong>: 出張は神奈川県の一部地域（横浜市港北区が対象かは申込時に確認）・宅配は全国</li>
          <li><strong>料金</strong>: 査定無料</li>
        </ul>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">横浜市港北区の楽器買取価格を無料で確認</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

        <h2>4. 横浜市港北区近隣エリアの状況</h2>
        <p>横浜市港北区の周辺（鶴見・神奈川・都筑・川崎）でも、ほぼ同じ買取サービスが利用できます。複数の都市にまたがって楽器がある場合（例: ご実家と現在の住居が別エリア）も、各業者で対応しています。出張買取なら、エリアをまたいで査定してもらえます。</p>

        <h2>5. 横浜市港北区で楽器を高く売るコツ</h2>
        <ol>
          <li><strong>複数業者で相見積もり</strong>: ヒカカク！の一括査定で複数業者の見積もりを比較</li>
          <li><strong>付属品を揃える</strong>: ケース・保証書・取扱説明書で査定額アップ</li>
          <li><strong>需要期に売る</strong>: 1〜3月（新生活前）、9〜10月（文化祭前）</li>
          <li><strong>清掃してから査定</strong>: 軽い拭き取りで印象アップ</li>
          <li><strong>専門業者を選ぶ</strong>: 楽器に強い業者で正しい査定を受ける</li>
        </ol>

        <h2>6. よくある質問</h2>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">横浜市港北区で出張買取は対応していますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">楽器の買取屋さん 横浜店は神奈川県全域を出張買取の対象にしています（2026年12月24日に公式で確認）。ウリエルは神奈川県を出張エリアとしていますが一部対応できない市町村があり、ティファナの出張は神奈川県の一部地域が対象です。どちらも港北区が対象かは申込時にご確認ください。ヒカカク！は一括査定のため、出張の可否は査定を出す業者によります。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">横浜市港北区で地域密着の楽器買取店はありますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">近いのは隣の都筑区にある島村楽器 モザイクモール港北店とららぽーと横浜店です。どちらも銀行振込のみです。ハードオフの公式店舗検索では、港北区の店舗は0件でした（2026年12月24日確認）。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">横浜市港北区から大型楽器（ピアノ・ドラム）の出張買取は可能ですか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">業者と品目によります。島村楽器は電子ピアノ・アップライトピアノ・グランドピアノ・防音室の出張買取を店舗を問わず受け付けています。ドラムは、神奈川県全域を対象とする楽器の買取屋さんなどに、申込時に品目を伝えて確認してください。</p></details>
        <details className="border border-warm-border rounded-lg p-4 mb-3"><summary className="font-bold cursor-pointer flex justify-between items-center">横浜市港北区で当日中に現金化できますか？<svg className="faq-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary><p className="mt-3 text-sm">区から近い島村楽器2店は銀行振込のみです。現金で受け取りたい場合は、イシバシ楽器 横浜店（鑑定合計50万円以上は振込）か、楽器の買取屋さん 横浜店の店頭買取が候補です。</p></details>

        <h2>関連記事</h2>
        <ul>
          <li><Link href="/articles/kaitori-houhou-hikaku/" className="text-accent hover:underline">楽器の買取方法4つを比較</Link></li>
          <li><Link href="/articles/takaku-uru-kotsu/" className="text-accent hover:underline">楽器を高く売るためのポイント</Link></li>
          <li><Link href="/articles/souba-ichiran/" className="text-accent hover:underline">楽器買取相場一覧</Link></li>
          <li><Link href="/articles/gakki-no-kaitoriyasan-hyoban/" className="text-accent hover:underline">楽器の買取屋さんの店舗一覧・運営会社・評判の検証</Link></li>
        </ul>
        </div>
        <SameGroupArticles slug="yokohama-kohoku-gakki-kaitori" />
      </article>
    </>
  );
}
