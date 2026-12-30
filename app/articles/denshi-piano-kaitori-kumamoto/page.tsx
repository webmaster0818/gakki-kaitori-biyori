import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 深夜04時の回）「電子ピアノ 買取 熊本」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：熊本県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に熊本県・注記なし）・楽器の買取屋さん（熊本県全域が出張買取の対象・取扱いに電子ピアノ）・高く売れるドットコム（出張買取の対応エリアに熊本）の3社を確認（2026-11-29）。
// 楽器全般の店舗一覧は /articles/kumamoto-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "出張買取の対象地域に熊本県（県内の除外地域の注記なし。離島地域は全国で対象外）",
    age: "製造から8年以上は買取不可（本体ラベルの製造年・年単位）",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の引き上げ業者が自宅から引き上げ→現物確認後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「熊本県全域が出張買取の対象」。県内に店舗の記載はなく、近隣店舗は福岡店（福岡県柳川市）・鹿児島店（鹿児島市）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/kumamoto/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに九州（福岡・佐賀・長崎・大分・熊本）。九州のリユースセンターは福岡",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "熊本県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、島村楽器（出張買取の対象地域に熊本県）、楽器の買取屋さん（熊本県全域が出張買取の対象）、高く売れるドットコム（出張買取の対応エリアに熊本）の3社を確認しました。",
  },
  {
    q: "熊本県内に電子ピアノを持ち込める買取店はありますか？",
    a: "この3社は熊本県内に買取の拠点を記載していません。楽器の買取屋さんの近隣店舗は福岡店（柳川市）と鹿児島店です。県内の楽器店の店頭買取は、熊本の楽器買取のページにまとめています。",
  },
  {
    q: "熊本市の処理施設に電子ピアノを持ち込めますか？",
    a: "熊本市の案内では、扇田環境センターが受け入れない品目の例に「電子ピアノ、エレクトーン、オルガン（事業ごみに限る。）」を挙げています。家庭の電子ピアノの出し方は、ごみゼロコールでご確認ください。",
  },
  {
    q: "古い電子ピアノでも熊本で売れますか？",
    a: "島村楽器は製造から8年以上の電子ピアノを買取できないとしています。高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可とし、楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "熊本でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する熊本県の買取実績では、アップライト20件の中央値が82,500円（5,000〜350,000円）です。ヤマハ18件の中央値は72,500円、カワイ2件は90,000円・130,000円でした（2026年12月30日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "熊本の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-kumamoto/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kumamoto/" },
  title: "熊本で電子ピアノを売るには？出張買取3社の対象地域と、熊本市の処理施設での扱い【2026年12月】",
  description:
    "熊本県で電子ピアノを出張買取する島村楽器・楽器の買取屋さん・高く売れるドットコムを公式情報で比較。県内に3社とも店舗がなく、近い拠点は福岡県・鹿児島県です。熊本市の処理施設（扇田環境センター）での電子ピアノの扱いも掲載。アップライト・グランドピアノの県内の買取実績21件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "熊本で電子ピアノを売るには？出張買取3社の対象地域【2026年12月】",
    description: "熊本県に出張する3社の対象地域と、熊本市の処理施設での扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "熊本で電子ピアノを売るには？出張買取3社の対象地域と熊本市での処分",
        datePublished: "2026-11-29",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kumamoto/",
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
          { "@type": "ListItem", position: 3, name: "熊本の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kumamoto/" },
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
          熊本で電子ピアノを売るには？出張買取3社の対象地域と熊本市での処分
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月30日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            熊本県で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器・楽器の買取屋さん・高く売れるドットコムの3社を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            3社とも<strong>熊本県内に買取の拠点はありません</strong>。楽器の買取屋さんの近隣店舗は福岡店（柳川市）と鹿児島店、高く売れるドットコムの九州のリユースセンターは福岡です。電子ピアノは持ち込みが難しいため、出張の日程を先に確認するのが現実的です。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを熊本県で売る場合（買取実績21件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する熊本県の買取実績21件では、<strong>ヤマハのアップライトは中央値72,500円</strong>、カワイの2件は90,000円と130,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">82,500円</td>
                <td className="px-3 py-3 leading-relaxed">5,000〜350,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">18件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">72,500円</td>
                <td className="px-3 py-3 leading-relaxed">5,000〜350,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">90,000円・130,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（カワイ GX2・2021年製）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">1件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">950,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/kumamoto/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 熊本県のピアノ買取実績</a>（買取日 2025年7月1日〜2026年11月19日・2026年12月30日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          八代市は2件で、ヤマハ YU10（2006年製）240,000円と b113SD（2010年製・戸建て2階からクレーン搬出）70,000円です。熊本市は7件で、YU3（1998年製）350,000円から U1M（1982年製）20,000円まで差があります。天草市の U100SX（1997年製）150,000円、人吉市の U3H（1979年製）60,000円の実績もあります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">熊本県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/kumamoto/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内の市町村を対応エリアに掲載。湯島・御所浦島・牧島・横浦島（天草市）は要問合せ。県内に営業所の記載はなく、九州の営業所は福岡</td>
                <td className="px-3 py-3 leading-relaxed">搬出・運送費は計算済みの額を提示。引き取り当日に現金（50万円以上は残額を振込）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに熊本。県内の店舗はなく、九州の店舗は福岡店（柳川市）・鹿児島店</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）。搬出日に現金</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月30日取得）。三木楽器ピアノ買取センターの九州の対象は福岡県・佐賀県で、熊本県は含まれません。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">熊本に出張する電子ピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">熊本県の対応</th>
                <th className="text-left px-4 py-3 font-medium">年式の基準</th>
                <th className="text-left px-4 py-3 font-medium">出張・搬出の費用</th>
                <th className="text-left px-4 py-3 font-medium">流れ・支払い</th>
              </tr>
            </thead>
            <tbody>
              {SHOPS.map((s) => (
                <tr key={s.name} className="border-t border-warm-200 align-top">
                  <td className="px-4 py-3 font-medium">
                    <a href={s.src} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                      {s.name}
                    </a>
                  </td>
                  <td className="px-4 py-3 leading-relaxed">{s.area}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.age}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.cost}</td>
                  <td className="px-4 py-3 leading-relaxed">{s.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/kumamoto/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>は熊本県に除外地域の注記を付けていません（離島地域は全国で対象外）。天草地域などの島しょ部にお住まいの場合は、申し込み前に対象かどうかを確認してください。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の熊本県のページは、熊本市・八代市・天草市・上天草市・人吉市・水俣市など14市を対象の市に挙げています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は九州の対応エリアに熊本を含めています。鹿児島県と宮崎県は対応エリアの一覧にありません（「その他エリアも相談可」と記載）。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">熊本県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページと、楽器の買取屋さんの熊本県のページの買取事例を確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも熊本県で買い取った電子ピアノはありませんでしたが、<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">楽器の買取屋さん 電子ピアノの買取事例一覧</a>には、熊本市のローランドの電子ピアノ<strong>15,000円</strong>（2024年10月17日）が掲載されています。型番と製造年の記載はありません。近県では、福岡県で CASIO Privia PX-S1100（2021年製）12,000円（高く売れるドットコム・2026年11月4日買取、11月28日に掲載を確認）の実績がありました。詳しくは<Link href="/articles/denshi-piano-kaitori-fukuoka/" className="text-accent underline">福岡の電子ピアノ買取</Link>をご覧ください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：熊本市での処分</h2>
        <p className="text-sm leading-relaxed mb-4">
          熊本市の<a href="https://www.city.kumamoto.jp/kankyo/kiji00322037/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ごみ処理施設への持込についてのページ</a>（最終更新日 2025年9月8日）では、扇田環境センター（埋立ごみ）が受け入れない品目の例に<strong>「電子ピアノ、エレクトーン、オルガン（事業ごみに限る。）」</strong>を挙げ、金属を多く含むなど民間施設でリサイクルできるためと説明しています。処理施設への持込手数料は一般廃棄物で10kgまでごとに150円です（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          家庭の電子ピアノを大型ごみとして出せるかと、その手数料は、このページには記載がありません。熊本市の「ごみゼロコール」でご確認ください。県内の楽器買取店（店頭）は<Link href="/articles/kumamoto-gakki-kaitori/" className="text-accent underline">熊本の楽器買取</Link>、ほかの自治体の手数料は<Link href="/articles/denshi-piano-sodaigomi/" className="text-accent underline">電子ピアノの粗大ごみ（5市区の比較）</Link>をご覧ください。
        </p>

        <p className="mb-12">
          <Link
            href="/articles/denshi-piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            電子ピアノの機種別の買取相場を見る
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
          currentSlug="denshi-piano-kaitori-kumamoto"
          relatedSlugs={["kumamoto-gakki-kaitori", "fukuoka-gakki-kaitori", "kagoshima-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-fukuoka", "denshi-piano-hakobu", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
