import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 20時の回）「ドラムセット 処分」。競合 22soundbox.kanngakki.jp の queue から（競合の文章・構成は見ていない）。
// /articles/drum-kaitori/（売る場合の相場・業者）と重ならないよう、捨てる場合の手数料（一式／単体）と、売る場合の業者ごとの受付方法を公式で比べる。
// ⚠️ すべて自治体・業者の公式（2026-12-06 取得）：
//   中央区 粗大ごみ 品目・手数料一覧 https://www.city.chuo.lg.jp/documents/5389/sodaihinmoku0701.pdf（ドラムセット一式 1,300円／楽器類：ドラム〈単体〉・キーボード・バイオリン等 200円）
//   京都市 告示第19号 https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf（楽器類〈練習用ドラムセット〉800円／楽器類〈ギター、キーボードなど〉400円／令和8年4月1日）
//   相模原市 https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html（楽器〈オルガンを除く〉ドラムセット 1,600円・キーボード、ギターなど 400円／最終更新日 令和7年12月22日）
//   島村楽器 https://www.shimamura.co.jp/used/（アコースティックドラムセットは一部店舗での店舗買取のみ・出張買取/宅配買取は利用不可）
//   イシバシ楽器 https://www.ishibashi.co.jp/kaitori/（ドラム買取：スネアドラム、シンバル、ドラムセット、ドラムタム、キックペダル、ドラム用ケース）
//   楽器の買取屋さん https://gakkikaitori.co.jp/（ドラムセットを買取品目に記載・出張費・査定料・搬出費用は無料）

const ASOF = "2026年12月6日";

const CITIES: { city: string; set: string; single: string; href: string }[] = [
  {
    city: "東京都中央区",
    set: "ドラムセット一式 1,300円",
    single: "楽器類「ドラム（単体）」200円",
    href: "https://www.city.chuo.lg.jp/documents/5389/sodaihinmoku0701.pdf",
  },
  {
    city: "京都府京都市",
    set: "楽器類（練習用ドラムセット）800円",
    single: "楽器類（ギター、キーボードなど）400円",
    href: "https://www2.city.kyoto.lg.jp/somu/bunsyo/kouhou/r0804/0401/0401_20.pdf",
  },
  {
    city: "神奈川県相模原市",
    set: "楽器（オルガンを除く）ドラムセット 1,600円",
    single: "楽器（キーボード、ギターなど）400円",
    href: "https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/recycle/1026493/katei/1008324.html",
  },
];

const SHOPS: { name: string; rule: string; href: string }[] = [
  {
    name: "島村楽器",
    rule: "アコースティックドラムセットは一部店舗での店舗買取のみ。出張買取・宅配買取は利用できない",
    href: "https://www.shimamura.co.jp/used/",
  },
  {
    name: "イシバシ楽器",
    rule: "ドラム買取の対象にスネアドラム・シンバル・ドラムセット・タム・キックペダル・ドラム用ケースを記載",
    href: "https://www.ishibashi.co.jp/kaitori/",
  },
  {
    name: "楽器の買取屋さん",
    rule: "買取品目にドラムセットを記載。出張費・査定料・搬出費用は無料と案内",
    href: "https://gakkikaitori.co.jp/",
  },
];

const FAQ = [
  {
    q: "ドラムセットの粗大ごみ手数料はいくらですか？",
    a: `当サイトが確認した3自治体では、ドラムセット一式で800〜1,600円です（京都市 800円〈練習用ドラムセット〉・中央区 1,300円・相模原市 1,600円／${ASOF}確認）。ギター1本（400円前後）の2〜4倍にあたります。手数料はお住まいの自治体の品目一覧で確認してください。`,
  },
  {
    q: "スネアやシンバルだけを捨てる場合は？",
    a: "中央区は「ドラムセット一式」（1,300円）とは別に、楽器類として「ドラム（単体）」を200円にしています。セットの一部だけを出す場合の区分は自治体ごとに異なるため、申し込みの際に点数と品目を伝えて確認してください。",
  },
  {
    q: "ドラムセットは出張買取で売れますか？",
    a: "業者によって異なります。島村楽器はアコースティックドラムセットを一部店舗での店舗買取だけで受け付けており、出張買取・宅配買取は利用できません。楽器の買取屋さんは買取品目にドラムセットを挙げ、出張費・搬出費用を無料としています。大きなセットを持ち込めない場合は、出張に対応する業者を選びます。",
  },
  {
    q: "電子ドラムも同じ手数料ですか？",
    a: "確認した3自治体の一覧は、いずれもアコースティックのドラムセットを想定した品目です。電子ドラムは電気製品として別の品目になる可能性があるため、受付で確認してください。売る場合の相場はRoland電子ドラムの記事にまとめています。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ドラムセットの処分", href: "/articles/drum-set-shobun/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/drum-set-shobun/" },
  title: "ドラムセットの処分方法｜粗大ごみ手数料800〜1,600円を3自治体で比較・売る場合の業者の受付方法【2026年12月】",
  description:
    "ドラムセットを粗大ごみに出す場合の手数料を、中央区・京都市・相模原市の公式一覧で比較（一式800〜1,600円）。単体で出す場合の区分と、島村楽器・イシバシ楽器・楽器の買取屋さんの受付方法の違いも整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ドラムセットの処分方法｜粗大ごみ手数料を3自治体で比較【2026年12月】",
    description: "自治体公式の品目一覧で確認したドラムセットの粗大ごみ手数料と、売る場合の受付方法。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ドラムセットの処分方法｜粗大ごみ手数料800〜1,600円を3自治体で比較",
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/drum-set-shobun/",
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
          { "@type": "ListItem", position: 3, name: "ドラムセットの処分", item: "https://gakkikaitori-biyori.com/articles/drum-set-shobun/" },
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
          ドラムセットの処分方法｜粗大ごみ手数料800〜1,600円を3自治体で比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各自治体の品目一覧・告示と、買取業者の公式サイトを確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ドラムセットは粗大ごみとして出せます。品目一覧に「ドラムセット」を載せている3自治体の手数料は、一式で<strong>800〜1,600円</strong>でした。
            ギター1本の手数料（400円前後）と比べると2〜4倍です。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            売る場合は、業者ごとに受付方法が違う点に注意が必要です。島村楽器はアコースティックドラムセットを<strong>一部店舗の店頭でのみ</strong>受け付けており、出張・宅配では売れません。
          </p>
        </div>

        <h2 id="fee" className="text-xl font-bold mt-12 mb-4">3自治体の粗大ごみ手数料（ドラムセット）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium">ドラムセットの品目と手数料</th>
                <th className="text-left px-3 py-3 font-medium">参考：同じ区分のほかの楽器</th>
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
                  <td className="px-3 py-3 align-top leading-relaxed">{c.set}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.single}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：中央区「粗大ごみ 品目・手数料一覧」、京都市告示第19号（令和8年4月1日）、相模原市「粗大ごみの戸別収集の手数料一覧」（いずれも{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          3自治体とも、ドラムセットを「一式」で1品目として扱っています。手数料の幅は2倍あり、相模原市の1,600円は同市の電子オルガン以外のオルガンと同じ額です。
          京都市の品目名は「練習用ドラムセット」で、ライブ用の大型セットが同じ額になるかは告示からは読み取れません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          中央区はセットとは別に、楽器類の「ドラム（単体）」を200円としています。スネアやタムを1点ずつ出す場合と一式で出す場合で区分が変わるため、点数が多いときは受付で総額を確認してください。
          ハードウェア（スタンド・ペダル）やシンバルの扱いは、確認した一覧には記載がありません。
        </p>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">売る場合：業者ごとの受付方法</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              {SHOPS.map((s) => (
                <tr key={s.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {s.name}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{s.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">出典：各社の買取案内ページ（{ASOF}確認）。</p>
        <p className="text-sm leading-relaxed mb-4">
          ドラムセットは、売るときも運び出しが課題になります。島村楽器では店頭に持ち込める場合に限られるため、車で運べない場合は、出張買取を受け付ける業者が選択肢になります。
          イシバシ楽器はスネア・シンバル・ペダルなどを個別の買取対象として挙げており、セットを分けて売る方法もとれます。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li>シェルの内側のバッジや製造番号、シンバルの刻印を撮影して控える</li>
          <li>セット全体とパーツごとの写真を用意し、点数（タム・フロア・スネア・シンバル・スタンド）を書き出す</li>
          <li>査定額が0円だった場合の引き取り条件（無料か、費用がかかるか）を申し込み前に確認する</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          メーカー別の相場は<Link href="/articles/drum-kaitori/" className="text-accent underline">ドラム買取</Link>、
          スネア単体は<Link href="/articles/snare-drum-kaitori/" className="text-accent underline">スネアドラムの買取価格</Link>、
          電子ドラムは<Link href="/articles/roland-td-kaitori/" className="text-accent underline">Roland電子ドラムの買取</Link>で紹介しています。楽器全般の処分は
          <Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>をご覧ください。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/drum-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ドラム買取の相場と業者を見る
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
          currentSlug="drum-set-shobun"
          relatedSlugs={["drum-kaitori", "snare-drum-kaitori", "roland-td-kaitori", "pearl-kaitori", "gakki-shobun-houhou", "guitar-sutekata"]}
        />
      </article>
    </>
  );
}
