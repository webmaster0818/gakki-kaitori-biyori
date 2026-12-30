import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 深夜04時の回）「電子ピアノ 買取 群馬」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：群馬県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 楽器の買取屋さん（群馬県全域が出張買取の対象・取扱いに電子ピアノ・群馬桐生店）・高く売れるドットコム（出張買取の対応エリアに群馬・リユースセンター北関東）の2社を確認（2026-11-29）。島村楽器の電子ピアノ出張買取の対象地域に群馬県はない。
// 楽器全般の店舗一覧は /articles/gunma-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "楽器の買取屋さん",
    area: "「群馬県全域が出張買取の対象」。県内の店舗は群馬桐生店（桐生市相生町）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/gunma/"
  },
  {
    name: "高く売れるドットコム",
    area: "出張買取の対応エリアに関東（茨城・栃木・群馬・埼玉・千葉・東京・神奈川）。リユースセンターの一覧に北関東",
    age: "製造から5年ほどが目安（それ以上の人気シリーズも相談可と記載）",
    cost: "出張料・査定料は無料。運び出しもスタッフが行うと記載",
    pay: "事前査定→訪問。原則その場で現金（高額品は振込の場合あり）",
    src: "https://www.takakuureru.com/flow/visit/"
  },
];

const FAQ = [
  {
    q: "群馬県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、楽器の買取屋さん（群馬県全域が出張買取の対象・群馬桐生店）と高く売れるドットコム（出張買取の対応エリアに群馬）の2社を確認しました。",
  },
  {
    q: "島村楽器の電子ピアノ出張買取は群馬で使えますか？",
    a: "島村楽器の電子ピアノ出張買取の対象地域に群馬県は入っていません。関東では東京都・千葉県・埼玉県・神奈川県が対象です（2026年12月23日確認）。",
  },
  {
    q: "前橋市で電子ピアノを粗大ごみに出せますか？",
    a: "前橋市のごみ分別ガイドブックに「電子ピアノ」の品目名の行はなく、「エレクトーン・オルガン」は粗大ごみです。粗大ごみの戸別収集は予約制で1回3点まで無料です。電子ピアノの区分はごみ収集課でご確認ください。",
  },
  {
    q: "古い電子ピアノでも群馬で売れますか？",
    a: "高く売れるドットコムは製造から5年ほどを目安としつつ人気シリーズは相談可としています。楽器の買取屋さんは公式に年式の基準を記載していません。",
  },
  {
    q: "群馬でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する群馬県の買取実績では、アップライト24件の中央値が50,000円（2,000〜350,000円）です。ヤマハ18件の中央値は95,000円、カワイ6件は25,000円でした（2026年12月30日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "群馬の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-gunma/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-gunma/" },
  title: "群馬で電子ピアノを売るには？出張買取2社の対応（島村楽器は対象外）と前橋市の粗大ごみ【2026年12月】",
  description:
    "群馬県で電子ピアノを出張買取する楽器の買取屋さん・高く売れるドットコムの対応を公式情報で比較。島村楽器の電子ピアノ出張買取は群馬県が対象地域に入っていません。前橋市のごみ分別ガイドブックでの扱い（粗大ごみの戸別収集は1回3点まで無料）も掲載。アップライト・グランドピアノの県内の買取実績27件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "群馬で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "群馬県に出張する2社の条件と、前橋市の粗大ごみの扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "群馬で電子ピアノを売るには？出張買取2社の対応と前橋市の粗大ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-gunma/",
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
          { "@type": "ListItem", position: 3, name: "群馬の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-gunma/" },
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
          群馬で電子ピアノを売るには？出張買取2社の対応と前橋市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月30日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            群馬県で電子ピアノを<strong>出張買取</strong>する業者として、楽器の買取屋さんと高く売れるドットコムの2社を公式サイトで確認しました。楽器の買取屋さんは県内に群馬桐生店があります。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            なお、島村楽器の電子ピアノ出張買取は、<strong>対象地域に群馬県が入っていません</strong>（関東は東京都・千葉県・埼玉県・神奈川県のみ、{ASOF}確認）。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを群馬県で売る場合（買取実績27件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する群馬県の買取実績27件では、<strong>ヤマハのアップライトは中央値95,000円</strong>、カワイは中央値25,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">24件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">50,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜350,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">18件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">95,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜350,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">6件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">25,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜90,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">155,000円</td>
                <td className="px-3 py-3 leading-relaxed">150,000〜330,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/gunma/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 群馬県のピアノ買取実績</a>（買取日 2025年8月30日〜2026年10月31日・2026年12月30日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          前橋市のアップライトは4件で、YU3SXG（1997年製）320,000円・U30A 290,000円と220,000円に対し、U1H（1976年製）は3,000円でした。高崎市は3件で、カワイ US6X（1989年製）90,000円・ヤマハ YUS（1981年製）65,000円・カワイ K25（2000年製）25,000円です。最高は安中市の YU5SXG（1998年製）350,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">群馬県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/gunma/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内の市町村を対応エリアに掲載。県内に営業所の記載はなく、関東の営業所は東京・埼玉・神奈川</td>
                <td className="px-3 py-3 leading-relaxed">運送費等を含めた総支払額を提示。引き取り当日に現金（50万円以上は振込の場合あり）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://www.takemotopiano.com/kaitori/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ</a></td>
                <td className="px-3 py-3 leading-relaxed">全国47都道府県（一部地域・作業内容により断る場合あり）。電子ピアノも取り扱い</td>
                <td className="px-3 py-3 leading-relaxed">査定・通常の運送は無料（大型重機などの特殊作業は別途）。引き取り当日に現金</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">出張対応エリアに群馬。店舗一覧に群馬桐生店（桐生市相生町）</td>
                <td className="px-3 py-3 leading-relaxed">出張・査定・搬出は基本無料（クレーン専用車などの特殊作業は別料金）。搬出日に現金</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：業者名のリンク先（各社公式・2026年12月30日取得）。三木楽器ピアノ買取センターの対象地域に群馬県の記載はありません。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">群馬に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">群馬県の対応</th>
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
          出典：各社公式（<a href="https://gakkikaitori.co.jp/area/gunma/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>・<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>楽器の買取屋さん</strong>の群馬県のページは、前橋市・高崎市・太田市・伊勢崎市・桐生市・館林市・利根郡など13市郡を対象に挙げています。近隣店舗は群馬桐生店のほか、大宮店（埼玉県）・宇都宮店（栃木県）です。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>は関東の7都県を出張買取の対応エリアとしています。事前査定の金額に納得した後に出張の予約をする流れです。
          </li>
          <li>
            <strong>島村楽器</strong>の<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">電子ピアノ買取</a>の出張対象に、群馬県・栃木県・茨城県は含まれていません。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">群馬県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの群馬県のページに掲載されている買取事例と、高く売れるドットコムの電子ピアノ・クラビノーバ・ローランドの各買取実績ページを確認しました（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          いずれにも群馬県で買い取った電子ピアノはありませんでしたが、<a href="https://gakkikaitori.co.jp/purchase/category/?big-cat=keyboard-instruments&amp;small-cat=electronic-piano" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">楽器の買取屋さん 電子ピアノの買取事例一覧</a>には、群馬県の事例として安中市のローランドの電子ピアノ<strong>127,000円</strong>（2025年3月6日）などが掲載されています。型番と製造年の記載はないため、機種別の相場は全国の掲示買取価格と実績で確認してください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：前橋市の粗大ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          前橋市の<a href="https://www.city.maebashi.gunma.jp/material/files/group/47/gaidobukkusyuuseibann20250826.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ごみ分別ガイドブック</a>の50音順の一覧には、<strong>「電子ピアノ」という品目名の行はありません</strong>。近い品目として「エレクトーン・オルガン」は粗大ごみ、「ピアノ」は販売店や専門処理業者に依頼とされています（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          前橋市の粗大ごみは、自治会単位の集団回収、<strong>戸別収集（予約制・1回3点まで無料）</strong>、清掃工場への自己搬入（1日あたり200kg以下は無料）の方法があります。電子ピアノの区分は予約の際にごみ収集課でご確認ください。県内の楽器買取店（店頭）は<Link href="/articles/gunma-gakki-kaitori/" className="text-accent underline">群馬の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-gunma"
          relatedSlugs={["gunma-gakki-kaitori", "takasaki-gakki-kaitori", "maebashi-gakki-kaitori", "ota-gunma-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-kaitori-saitama", "denshi-piano-hakobu", "gakki-no-kaitoriyasan", "denshi-piano-kaitori-ibaraki", "denshi-piano-kaitori-niigata", "piano-kaitori-gunma"]}
        />
      </article>
    </>
  );
}
