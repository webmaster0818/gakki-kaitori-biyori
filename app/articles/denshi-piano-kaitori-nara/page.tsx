import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 20時の回）「電子ピアノ 買取 奈良」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：奈良県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に奈良県・吉野郡、宇陀郡、宇陀市、五條市を除く）・楽器の買取屋さん（奈良県全域が出張買取の対象・取扱いに電子ピアノ）・高く売れるドットコム（出張買取の対応エリアの近畿に奈良）の3社を確認（2026-11-29）。
// 楽器全般の店舗一覧は /articles/nara-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "奈良県は吉野郡、宇陀郡、宇陀市、五條市を除く地域でのみ実施（離島地域も対象外）",
    age: "製造から8年以上は買取不可（本体ラベルの製造年・年単位）",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の引き上げ業者が自宅から引き上げ→現物確認後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「奈良県全域が出張買取の対象」。対象の市郡に五條市・宇陀市・吉野郡も掲載。県内に店舗の記載はなく、近隣店舗は大阪門真店",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/nara/"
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
    q: "奈良県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、島村楽器（奈良県の吉野郡・宇陀郡・宇陀市・五條市を除く地域）、楽器の買取屋さん（奈良県全域が出張買取の対象）、高く売れるドットコム（出張買取の対応エリアに奈良）の3社を確認しました。",
  },
  {
    q: "吉野郡や五條市でも電子ピアノの出張買取は頼めますか？",
    a: "島村楽器は吉野郡・宇陀郡・宇陀市・五條市を電子ピアノ出張買取の対象外としています。楽器の買取屋さんは奈良県全域を対象とし、五條市・宇陀市・吉野郡を対象の市郡に挙げています。申し込み前に各社へご確認ください。",
  },
  {
    q: "奈良市で電子ピアノを大型ごみに出せますか？",
    a: "奈良市のごみ分別事典（令和5年4月改訂版）では、電子ピアノは大型ごみの対象で、環境清美工場への持ち込みもできます（ピアノは搬入不可）。大型ごみは2か月に1回6点までの申込制です。",
  },
  {
    q: "古い電子ピアノでも奈良で売れますか？",
    a: "島村楽器は製造から8年以上の電子ピアノを買取できないとしています。高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可とし、楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "奈良でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する奈良県の買取実績では、アップライト17件の中央値が40,000円（2,000〜400,000円）です。ヤマハ12件の中央値は90,000円、カワイ5件は30,000円でした（2026年12月30日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "奈良の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-nara/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-nara/" },
  title: "奈良で電子ピアノを売るには？出張買取3社の対象地域（吉野郡・宇陀市・五條市の扱い）と奈良市の大型ごみ【2026年12月】",
  description:
    "奈良県で電子ピアノを出張買取する島村楽器・楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器は吉野郡・宇陀郡・宇陀市・五條市を対象外としています。奈良市のごみ分別事典での電子ピアノの扱い（大型ごみ・工場持込）も掲載。アップライト・グランドピアノの県内の買取実績19件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "奈良で電子ピアノを売るには？出張買取3社の対応【2026年12月】",
    description: "奈良県に出張する3社の対象地域と、奈良市の電子ピアノの出し方。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "奈良で電子ピアノを売るには？出張買取3社の対象地域と奈良市の大型ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-nara/",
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
          { "@type": "ListItem", position: 3, name: "奈良の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-nara/" },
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
          奈良で電子ピアノを売るには？出張買取3社の対象地域と奈良市の大型ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月29日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            奈良県で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器・楽器の買取屋さん・高く売れるドットコムの3社を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ただし島村楽器は、<strong>吉野郡・宇陀郡・宇陀市・五條市を対象外</strong>としています（{ASOF}確認）。県南部・東部にお住まいの場合は、楽器の買取屋さんか高く売れるドットコムが候補です。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを奈良県で売る場合（買取実績19件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する奈良県の買取実績19件では、<strong>ヤマハのアップライトは中央値90,000円、カワイは30,000円</strong>でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">17件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">40,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜400,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">12件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">90,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜400,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">5件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">30,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜40,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">400,000円・430,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/nara/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 奈良県のピアノ買取実績</a>（買取日 2025年9月25日〜2026年11月16日・2026年12月30日取得）。奈良市の U1H（1973年製）は、利用者が10,000円を支払う「有料引取」の事例のため除いています。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          最高は生駒市の YU11TA2（2020年製）400,000円、奈良市のアップライトでは U3A（1986年製）190,000円です。島村楽器が電子ピアノの出張買取の対象外にしている五條市で2件（W102BW 95,000円・U3H 30,000円、どちらも2階からクレーン搬出）、宇陀市で1件（カワイ US55 30,000円）の実績があります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">奈良県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/nara/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内の市町村を対応エリアに掲載（五條市・宇陀市・吉野郡の町村を含む）。奈良県に営業所の記載はなく、本社は大阪府枚方市</td>
                <td className="px-3 py-3 leading-relaxed">搬出・運送費は計算済みで、別途の請求なし。引き取り当日に現金（50万円以上は振込の場合あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに奈良。店舗一覧に奈良神殿店（奈良市神殿町）</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano.miki.co.jp/purchase/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a></td>
                <td className="px-3 py-3 leading-relaxed">対象地域に奈良県</td>
                <td className="px-3 py-3 leading-relaxed">査定見積りは無料。引き取り時に運送業者がその場で支払いを代行（高額品は振込の相談あり）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月29日取得）。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">奈良に出張する電子ピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">奈良県の対応</th>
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
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/nara/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>は奈良県を電子ピアノ出張買取の対象としつつ、吉野郡・宇陀郡・宇陀市・五條市を除いています。引き上げは島村楽器の指定業者が行い、代金は現物確認後に口座振込です。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の奈良県のページは、奈良市・大和郡山市・天理市・橿原市・生駒市・香芝市・五條市・宇陀市・吉野郡など17市郡を対象に挙げています。近隣店舗は大阪門真店です。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は近畿の2府5県を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">奈良県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの奈良県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも奈良県で買い取った電子ピアノはありませんでしたが、<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">楽器の買取屋さん 電子ピアノの買取事例一覧</a>には、奈良市のローランドの電子ピアノ<strong>52,000円</strong>（2025年2月4日）が掲載されています。型番と製造年の記載はありません。近畿の電子ピアノの実績は<Link href="/articles/denshi-piano-kaitori-osaka/" className="text-accent underline">大阪の電子ピアノ買取</Link>・<Link href="/articles/denshi-piano-kaitori-kyoto/" className="text-accent underline">京都の電子ピアノ買取</Link>に掲載しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：奈良市の大型ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          奈良市の<a href="https://www.city.nara.lg.jp/uploaded/attachment/157309.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ごみ分別事典（令和5年4月改訂版）</a>の50音順の表では、<strong>電子ピアノは大型ごみ</strong>の対象で、環境清美工場への持ち込みもできるとされています。備考は「オルガン、キーボード等（ピアノは搬入不可）」です。弦のあるピアノは「販売店又は処分業者に相談」とされています。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li><strong>大型ごみの収集</strong>：電話またはインターネットで申し込み。<strong>2か月に1回・6点まで</strong>。当日朝7時30分までに「不用品」と名前の貼紙をして出します。</li>
          <li><strong>環境清美センターへの持ち込み</strong>：100kgまでは無料、100kgを超えた分から10kgにつき100円。</li>
        </ul>
        <p className="text-xs text-warm-gray mb-10">
          出典：奈良市「ごみ分別事典」（内容は令和5年3月時点と記載）。{ASOF}確認。最新の条件は奈良市の廃棄物対策課でご確認ください。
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
          currentSlug="denshi-piano-kaitori-nara"
          relatedSlugs={["nara-gakki-kaitori", "osaka-gakki-kaitori", "kyoto-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-osaka", "denshi-piano-kaitori-kyoto", "denshi-piano-hakobu", "shimamura-gakki-kaitori", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
