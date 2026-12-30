import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜04時の回）「ピアノ 買取 京都」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：府内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   京都府＝十字屋（JEUGIA・京都市中京区 三条本店／技術サービスグループの出張買取＝京都府・滋賀県・大阪府北摂）
//   ／ぴあの屋ドットコム株式会社（京都市伏見区 本社ピアノ工房・古物商 京都府公安委員会）＝2社。
//   ＋三木楽器ピアノ買取センター（大阪・対象地域に京都府）。アコースティックピアノの出張買取・搬出・運送費に絞る。
//   電子ピアノは /articles/denshi-piano-kaitori-kyoto/、楽器全般は /articles/kyoto-gakki-kaitori/（書き直さない）。
// ⚠️ 事実はすべて公式（2026-12-02 取得）：
//   https://www.jeugia.co.jp/hall_91/news-detail_13198.html（ピアノ買取の流れ・FAQ）・https://www.jeugia.co.jp/mi-purchase/explanation.html（古物商・対象エリア）
//   https://www.pianoya.com/kaitori（買取の条件・買取できる国産ブランド・有効期限）・https://www.pianoya.com/company（会社概要・古物商）
//   https://piano.miki.co.jp/purchase/（買取対象地域）
//   京都市告示第19号（令和8年4月1日適用の大型ごみ手数料）https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf
//   2社の査定の方式の比較表は当サイトが同じ項目でそろえたもの。ぴあの屋の「お客様からの手紙」は転載しない。

const ASOF = "2026年12月2日";
const JEUGIA_FLOW = "https://www.jeugia.co.jp/hall_91/news-detail_13198.html";
const JEUGIA_PURCHASE = "https://www.jeugia.co.jp/mi-purchase/explanation.html";
const PIANOYA = "https://www.pianoya.com/kaitori";
const PIANOYA_CO = "https://www.pianoya.com/company";
const MIKI = "https://piano.miki.co.jp/purchase/";
const KYOTO_CITY = "https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf";

const COMPARE: { k: string; jeugia: string; pianoya: string }[] = [
  {
    k: "府内の拠点",
    jeugia: "株式会社十字屋（JEUGIA）。京都市中京区の三条本店ほか府内・滋賀県・大阪府北摂に店舗・教室",
    pianoya: "ぴあの屋ドットコム株式会社。京都市伏見区深草の本社ピアノ工房",
  },
  {
    k: "古物商許可",
    jeugia: "京都府公安委員会 第2768号（滋賀県・大阪府の許可も掲載）",
    pianoya: "京都府公安委員会 第611092030024号",
  },
  {
    k: "対象地域",
    jeugia: "京都府・滋賀県・大阪府北摂地域",
    pianoya: "全国から買い取り（設置階や地域によっては値段が付かない場合あり）",
  },
  {
    k: "対象のピアノ",
    jeugia: "アップライト・グランド（ヤマハ、その他メーカー）。電子ピアノ・キーボードは対象外",
    pianoya: "国産はカワイ・ヤマハ・ディアパソン・ボストン・シュベスター・クロイツェル（KE600のみ）・大橋・アポロ（SSSシリーズのみ）以外は、一部を除き買い取りできない",
  },
  {
    k: "査定の方法",
    jeugia: "ピアノ技術者が自宅を訪問し、その場で査定額を提示（所要約15分）。機種が分からなくても申込み可",
    pianoya: "メール・LINEで写真（できれば音の動画）と、メーカー・機種名・製造番号・設置階・段差・キズなどを送り、メールで買取価格を回答",
  },
  {
    k: "金額が変わる場合",
    jeugia: "査定額確定後に契約書を交わす。火災・水害・故意の損傷など大きな事象がない限り下がらない",
    pianoya: "申告内容に間違いがなければ引き取り時に変更しない。査定の有効期限は1週間",
  },
  {
    k: "運送費・支払い",
    jeugia: "運送費は同社負担で見積額に含む。引き取りは委託のピアノ運送専門業者。代金は後日、指定口座へ振込",
    pianoya: "（公式サイトに運送費・支払い方法の記載なし。申込み時に確認）",
  },
];

const FAQ = [
  {
    q: "京都に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、京都市に本店を置く十字屋（JEUGIA）の技術サービスグループと、京都市伏見区に本社ピアノ工房があるぴあの屋ドットコムの2社です。どちらも京都府公安委員会の古物商許可を掲載しています（${ASOF}確認）。大阪の三木楽器ピアノ買取センターも買取対象地域に京都府を挙げています。`,
  },
  {
    q: "京都府北部（舞鶴・福知山など）でも出張してもらえますか？",
    a: "十字屋の対象エリアは「京都府・滋賀県・大阪府北摂地域」と書かれており、府内の地域の除外は書かれていません（舞鶴市には同社の店舗もあります）。ぴあの屋ドットコムは全国から買い取るとしつつ、設置階や地域によっては値段が付かない場合があるとしています。府北部の場合は、申込み時に対象かどうかを確認してください。",
  },
  {
    q: "京都市でピアノを大型ごみに出せますか？",
    a: "京都市告示第19号（令和8年4月1日適用）の大型ごみ手数料には、「電子ピアノ、電子オルガン、エレクトーン（脚付のもの）」2,000円と「オルガン」1,600円は載っていますが、アップライト・グランドのピアノは品目として載っていません。アコースティックピアノは買取業者や販売店に相談するのが現実的です。",
  },
  {
    q: "国産でもマイナーなメーカーのピアノは売れますか？",
    a: "ぴあの屋ドットコムは、カワイ・ヤマハ・ディアパソン・ボストン・シュベスター・クロイツェル（KE600のみ）・大橋・アポロ（SSSシリーズのみ）以外の国産ブランドは、一部を除いて買い取りできないとしています。十字屋は査定対象を「ヤマハ、その他メーカー」としているため、該当しないメーカーの場合は十字屋や全国対応の業者に問い合わせてください。",
  },
  {
    q: "京都でピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する京都府の買取実績では、アップライト20件の中央値が72,500円（2,000〜380,000円）です。ヤマハ UX3 は5件の中央値が180,000円、1970年代製のヤマハは4件で15,000〜55,000円でした（2026年12月30日に当サイトが集計）。値段が付かず、利用者が費用を支払って引き取られた事例もあります。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "京都のピアノ買取", href: "/articles/piano-kaitori-kyoto/" },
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
              <Link href={item.href} className="hover:text-accent transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kyoto/" },
  title: "京都でピアノを売るには？府内に拠点がある買取2社の査定方法・対象ブランド・京都市の大型ごみ【2026年12月】",
  description:
    "京都府でアップライト・グランドピアノを売る場合に、府内に拠点がある十字屋（JEUGIA）とぴあの屋ドットコム（伏見区）の対象地域・査定の方法・対象ブランド・運送費の扱いを公式情報で比較。府内の買取実績21件の機種別の集計と、京都市の大型ごみ手数料でのピアノの扱いも掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "京都でピアノを売るには？府内に拠点がある買取2社の査定方法【2026年12月】",
    description: "訪問査定と写真査定の違い、対象ブランド、京都市の大型ごみでの扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "京都でピアノを売るには？府内に拠点がある買取2社の査定方法・対象ブランド・京都市の大型ごみ",
        datePublished: "2026-12-02",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kyoto/",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
          { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
          { "@type": "ListItem", position: 3, name: "京都のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kyoto/" },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumb />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <h1 className="text-2xl md:text-3xl font-bold leading-relaxed mb-4">
          京都でピアノを売るには？府内に拠点がある買取2社の査定方法・対象ブランド・京都市の大型ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトと京都市の告示を確認して記載しています。対象はアップライトピアノ・グランドピアノです（ピアノワンの買取実績は2026年12月30日に確認。電子ピアノは
          <Link href="/articles/denshi-piano-kaitori-kyoto/" className="underline hover:text-accent">京都の電子ピアノ買取</Link>
          、ギターなど楽器全般は
          <Link href="/articles/kyoto-gakki-kaitori/" className="underline hover:text-accent">京都の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            京都府には、府内に拠点があるピアノ買取業者として<strong>十字屋（JEUGIA）の技術サービスグループ</strong>と、<strong>ぴあの屋ドットコム（京都市伏見区）</strong>があります。
            どちらも京都府公安委員会の古物商許可を公式サイトに掲載しています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            2社は査定の方法が異なります。十字屋はピアノ技術者が自宅で実物を見てその場で金額を出し、ぴあの屋ドットコムは写真と機種の情報をメール・LINEで送って金額の回答を受ける方式です。
            ぴあの屋ドットコムは買い取る国産ブランドを限っているため、メーカーによってはどちらに頼むかが決まります。
          </p>
        </div>

        <h2 id="jisseki" className="text-xl font-bold mt-12 mb-4">京都府のピアノの買取実績21件の集計（ピアノワン公開分）</h2>
        <p className="text-sm leading-relaxed mb-4">
          府内の2社は、公式サイトの買取ページに機種ごとの買取額を載せていません。金額の目安として、大阪府枚方市に本社があるピアノワンが公開する京都府の買取実績を機種別に集計すると、件数の多い<strong>ヤマハ UX3 は中央値180,000円</strong>、1970年代製のヤマハは15,000〜55,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">区分</th>
                <th className="text-left px-3 py-3 font-medium">件数</th>
                <th className="text-left px-3 py-3 font-medium">中央値</th>
                <th className="text-left px-3 py-3 font-medium">範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">アップライト全体</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">20件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">72,500円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜380,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ UX3</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">5件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">180,000円</td>
                <td className="px-3 py-3 leading-relaxed">165,000〜200,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ U30Bl</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">200,000円</td>
                <td className="px-3 py-3 leading-relaxed">190,000〜205,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1970年代製（W102・U3H・U1H）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">45,000円</td>
                <td className="px-3 py-3 leading-relaxed">15,000〜55,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">カワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">25,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜45,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（カワイ GX2・2021年製）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">1件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">1,000,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/kyoto/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 京都府のピアノ買取実績</a>（買取日 2025年7月5日〜2026年11月28日・2026年12月30日取得）。表の機種別の行は、アップライト20件のうち件数の多い機種だけを抜き出しています。公開された事例だけの集計で、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          最高は福知山市の YU11（2006年製）380,000円です。舞鶴市でも UX3 200,000円・W102（1978年製）50,000円の実績があります。一方、木津川市のカワイ Ku10S（1997年製）は値段が付かず、利用者が25,000円を支払う「有料引取費用」の事例として掲載されており、集計から除いています。
          メーカー別の中央値は<Link href="/articles/denshi-piano-kaitori-kyoto/#acoustic" className="text-accent underline">京都の電子ピアノ買取のページ</Link>にまとめています。
        </p>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">府内に拠点があるピアノ買取2社の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium">
                  <a href={JEUGIA_FLOW} target="_blank" rel="noopener noreferrer" className="text-accent underline">十字屋（JEUGIA）</a>
                </th>
                <th className="text-left px-3 py-3 font-medium">
                  <a href={PIANOYA} target="_blank" rel="noopener noreferrer" className="text-accent underline">ぴあの屋ドットコム</a>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.k} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap font-medium">{c.k}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.jeugia}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.pianoya}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={JEUGIA_FLOW} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">十字屋 ピアノ出張買取の流れ</a>・
          <a href={JEUGIA_PURCHASE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">JEUGIA 買取・下取り</a>・
          <a href={PIANOYA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ぴあの屋ドットコム ピアノ買取査定</a>・
          <a href={PIANOYA_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 会社概要</a>
          （{ASOF}取得）。表は当サイトが同じ項目にそろえて整理したものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          訪問査定の十字屋は、査定額が確定した後に契約書を交わし、引き取りは後日、委託のピアノ運送専門業者が行う流れです。運送費は同社負担として見積額に含め、代金は指定口座に振り込むとしています。
          機種や製造番号が分からなくても申し込めるため、長く調律していないピアノや、情報の控えがないピアノに向いた方式です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          写真査定のぴあの屋ドットコムは、メーカー・機種名・製造番号・外装の色・ペダルの数・背の高さ（120cm以下・以上・130cm以上）・設置場所・設置階・1階までの段差・キズ・購入時期・売却希望価格を送るよう求めています。
          申告に間違いがなければ引き取り時に金額を変えないとしており、査定の有効期限は1週間です。木目調のピアノはデザインによって査定が高くなることがある、とも書かれています。
          製造番号の場所と読み方は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハの製造番号の調べ方</Link>で説明しています。
        </p>

        <h2 id="others" className="text-xl font-bold mt-12 mb-4">府外に本社がある業者の対象地域</h2>
        <p className="text-sm leading-relaxed mb-4">
          大阪の<a href={MIKI} target="_blank" rel="noopener noreferrer" className="text-accent underline">三木楽器ピアノ買取センター</a>は、買取対象地域の近畿に京都府を挙げています（
          <Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器の買取</Link>）。
          堺市のタケモトピアノ、岡崎市のグランドギャラリーは全国47都道府県を対象にしており、横浜市の運営会社によるピアノの買取屋さんも出張対応エリアに京都を挙げています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          府内の2社は、十字屋が訪問、ぴあの屋ドットコムが写真という方式の違いがあるため、まず写真で概算を聞き、あわせて訪問査定を受けて比べることもできます。
          府外の業者を加える場合は、
          <Link href="/articles/piano-kaitori-osaka/" className="text-accent underline">大阪のピアノ買取</Link>で比べた搬出費用の条件も参考になります。
        </p>

        <h2 id="gomi" className="text-xl font-bold mt-12 mb-4">京都市の大型ごみでのピアノの扱い</h2>
        <p className="text-sm leading-relaxed mb-10">
          <a href={KYOTO_CITY} target="_blank" rel="noopener noreferrer" className="text-accent underline">京都市告示第19号</a>（令和8年4月1日から適用）の大型ごみ手数料には、
          「電子ピアノ、電子オルガン、エレクトーン（脚付のもの）」2,000円、「オルガン」1,600円、「楽器類（ギター、キーボードなど）」400円が載っていますが、
          アップライト・グランドのピアノは品目として載っていません（{ASOF}確認）。
          値段が付かなかった場合の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>、
          売る前の確認事項は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>をご覧ください。
        </p>
        <p className="mb-12">
          <Link
            href="/articles/gakki-kaitori-osusume/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            楽器買取おすすめ業者3社の比較を見る
          </Link>
        </p>

        <h2 id="faq" className="text-xl font-bold mt-12 mb-4">よくある質問</h2>
        <div className="space-y-4 mb-12">
          {FAQ.map((f) => (
            <div key={f.q} className="bg-white border border-warm-200 p-5">
              <p className="text-sm font-medium mb-2">Q. {f.q}</p>
              <p className="text-sm text-warm-gray leading-relaxed">A. {f.a}</p>
            </div>
          ))}
        </div>

        <RelatedArticles
          currentSlug="piano-kaitori-kyoto"
          relatedSlugs={["piano-kaitori", "denshi-piano-kaitori-kyoto", "kyoto-gakki-kaitori", "piano-kaitori-osaka", "miki-gakki-kaitori", "piano-shobun", "yamaha-piano-seizou-bangou"]}
        />
      </article>
    </>
  );
}
