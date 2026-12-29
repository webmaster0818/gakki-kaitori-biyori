import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 深夜02時の回）「ギター 捨て方」。競合 22soundbox.kanngakki.jp の queue から（競合の文章・構成は見ていない）。
// /articles/gakki-shobun-houhou/（楽器全般の処分方法）と重ならないよう、ギター1本を粗大ごみに出す場合の手数料を自治体公式で比べる。
// ⚠️ 手数料はすべて自治体公式（2026-12-06 取得）：
//   新宿区 https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html（ギター 400円・ケース含む／最終更新日 2025年3月4日）
//   船橋市 https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html（ギター 370円／更新日 令和7年10月6日）
//   京都市 告示第19号（令和8年4月1日） https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf（楽器類〈ギター、キーボードなど〉400円）
//   相模原市 https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html（キーボード、ギターなど 400円）
//   広島市 https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html（ギター 250円／更新日 2025年2月19日）

const ASOF = "2026年12月6日";
// ギターケースの扱い（2026-12-29 確認）：中央区 品目・手数料一覧 PDF／府中市 50音順一覧（令和5年3月改定）／大田区 粗大ごみ受付の品目検索／板橋区 品目一覧 令和8年4月／静岡市 ごみの分け方早見表
const CASE_ASOF = "2026年12月29日";

const CITIES: { city: string; item: string; fee: string; note: string; href: string }[] = [
  {
    city: "東京都新宿区",
    item: "ギター",
    fee: "400円",
    note: "ケースを含む。楽器類（10kg以下）も400円",
    href: "https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html",
  },
  {
    city: "千葉県船橋市",
    item: "ギター",
    fee: "370円",
    note: "「趣味・スポーツ・レジャー」の区分",
    href: "https://www.city.funabashi.lg.jp/kurashi/gomi/002/p001551.html",
  },
  {
    city: "京都府京都市",
    item: "楽器類（ギター、キーボードなど）",
    fee: "400円",
    note: "令和8年4月1日からの告示。練習用ドラムセットは800円",
    href: "https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf",
  },
  {
    city: "神奈川県相模原市",
    item: "楽器（キーボード、ギターなど）",
    fee: "400円",
    note: "ドラムセットは1,600円",
    href: "https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html",
  },
  {
    city: "広島県広島市",
    item: "ギター",
    fee: "250円",
    note: "大型ごみ（納付券〈シール〉で支払い）",
    href: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026095/1026097/1003174.html",
  },
];

const FAQ = [
  {
    q: "ギターは何ごみですか？",
    a: `当サイトが確認した5市区（新宿区・船橋市・京都市・相模原市・広島市）は、いずれもギターを粗大ごみ（広島市は大型ごみ）の品目に挙げています。手数料は1本250〜400円です（${ASOF}確認）。分別の区分と手数料は自治体ごとに決まっているため、お住まいの自治体の品目一覧で確認してください。`,
  },
  {
    q: "ギターケースも一緒に出せますか？",
    a: `はい、1点で出せる自治体があります。新宿区はギター400円に「ケース含む」、府中市もギター500円に「ケース含む」と記載し、中央区（200円）と板橋区（400円）はギターケースの品目を「ギター入り」でも同じ手数料としています。ケースだけを出す場合は中央区・府中市が200円、大田区が300円、板橋区が400円です（${CASE_ASOF}確認）。`,
  },
  {
    q: "壊れたギターでも売れますか？",
    a: "値段が付くかどうかはブランドと状態によるため、業者に写真を送って確認するのが確実です。査定は無料の業者が多く、粗大ごみの手数料（250〜400円）を払う前に確かめておくと、手放す方法を比べられます。",
  },
  {
    q: "ギターアンプやエフェクターも同じ出し方ですか？",
    a: "アンプなど電源を使う機器は、ギターとは別の品目や小型家電の回収になる自治体があります。当ページではギター本体だけを扱っています。アンプの売り方は「ギターアンプの買取」をご覧ください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ギターの捨て方", href: "/articles/guitar-sutekata/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/guitar-sutekata/" },
  title: "ギターの捨て方は？粗大ごみの手数料250〜400円を5自治体で比較・売る場合との違い【2026年12月】",
  description:
    "ギターを粗大ごみに出す場合の手数料を、新宿区・船橋市・京都市・相模原市・広島市の公式の品目一覧で比較（1本250〜400円）。ケースの扱い、捨てる前に買取の査定を受ける方法も整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ギターの捨て方は？粗大ごみの手数料を5自治体で比較【2026年12月】",
    description: "自治体公式の品目一覧で確認したギターの粗大ごみ手数料と、売る場合との違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ギターの捨て方は？粗大ごみの手数料250〜400円を5自治体で比較・売る場合との違い",
        datePublished: "2026-12-06",
        dateModified: "2026-12-29",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/guitar-sutekata/",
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
          { "@type": "ListItem", position: 3, name: "ギターの捨て方", item: "https://gakkikaitori-biyori.com/articles/guitar-sutekata/" },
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
          ギターの捨て方は？粗大ごみの手数料250〜400円を5自治体で比較・売る場合との違い
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各自治体の公式サイトの品目一覧を確認して記載しています（ギターケースの扱いは{CASE_ASOF}に確認）。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ギターは多くの自治体で<strong>粗大ごみ</strong>として出します。当サイトが確認した5自治体の手数料は<strong>1本250〜400円</strong>で、
            どこも事前の申し込みと手数料の支払い（処理券・納付券など）が必要です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            一方、メーカー名の入ったギターは、古くても中古で売れることがあります。粗大ごみの手数料を払う前に、無料の買取査定で値段が付くかを確かめておくと、手放す方法を選びやすくなります。
          </p>
          <p className="text-sm leading-relaxed mt-3 mb-0">
            <strong>ギターケースだけ</strong>を捨てる場合は、中央区・府中市が200円、大田区が300円、板橋区が400円です。静岡市はソフトケースを可燃ごみ、ハードケースを不燃・粗大ごみに分けています（<a href="#case" className="text-accent underline">ケースの扱いの一覧</a>）。
          </p>
        </div>

        <h2 id="fee" className="text-xl font-bold mt-12 mb-4">5自治体の粗大ごみ手数料（ギター1本）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium">品目の表記</th>
                <th className="text-right px-3 py-3 font-medium">手数料</th>
                <th className="text-left px-3 py-3 font-medium">備考</th>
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
                  <td className="px-3 py-3 align-top">{c.item}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{c.fee}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：各自治体の粗大ごみ（大型ごみ）手数料の品目一覧・京都市告示第19号（{ASOF}取得）。表は当サイトが同じ項目にそろえたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          品目の表記は自治体で違います。新宿区・船橋市・広島市は「ギター」を単独の品目にしており、京都市と相模原市はキーボードなどと同じ「楽器類」の区分です。
          手数料は広島市の250円が最も安く、新宿区・京都市・相模原市は400円でした。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          新宿区は「ケース含む」と注記しているため、ハードケースやギグバッグに入れたまま1点として出せます。
          ドラムセットは京都市で800円、相模原市で1,600円と、ギターの2〜4倍の手数料です。楽器全般の処分の方法は
          <Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>にまとめています。
        </p>

        <h2 id="case" className="text-xl font-bold mt-12 mb-4">ギターケースだけを処分する場合</h2>
        <p className="text-sm leading-relaxed mb-4">
          ギターケースを品目に挙げている自治体では、<strong>ケースだけなら200〜400円の粗大ごみ</strong>です。ギターを入れたまま出したときに、ケースの分が加算されるかどうかも書かれています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">ケースだけの扱い</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">ギターを入れて出す場合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.chuo.lg.jp/documents/5389/sodaihinmoku0701.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">東京都中央区</a></td>
                <td className="px-3 py-3 align-top leading-relaxed">ギターケース 200円</td>
                <td className="px-3 py-3 align-top leading-relaxed">「ギター入り可」＝200円のまま</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.fuchu.tokyo.jp/kurashi/gomirisaikuru/dashikata/sodaigomi/sodaigomidasikata.files/gojuon.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">東京都府中市</a></td>
                <td className="px-3 py-3 align-top leading-relaxed">ギターのケースのみ 200円</td>
                <td className="px-3 py-3 align-top leading-relaxed">ギター（ケース含む）500円</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.ota-sodai.com/items?page=2" target="_blank" rel="noopener noreferrer" className="text-accent underline">東京都大田区</a></td>
                <td className="px-3 py-3 align-top leading-relaxed">楽器ケース 300円</td>
                <td className="px-3 py-3 align-top leading-relaxed">どちらか1点分の300円（ギターをケースに入れて出せばケースの料金は不要）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/001/869/sodai260401.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">東京都板橋区</a></td>
                <td className="px-3 py-3 align-top leading-relaxed">ギターケース 400円</td>
                <td className="px-3 py-3 align-top leading-relaxed">「ギター入りを含む」＝400円のまま</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">静岡県静岡市</td>
                <td className="px-3 py-3 align-top leading-relaxed"><a href="https://www.city.shizuoka.lg.jp/gomi/hinmoku/00934.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ソフトケース</a>は可燃ごみ、<a href="https://www.city.shizuoka.lg.jp/gomi/hinmoku/00935.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ハードケース</a>は不燃・粗大ごみ</td>
                <td className="px-3 py-3 align-top leading-relaxed">記載を確認していません</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：各自治体の粗大ごみの品目一覧・分別の早見表（{CASE_ASOF}確認）。府中市の一覧は令和5年3月改定、板橋区の一覧は令和8年4月の版です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          4つの区市とも、ギターとケースを別々に申し込むより、<strong>ギターをケースに入れて1点で出すほうが手数料は少なく</strong>なります。
          静岡市のようにソフトケースとハードケースで区分が分かれる自治体もあるため、布製のギグバッグは可燃ごみに出せるかを先に確かめてください。
          ギターを売る予定があるなら、ケースは付属品として査定に出せるので、先に捨てずに残しておくと選択肢が減りません。
        </p>

        <h2 id="steps" className="text-xl font-bold mt-12 mb-4">粗大ごみに出す手順</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>お住まいの自治体の粗大ごみ受付（電話またはインターネット）に申し込む。品目は「ギター」または「楽器類」</li>
          <li>伝えられた手数料の分だけ、処理券（シール・納付券）をコンビニなどの取扱店で購入する</li>
          <li>処理券に受付番号や氏名を書いてギター（ケース）に貼る</li>
          <li>指定された収集日の朝に、指定の場所へ出す</li>
        </ol>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">捨てる前に、売れるかを確かめる</h2>
        <p className="text-sm leading-relaxed mb-4">
          粗大ごみにすると250〜400円の手数料がかかりますが、売れれば手数料はかからず、代金を受け取れます。
          ヘッドに Fender・Gibson・YAMAHA・Ibanez などのブランド名があるギターは、ネックの反りや傷があっても査定の対象になることがあります。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li>ヘッドのブランド名と、ヘッド裏やボディ内部のシリアル番号を控える</li>
          <li>全体・ヘッド・傷の写真を撮り、LINE査定や Web査定に送る</li>
          <li>付属品（ケース・取扱説明書・トレモロアーム）があればそろえる</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          値段が付かなかった場合でも、宅配や出張の費用が無料かどうかは業者で異なります。査定額が0円のときの引き取り条件を、申し込みの前に確認してください。
          ギターの買取の相場と業者は<Link href="/articles/guitar-kaitori/" className="text-accent underline">ギター買取</Link>、
          アコースティックギターは<Link href="/articles/acoustic-guitar-kaitori/" className="text-accent underline">アコースティックギターの買取</Link>で紹介しています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/guitar-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ギター買取の相場と業者を見る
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
          currentSlug="guitar-sutekata"
          relatedSlugs={["guitar-kaitori", "acoustic-guitar-kaitori", "gakki-shobun-houhou", "guitar-amp-kaitori", "classic-guitar-kaitori", "hikkoshi-gakki-shobun", "guitar-amp-shobun", "shield-cable-sutekata"]}
        />
      </article>
    </>
  );
}
