import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-10 深夜02時の回）「三味線 皮 破れ 買取」。競合 yokosho.sakura.ne.jp の queue から（競合の文章・構成は見ていない）。
// /articles/shamisen-kaitori/（種類別の相場・業者）と重ならないよう、「皮が破れた状態」の扱いだけを各社の公式の記載で比べる。
// ⚠️ すべて各社の公式サイト（2026-12-10 取得・HTMLコメント/script は除外）：
//   おたからや https://www.otakaraya.jp/gakki/syamisen/（FAQ「本皮がパンと割れて破れている三味線」でも査定・棹の材質/トチの木目・綾杉彫り・金細・出張査定）
//   ネットオフ https://www.netoff.co.jp/sell/japanese_style/shamisen.jsp（買取基準：保存状態次第で買取／買取が難しいもの＝破損・ひび割れ・棹の反り・修理跡 等）
//   ウリエル https://www.uriel-cuore.co.jp/instrument/（和楽器は棹の素材・胴の状態・皮のコンディションが主な評価ポイント）
//   楽器の買取屋さん https://gakkikaitori.co.jp/purchase/category/?big-cat=wagakki（自社リペアチーム・三味線の公開事例4件）
//   ティファナ https://www.tifana.net/music/ ・ /shipping/（和楽器の買取・状態が悪い品も相談可・宅配買取は一時停止中）
//   島村楽器 https://www.shimamura.co.jp/used/（買取取り扱いのない楽器に「和楽器（琴、三味線、大正琴など）」）
// 張り替え費用は公式の料金表を確認できなかったため掲載しない。口コミ・順位は載せない。

const ASOF = "2026年12月10日";

const SHOPS: { name: string; rule: string; href: string }[] = [
  {
    name: "おたからや",
    rule: "FAQで「本皮がパンと割れて破れている三味線」も査定すると回答。湿気や経年変化で犬皮・猫皮が中央から破れていても問題ないとし、棹の材質（紅木など）やトチの木目が評価できれば価値があると案内",
    href: "https://www.otakaraya.jp/gakki/syamisen/",
  },
  {
    name: "ウリエル",
    rule: "和楽器は棹の素材（黒檀・紫檀など）・胴の状態・皮のコンディションが主な評価ポイントと記載。皮の破れを買取不可とする記載はない",
    href: "https://www.uriel-cuore.co.jp/instrument/",
  },
  {
    name: "楽器の買取屋さん",
    rule: "自社のリペアチームを持ち、多少状態に難のある楽器でも適正価格で査定できると案内。和楽器の取扱いカテゴリに三味線を掲載",
    href: "https://gakkikaitori.co.jp/purchase/category/?big-cat=wagakki",
  },
  {
    name: "ティファナ",
    rule: "三味線を含む和楽器を買取と案内。保管状態が良くない楽器や古い楽器も相談可、査定料・出張料・キャンセル料は無料。宅配買取は一時停止中",
    href: "https://www.tifana.net/music/",
  },
  {
    name: "ネットオフ（宅配）",
    rule: "三味線の買取基準で「保存状態次第では買取」とし、糸切れ・付属品などを例示。一方「買取が難しいもの」に破損・ひび割れ・棹の反り・修理跡・棹のねじれなどを挙げる（相談は可）",
    href: "https://www.netoff.co.jp/sell/japanese_style/shamisen.jsp",
  },
  {
    name: "島村楽器",
    rule: "和楽器（琴、三味線、大正琴など）を「買取取り扱いのない楽器」に記載。皮の状態にかかわらず売れない",
    href: "https://www.shimamura.co.jp/used/",
  },
];

const FAQ = [
  {
    q: "皮が破れた三味線は買い取ってもらえますか？",
    a: `業者によって扱いが異なります。${ASOF}に確認したところ、おたからやは皮が中央から破れた三味線も査定するとFAQで回答しています。ウリエル・楽器の買取屋さん・ティファナは三味線を含む和楽器を買取対象としており、皮の破れを買取不可とする記載はありません。島村楽器は和楽器を買取対象外としています。`,
  },
  {
    q: "皮を張り替えてから売ったほうが高くなりますか？",
    a: "確認した各社の公式サイトに、張り替えてから売るよう勧める記載はありません。おたからやは棹の材質や木目が評価できれば価値があるとし、皮の破れを理由に処分しないよう案内しています。張り替え費用をかける前に、破れたままの状態で査定額を確認することをおすすめします。",
  },
  {
    q: "査定で重視されるのはどこですか？",
    a: "おたからやは「棹に使用されている木材の種類」「胴の内側の綾杉彫りの有無」「金細などの高級な仕様」を最も重視すると記載しています。ウリエルも棹の素材・胴の状態・皮のコンディションを主な評価ポイントとしています。皮だけでなく棹と胴の情報を伝えることが大切です。",
  },
  {
    q: "宅配で送っても大丈夫ですか？",
    a: "ネットオフは宅配専門ですが、破損・ひび割れのある商品を「買取が難しいもの」に挙げています。ティファナの宅配買取は一時停止中です。皮が破れている場合は運搬中にさらに傷むおそれもあるため、出張査定や店頭査定を選ぶ方法があります。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "皮が破れた三味線の買取", href: "/articles/shamisen-kawa-yabure-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/shamisen-kawa-yabure-kaitori/" },
  title: "三味線の皮が破れていても売れる？買取6社の公式の扱いを比較・張り替え前に確認すること【2026年12月】",
  description:
    "皮が破れた三味線の扱いを、おたからや・ウリエル・楽器の買取屋さん・ティファナ・ネットオフ・島村楽器の公式サイトで比較。査定で重視される棹・胴の見どころと、張り替える前に確認したいこと。",
  openGraph: {
    images: ["/og-image.png"],
    title: "三味線の皮が破れていても売れる？買取6社の公式の扱いを比較【2026年12月】",
    description: "皮が破れた三味線を買取業者がどう扱うかを、各社の公式サイトの記載で比較。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "三味線の皮が破れていても売れる？買取6社の公式の扱いを比較",
        datePublished: "2026-12-10",
        dateModified: "2026-12-10",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/shamisen-kawa-yabure-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "皮が破れた三味線の買取", item: "https://gakkikaitori-biyori.com/articles/shamisen-kawa-yabure-kaitori/" },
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
          三味線の皮が破れていても売れる？買取6社の公式の扱いを比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイト（買取案内・FAQ・買取基準）を確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            皮が破れた三味線でも、買取を受け付ける業者はあります。おたからやはFAQで、皮が中央から破れた三味線も<strong>「問題ございません」</strong>と回答しています。
            ウリエル・楽器の買取屋さん・ティファナも三味線を含む和楽器を買取対象としており、皮の破れを買取不可とする記載はありませんでした。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            一方で、<strong>島村楽器は和楽器を買取対象外</strong>としています。宅配専門のネットオフは、破損・ひび割れを「買取が難しいもの」に挙げています。
            確認した範囲では、張り替えてから売るよう勧める業者はありません。
          </p>
        </div>

        <h2 id="shops" className="text-xl font-bold mt-12 mb-4">皮が破れた三味線の扱い：6社の公式の記載</h2>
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
        <p className="text-xs text-warm-gray mb-6">出典：各社の買取案内ページ・FAQ・買取基準（{ASOF}確認）。</p>
        <p className="text-sm leading-relaxed mb-4">
          6社のうち、皮の破れそのものに触れているのはおたからやだけです。ほかの業者は「状態」「皮のコンディション」として一般的に書いており、破れの程度でどこまで減額されるかは公開されていません。
          ネットオフは「保存状態次第では買取」としながら、破損やひび割れを買取が難しい例に挙げており、宅配で送る前に相談するほうが確実です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          楽器の買取屋さんは三味線の買取事例を4件公開しています（2017〜2019年・33,000〜124,000円）。いずれも皮の状態は記載されておらず、破れた三味線の価格の目安にはなりません。
        </p>

        <h2 id="point" className="text-xl font-bold mt-12 mb-4">皮より先に見られる箇所：棹と胴</h2>
        <p className="text-sm leading-relaxed mb-4">
          おたからやは三味線の査定で最も重視する点として、<strong>棹に使われている木材の種類</strong>、<strong>胴の内側の綾杉彫りの有無</strong>、<strong>金細などの高級な仕様</strong>の3つを挙げています。
          ウリエルも、棹の素材（黒檀・紫檀など）・胴の状態・皮のコンディションを主な評価ポイントとしています。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          皮が破れていても、棹と胴の情報は査定額に直接関わります。申し込みの際は、次の点を確かめて伝えると話が進みやすくなります。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>棹の木材（紅木・紫檀・花梨など）が分かる場合はその名前。購入時の書類があれば一緒に用意する</li>
          <li>胴の内側の彫り（綾杉彫り）の有無。皮の破れ目から見える場合は、写真に収めておく</li>
          <li>破れの位置と大きさ（表皮・裏皮のどちらか、中央か縁か）を写真で記録する</li>
          <li>撥・駒・ケースなど付属品の有無</li>
        </ul>

        <h2 id="harikae" className="text-xl font-bold mt-12 mb-4">張り替えてから売るかどうか</h2>
        <p className="text-sm leading-relaxed mb-4">
          確認した6社の公式サイトには、売る前に皮を張り替えるよう勧める記載はありませんでした。おたからやは、棹の材質やトチの木目が評価できる品物であれば十分に価値があるとして、
          「皮の破れを理由に処分せず」持ち込むよう案内しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          張り替えには費用がかかり、その分が査定額に上乗せされるかは業者の記載からは読み取れません。まず破れたままの状態で査定を受け、張り替えて使い続けるか売るかを比べる順番をおすすめします。
          持ち運びで皮がさらに傷むことが心配な場合、おたからやは無料の出張査定の利用を案内しています。
        </p>

        <p className="text-sm leading-relaxed mb-10">
          三味線の種類別の相場は<Link href="/articles/shamisen-kaitori/" className="text-accent underline">三味線買取相場ガイド</Link>、
          和楽器を扱う業者と扱わない楽器店の違いは<Link href="/articles/wagakki-kaitori/" className="text-accent underline">和楽器の買取はどこができる？</Link>、
          三線は<Link href="/articles/sanshin-kaitori/" className="text-accent underline">三線の買取</Link>で紹介しています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/wagakki-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            和楽器を買い取る業者を見る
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
          currentSlug="shamisen-kawa-yabure-kaitori"
          relatedSlugs={["shamisen-kaitori", "wagakki-kaitori", "sanshin-kaitori", "koto-kaitori", "gakki-shobun-houhou"]}
        />
      </article>
    </>
  );
}
