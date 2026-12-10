import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";
import RelatedArticles from "@/components/RelatedArticles";
import ModelSpotPriceCard from "@/components/ModelSpotPriceCard";
import DealerComparisonTable from "@/components/DealerComparisonTable";
import medians from "@/data/yahoo-medians-gakki.json";

// 2026-12-07 相場表の「数十万〜100万円超」「数十万〜数百万円」（出典なし）を外し、
//   頁上部カードと同じ data/yahoo-medians-gakki.json（ヤフオク!過去180日・週次取得）の値に寄せた（12/6 宣言の既定案A）。
//   週次の再ビルドで表・FAQ・FAQ schema が自動で同じ値になる。
type Med = { median?: number | null; filtered_n?: number; min?: number | null; max?: number | null; fetched_at?: string; query_used?: string; insufficient?: boolean };
const MED = (medians as unknown as Record<string, Med>)["selmer-markvi-kaitori"] ?? {};
const HAS_MED = !!MED.median && !MED.insufficient;
const yen = (n?: number | null) => (n ? `${n.toLocaleString("ja-JP")}円` : "—");
const FETCHED_JA = MED.fetched_at ? MED.fetched_at.replace(/^(\d{4})-0?(\d{1,2})-0?(\d{1,2})$/, "$1年$2月$3日") : "";
const FAQ1 = HAS_MED
  ? `セルマー マークVIの買取額は年式・状態・付属品により大きく異なります。当サイトが集計したヤフオク!の過去180日の落札価格は、中央値${yen(MED.median)}（外れ値を除いた${MED.filtered_n}件・${FETCHED_JA}取得、アルト・テナーの区別なし）でした。落札価格は買取業者の査定額とは異なります。正確な査定額は無料査定でご確認ください。`
  : "セルマー マークVIの買取額は年式・状態・付属品により大きく異なります。正確な査定額は無料査定でご確認ください。";
const FAQ_SCHEMA = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "セルマー マークVIの買取相場はいくらですか？", "acceptedAnswer": {"@type": "Answer", "text": FAQ1}}, {"@type": "Question", "name": "古いセルマー マークVIでも買い取ってもらえますか？", "acceptedAnswer": {"@type": "Answer", "text": "はい、セルマー マークVIは中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。まずは無料査定に出してみることをおすすめします。"}}, {"@type": "Question", "name": "セルマー マークVIを高く売るにはどうすればよいですか？", "acceptedAnswer": {"@type": "Answer", "text": "(1)複数業者に一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。"}}, {"@type": "Question", "name": "セルマー マークVIの付属品がなくても査定してもらえますか？", "acceptedAnswer": {"@type": "Answer", "text": "本体のみでも査定・買取は可能ですが、純正ケースや付属品が揃っていると査定額が上がる傾向があります。可能な範囲で揃えてから査定に出すのがおすすめです。"}}, {"@type": "Question", "name": "セルマー マークVIの正確な査定額はどこで分かりますか？", "acceptedAnswer": {"@type": "Answer", "text": "相場はあくまで目安です。セルマー マークVIの状態は個体ごとに異なるため、正確な金額はサックス買取・Selmerに対応した買取業者の無料査定で確認するのが確実です。一括査定なら複数社の金額を比較できます。"}}]};

export const metadata: Metadata = {
  title: "【2026年最新】セルマー マークVIの買取相場｜高く売るコツ・おすすめ業者",
  description: "セルマー マークVIの中古相場をヤフオク!の落札データ（過去180日）で示します。セルマー マークVIの特徴と人気の理由、価格を左右するポイント、高く売るコツ、おすすめ買取業者3社まで。正確な査定額は無料査定で確認できます。",
  keywords: "セルマー マークVI,Mark VI 買取,Selmer サックス 買取,マーク6 相場",
  alternates: { canonical: "/articles/selmer-markvi-kaitori/" },
  openGraph: { images: ["/og-image.png"], 
    title: "【2026年最新】セルマー マークVIの買取相場｜高く売るコツ・おすすめ業者",
    description: "セルマー マークVIの買取相場・特徴・高く売るコツ・おすすめ業者を解説します。",
    url: "/articles/selmer-markvi-kaitori/",
    type: "article",
  },
};

function Schema() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u30bb\u30eb\u30de\u30fc \u30de\u30fc\u30afVI\u306e\u8cb7\u53d6\u76f8\u5834\u3068\u9ad8\u304f\u58f2\u308b\u30b3\u30c4\u30ac\u30a4\u30c9\", \"datePublished\": \"2026-05-28\", \"dateModified\": \"2026-12-07\", \"author\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"\u697d\u5668\u8cb7\u53d6\u3073\u3088\u308a\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://gakkikaitori-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u30b5\u30c3\u30af\u30b9\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/saxophone-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Selmer\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/selmer-kaitori/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"\u30bb\u30eb\u30de\u30fc \u30de\u30fc\u30afVI\u8cb7\u53d6\", \"item\": \"https://gakkikaitori-biyori.com/articles/selmer-markvi-kaitori/\"}]}" }} />
    </>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
      <ol className="flex flex-wrap items-center text-xs text-warm-gray">
        <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/saxophone-kaitori/" className="hover:text-accent transition-colors">サックス買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/selmer-kaitori/" className="hover:text-accent transition-colors">Selmer買取</Link></li>
        <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">セルマー マークVI買取</span></li>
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
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/inst-saxophone.webp)", ["--subhero-m" as string]: "url(/images/subhero/inst-saxophone-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">Mark VI買取</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">セルマー マークVIの買取相場と高く売るコツガイド</h1>
          <p className="text-warm-gray text-sm leading-relaxed">セルマー マークVI（Mark VI）は、1954年から製造されたヴィンテージサックスの最高峰として世界中のプレイヤーに憧れられる名器です。製造番号により評価が大きく変わり、中古買取でも非常に高額な査定が期待できます。</p>
          <p className="text-xs text-warm-gray mt-2">更新日: 2026年12月7日</p>
        </header>

        <ModelSpotPriceCard slug="selmer-markvi-kaitori" modelName="Selmer Mark VI" />


        <nav className="bg-cream border border-warm-border rounded-xl p-5 mb-8">
          <p className="font-bold text-sm mb-3">この記事の目次</p>
          <ol className="space-y-1.5 text-sm text-accent list-decimal list-inside">
            <li><a href="#souba" className="hover:underline">セルマー マークVIの中古相場（ヤフオク!落札データ）</a></li>
            <li><a href="#spec" className="hover:underline">セルマー マークVIの特徴と人気の理由</a></li>
            <li><a href="#factors" className="hover:underline">買取価格を左右するポイント</a></li>
            <li><a href="#tips" className="hover:underline">セルマー マークVIを高く売るコツ</a></li>
            <li><a href="#vendors" className="hover:underline">おすすめ買取業者</a></li>
            <li><a href="#faq" className="hover:underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="article-body">
          <h2 id="souba">セルマー マークVIの中古相場（ヤフオク!落札データ）</h2>
          <p>セルマー マークVIの買取価格は、製造年・状態・付属品の有無によって大きく変わります。以下は当サイトがヤフオク!の過去180日の落札価格（中古品の取引価格）を集計した値で、買取業者の査定額ではありません。アルト・テナーの区別や製造番号別の集計は行っていません。正確な金額は無料査定でご確認ください。</p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">項目</th><th className="px-4 py-3 text-left font-medium">ヤフオク!落札価格（過去180日）</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
              <tbody className="divide-y divide-warm-border"><tr className="bg-white"><td className="px-4 py-3">中央値</td><td className="px-4 py-3 text-gold-dark font-bold">{HAS_MED ? yen(MED.median) : "データ不足"}</td><td className="px-4 py-3 text-warm-gray">アルト・テナーの区別なし</td></tr><tr className="bg-cream/50"><td className="px-4 py-3">最安〜最高</td><td className="px-4 py-3 text-gold-dark font-bold">{HAS_MED ? `${yen(MED.min)}〜${yen(MED.max)}` : "—"}</td><td className="px-4 py-3 text-warm-gray">外れ値を除いた範囲</td></tr><tr className="bg-white"><td className="px-4 py-3">集計件数</td><td className="px-4 py-3 text-gold-dark font-bold">{MED.filtered_n ?? 0}件</td><td className="px-4 py-3 text-warm-gray">{FETCHED_JA}取得</td></tr></tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※検索語「{MED.query_used}」・{FETCHED_JA}取得（週次で更新）。外れ値（四分位範囲の1.5倍の外側）を除いて集計しています。個体差・市況・買取業者により変動するため、査定額を示すものではありません。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">セルマー マークVIの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
        {/* felmatインプレッション計測 */}
        <img src="https://t.felmat.net/fmimp/A11184N.11542509.O138027B" width={1} height={1} alt="" style={{ border: "none" }} />
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        <p className="text-center mt-4 text-sm"><a href="/articles/gakki-kaitori-osusume/" className="text-accent-dark font-medium underline">楽器買取おすすめ業者の比較を見る →</a></p>
        </div>

          <h2 id="spec">セルマー マークVIの特徴と人気の理由</h2>
          <p>マークVIはフランス・セルマー社が1954年から製造した名機で、抜けの良い音色と高い操作性で「サックスの王様」とも称されます。ジャズ・クラシック問わず多くの名手が愛用しました。</p>
          <p><strong>製造番号（シリアル）</strong>で製造年が分かり、特定のシリアル帯（いわゆる『黄金期』）が特に高く評価されます。アルトとテナーで人気・相場が異なります。</p>
          <p>オリジナルラッカーの残存率、彫刻、未改造（ネックやキー周りに後年の改造がない）であることが査定に大きく影響します。</p>

          <h2 id="factors">買取価格を左右するポイント（年式・製造国・カスタム・付属品）</h2>
          <p>セルマー マークVIの査定額は、次のようなポイントで変動します。査定前にチェックしておくと、適正価格での売却につながります。</p>
          <ul>
            <li><strong>製造番号（シリアル）</strong>: 製造年・人気帯の特定が最重要。</li>
            <li><strong>オリジナルラッカー残存率</strong>: 再ラッカーは評価が下がる傾向。</li>
            <li><strong>改造・修理歴</strong>: ネック交換・はんだ補修など。</li>
            <li><strong>タンポ・キー機構の状態</strong>: 気密と動作の良否。</li>
            <li><strong>付属品</strong>: オリジナルケース・ネック・マウスピース。</li>
          </ul>

          <h3>状態ランク別の査定額の目安</h3>
          <p>多くの買取業者は、外観・動作・付属品などを総合して状態ランクを判定します。同じセルマー マークVIでも、状態によって査定額は次のように差が出やすい傾向があります（あくまで一般的な目安です）。</p>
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
          <p className="text-xs text-warm-gray">※比率は同型同年式を基準とした一般的な目安で、セルマー マークVIの実際の査定額を示すものではありません。最終的な金額は実物確認で決まります。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">セルマー マークVIの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h2 id="tips">セルマー マークVIを高く売るコツ</h2>
          <ol>
            <li><strong>複数業者で相見積もりを取る</strong>: 1社だけで決めず、一括査定で最高値を比較してください。</li>
            <li><strong>純正ケース・付属品・保証書を揃える</strong>: オリジナルの付属品が揃うほど査定はプラスに働きます。</li>
            <li><strong>軽い清掃で見た目を整える</strong>: ほこり・指紋を拭き取る程度に。深い修理や改造は自分で行わず業者に任せます。</li>
            <li><strong>正確な型番・製造番号を伝える</strong>: セルマー マークVIは仕様・年式で価格が変わるため、製造番号やシリアルを確認しておいてください。</li>
            <li><strong>需要が高まる時期に売る</strong>: 新生活前（1〜3月）や文化祭シーズン（9〜10月）は中古需要が高まりやすい傾向があります。</li>
          </ol>

          <h2 id="vendors">セルマー マークVIのおすすめ買取業者</h2>
          <p>セルマー マークVIを売るなら、楽器の専門知識を持つ業者を選ぶことが大切です。以下の3社は手数料無料で査定でき、当サイトでも案内している買取サービスです。</p>

        <h3>ヒカカク！ ── 一括査定で最高値を見つける</h3>
        <ServiceCapture id="hikakaku" />
        <p>ヒカカク！は複数の買取業者に一度に査定を依頼できる一括査定サービスです。セルマー マークVIは専門業者ごとに評価が分かれるため、相見積もりで最高値を引き出せます。</p>
        <h3>ウリエル ── 大型・繊細な楽器も出張買取</h3>
        <ServiceCapture id="uriel" />
        <p>ウリエルは出張買取に対応しており、ピアノ・アンプ・ドラムなど運搬が難しい楽器も自宅で査定・搬出してもらえます。</p>
        <h3>ティファナ ── 店頭・宅配で手軽に現金化</h3>
        <ServiceCapture id="tifana" />
        <p className="text-sm bg-cream border border-warm-border rounded-lg px-4 py-3"><strong>注意：</strong>ティファナの宅配買取は、公式サイトのお知らせによると「リニューアルのため一時停止」しています（2026年12月10日確認・再開時期の記載なし）。宅配で売る場合は、申し込む前に公式サイトで受付状況を確認してください。</p>
        <p>ティファナの店舗は東京都と埼玉県だけで、公式の「店舗一覧」では19店舗（東京都16・埼玉県3）です。このうち店頭買取ができるのは公式の「買取店舗一覧」（店頭買取ページ）の17店舗（東京都15・埼玉県2〔川口店・イオンモール上尾店〕。Reuse&amp;Vintage 豪徳寺店とイオンモール川口前川店は販売のみ。2026年10月24日確認）で、予約不要・その場で現金払い。店頭・宅配での査定に対応しています。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">セルマー マークVIの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>

          <h3>セルマー マークVI買取の基本的な流れ</h3>
          <p>セルマー マークVIを売却するときは、次のステップで進めるとスムーズです。</p>
          <div className="space-y-4 my-6">
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <div><h4 className="font-bold text-sm mb-1">型番・製造番号と状態を確認</h4><p className="text-sm text-warm-gray">セルマー マークVIは仕様・年式で評価が変わります。本体の型番や製造番号、傷・動作の状態、付属品の有無を整理しておいてください。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <div><h4 className="font-bold text-sm mb-1">一括査定で複数社に依頼</h4><p className="text-sm text-warm-gray">ヒカカク！などで複数業者に一括査定を依頼し、概算額を比較します。1社だけの提示額で判断しないことが大切です。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
              <div><h4 className="font-bold text-sm mb-1">買取方法を選ぶ（出張・店頭・宅配）</h4><p className="text-sm text-warm-gray">大型・繊細な楽器は出張買取、手軽さ重視なら店頭・宅配など、セルマー マークVIに合った方法を選びます。</p></div>
            </div>
            <div className="flex gap-4 items-start bg-white border border-warm-border rounded-xl p-4">
              <span className="bg-gold text-white font-bold text-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
              <div><h4 className="font-bold text-sm mb-1">実物査定・買取成立</h4><p className="text-sm text-warm-gray">実物確認の上で正式な査定額が提示されます。金額に納得できれば買取成立。複数社の最高値を基準に交渉するのがおすすめです。</p></div>
            </div>
          </div>

          <h2 id="faq">セルマー マークVI買取に関するよくある質問</h2>
          <div className="space-y-4 mt-6">
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">セルマー マークVIの買取相場はいくらですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">{FAQ1}</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">古いセルマー マークVIでも買い取ってもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">はい、セルマー マークVIは中古市場で需要があるため、年式が古くても状態次第で買取の対象となる場合が多くあります。ヴィンテージ価値が評価される個体もあります。まずは無料査定に出してみることをおすすめします。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">セルマー マークVIを高く売るにはどうすればよいですか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">(1)複数業者に一括査定して相見積もりを取る、(2)純正ケース・付属品・保証書を揃える、(3)軽い清掃で見た目を整える、(4)需要が高まる時期に売る、の4点が基本です。深い修理・改造は自分で行わず業者に任せてください。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">セルマー マークVIの付属品がなくても査定してもらえますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">本体のみでも査定・買取は可能ですが、純正ケースや付属品が揃っていると査定額が上がる傾向があります。可能な範囲で揃えてから査定に出すのがおすすめです。</div>
            </details>
            <details className="bg-white rounded-xl border border-warm-border overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-bold"><span className="pr-4">セルマー マークVIの正確な査定額はどこで分かりますか？</span><svg className="w-5 h-5 text-warm-gray shrink-0 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
              <div className="px-5 pb-4 text-sm text-warm-gray leading-relaxed">相場はあくまで目安です。セルマー マークVIの状態は個体ごとに異なるため、正確な金額はサックス買取・Selmerに対応した買取業者の無料査定で確認するのが確実です。一括査定なら複数社の金額を比較できます。</div>
            </details>
          </div>

          <h2>まとめ：セルマー マークVIは相場の把握と複数社比較が高額売却の鍵</h2>
          <p>セルマー マークVIは中古市場でも需要があり、年式・状態・付属品の条件が揃えば手堅い査定が期待できます。ただし掲載した相場はあくまで目安です。正確な金額は無料査定で確認し、複数社を比較して最高値を狙ってください。</p>
          <p>より広い視点での相場や売り方は、親カテゴリの<Link href="/articles/saxophone-kaitori/" className="text-accent hover:underline">サックス買取ガイド</Link>と、メーカー別の<Link href="/articles/selmer-kaitori/" className="text-accent hover:underline">Selmer買取相場ガイド</Link>もあわせてご覧ください。</p>

        <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8">
          <p className="font-bold text-base mb-4 text-center text-accent-dark">セルマー マークVIの買取価格を今すぐ無料でチェック</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md">一括査定で最高値を調べる</a>
            <a href="https://t.felmat.net/fmcl?ak=A11184N.1.11542509.O138027B" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-full hover:bg-accent-dark transition-colors text-sm shadow-md">出張買取を申し込む</a>
            <a href="https://tifana.net" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-warm-gray text-white font-medium px-6 py-3 rounded-full hover:bg-foreground transition-colors text-sm shadow-md">近くの店舗を探す</a>
          </div>
        </div>
        </div>
          <DealerComparisonTable heading="Selmer Mark VI の買取で見積もりを取るべき主要7社" intro="Selmer Mark VI は管楽器の中でも高額帯。シリアル年式・コンディションで査定額が大きく変動するため、複数社の見積もり比較が必須です。" />


        <RelatedArticles currentSlug="selmer-markvi-kaitori" relatedSlugs={["saxophone-kaitori", "selmer-kaitori", "takaku-uru-kotsu", "souba-ichiran", "kaitori-houhou-hikaku", "satei-yomikata", "gakki-kaitori-sagi"]} />
      </article>
    </>
  );
}
