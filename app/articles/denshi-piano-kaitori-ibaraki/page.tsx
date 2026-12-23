import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 20時の回）「電子ピアノ 買取 茨城」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：茨城県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 楽器の買取屋さん（茨城県全域が出張買取の対象・取扱いに電子ピアノ・県内店舗なし）・高く売れるドットコム（出張買取の対応エリアの関東に茨城）の2社を確認（2026-11-29）。島村楽器の電子ピアノ出張買取の対象地域に茨城県はない（関東は東京・千葉・埼玉・神奈川）。
// 楽器全般の店舗一覧は /articles/mito-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "楽器の買取屋さん",
    area: "「茨城県全域が出張買取の対象」。対象の市に水戸市・つくば市・日立市・土浦市・古河市など30市を掲載。県内に店舗の記載はなく、近隣店舗は宇都宮店・柏店・大宮店",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/ibaraki/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに関東（茨城・栃木・群馬・埼玉・千葉・東京・神奈川）",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "茨城県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、楽器の買取屋さん（茨城県全域が出張買取の対象）と高く売れるドットコム（出張買取の対応エリアに茨城）の2社を確認しました。",
  },
  {
    q: "島村楽器の電子ピアノ出張買取は茨城で使えますか？",
    a: "島村楽器の電子ピアノ出張買取の対象地域に茨城県は入っていません。関東では東京都・千葉県・埼玉県・神奈川県が対象です（2026年12月23日確認）。",
  },
  {
    q: "水戸市で電子ピアノを粗大ごみに出せますか？",
    a: "水戸市の粗大ごみは重さ50kgまでが対象で、処理券は3辺の合計が3m未満なら1,000円、3m以上5m以内なら2,000円です。オルガン・エレクトーンは市清掃工場で処理できないものに挙げられており、電子ピアノの品目名は記載がないため、ごみ減量課でご確認ください。",
  },
  {
    q: "古い電子ピアノでも茨城で売れますか？",
    a: "高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可としています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "茨城の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-ibaraki/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-ibaraki/" },
  title: "茨城で電子ピアノを売るには？出張買取2社の対応（島村楽器は対象外）と水戸市の粗大ごみ（50kgまで）【2026年12月】",
  description:
    "茨城県で電子ピアノを出張買取する楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器の電子ピアノ出張買取は茨城県が対象地域に入っていません。水戸市の粗大ごみは重さ50kgまで・処理券1,000円または2,000円で、据え置き型の電子ピアノは重さの上限を超える機種が多い点も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "茨城で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "茨城県に出張する2社の条件と、水戸市の粗大ごみの重さの上限。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "茨城で電子ピアノを売るには？出張買取2社の対応と水戸市の粗大ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-23",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-ibaraki/",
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
          { "@type": "ListItem", position: 3, name: "茨城の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-ibaraki/" },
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
          茨城で電子ピアノを売るには？出張買取2社の対応と水戸市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            茨城県で電子ピアノを<strong>出張買取</strong>する業者として、楽器の買取屋さんと高く売れるドットコムの2社を公式サイトで確認しました。楽器の買取屋さんは県内に店舗がなく、近隣店舗は宇都宮店・柏店・大宮店です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            なお、島村楽器の電子ピアノ出張買取は、<strong>対象地域に茨城県が入っていません</strong>（関東は東京都・千葉県・埼玉県・神奈川県のみ、{ASOF}確認）。
          </p>
        </div>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">茨城に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">茨城県の対応</th>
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
          出典：各社公式（<a href="https://gakkikaitori.co.jp/area/ibaraki/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>楽器の買取屋さん</strong>の茨城県のページは、水戸市・日立市・土浦市・古河市・つくば市・ひたちなか市・取手市・神栖市・笠間市など30市を対象に挙げています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は関東の7都県を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
          <li>
            <strong>島村楽器</strong>の<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">電子ピアノ買取</a>の出張対象に、茨城県・栃木県・群馬県は含まれていません。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">茨城県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの茨城県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも茨城県で買い取った電子ピアノはありませんでした（楽器の買取屋さんの茨城県の鍵盤楽器の事例は Roland シンセサイザー JUNO 75,000円〈2026年11月19日・水戸市〉の1件）。<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">楽器の買取屋さん 電子ピアノの買取事例一覧</a>には茨城県のローランドの電子ピアノ126,900円が掲載されていますが、2019年5月8日の古い事例です。関東の電子ピアノの実績は<Link href="/articles/denshi-piano-kaitori-tokyo/" className="text-accent underline">東京の電子ピアノ買取</Link>・<Link href="/articles/denshi-piano-kaitori-chiba/" className="text-accent underline">千葉の電子ピアノ買取</Link>に掲載しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：水戸市の粗大ごみ（重さ50kgまで）</h2>
        <p className="text-sm leading-relaxed mb-4">
          水戸市の<a href="https://www.city.mito.lg.jp/site/gomi/4737.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">粗大ごみの出し方</a>（2026年6月4日更新）では、戸別収集できる粗大ごみの条件を次のように定めています（{ASOF}確認）。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li><strong>大きさ</strong>：1m×50cm×50cmを超え、最長辺3m以内・3辺の合計5m以内</li>
          <li><strong>重さ</strong>：<strong>50kgまで</strong></li>
          <li><strong>処理券</strong>：3辺の合計が3m未満は1,000円分（500円券2枚）、3m以上5m以内は2,000円分（500円券4枚）。1世帯1か月に1回・5個まで</li>
          <li><strong>出す場所</strong>：玄関先など敷地内の道路に面した場所。運び出せないものは許可業者または水戸市環境整備事業協同組合に相談</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">
          当サイトが<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">メーカー公式の仕様で確認した7機種</Link>のうち、据え置き型の6機種（ヤマハ CLP-835 57kg〜CLP-885 87kg・カワイ CA401 58.0kg・ローランド HP704 59.5kg）は<strong>いずれも50kgを超えます</strong>。50kg以内はポータブル型のヤマハ P-145BT（11.1kg）だけでした。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          また、水戸市の<a href="https://www.city.mito.lg.jp/site/gomi/3166.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">市では収集できないもの</a>（2026年12月21日更新）には、ピアノ・オルガン・エレクトーンが市清掃工場で処理できないものとして挙げられています。電子ピアノの品目名は記載がないため、出す前にごみ減量課へご確認ください。県内の楽器買取店（店頭）は<Link href="/articles/mito-gakki-kaitori/" className="text-accent underline">水戸の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-ibaraki"
          relatedSlugs={["mito-gakki-kaitori", "tsukuba-gakki-kaitori", "hitachi-gakki-kaitori", "tsuchiura-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-hakobu", "denshi-piano-kaitori-chiba", "denshi-piano-kaitori-gunma", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
