import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 20時の回）「ギターアンプ 処分」。競合 22soundbox.kanngakki.jp の queue から（競合の文章・構成は見ていない）。
// /articles/guitar-amp-kaitori/（売る場合の相場・業者）と重ならないよう、捨てる場合の品目区分と手数料を自治体公式で比べる。
// ⚠️ すべて自治体・業者の公式（2026-12-06 取得）：
//   新宿区 https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html（オーディオ機器〈10kg以下〉400円・単体・スピーカー除く・アンプ等／スピーカー 最長辺50cm未満400円・50cm以上900円／最終更新日 2025年3月4日）
//   中央区 https://www.city.chuo.lg.jp/documents/5389/sodaihinmoku0701.pdf（オーディオ機器〈単体。カラオケ／スピーカー除く〉アンプ等 400円）
//   船橋市 https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html（映像・音響機器〈単体の物、…アンプ…〉370円／更新日 令和7年10月6日）
//   相模原市 https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html（映像・音響機器〈単体。アンプ…スピーカー除く〉400円／スピーカー 高さ・幅60cm未満 1本400円・60cm以上800円／最終更新日 令和7年12月22日）
//   京都市 告示第19号 https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf（音響機器〈アンプ、CDプレーヤー等〉400円／スピーカー 3辺合計2m未満400円〜／令和8年4月1日）
//   広島市 https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html（アンプ 250円・スピーカー 250円／更新日 2025年2月19日）
//   堺市 小型家電回収品目早見表 https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf（アンプ △＝投入口 縦8cm×横30cmに入らない物は粗大ごみ・エレキギターは対象外で粗大ごみ／令和8年7月1日現在）
//   島村楽器 https://www.shimamura.co.jp/used/（取扱いに「ギターアンプ・ベースアンプ」）

const ASOF = "2026年12月6日";
// 2026-12-29 追加確認：府中市 50音順一覧（「アンプ（ギター用）」「ギターアンプ」500円・令和5年3月改定）、中央区 PDF と分け方一覧（スピーカー 50cm未満200円・50cm以上600円／30cm以下は燃やさないごみ）
const ASOF2 = "2026年12月29日";
const FUCHU = "https://www.city.fuchu.tokyo.jp/kurashi/gomirisaikuru/dashikata/sodaigomi/sodaigomidasikata.files/gojuon.pdf";

const CITIES: { city: string; amp: string; speaker: string; href: string }[] = [
  {
    city: "東京都新宿区",
    amp: "オーディオ機器（10kg以下・単体・スピーカー除く）400円",
    speaker: "スピーカー：最長辺50cm未満 400円／50cm以上 900円",
    href: "https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html",
  },
  {
    city: "東京都中央区",
    amp: "オーディオ機器（単体。カラオケ・スピーカー除く）400円",
    speaker: "スピーカー：最大辺50cm未満 1個200円／50cm以上 600円",
    href: "https://www.city.chuo.lg.jp/documents/5389/sodaihinmoku0701.pdf",
  },
  {
    city: "千葉県船橋市",
    amp: "映像・音響機器（単体の物・アンプを含む）370円",
    speaker: "一覧の品目名にスピーカー単独の記載なし",
    href: "https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html",
  },
  {
    city: "神奈川県相模原市",
    amp: "映像・音響機器（単体・スピーカー除く）400円",
    speaker: "スピーカー：高さ・幅60cm未満 1本400円／60cm以上 800円",
    href: "https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html",
  },
  {
    city: "京都府京都市",
    amp: "音響機器（アンプ、CDプレーヤー等）400円",
    speaker: "スピーカー：3辺の合計2m未満 400円（大きさで段階的に上がる）",
    href: "https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf",
  },
  {
    city: "広島県広島市",
    amp: "アンプ 250円",
    speaker: "スピーカー 250円",
    href: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html",
  },
];

const FAQ = [
  {
    q: "ギターアンプは粗大ごみで出せますか？",
    a: `当サイトが確認した6市区（新宿区・中央区・船橋市・相模原市・京都市・広島市）は、いずれもアンプを粗大ごみ（広島市は大型ごみ）の品目に挙げており、手数料は250〜400円です（${ASOF}確認）。ただし一覧の「アンプ」はオーディオ用の単体アンプを想定した書き方で、スピーカーを内蔵したギター用のコンボアンプをどの品目で申し込むかは書かれていません。申し込みの際に「スピーカー内蔵のギターアンプ」と伝えて確認してください。東京都府中市は「ギターアンプ」を品目に挙げており、手数料は500円です（${ASOF2}確認）。`,
  },
  {
    q: "小型家電の回収ボックスに入れられますか？",
    a: "堺市の小型家電回収品目早見表では、アンプは「△」（対象品だが、回収ボックスの投入口〈縦8cm×横30cm〉に入らない物は粗大ごみ）です。練習用の小型アンプでも投入口を通らない大きさのものが多く、実際には粗大ごみになる場合がほとんどです。回収ボックスの投入口の大きさは自治体ごとに異なります。",
  },
  {
    q: "壊れて音が出ないアンプでも売れますか？",
    a: "値段が付くかはメーカー・型番・故障の内容によるため、買取業者に写真と症状を伝えて確認するのが確実です。島村楽器は買取の取扱いに「ギターアンプ・ベースアンプ」を挙げています。粗大ごみの手数料を払う前に、無料の査定で値段が付くかを確かめておくと、手放し方を比べられます。",
  },
  {
    q: "アンプヘッドとキャビネットは別々に申し込みますか？",
    a: "確認した自治体の一覧には、アンプヘッドとキャビネットを分けた品目はありません。相模原市・新宿区・中央区・京都市はスピーカーを別の品目として大きさで手数料を分けているため、キャビネットはスピーカーとして扱われる可能性があります。2点として申し込むかどうかは、受付で確認してください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ギターアンプの処分", href: "/articles/guitar-amp-shobun/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/guitar-amp-shobun/" },
  title: "ギターアンプの処分方法｜粗大ごみの品目と手数料250〜400円を6自治体で比較・スピーカー内蔵の扱い【2026年12月】",
  description:
    "ギターアンプを粗大ごみに出す場合の品目と手数料を、新宿区・中央区・船橋市・相模原市・京都市・広島市の公式一覧で比較（250〜400円）。スピーカー内蔵のコンボアンプの扱い、小型家電回収、売れるかの確かめ方も整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ギターアンプの処分方法｜粗大ごみの品目と手数料を6自治体で比較【2026年12月】",
    description: "自治体公式の品目一覧で確認したアンプ・スピーカーの粗大ごみ手数料と、売る場合との違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ギターアンプの処分方法｜粗大ごみの品目と手数料250〜400円を6自治体で比較",
        datePublished: "2026-12-06",
        dateModified: "2026-12-29",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/guitar-amp-shobun/",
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
          { "@type": "ListItem", position: 3, name: "ギターアンプの処分", item: "https://gakkikaitori-biyori.com/articles/guitar-amp-shobun/" },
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
          ギターアンプの処分方法｜粗大ごみの品目と手数料250〜400円を6自治体で比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各自治体の公式サイトの品目一覧・告示を確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ギターアンプは、確認した6市区のすべてで<strong>粗大ごみ</strong>（広島市は大型ごみ）として出せます。手数料は<strong>250〜400円</strong>です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            注意したいのは品目の選び方です。一覧の「アンプ」はオーディオ用の単体アンプを想定しており、多くの自治体は<strong>スピーカーを別の品目</strong>にしています。
            スピーカーを内蔵したコンボアンプやキャビネットは、申し込みの際に区分を確認してください。
          </p>
          <p className="text-sm leading-relaxed mt-3 mb-0">
            品目に<strong>「ギターアンプ」とはっきり書いている自治体</strong>もあります。東京都府中市は<strong>ギターアンプ 500円</strong>です（{ASOF2}確認）。
          </p>
        </div>

        <h2 id="fee" className="text-xl font-bold mt-12 mb-4">6自治体のアンプ・スピーカーの品目と手数料</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium">アンプの品目と手数料</th>
                <th className="text-left px-3 py-3 font-medium">スピーカーの扱い</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((c) => (
                <tr key={c.city} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {c.city}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.amp}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.speaker}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：各自治体の粗大ごみ（大型ごみ）手数料の品目一覧・京都市告示第19号（{ASOF}取得。中央区のスピーカーは{ASOF2}確認）。表は当サイトがアンプとスピーカーの2項目にそろえたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          6市区とも、アンプそのものの手数料は1台250〜400円の範囲に収まりました。一方でスピーカーの扱いは分かれます。
          新宿区・中央区・相模原市はオーディオ機器（映像・音響機器）の品目から<strong>スピーカーを除く</strong>と明記し、新宿区・中央区・相模原市・京都市はスピーカーを大きさで別料金にしています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ギター用のコンボアンプは、アンプとスピーカーが1つの箱に入った製品です。上の6市区の一覧には、どちらの品目に当たるかの記載がありません。
          一方、東京都府中市の<a href={FUCHU} target="_blank" rel="noopener noreferrer" className="text-accent underline">粗大ごみ処理手数料一覧（令和5年3月改定）</a>は「ギターアンプ」を独立した品目にしており、手数料は<strong>500円</strong>です（ステレオ用のアンプも30cm以上で500円）。
          また新宿区の「オーディオ機器」は10kg以下の品目で、10kgを超える大型のコンボアンプは一覧から区分を判断できません。受付では「スピーカー内蔵のギターアンプ」「重さ◯kg」と伝えると、品目と手数料を案内してもらえます。
        </p>

        <h2 id="kogata" className="text-xl font-bold mt-12 mb-4">小型家電の回収に出せるか</h2>
        <p className="text-sm leading-relaxed mb-4">
          アンプは電気で動く機器のため、小型家電リサイクルの対象に含める自治体もあります。堺市の「小型家電」回収品目早見表（令和8年7月1日現在）では、アンプは<strong>「△」</strong>で、
          回収ボックスの投入口（縦8cm×横30cm）に入らない大きさの物は粗大ごみとされています。同じ早見表で、エレキギターは小型家電の対象外（粗大ごみ）です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ギター用のアンプは小型の練習用でも奥行きがあり、投入口を通らないものが多くあります。なお堺市は同じ早見表で「コード類」を「○」（回収ボックスの対象）としているため、取り外せる電源コードだけを回収ボックスに出し、本体は粗大ごみにする分け方もできます。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          卓上用の小さなアンプは、粗大ごみにならないこともあります。東京都中央区の<a href="https://www.city.chuo.lg.jp/kurashi/gomi/bunbetsu/wakekata/ichiran/agyou/o.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ごみの分け方一覧</a>では、オーディオ機器は一辺が30cm以下なら「燃やさないごみ」、30cmを超えると「粗大ごみ」（400円）です（{ASOF2}確認）。
        </p>

        <h2 id="steps" className="text-xl font-bold mt-12 mb-4">粗大ごみに出す手順</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>アンプの重さと外形（最長辺）を確認する。キャビネット付きなら台数も数える</li>
          <li>お住まいの自治体の粗大ごみ受付に申し込み、品目（アンプ／スピーカー）と手数料を確認する</li>
          <li>手数料の分の処理券（シール・納付券）をコンビニなどで購入し、本体に貼る</li>
          <li>真空管アンプは運ぶ途中で管が割れないよう、緩衝材で包んでから指定の場所へ出す</li>
        </ol>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">捨てる前に、売れるかを確かめる</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器店の買取では、ギターアンプは通常の買取品目です。島村楽器は買取の取扱いに「ギターアンプ・ベースアンプ」を挙げています。不具合のあるアンプに値段が付くかはメーカー・型番・症状によるため、粗大ごみに申し込む前に査定で確かめておくと、手放し方を比べられます。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li>背面パネルのメーカー名・型番・製造番号を控える</li>
          <li>正面・背面・傷の写真を撮り、不具合があれば症状（音が出ない、ノイズが出る等）を書き添える</li>
          <li>フットスイッチ・電源ケーブル・カバーなどの付属品をそろえる</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          メーカー別の買取相場は<Link href="/articles/guitar-amp-kaitori/" className="text-accent underline">ギターアンプの買取相場</Link>にまとめています。
          ギター本体の捨て方は<Link href="/articles/guitar-sutekata/" className="text-accent underline">ギターの捨て方</Link>、楽器全般は
          <Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>をご覧ください。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/guitar-amp-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ギターアンプの買取相場を見る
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
          currentSlug="guitar-amp-shobun"
          relatedSlugs={["guitar-amp-kaitori", "guitar-sutekata", "gakki-shobun-houhou", "effector-kaitori", "marshall-kaitori", "shield-cable-sutekata"]}
        />
      </article>
    </>
  );
}
