import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 深夜04時の回）「電子ピアノ 買取 岡山」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：岡山県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 楽器の買取屋さん（岡山県全域が出張買取の対象・取扱いに電子ピアノ）・高く売れるドットコム（出張買取の対応エリアに岡山）の2社を確認（2026-11-29）。島村楽器の電子ピアノ出張買取の対象地域に岡山県はない。
// 楽器全般の店舗一覧は /articles/okayama-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "楽器の買取屋さん",
    area: "「岡山県全域が出張買取の対象」。県内に店舗の記載はなく、近隣店舗は高松店（香川県）・広島店・大阪門真店",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/okayama/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに中国（岡山・広島・鳥取・島根・山口）。中国のリユースセンターは広島・鳥取",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "岡山県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、楽器の買取屋さん（岡山県全域が出張買取の対象）と高く売れるドットコム（出張買取の対応エリアに岡山）の2社を確認しました。",
  },
  {
    q: "島村楽器の電子ピアノ出張買取は岡山で使えますか？",
    a: "島村楽器の電子ピアノ出張買取の対象地域に岡山県は入っていません。中国地方では広島県（庄原市・神石郡を除く）のみです（2026年12月23日確認）。",
  },
  {
    q: "岡山市で電子ピアノを粗大ごみに出せますか？",
    a: "岡山市の粗大ごみは戸別収集（有料）と持込み（無料）があります。「収集又は持込みできないもの」に「ピアノ」がありますが、電子ピアノの品目名の記載はないため、粗大ごみ受付センターでご確認ください。",
  },
  {
    q: "古い電子ピアノでも岡山で売れますか？",
    a: "高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可としています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "岡山でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する岡山県の買取実績では、アップライト19件（すべてヤマハ）の中央値が120,000円（10,000〜430,000円）です。グランドは2件で280,000円と380,000円でした（2026年12月31日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "岡山の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-okayama/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-okayama/" },
  title: "岡山で電子ピアノを売るには？出張買取2社の対応（島村楽器は対象外）と岡山市の粗大ごみ【2026年12月】",
  description:
    "岡山県で電子ピアノを出張買取する楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器の電子ピアノ出張買取は岡山県が対象地域に入っていません。岡山市の粗大ごみ（戸別収集は有料・持込みは無料）の扱いと、県内のアップライト・グランドピアノの買取実績21件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "岡山で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "岡山県に出張する2社の条件と、岡山市の粗大ごみの扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "岡山で電子ピアノを売るには？出張買取2社の対応と岡山市の粗大ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-okayama/",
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
          { "@type": "ListItem", position: 3, name: "岡山の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-okayama/" },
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
          岡山で電子ピアノを売るには？出張買取2社の対応と岡山市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月31日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            岡山県で電子ピアノを<strong>出張買取</strong>する業者として、楽器の買取屋さんと高く売れるドットコムの2社を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            なお、島村楽器の電子ピアノ出張買取は、<strong>対象地域に岡山県が入っていません</strong>（中国地方は広島県のみ、{ASOF}確認）。大手楽器店の出張買取を前提に考えている場合はご注意ください。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを岡山県で売る場合（買取実績21件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する岡山県の買取実績21件では、<strong>ヤマハのアップライトは中央値120,000円</strong>、グランドは280,000円と380,000円でした。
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
                <td className="px-3 py-3 leading-relaxed font-medium">アップライト全体（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">19件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">120,000円</td>
                <td className="px-3 py-3 leading-relaxed">10,000〜430,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うち1990年以降の製造</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">8件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">150,000円</td>
                <td className="px-3 py-3 leading-relaxed">10,000〜430,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うち1980〜1989年の製造</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">9件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">130,000円</td>
                <td className="px-3 py-3 leading-relaxed">15,000〜190,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うち1979年以前の製造</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">12,000円・50,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">280,000円・380,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/okayama/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 岡山県のピアノ買取実績</a>（買取日 2025年8月2日〜2026年11月20日・2026年12月31日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          倉敷市のアップライトは6件で、UX300（1996年製）430,000円・UX100（1994年製）330,000円に対し、U1H（1980年製）は40,000円、U1M（1981年製）は25,000円でした。岡山市は5件で、U3A（1984年製）130,000円・b113（2011年製）120,000円・YM10S（1999年製）100,000円などです。総社市と美作市の UX3 はどちらも190,000円でした。1990年代の製造でも、玉野市の SX101RBL（1991年製）は10,000円、津山市の MC10Bl（1990年製）は15,000円で、年式より機種による差が大きくなっています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">岡山県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/okayama/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内全域が対象（一部エリアは案内が難しい場合あり）。県内に営業所の記載はなく、営業所は東京・埼玉・神奈川・愛知・兵庫・福岡</td>
                <td className="px-3 py-3 leading-relaxed">運送費等を含めた総支払額を提示。引き取り当日に現金（50万円以上は振込の場合あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano.miki.co.jp/purchase/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a></td>
                <td className="px-3 py-3 leading-relaxed">買取対象地域に岡山県（離島を除く）</td>
                <td className="px-3 py-3 leading-relaxed">査定見積りは無料。引き取り時にその場で一括払い</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに岡山。県内の店舗の記載はなし</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）。搬出日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月31日取得）。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">岡山に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">岡山県の対応</th>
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
          出典：各社公式（<a href="https://gakkikaitori.co.jp/area/okayama/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>楽器の買取屋さん</strong>の岡山県のページは、岡山市・倉敷市・津山市・玉野市・笠岡市・新見市など15市を対象の市に挙げています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は、出張買取の対応エリアとして中国地方の5県を挙げています。年式は製造から5年ほどが目安です。
          </li>
          <li>
            <strong>島村楽器</strong>の<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">電子ピアノ買取</a>の出張対象は、中国地方では広島県（庄原市・神石郡を除く）のみです。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">岡山県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの岡山県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも、岡山県で買い取った電子ピアノの事例はありませんでした。楽器の買取屋さんの岡山県の事例には鍵盤楽器としてシンセサイザー3件（YAMAHA 40,000円〈2025年11月20日・倉敷市〉、Arturia 82,000円〈2025年7月9日・岡山市〉、KORG 15,500円〈2024年12月25日・津山市〉）が掲載されていますが、電子ピアノとは相場が異なります。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：岡山市の粗大ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          岡山市の<a href="https://www.city.okayama.jp/kurashi/0000005008.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">粗大ごみの出し方</a>では、<strong>戸別収集（有料・粗大ごみ処理券）と持込み（無料）</strong>の2通りを案内しています。単品で重量が100kgを超える物、または長さが1.8mを超える物は断る場合があるとしています（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          同じページの「収集又は持込みできないもの」には<strong>「ピアノ」</strong>があり、買ったお店か取扱店に相談するよう案内しています。電子ピアノという品目名の記載はないため、戸別収集の手数料と区分は申し込みの際に粗大ごみ受付センターでご確認ください。県内の楽器買取店（店頭）は<Link href="/articles/okayama-gakki-kaitori/" className="text-accent underline">岡山の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-okayama"
          relatedSlugs={["okayama-gakki-kaitori", "kurashiki-gakki-kaitori", "hiroshima-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-hiroshima", "denshi-piano-hakobu", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
