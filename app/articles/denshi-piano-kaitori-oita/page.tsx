import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 20時の回）「電子ピアノ 買取 大分」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：大分県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 楽器の買取屋さん（大分県全域が出張買取の対象・取扱いに電子ピアノ・県内店舗なし／近隣は福岡店）・高く売れるドットコム（出張買取の対応エリアの九州に大分）の2社を確認（2026-11-29）。島村楽器の電子ピアノ出張買取の対象地域に大分県はない（九州は福岡・熊本・佐賀）。
// 楽器全般の店舗一覧は /articles/oita-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "楽器の買取屋さん",
    area: "「大分県全域が出張買取の対象」。対象の市に大分市・別府市・中津市・日田市・佐伯市など14市を掲載。県内に店舗の記載はなく、近隣店舗は福岡店（福岡県柳川市）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/oita/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアの九州に大分（九州は福岡・佐賀・長崎・大分・熊本）",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "大分県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、楽器の買取屋さん（大分県全域が出張買取の対象）と高く売れるドットコム（出張買取の対応エリアに大分）の2社を確認しました。",
  },
  {
    q: "島村楽器の電子ピアノ出張買取は大分で使えますか？",
    a: "島村楽器の電子ピアノ出張買取の対象地域に大分県は入っていません。九州では福岡県・熊本県・佐賀県が対象です（2026年12月23日確認）。",
  },
  {
    q: "大分市で電子ピアノを捨てるにはどうすればよいですか？",
    a: "大分市の家庭ごみ分別事典では、電子ピアノは「燃やせないごみ」の区分で、ごみ袋に入らなければ処理施設へ直接持ち込むか有料収集を依頼するとされています。有料収集は事前予約制で、料金は品目を聞いて決まり最低1,890円からです。建物の中からの搬出は行っていません。",
  },
  {
    q: "古い電子ピアノでも大分で売れますか？",
    a: "高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可としています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "大分でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する大分県の買取実績では、アップライト18件の中央値が47,500円（2,000〜280,000円）です。ヤマハ15件の中央値は55,000円、グランドは2件で160,000円と640,000円でした（2026年12月31日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "大分の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-oita/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-oita/" },
  title: "大分で電子ピアノを売るには？出張買取2社の対応（島村楽器は対象外）と大分市の有料収集【2026年12月】",
  description:
    "大分県で電子ピアノを出張買取する楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器の電子ピアノ出張買取は大分県が対象地域に入っていません。大分市の有料収集（最低1,890円から・屋内からの搬出なし）と、県内のアップライト・グランドピアノの買取実績20件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "大分で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "大分県に出張する2社の条件と、大分市の電子ピアノの出し方。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "大分で電子ピアノを売るには？出張買取2社の対応と大分市の有料収集",
        datePublished: "2026-11-29",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-oita/",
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
          { "@type": "ListItem", position: 3, name: "大分の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-oita/" },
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
          大分で電子ピアノを売るには？出張買取2社の対応と大分市の有料収集
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月31日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            大分県で電子ピアノを<strong>出張買取</strong>する業者として、楽器の買取屋さんと高く売れるドットコムの2社を公式サイトで確認しました。楽器の買取屋さんは県内に店舗がなく、近隣店舗は福岡店（福岡県柳川市）です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            なお、島村楽器の電子ピアノ出張買取は、<strong>対象地域に大分県が入っていません</strong>（九州は福岡県・熊本県・佐賀県のみ、{ASOF}確認）。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを大分県で売る場合（買取実績20件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する大分県の買取実績20件では、<strong>ヤマハのアップライトは中央値55,000円</strong>、カワイは中央値40,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">18件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">47,500円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜280,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">15件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">55,000円</td>
                <td className="px-3 py-3 leading-relaxed">5,000〜280,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">40,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜50,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">160,000円・640,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/oita/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 大分県のピアノ買取実績</a>（買取日 2025年7月28日〜2026年12月31日・2026年12月31日取得）。買取日は同社の掲載の表記どおりです。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          大分市のアップライトは6件で、U30A（1992年製）280,000円・UX30A（1990年製）270,000円に対し、UX と U3H（どちらも1979年製）は各40,000円、U1H（1976年製）は10,000円、SX100RBl（1990年製）は5,000円でした。同じ U30A（1992年製）でも、日田市の事例は20,000円です。佐伯市は YU1SZ（1999年製）150,000円・W102（1980年製）55,000円・カワイ DS80B（1988年製）50,000円、グランドは日田市の C3（1998年製）640,000円と別府市の G5E（1982年製）160,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">大分県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/oita/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内の全18市町村が対象。県内に営業所の記載はなく、九州の営業所は福岡</td>
                <td className="px-3 py-3 leading-relaxed">運送費等を含めた総支払額を提示。引き取り当日に現金（50万円以上は振込の場合あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに大分。県内の店舗の記載はなし</td>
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
          出典：業者名のリンク先（各社公式・2026年12月31日取得）。三木楽器ピアノ買取センターの対象地域に大分県の記載はありません。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">大分に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">大分県の対応</th>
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
          出典：各社公式（<a href="https://gakkikaitori.co.jp/area/oita/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>楽器の買取屋さん</strong>の大分県のページは、大分市・別府市・中津市・日田市・佐伯市・臼杵市・津久見市・竹田市・豊後高田市・杵築市・宇佐市・豊後大野市・由布市・国東市の14市を対象に挙げています。近隣店舗として福岡店・広島店・鹿児島店が案内されています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は九州の5県（福岡・佐賀・長崎・大分・熊本）を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
          <li>
            <strong>島村楽器</strong>の<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">電子ピアノ買取</a>の出張対象は、九州では福岡県・熊本県・佐賀県です。大分県・宮崎県・長崎県・鹿児島県は含まれていません。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">大分県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの大分県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも、大分県で買い取った電子ピアノの事例はありませんでした（楽器の買取屋さんの大分県の鍵盤楽器の事例は YAMAHA シンセサイザー 125,000円〈2026年5月22日・別府市〉の1件）。九州の電子ピアノの実績は<Link href="/articles/denshi-piano-kaitori-fukuoka/" className="text-accent underline">福岡の電子ピアノ買取</Link>に掲載しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：大分市の燃やせないごみ・有料収集</h2>
        <p className="text-sm leading-relaxed mb-4">
          大分市の<a href="https://www.city.oita.oita.jp/o141/kurashi/gomi/documents/p18p49.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">家庭ごみ分別事典</a>では、<strong>電子ピアノは「燃やせないごみ」</strong>の区分で、「ごみ袋に入らなければ、直接持ち込むか、有料収集を依頼」とされています。エレクトーン・オルガンも同じく持ち込みか有料収集です。一方、弦のあるピアノは「販売店へ」とされ、市では扱いません（{ASOF}確認）。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li><strong>有料収集</strong>：事前予約制。料金は品目を聞いて決まり、<strong>最低1,890円から</strong>。収集車への積み込みが可能な場所まで出す必要があり、<strong>建物の中からの搬出はできない</strong>とされています。</li>
          <li><strong>処理施設への持ち込み</strong>：福宗環境センター（リサイクルプラザ・鬼崎埋立場）または佐野清掃センター。料金は10kgまでごとに40円です。</li>
        </ul>
        <p className="text-xs text-warm-gray mb-4">
          出典：大分市「<a href="https://www.city.oita.oita.jp/o141/kurashi/gomi/documents/p15.pdf" target="_blank" rel="noopener noreferrer" className="underline">大型ごみ・一時的多量ごみ</a>」（15ページ）・「家庭ごみ分別事典」（18〜49ページ）。{ASOF}確認。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          据え置き型の電子ピアノは57〜90kgの機種が多く（<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">電子ピアノの重さと運び方</Link>）、市の有料収集では屋外まで自分で運び出す必要があります。出張買取の2社は運び出しも行うと記載しています。県内の楽器買取店（店頭）は<Link href="/articles/oita-gakki-kaitori/" className="text-accent underline">大分の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-oita"
          relatedSlugs={["oita-gakki-kaitori", "nakatsu-oita-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-fukuoka", "denshi-piano-kaitori-kumamoto", "denshi-piano-hakobu", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
