import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 20時の回）「電子ピアノ 買取 滋賀」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：滋賀県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 楽器の買取屋さん（滋賀県全域が出張買取の対象・取扱いに電子ピアノ・県内店舗なし）・高く売れるドットコム（出張買取の対応エリアの近畿に滋賀）の2社を確認（2026-11-29）。島村楽器の電子ピアノ出張買取の対象地域に滋賀県はない（近畿は大阪・兵庫・京都・奈良）。
// 楽器全般の店舗一覧は /articles/shiga-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月15日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "楽器の買取屋さん",
    area: "「滋賀県全域が出張買取の対象」。対象の市に大津市・草津市・彦根市・長浜市・高島市など13市を掲載。県内に店舗の記載はなく、近隣店舗は大阪門真店・名古屋守山店・福井花堂中店",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/shiga/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに近畿（三重・滋賀・奈良・和歌山・京都・大阪・兵庫）",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "滋賀県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月15日時点の公式サイトで、楽器の買取屋さん（滋賀県全域が出張買取の対象）と高く売れるドットコム（出張買取の対応エリアに滋賀）の2社を確認しました。",
  },
  {
    q: "島村楽器の電子ピアノ出張買取は滋賀で使えますか？",
    a: "島村楽器の電子ピアノ出張買取の対象地域に滋賀県は入っていません。近畿では大阪府・兵庫県・京都府・奈良県が対象です（2026年12月15日確認）。",
  },
  {
    q: "大津市で電子ピアノを大型ごみに出すといくらですか？",
    a: "大津市の大型ごみは重さで料金が決まり、10kg未満350円・10kg以上30kg未満700円・30kg以上60kg未満1,400円・60kg以上2,800円です。料金の目安表ではエレクトーンが2,800円です。据え置き型の電子ピアノは57〜60kg前後の機種が多く、60kgを境に1,400円と2,800円に分かれます。",
  },
  {
    q: "古い電子ピアノでも滋賀で売れますか？",
    a: "高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可としています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "滋賀でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する滋賀県の買取実績では、アップライト16件の中央値が130,000円（3,000〜400,000円）です。ヤマハ15件の中央値は160,000円、グランド5件は400,000円でした（2026年12月31日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

const OTSU: { model: string; kg: string; fee: string }[] = [
  { model: "ヤマハ P-145BT（ポータブル）", kg: "11.1kg", fee: "700円" },
  { model: "ヤマハ クラビノーバ CLP-835", kg: "57kg", fee: "1,400円" },
  { model: "カワイ CA401", kg: "58.0kg", fee: "1,400円" },
  { model: "ローランド HP704", kg: "59.5kg", fee: "1,400円" },
  { model: "ヤマハ クラビノーバ CLP-845", kg: "60kg", fee: "2,800円" },
  { model: "ヤマハ クラビノーバ CLP-875", kg: "71kg", fee: "2,800円" },
  { model: "ヤマハ クラビノーバ CLP-885", kg: "87kg", fee: "2,800円" },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "滋賀の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-shiga/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shiga/" },
  title: "滋賀で電子ピアノを売るには？出張買取2社の対応（島村楽器は対象外）と大津市の重さ別の大型ごみ料金【2026年12月】",
  description:
    "滋賀県で電子ピアノを出張買取する楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器の電子ピアノ出張買取は滋賀県が対象地域に入っていません。大津市の大型ごみの料金区分と、県内のアップライト・グランドピアノの買取実績21件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "滋賀で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "滋賀県に出張する2社の条件と、大津市の重さ別の大型ごみ料金。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "滋賀で電子ピアノを売るには？出張買取2社の対応と大津市の大型ごみ料金",
        datePublished: "2026-11-29",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shiga/",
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
          { "@type": "ListItem", position: 3, name: "滋賀の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-shiga/" },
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
          滋賀で電子ピアノを売るには？出張買取2社の対応と大津市の大型ごみ料金
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月31日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            滋賀県で電子ピアノを<strong>出張買取</strong>する業者として、楽器の買取屋さんと高く売れるドットコムの2社を公式サイトで確認しました。どちらも滋賀県内に店舗の記載はありません。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            なお、島村楽器の電子ピアノ出張買取は、<strong>対象地域に滋賀県が入っていません</strong>（近畿は大阪府・兵庫県・京都府・奈良県のみ、{ASOF}確認）。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを滋賀県で売る場合（買取実績21件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する滋賀県の買取実績21件では、<strong>ヤマハのアップライトは中央値160,000円</strong>、グランドは中央値400,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">16件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">130,000円</td>
                <td className="px-3 py-3 leading-relaxed">3,000〜400,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">15件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">160,000円</td>
                <td className="px-3 py-3 leading-relaxed">3,000〜400,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">1件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">30,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">5件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">400,000円</td>
                <td className="px-3 py-3 leading-relaxed">280,000〜600,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/shiga/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 滋賀県のピアノ買取実績</a>（買取日 2025年8月7日〜2026年11月15日・2026年12月31日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          大津市のアップライトは4件で、UX3（1985年製）170,000円・U3A（1985年製）160,000円に対し、U3H は50,000円（1979年製）と30,000円（1972年製）でした。守山市は3件で、U30A（1990年製）が280,000円と230,000円、U3A（1985年製）が180,000円です。アップライトの最高は彦根市の YU30（2005年製）400,000円、グランドの最高は高島市の C3E（1992年製）600,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">滋賀県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/shiga/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内全域が対象（一部の離島や特殊な立地は難しい場合あり）。県内に営業所の記載はなく、営業所は東京・埼玉・神奈川・愛知・兵庫・福岡</td>
                <td className="px-3 py-3 leading-relaxed">運送費等を含めた総支払額を提示。引き取り当日に現金（50万円以上は振込）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano.miki.co.jp/purchase/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a></td>
                <td className="px-3 py-3 leading-relaxed">買取対象地域に滋賀県。電子ピアノは「ご相談下さい」</td>
                <td className="px-3 py-3 leading-relaxed">査定見積りは無料。引き取り時にその場で一括払い（高額品は振込の相談あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに滋賀。県内の店舗の記載はなし</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）。搬出日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月31日取得）。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">滋賀に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">滋賀県の対応</th>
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
          出典：各社公式（<a href="https://gakkikaitori.co.jp/area/shiga/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>楽器の買取屋さん</strong>の滋賀県のページは、大津市・彦根市・長浜市・近江八幡市・草津市・守山市・栗東市・甲賀市・野洲市・湖南市・高島市・東近江市・米原市の13市を対象に挙げています。近隣店舗は大阪門真店・名古屋守山店・福井花堂中店です。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は近畿の2府5県を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
          <li>
            <strong>島村楽器</strong>の<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">電子ピアノ買取</a>の出張対象は、近畿では大阪府・兵庫県・京都府・奈良県です。滋賀県・和歌山県は含まれていません。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">滋賀県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの滋賀県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも、滋賀県で買い取った電子ピアノの事例はありませんでした（楽器の買取屋さんの滋賀県の鍵盤楽器の事例は Roland シンセサイザー 38,000円〈2026年6月17日・長浜市〉の1件）。近畿の電子ピアノの実績は<Link href="/articles/denshi-piano-kaitori-kyoto/" className="text-accent underline">京都の電子ピアノ買取</Link>・<Link href="/articles/denshi-piano-kaitori-osaka/" className="text-accent underline">大阪の電子ピアノ買取</Link>に掲載しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：大津市の大型ごみ（重さで料金が決まる）</h2>
        <p className="text-sm leading-relaxed mb-4">
          大津市の大型ごみは、品目ではなく<strong>ごみの重さで料金が決まります</strong>。<a href="https://www.city.otsu.lg.jp/material/files/group/41/r8book008.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">大津市のごみ分別ガイド（令和8年版）</a>では、10kg未満350円・10kg以上30kg未満700円・30kg以上60kg未満1,400円・60kg以上2,800円（いずれも税込）です。料金の目安表ではエレクトーンが2,800円とされています（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          当サイトが<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">メーカー公式の仕様で確認した7機種の重さ</Link>を、この料金区分に当てはめると次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">機種</th>
                <th className="text-right px-4 py-3 font-medium">本体の重さ</th>
                <th className="text-right px-4 py-3 font-medium">大津市の料金区分</th>
              </tr>
            </thead>
            <tbody>
              {OTSU.map((r) => (
                <tr key={r.model} className="border-t border-warm-200">
                  <td className="px-4 py-3">{r.model}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.kg}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          重さはヤマハ・カワイ・ローランドの公式仕様（取扱説明書・製品ページ）。料金区分は大津市のガイドの重さ区分を当てはめた当サイトの整理で、実際の料金は申し込み時に大津市が案内します。つや出し仕上げ（ヤマハ CLP-835 は60kg）や黒塗鏡面（ローランド HP704-PE は61.0kg）は60kgを超え、2,800円の区分になります。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          大型ごみは受付時に決めた場所（1階まで）に出す必要があり、家の中からの運び出しは民間業者やシルバー人材センターに相談するよう案内されています。申し込みはごみコールセンター・インターネット・LINEで受け付けています。県内の楽器買取店（店頭）は<Link href="/articles/shiga-gakki-kaitori/" className="text-accent underline">滋賀の楽器買取</Link>・<Link href="/articles/otsu-gakki-kaitori/" className="text-accent underline">大津の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-shiga"
          relatedSlugs={["shiga-gakki-kaitori", "otsu-gakki-kaitori", "kusatsu-shiga-gakki-kaitori", "hikone-gakki-kaitori", "nagahama-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-hakobu", "denshi-piano-kaitori-kyoto", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
