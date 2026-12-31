import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-11-29 20時の回）「電子ピアノ 買取 新潟」。競合 epco-inc.co.jp の棚卸し語。
// decisions-20261128.json の check：新潟県に出張（または宅配）で電子ピアノを買い取る業者を公式で2社以上確認できた場合だけ作る
//   → 島村楽器（電子ピアノ出張買取の対象地域に新潟県・離島地域は対象外）・楽器の買取屋さん（新潟県全域が出張買取の対象・取扱いに電子ピアノ・新潟店）の2社を確認（2026-11-29）。高く売れるドットコムの出張買取の対応エリア一覧に新潟はない（その他エリアは相談と記載）。
// 楽器全般の店舗一覧は /articles/niigata-gakki-kaitori/ にあるので書き直さない（電子ピアノの出張買取・搬出・処分費に絞る）。
// 2026-12-23 再照合: 3社・自治体の公式と買取実績を開き直し（掲載から外れた実績は確認日を明記して残す）。
// ⚠️ 電話番号は転載しない（サイトの方針）。

const ASOF = "2026年12月23日";

const SHOPS: { name: string; area: string; age: string; cost: string; pay: string; src: string }[] = [
  {
    name: "島村楽器（電子ピアノ出張買取）",
    area: "新潟県が対象地域（市町村の除外の記載なし）。離島地域は出張下取・出張買取ともに対象外",
    age: "製造から8年以上は買取不可（本体ラベルの製造年・年単位）",
    cost: "引き上げ出張料の基本料は無料。階段作業等のオプション作業は有料で買取金額から差し引き",
    pay: "当社指定の引き上げ業者が自宅から引き上げ→現物確認後1週間を目安に口座振込",
    src: "https://www.shimamura.co.jp/used/gakki/digital-piano/"
  },
  {
    name: "楽器の買取屋さん",
    area: "「新潟県全域が出張買取の対象」。対象の市に新潟市・長岡市・上越市・佐渡市など20市を掲載。県内の店舗は新潟店（新潟市西区内野西）",
    age: "公式に年式の基準の記載なし",
    cost: "出張費・査定費・作業代・搬出費用はかからないと記載",
    pay: "訪問査定。金額に納得すればその場で現金",
    src: "https://gakkikaitori.co.jp/area/niigata/"
  },
];

const FAQ = [
  {
    q: "新潟県で電子ピアノを出張買取してくれる業者はありますか？",
    a: "2026年12月23日時点の公式サイトで、島村楽器（電子ピアノ出張買取の対象地域に新潟県）と楽器の買取屋さん（新潟県全域が出張買取の対象・新潟店）の2社を確認しました。",
  },
  {
    q: "佐渡市でも電子ピアノの出張買取は頼めますか？",
    a: "島村楽器は離島地域を出張下取・出張買取ともに対象外としています。楽器の買取屋さんは新潟県全域を対象とし、佐渡市を対象の市に挙げています。申し込み前に各社へご確認ください。",
  },
  {
    q: "新潟市で電子ピアノを粗大ごみに出せますか？",
    a: "新潟市のごみ分別百科事典の分別早見表では「電子ピアノ・オルガン」は粗大ごみです。粗大ごみは申込制の戸別収集で、大人2人で持ち上げられるものが対象です。料金は申し込み時に確定し、粗大ごみ処理券（100円・200円・300円・500円）を貼って出します。",
  },
  {
    q: "高く売れるドットコムは新潟で使えますか？",
    a: "高く売れるドットコムの出張買取の対応エリア一覧に新潟県はありません（その他エリアは相談と記載）。電子ピアノの買取実績ページには、2026年11月29日の確認時点で「新潟県で買取」の KORG PA300 15,000円（2026年11月16日）が1件掲載されていましたが、12月23日時点では新潟県の事例はありません。",
  },
  {
    q: "新潟でアップライトピアノを売るといくらになりますか？",
    a: "ピアノワンが公開する新潟県の買取実績では、アップライト19件の中央値が65,000円（1,000〜550,000円）です。ヤマハ17件の中央値は100,000円、グランド3件は140,000〜1,230,000円でした（2026年12月31日に当サイトが集計）。公開された事例だけの集計で、査定額を約束するものではありません。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "新潟の電子ピアノ買取", href: "/articles/denshi-piano-kaitori-niigata/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-niigata/" },
  title: "新潟で電子ピアノを売るには？出張買取2社の対応（佐渡市の扱い）と新潟市の粗大ごみ【2026年12月】",
  description:
    "新潟県で電子ピアノを出張買取する島村楽器・楽器の買取屋さんの対応を公式情報で比較。島村楽器は離島地域を対象外とし、楽器の買取屋さんは佐渡市を対象の市に挙げています。新潟市の粗大ごみの扱いと、県内のアップライト・グランドピアノの買取実績22件の集計も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "新潟で電子ピアノを売るには？出張買取2社の対応【2026年12月】",
    description: "新潟県に出張する2社の条件と、新潟市の電子ピアノの出し方。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "新潟で電子ピアノを売るには？出張買取2社の対応と新潟市の粗大ごみ",
        datePublished: "2026-11-29",
        dateModified: "2026-12-31",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-niigata/",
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
          { "@type": "ListItem", position: 3, name: "新潟の電子ピアノ買取", item: "https://gakkikaitori-biyori.com/articles/denshi-piano-kaitori-niigata/" },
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
          新潟で電子ピアノを売るには？出張買取2社の対応と新潟市の粗大ごみ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          各社の公式サイトと自治体の公式ページを{ASOF}に確認して記載しています（アップライト・グランドピアノの節は2026年12月31日確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            新潟県で電子ピアノを<strong>出張買取</strong>する業者として、島村楽器と楽器の買取屋さんの2社を公式サイトで確認しました。楽器の買取屋さんは県内に新潟店（新潟市西区）があります。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            島村楽器は<strong>離島地域を対象外</strong>としているため、佐渡市にお住まいの場合は楽器の買取屋さん（佐渡市を対象の市に掲載）が候補です（{ASOF}確認）。
          </p>
        </div>

        <h2 id="acoustic" className="text-xl font-bold mt-12 mb-4">アップライト・グランドピアノを新潟県で売る場合（買取実績22件の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          アップライト・グランドピアノは、電子ピアノとは金額の幅も比べる業者も異なります。ピアノワンが公開する新潟県の買取実績22件では、<strong>ヤマハのアップライトは中央値100,000円</strong>、カワイの2件は1,000円と20,000円でした。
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
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">19件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">65,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜550,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちヤマハ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">17件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">100,000円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜550,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">うちカワイ</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">2件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">—</td>
                <td className="px-3 py-3 leading-relaxed">1,000円・20,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">グランド（すべてヤマハ）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">620,000円</td>
                <td className="px-3 py-3 leading-relaxed">140,000〜1,230,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href="https://piano1.jp/niigata/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 新潟県のピアノ買取実績</a>（買取日 2025年9月14日〜2026年11月21日・2026年12月31日取得）。公開された事例だけを当サイトが集計したもので、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          長岡市のアップライトは6件で、YU5（1999年製）380,000円・YU10（2005年製）260,000円・YM10S（2000年製）140,000円に対し、U1H（1978年製）は2,000円でした。新潟市は3件で、U3A（1983年製）170,000円・UX（1977年製）65,000円・カワイ KU20AT（1996年製）1,000円です。佐渡市でも YU30SB（2003年製）が360,000円で買い取られています。アップライトの最高は燕市の YUS3（2022年製）550,000円でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">業者</th>
                <th className="text-left px-3 py-3 font-medium">新潟県の対応</th>
                <th className="text-left px-3 py-3 font-medium">費用・支払い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano1.jp/niigata/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">県内すべての市町村に対応（一部の離島や遠隔地は状況を確認）。県内に営業所の記載はなく、営業所は東京・埼玉・神奈川・愛知・兵庫・福岡</td>
                <td className="px-3 py-3 leading-relaxed">運送費等を含めた総支払額を提示。引き取り当日に現金（50万円以上は振込）</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium min-w-[7rem]"><a href="https://piano-kaitoriyasan.com/lp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a></td>
                <td className="px-3 py-3 leading-relaxed">店舗一覧に新潟店（新潟市西区内野西）。出張対応エリアの一覧には新潟の記載がないため、申し込み前に確認が必要</td>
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
          出典：業者名のリンク先（各社公式・2026年12月31日取得）。三木楽器ピアノ買取センターの対象地域に新潟県の記載はありません。機種名と製造番号を伝えると見積りが早く進みます。ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">新潟に出張する電子ピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-left px-4 py-3 font-medium">新潟県の対応</th>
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
          出典：各社公式（<a href="https://www.shimamura.co.jp/used/gakki/digital-piano/" target="_blank" rel="noopener noreferrer" className="underline">島村楽器</a>・<a href="https://gakkikaitori.co.jp/area/niigata/" target="_blank" rel="noopener noreferrer" className="underline">楽器の買取屋さん</a>）。{ASOF}確認。対象地域・条件は変更されることがあります。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-10">
          <li>
            <strong>島村楽器</strong>は新潟県を電子ピアノ出張買取の対象としています。甲信越・北陸では新潟県のほか石川県・富山県（いずれも一部地域）が対象で、長野県・山梨県・福井県は含まれていません。
          </li>
          <li>
            <strong>楽器の買取屋さん</strong>の新潟県のページは、新潟市・長岡市・上越市・三条市・柏崎市・新発田市・燕市・十日町市・佐渡市など20市を対象に挙げています。近隣店舗として新潟店のほか宮城岩沼店・群馬桐生店が案内されています。
          </li>
          <li>
            <strong>高く売れるドットコム</strong>の<a href="https://www.takakuureru.com/flow/visit/" target="_blank" rel="noopener noreferrer" className="underline">出張買取の対応エリア</a>は中部が山梨・長野・岐阜・静岡・愛知で、新潟県は一覧にありません（その他エリアは相談と記載）。
          </li>
        </ul>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">新潟県での電子ピアノの買取事例</h2>
        <p className="text-sm leading-relaxed mb-4">
          高く売れるドットコムの電子ピアノの買取実績ページに、2026年11月29日の確認時点で新潟県での買取が1件掲載されていました。{ASOF}時点では掲載が新しい実績に入れ替わり、新潟県の事例はありません。買取方法（出張・宅配など）は記載されていませんでした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">機種</th>
                <th className="text-left px-4 py-3 font-medium">買取日</th>
                <th className="text-left px-4 py-3 font-medium">業者</th>
                <th className="text-right px-4 py-3 font-medium">買取価格</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-4 py-3 font-medium">KORG PA300（61鍵のアレンジャー・キーボード）</td>
                <td className="px-4 py-3">2026年11月16日</td>
                <td className="px-4 py-3">高く売れるドットコム（新潟県）</td>
                <td className="px-4 py-3 text-right tabular-nums">15,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：<a href="https://www.takakuureru.com/gakki/denshi-piano/" target="_blank" rel="noopener noreferrer" className="underline">高く売れるドットコム 電子ピアノの買取実績</a>（2026年11月29日確認）。同社は電子ピアノの実績として掲載していましたが、商品名ではシンセサイザーとも表記されていました。事例であり、同じ機種の買取価格を保証するものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          楽器の買取屋さんの新潟県のページに掲載されている買取事例には、電子ピアノを含む鍵盤楽器はありませんでした（{ASOF}確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          機種別の相場の目安は<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline">電子ピアノの買取相場</Link>、年式ごとの各社の条件は<Link href="/articles/furui-denshi-piano-kaitori/" className="text-accent underline">古い電子ピアノの買取</Link>にまとめています。
        </p>

        <h2 id="sodaigomi" className="text-xl font-bold mt-12 mb-4">売れなかった場合：新潟市の粗大ごみ</h2>
        <p className="text-sm leading-relaxed mb-4">
          新潟市の<a href="https://www.city.niigata.lg.jp/kurashi/gomi/gomishigen/start.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ごみ分別百科事典</a>の分別早見表（40ページ）では、<strong>「電子ピアノ・オルガン」は粗大ごみ</strong>です。ピアノは「販売店にご相談ください」の品目に挙げられ、市では収集しません（{ASOF}確認）。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li><strong>粗大ごみの戸別収集</strong>：随時・申込制（粗大ごみ受付センターへインターネット・チャットボット・電話）。<strong>大人2人で持ち上げられるもの</strong>が対象です。</li>
          <li><strong>料金</strong>：申し込み時に確定した金額の粗大ごみ処理券（100円・200円・300円・500円の4種類）を購入して貼ります。電子ピアノの金額は申し込み時に確認が必要です。</li>
          <li><strong>運び出し</strong>：自分で住宅の中から出せない場合は、収集運搬業者に相談するよう案内されています。</li>
          <li><strong>処理施設への持ち込み</strong>：10kgごとに60円でしたが、令和8年6月1日から100円に改定されています。</li>
        </ul>
        <p className="text-xs text-warm-gray mb-10">
          出典：新潟市「家庭ごみの分け方・出し方（裏面）」・「ごみ分別百科事典」・「ごみの自己搬入について」。{ASOF}確認。据え置き型の電子ピアノの重さは<Link href="/articles/denshi-piano-hakobu/" className="text-accent underline">電子ピアノの重さと運び方</Link>、県内の楽器買取店（店頭）は<Link href="/articles/niigata-gakki-kaitori/" className="text-accent underline">新潟の楽器買取</Link>をご覧ください。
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
          currentSlug="denshi-piano-kaitori-niigata"
          relatedSlugs={["niigata-gakki-kaitori", "nagaoka-gakki-kaitori", "denshi-piano-kaitori", "furui-denshi-piano-kaitori", "denshi-piano-sodaigomi", "denshi-piano-hakobu", "shimamura-gakki-kaitori", "gakki-no-kaitoriyasan", "denshi-piano-kaitori-gunma"]}
        />
      </article>
    </>
  );
}
