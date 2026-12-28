import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜04時の回）「ピアノ 買取 愛知」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：県内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   愛知県＝グランドギャラリー（本社 岡崎市）／ピアノ買取ピアノワン（愛知名古屋営業所 名古屋市熱田区）
//   ＋ピアノの買取屋さん（公式の店舗一覧に豊川店・名古屋守山店）＝3社。アコースティックピアノの出張買取・搬出・運送費に絞る。
//   楽器全般は /articles/nagoya-gakki-kaitori/・/articles/okazaki-gakki-kaitori/（書き直さない）。愛知の電子ピアノ専用ページはなし。
// ⚠️ 事実はすべて公式（2026-12-02 取得）：
//   https://www.grandg.com/f/company_profile ・ https://www.grandg.com/ggblog/ggpianokaitori/
//   https://piano1.jp/aichi/（営業所・対応エリア・FAQ・愛知エリアの買取実績）・https://piano1.jp/company_info/
//   https://piano-kaitoriyasan.com/lp/（店舗一覧・出張対応エリア）・https://piano.miki.co.jp/purchase/（対象地域に愛知県）
//   ピアノワンの「愛知エリアの買取実績」30件の集計は当サイトが行ったもの。グランド/アップライトの別は機種名
//   （C・G・GL 系＝グランド）で当サイトが分類（公式の表記は U3H〈2026/10/24 西尾市〉も「グランド」）。Google 口コミ・評価は転載しない。

const ASOF = "2026年12月2日";
// 県内の買取実績の集計だけ 2026-12-28 に取り直した（27件→30件。U3H 西尾市の公式表記は「アップライト」に直っていた）。業者の条件は ASOF の確認のまま。
const CASES_ASOF = "2026年12月28日";
const GG_PROFILE = "https://www.grandg.com/f/company_profile";
const GG_KAITORI = "https://www.grandg.com/ggblog/ggpianokaitori/";
const P1_AICHI = "https://piano1.jp/aichi/";
const P1_CO = "https://piano1.jp/company_info/";
const YASAN = "https://piano-kaitoriyasan.com/lp/";
const MIKI = "https://piano.miki.co.jp/purchase/";

const DEALERS: { name: string; base: string; area: string; cost: string; pay: string; url: string }[] = [
  {
    name: "グランドギャラリー",
    base: "本社・本社ショールーム（岡崎市大平町）。古物商は愛知県公安委員会 第543850204300号",
    area: "全国47都道府県（離島は相談）",
    cost: "2名または2tユニック車で作業できれば追加費用なし。引き取り日決定後のキャンセルは1万円",
    pay: "電子ピアノ・エレクトーン・オルガンは対象外",
    url: GG_KAITORI,
  },
  {
    name: "ピアノ買取ピアノワン",
    base: "愛知名古屋営業所（名古屋市熱田区神宮）。本社は大阪府枚方市。営業所への持ち込みは不可",
    area: "県内の全市町村（一部の山間部はエリア外の可能性あり。佐久島・日間賀島・篠島は要問い合わせ）",
    cost: "運送費は同社負担（提示した買取価格が手取り額）",
    pay: "引き取り当日に運送会社が現金で支払い（50万円以上は振込の場合あり）",
    url: P1_AICHI,
  },
  {
    name: "ピアノの買取屋さん",
    base: "公式サイトの店舗一覧に豊川店（豊川市）・名古屋守山店（名古屋市守山区）。運営会社は横浜市",
    area: "出張対応エリア33都府県に愛知",
    cost: "出張査定・搬出は基本無料。クレーン専用車・分解などの特殊搬出は有料",
    pay: "搬出日にその場で現金",
    url: YASAN,
  },
];

const SUMMARY: { label: string; n: string; med: string; range: string }[] = [
  { label: "アップライト全体", n: "23件", med: "35,000円", range: "1,000〜570,000円" },
  { label: "うちヤマハ", n: "16件", med: "120,000円", range: "2,000〜570,000円" },
  { label: "うちカワイ", n: "7件", med: "2,000円", range: "1,000〜20,000円" },
  { label: "グランド（ヤマハ5件・カワイ2件）", n: "7件", med: "650,000円", range: "300,000〜1,100,000円" },
];

const FAQ = [
  {
    q: "愛知県に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、岡崎市に本社があるグランドギャラリーと、名古屋市熱田区に愛知名古屋営業所があるピアノ買取ピアノワンです。ピアノの買取屋さんも公式サイトの店舗一覧に豊川店・名古屋守山店を載せています（${ASOF}確認）。`,
  },
  {
    q: "グランドピアノはいくらくらいで売れていますか？",
    a: "ピアノワンが公開する愛知エリアの実績では、グランドピアノ7件が300,000〜1,100,000円で買い取られています。1980年代後半のヤマハ G1B・G3A は300,000〜380,000円、2018年製のヤマハ C1X は1,100,000円でした。いずれも公開された事例で、状態や設置場所によって金額は変わります。",
  },
  {
    q: "名古屋市でピアノを粗大ごみに出せますか？",
    a: "名古屋市の粗大ごみ手数料のページでは、ピアノは粗大ごみとして出せないものに挙げられています（電子ピアノは脚付きのもの2,000円）。ほかの自治体との比較はピアノの処分方法の記事にまとめています。",
  },
  {
    q: "離れて住む親の家のピアノを売れますか？",
    a: "ピアノワンは愛知エリアのよくある質問で、離れて暮らす家族からの相談も受け付けるとしています。売却を進める際は、ピアノを所有する家族の同意を得たうえで申し込むよう案内しています。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "愛知のピアノ買取", href: "/articles/piano-kaitori-aichi/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-aichi/" },
  title: "愛知でピアノを売るには？県内に拠点がある買取3社と、県内の買取実績30件の集計【2026年12月】",
  description:
    "愛知県でアップライト・グランドピアノを売る場合に、県内に拠点があるグランドギャラリー（岡崎）・ピアノワン（名古屋）・ピアノの買取屋さんの対象地域・搬出費用・支払い方法を公式情報で比較。ピアノワンが公開する県内の買取実績30件をメーカー別・グランド/アップライト別に集計しました。",
  openGraph: {
    images: ["/og-image.png"],
    title: "愛知でピアノを売るには？県内に拠点がある買取3社と買取実績30件の集計【2026年12月】",
    description: "対象地域・搬出費用・支払い方法と、メーカー別・グランド/アップライト別の買取価格。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "愛知でピアノを売るには？県内に拠点がある買取3社と、県内の買取実績30件の集計",
        datePublished: "2026-12-02",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-aichi/",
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
          { "@type": "ListItem", position: 3, name: "愛知のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-aichi/" },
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
          愛知でピアノを売るには？県内に拠点がある買取3社と、県内の買取実績30件の集計
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトを確認して記載しています。対象はアップライトピアノ・グランドピアノです（ギターなど楽器全般は
          <Link href="/articles/nagoya-gakki-kaitori/" className="underline hover:text-accent">名古屋の楽器買取</Link>・
          <Link href="/articles/okazaki-gakki-kaitori/" className="underline hover:text-accent">岡崎の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            愛知県には、県内に本社があるピアノ買取業者として<strong>グランドギャラリー（岡崎市）</strong>があり、<strong>ピアノ買取ピアノワン（愛知名古屋営業所・熱田区）</strong>も県内に営業所を置いています。
            ピアノの買取屋さんも公式サイトの店舗一覧に豊川店・名古屋守山店を載せています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノワンが公開する県内の買取実績30件のうち7件はグランドピアノで、300,000〜1,100,000円でした。
            アップライト23件の中央値は35,000円で、ヤマハ（中央値120,000円）とカワイ（同2,000円）の差が大きく表れています。
          </p>
        </div>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">県内に拠点があるピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">県内の拠点</th>
                <th className="text-left px-3 py-3 font-medium">対象地域</th>
                <th className="text-left px-3 py-3 font-medium">費用</th>
                <th className="text-left px-3 py-3 font-medium">支払い・対象外</th>
              </tr>
            </thead>
            <tbody>
              {DEALERS.map((d) => (
                <tr key={d.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {d.name}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.base}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.area}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.cost}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{d.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={GG_PROFILE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">グランドギャラリー 会社概要</a>・
          <a href={GG_KAITORI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 ピアノ買取</a>・
          <a href={P1_AICHI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 愛知・名古屋のピアノ買取</a>・
          <a href={P1_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 会社概要</a>・
          <a href={YASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          県内の古物商許可を持つのは、岡崎市に本社を置くグランドギャラリーです。ピアノワンは大阪府公安委員会（第62227R046045号）、ピアノの買取屋さんの運営会社は神奈川県公安委員会（第451310006356号）の許可です。
          このほか、大阪の三木楽器ピアノ買取センターも<a href={MIKI} target="_blank" rel="noopener noreferrer" className="text-accent underline">買取対象地域</a>に愛知県を挙げています。
          グランドギャラリーの見積り条件やキャンセル料は<Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリーの買取</Link>の記事で整理しています。
        </p>

        <h2 id="cases" className="text-xl font-bold mt-12 mb-4">県内の買取実績30件の集計（ピアノワン公開分）</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノワンの愛知・名古屋のピアノ買取ページには、2025年8月〜2026年11月の県内の買取実績が30件掲載されています。
          当サイトでグランドとアップライトに分けて集計しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-4 py-3 font-medium">区分</th>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">件数</th>
                <th className="text-left px-4 py-3 font-medium whitespace-nowrap">中央値</th>
                <th className="text-left px-4 py-3 font-medium">範囲</th>
              </tr>
            </thead>
            <tbody>
              {SUMMARY.map((s) => (
                <tr key={s.label} className="border-t border-warm-200">
                  <td className="px-4 py-3 align-top">{s.label}</td>
                  <td className="px-4 py-3 align-top whitespace-nowrap">{s.n}</td>
                  <td className="px-4 py-3 align-top whitespace-nowrap">{s.med}</td>
                  <td className="px-4 py-3 align-top">{s.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：<a href={P1_AICHI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 愛知エリアのピアノ買取実績</a>（{CASES_ASOF}取得）。公開された事例だけの集計で、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          グランド7件の内訳は、ヤマハ G1B（1988年製）300,000円・340,000円、G3A（1987年製）380,000円、C3L（2000年製）830,000円、C1X（2018年製）1,100,000円と、カワイ GL10（2021年製）650,000円の2件です。
          カワイ GL10 の2件は名古屋市で、通常搬出とクレーン搬出で同じ金額でした。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          アップライトでは、製造から日が浅いヤマハ YUS3（2023年製）570,000円・YU11（2014年製）360,000円、名古屋市の U300（1994年製）316,000円が上位で、1980年代のヤマハ U3M・U3A・UX10Bl も100,000〜140,000円でした。
          一方、カワイのアップライト7件（US55・AT22・HA20・BS40・CS14M・KL11WI）は1,000〜20,000円にとどまり、ヤマハでも U1H（1979年製）は2,000円でした。
          ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">申し込む前に確認しておくこと</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>機種名・製造番号・設置場所・搬出状況：ピアノワンは、これらと写真があると査定が正確になるとしています。グランドギャラリーはペダル数・色・消音や自動演奏の有無・外階段の段数も見積りに使います。</li>
          <li>引き取りの時間：ピアノワンは日付の指定はできるものの時間の指定は難しく、前日の夕方に時間帯を連絡するとしています。</li>
          <li>キャンセル：ピアノワンは当日に減額となった場合は無料でキャンセルできるとしています。グランドギャラリーは引き取り日が決まった後のキャンセルに1万円がかかります。</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          売れなかった場合の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>、
          訪問買取のルールは<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>をご覧ください。
        </p>
        <p className="mb-12">
          <Link
            href="/articles/gakki-kaitori-osusume/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            楽器買取おすすめ業者3社の比較を見る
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
          currentSlug="piano-kaitori-aichi"
          relatedSlugs={["piano-kaitori", "grand-gallery-kaitori", "nagoya-gakki-kaitori", "okazaki-gakki-kaitori", "grand-piano-kaitori", "piano-no-kaitoriyasan", "piano-shobun"]}
        />
      </article>
    </>
  );
}
