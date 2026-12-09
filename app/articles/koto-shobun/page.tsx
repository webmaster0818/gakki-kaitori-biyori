import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-10 深夜02時の回）「琴 処分」。競合 trade-mania.com の queue から（競合の文章・構成は見ていない）。
// /articles/koto-kaitori/（売る場合の相場）と重ならないよう、捨てる場合の手数料（品目名に「琴」がある自治体）と、売る場合に受け付ける業者・受け付けない楽器店を公式で比べる。
// drum-set-shobun・guitar-amp-shobun と同じ型。
// ⚠️ すべて自治体・業者の公式（2026-12-10 取得）：
//   志木市 粗大ごみ処理手数料 https://www.city.shiki.lg.jp/soshiki/16/1216.html（趣味用品：琴 520円・ギター 310円・エレキギター 520円／更新日 2026年12月7日）
//   小金井市 粗大ごみの品目と手数料 https://www.city.koganei.lg.jp/kurashi/446/gomidashikata/sodaigomi/sodai_gomi.html（楽器類：琴〈ケースを含む〉500円・ギター〈ケースを含む〉200円／更新日 2023年12月8日）
//   堺市 粗大ごみ処理手数料一覧表 https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/bunbetsu/shigen/sodaigomi/tesuryoichiran.html（琴 800円・ギターなど楽器類〈金属・プラ製〉400円／更新日 2012年12月19日）
//   豊島区 粗大ごみ品目一覧表 https://www.city.toshima.lg.jp/documents/33533/20260409091637.pdf（楽器類〈電子ピアノ、シンセサイザー及びギターを除く〉400円・重さ80kg以下／令和8年4月更新・品目名に琴の記載なし）
//   江東区 ごみの分け方早見表 か行 https://www.city.koto.lg.jp/388010/kurashi/gomi/kate/shigen/43452.html（琴〈楽器〉＝粗大ごみ／更新日 2024年11月19日）
//   島村楽器 https://www.shimamura.co.jp/used/（買取取り扱いのない楽器に「和楽器（琴、三味線、大正琴など）」）
//   イシバシ楽器 https://www.ishibashi.co.jp/kaitori/（買取の難しい楽器・機材の一例に「和琴/大正琴」）
//   ウリエル https://www.uriel-cuore.co.jp/instrument/（「琴」「三味線」「大正琴」など和楽器の取引も活発と記載）
//   ティファナ https://www.tifana.net/music/（三味線や琴、横笛、尺八、和太鼓などの和楽器を買取）

const ASOF = "2026年12月10日";

const CITIES: { city: string; koto: string; guitar: string; note: string; href: string }[] = [
  {
    city: "大阪府堺市",
    koto: "琴 800円",
    guitar: "ギターなど楽器類（金属・プラ製）400円",
    note: "一覧の更新日 2012年12月19日",
    href: "https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/bunbetsu/shigen/sodaigomi/tesuryoichiran.html",
  },
  {
    city: "埼玉県志木市",
    koto: "琴 520円",
    guitar: "ギター 310円／エレキギター 520円",
    note: "更新日 2026年12月7日",
    href: "https://www.city.shiki.lg.jp/soshiki/16/1216.html",
  },
  {
    city: "東京都小金井市",
    koto: "琴（ケースを含む）500円",
    guitar: "ギター（ケースを含む）200円",
    note: "更新日 2023年12月8日",
    href: "https://www.city.koganei.lg.jp/kurashi/446/gomidashikata/sodaigomi/sodai_gomi.html",
  },
];

const SHOPS: { name: string; rule: string; href: string }[] = [
  {
    name: "ウリエル",
    rule: "「琴」「三味線」「大正琴」など和楽器・民族楽器の取引も活発と記載",
    href: "https://www.uriel-cuore.co.jp/instrument/",
  },
  {
    name: "ティファナ",
    rule: "三味線や琴、横笛、尺八、和太鼓などの和楽器を買取と案内（宅配買取は一時停止中）",
    href: "https://www.tifana.net/music/",
  },
  {
    name: "イシバシ楽器",
    rule: "「買取の難しい楽器・機材の一例」に和琴・大正琴を記載",
    href: "https://www.ishibashi.co.jp/kaitori/",
  },
  {
    name: "島村楽器",
    rule: "「買取取り扱いのない楽器」に和楽器（琴、三味線、大正琴など）を記載",
    href: "https://www.shimamura.co.jp/used/",
  },
];

const FAQ = [
  {
    q: "琴の粗大ごみ手数料はいくらですか？",
    a: `品目名に「琴」を載せている3自治体では、500〜800円でした（小金井市 500円〈ケースを含む〉・志木市 520円・堺市 800円／${ASOF}確認）。同じ自治体のギターの手数料と比べると、約1.7〜2.5倍です。手数料はお住まいの自治体の品目一覧で確認してください。`,
  },
  {
    q: "品目一覧に琴が載っていない場合は？",
    a: "豊島区のように「楽器類」（重さ80kg以下・400円）としてまとめている自治体もあります。琴は長さがあるため、どの区分になるかは受付で「琴（長さ・ケースの有無）」と伝えて確認してください。",
  },
  {
    q: "琴は楽器店で買い取ってもらえますか？",
    a: "島村楽器は和楽器（琴、三味線、大正琴など）を買取対象外としており、イシバシ楽器も和琴・大正琴を買取の難しい楽器の例に挙げています。ウリエルやティファナは琴を含む和楽器の買取を案内しています。",
  },
  {
    q: "ケースや琴柱（ことじ）も一緒に出せますか？",
    a: "小金井市は琴の品目に「ケースを含む」と明記しています。ほかの自治体はケースの扱いを品目一覧に書いていないため、別の品目として数えられることがあります。売る場合は、琴柱や爪などの付属品もそろえて査定に出します。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "琴の処分", href: "/articles/koto-shobun/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/koto-shobun/" },
  title: "琴の処分方法｜粗大ごみ手数料500〜800円を3自治体で比較・買い取る業者と断る楽器店【2026年12月】",
  description:
    "琴を粗大ごみに出す場合の手数料を、堺市・志木市・小金井市の公式一覧で比較（500〜800円・ギターの約1.7〜2.5倍）。品目に琴がない自治体の扱いと、琴を買い取る業者・買取対象外の楽器店。",
  openGraph: {
    images: ["/og-image.png"],
    title: "琴の処分方法｜粗大ごみ手数料を3自治体で比較【2026年12月】",
    description: "自治体公式の品目一覧で確認した琴の粗大ごみ手数料と、売る場合に受け付ける業者。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "琴の処分方法｜粗大ごみ手数料500〜800円を3自治体で比較",
        datePublished: "2026-12-10",
        dateModified: "2026-12-10",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/koto-shobun/",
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
          { "@type": "ListItem", position: 3, name: "琴の処分", item: "https://gakkikaitori-biyori.com/articles/koto-shobun/" },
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
          琴の処分方法｜粗大ごみ手数料500〜800円を3自治体で比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各自治体の粗大ごみ品目一覧と、買取業者・楽器店の公式サイトを確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            琴は粗大ごみとして出せます。品目一覧に「琴」を載せている3自治体の手数料は<strong>500〜800円</strong>で、同じ自治体のギターより<strong>約1.7〜2.5倍</strong>高く設定されていました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            売る場合は、依頼先の選び方に注意が必要です。<strong>島村楽器は琴を含む和楽器を買取対象外</strong>とし、イシバシ楽器も和琴を買取の難しい楽器に挙げています。琴の買取を案内しているのは、ウリエルやティファナなど和楽器を扱う業者です。
          </p>
        </div>

        <h2 id="fee" className="text-xl font-bold mt-12 mb-4">3自治体の粗大ごみ手数料（琴）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium">琴の品目と手数料</th>
                <th className="text-left px-3 py-3 font-medium">参考：同じ一覧のギター</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">一覧の更新日</th>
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
                  <td className="px-3 py-3 align-top leading-relaxed">{c.koto}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.guitar}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：堺市「粗大ごみ処理手数料一覧表」、志木市「粗大ごみ処理手数料」、小金井市「粗大ごみの品目と手数料」（いずれも{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          3自治体とも、琴をギターとは別の品目として扱い、ギターより高い手数料にしています。小金井市はギター200円に対して琴500円（2.5倍）、堺市は400円に対して800円（2倍）、志木市は310円に対して520円（約1.7倍）でした。
          志木市はエレキギターも520円で、琴と同じ額です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          品目名に琴を載せていない自治体もあります。豊島区は「楽器類（電子ピアノ、シンセサイザー及びギターを除く）」を重さ80kg以下で400円としており、琴の名前はありません（令和8年4月更新の一覧）。
          江東区の「ごみの分け方早見表」は「琴（楽器）」を粗大ごみとしていますが、手数料は早見表に載っていません。申し込みの際は、琴であることと長さ・ケースの有無を伝えて確認してください。
        </p>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">売る場合：琴を受け付ける業者と受け付けない楽器店</h2>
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
          洋楽器中心の楽器店チェーンでは、琴は買取の対象外か、買取が難しい品目です。粗大ごみに出す前に売れるかを確かめる場合は、和楽器の買取を明記している業者に依頼します。
          琴は長さがあり持ち込みにくいため、出張査定の対応地域も申し込み前に確認してください。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li>甲（本体の表面）の割れや反り、糸の有無を写真で記録する</li>
          <li>琴柱（ことじ）・爪・ケース（琴袋）など付属品の点数を書き出す</li>
          <li>査定額が付かなかった場合に引き取ってもらえるか（無料か有料か）を申し込み前に確認する</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          売る場合の相場は<Link href="/articles/koto-kaitori/" className="text-accent underline">琴の買取相場</Link>、
          和楽器を扱う業者の比較は<Link href="/articles/wagakki-kaitori/" className="text-accent underline">和楽器の買取はどこができる？</Link>、
          大正琴は<Link href="/articles/taishogoto-kaitori/" className="text-accent underline">大正琴の買取</Link>で紹介しています。楽器全般の処分は
          <Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>をご覧ください。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/koto-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            琴の買取相場を見る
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
          currentSlug="koto-shobun"
          relatedSlugs={["koto-kaitori", "wagakki-kaitori", "taishogoto-kaitori", "gakki-shobun-houhou", "guitar-sutekata", "drum-set-shobun"]}
        />
      </article>
    </>
  );
}
