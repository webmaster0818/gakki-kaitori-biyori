import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 深夜04時の回）「電子ピアノ 買取 京都」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：京都府に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に京都府・船井郡、綾部市、福知山市、宮津市、京丹後市、与謝郡を除く）・楽器の買取屋さん（京都府全域が出張買取の対象・取扱いに電子ピアノ）・高く売れるドットコム（出張買取の対応エリアに京都）の3社を確認（2026-11-29）。
// 2026-12-13 朝ルーチン（07:00 点検 10日超）：公式4頁＋京都市告示第19号を curl（UA 指定なし）で再照合＝表・FAQ の記載すべて一致。高く売れるドットコムの京都府の事例（PX-S1100WE 11/4）は実績ページから外れた（掲載は 11/10〜11/26 分）→ 11/29 確認と明記
// 楽器全般の店舗一覧は /articles/kyoto-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月13日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "京都府は船井郡、綾部市、福知山市、宮津市、京丹後市、与謝郡を除く地域でのみ実施（離島地域も対象外）",
    age: "製造から8年以上は買取不可（本体ラベルの製造年・年単位）",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の引き上げ業者が自宅から引き上げ→現物確認後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「京都府全域が出張買取の対象」。対象の市に福知山市・綾部市・宮津市・京丹後市・舞鶴市などを掲載。府内に店舗の記載はなく、近隣店舗は大阪門真店",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/kyoto/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに近畿（三重・滋賀・奈良・和歌山・京都・大阪・兵庫）。近畿のリユースセンターは大阪（江坂・東住吉）と兵庫",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "京都府で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月13日時点の公式サイトで、島村楽器（京都府の船井郡・綾部市・福知山市・宮津市・京丹後市・与謝郡を除く地域）、楽器の買取屋さん（京都府全域が出張買取の対象）、高く売れるドットコム（出張買取の対応エリアに京都）の3社を確認しました。",
  },
  {
    q: "福知山市や京丹後市でも電子ピアノの出張買取は頼めますか？",
    a: "島村楽器はこれらの地域を電子ピアノ出張買取の対象外としています。楽器の買取屋さんは京都府全域を対象とし、福知山市・綾部市・宮津市・京丹後市を対象の市に挙げています。申し込み前に各社へご確認ください。",
  },
  {
    q: "京都市で電子ピアノを大型ごみに出すといくらですか？",
    a: "京都市告示第19号（令和8年4月1日適用）で、脚付きの電子ピアノ・電子オルガン・エレクトーンは2,000円です。",
  },
  {
    q: "古い電子ピアノでも京都で売れますか？",
    a: "島村楽器は製造から8年以上の電子ピアノを買取できないとしています。高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可とし、楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "京都でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する京都府の買取実績では、アップライト20件の中央値が72,500円（2,000〜380,000円）です。宇治市の例ではヤマハ b113（2010年製）が90,000円、カワイ K2（2012年製）が45,000円でした（2026年12月30日確認）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "京都の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-kyoto/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kyoto/" },
  title: "京都で電子ピアノを売るには？出張買取3社の対象地域（府北部の扱い）と京都市の大型ごみ2,000円【2026年12月】",
  description:
    "京都府で電子ピアノを出張買取する島村楽器・楽器の買取屋さん・高く売れるドットコムの対象地域を公式情報で比較。島村楽器は福知山市・綾部市・宮津市・京丹後市・船井郡・与謝郡を対象外としています。京都府での買取実績（10,000円）と、京都市の大型ごみ手数料（脚付き電子ピアノ2,000円）も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "京都で電子ピアノを売るには？出張買取3社の対象地域【2026年12月】",
    description: "京都府に出張する3社の対象地域と、京都市の大型ごみ手数料。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "京都で電子ピアノを売るには？出張買取3社の対象地域と京都市の大型ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kyoto/",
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
          { "@type": "ListItem", position: 3, name: "京都の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-kyoto/" },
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
          京都で電子ピアノを売るには？出張買取3社の対象地域と京都市の大型ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月30日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            京都府で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器・楽器の買取屋さん・高く売れるドットコムの3社を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            対象地域には差があります。島村楽器は京都府のうち<strong>船井郡・綾部市・福知山市・宮津市・京丹後市・与謝郡を除く地域</strong>でのみ電子ピアノの出張買取を行っています。府北部・中部にお住まいの場合は、府全域を対象とする楽器の買取屋さんか、近畿を対応エリアとする高く売れるドットコムに出張の可否を確認してください。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを京都府で売る場合（買取実績21件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する京都府の買取実績21件では、<strong>ヤマハのアップライトは中央値165,000円、カワイは25,000円</strong>でした。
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
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">17件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">165,000円</td>
                <td className="px-3 py-3 leading-relaxed">15,000〜380,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">25,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜45,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（カワイ GX2・2021年製）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">1件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">1,000,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/kyoto/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 京都府のピアノ買取実績</a>（買取日 2025年7月5日〜2026年11月28日・2026年12月30日取得）。木津川市のカワイ Ku10S（1997年製）は、利用者が25,000円を支払う「有料引取費用」の事例のため除いています。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          宇治市は b113（2010年製）90,000円とカワイ K2（2012年製）45,000円の2件です。府北部でも、福知山市の YU11（2006年製）380,000円、舞鶴市の UX3 200,000円・W102（1978年製）50,000円の実績があります。府内の業者の条件は<Link href="/articles/piano-kaitori-kyoto/" className="text-accent underline">京都のピアノ買取</Link>で比べています。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">京都に出張する電子ピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">京都府の対応</th>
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
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/kyoto/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>が対象外とする6地域のうち、福知山市・綾部市・宮津市・京丹後市の4市は、楽器の買取屋さんの京都府のページで出張買取の対象の市として掲載されています（{ASOF}確認）。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の京都府のページには府内の店舗の記載がなく、近隣店舗として大阪門真店（大阪府門真市）・名古屋守山店・福井花堂中店を案内しています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は、出張買取の対応エリアとして近畿の7府県を挙げ、それ以外のエリアも相談を受け付けるとしています。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">京都府での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          高く売れるドットコムの電子ピアノの買取実績ページには、2026年11月29日の確認時点で京都府での買取が1件掲載されていました。{ASOF}の確認時点では、同ページに掲載されている事例（2026年11月10日〜11月26日の買取分）に京都府のものはありません。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">機種</th>
                <th className="text-left px-4 py-3 font-medium">製造年</th>
                <th className="text-left px-4 py-3 font-medium">買取日</th>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-right px-4 py-3 font-medium">買取価格</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-4 py-3 font-medium">CASIO Privia PX-S1100WE</td>
                <td className="px-4 py-3">2025年製</td>
                <td className="px-4 py-3">2026年11月4日</td>
                <td className="px-4 py-3">高く売れるドットコム（京都府）</td>
                <td className="px-4 py-3 text-right tabular-nums">10,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：<a href="https://www.takakuureru.com/gakki/denshi-piano/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム 電子ピアノの買取実績</a>（2026年11月29日確認）。事例であり、同じ機種の買取価格を保証するものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの京都府のページに掲載されている買取事例には、電子ピアノはありませんでした（鍵盤楽器は YAMAHA シンセサイザー 15,000円〈2026年8月14日・京都市〉の1件）。島村楽器・クラビノーバとローランドの実績ページにも京都府の電子ピアノはありませんでした（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：京都市の大型ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          京都市は大型ごみの手数料を告示で品目ごとに定めています。<a href="https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">京都市告示第19号</a>（令和8年4月1日から適用）では、<strong>「電子ピアノ、電子オルガン、エレクトーン ※脚付のもの」2,000円</strong>です。同じ告示で「オルガン」は1,600円、「楽器類（ギター、キーボードなど）」は400円です（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          脚のない卓上型（ポータブルタイプ）がどの品目に当たるかは、申し込みの際に京都市の大型ごみ受付でご確認ください。府内の楽器買取店（店頭）は<Link href="/articles/kyoto-gakki-kaitori/" className="text-accent underline">京都の楽器買取</Link>、ほかの自治体の手数料は<Link href="/articles/denshi-piano-sodaigomi/" className="text-accent underline">電子ピアノの粗大ごみ（5市区の比較）</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-kyoto"
          relatedSlugs={["kyoto-gakki-kaitori", "guitar-kaitori-kyoto", "uji-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-osaka", "denshi-piano-hakobu", "gakki-no-kaitoriyasan", "denshi-piano-kaitori-shiga", "piano-kaitori-kyoto"]}
        />
      </article>
    </>
  );
}
