import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜04時の回）「ピアノ 買取 神奈川」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：県内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   神奈川県＝ピアノの買取屋さん（運営 UNISOUND 株式会社 横浜市中区・店舗一覧に横浜店・厚木店）／
//   ピアノ買取ピアノワン（神奈川横浜営業所 横浜市旭区）＝2社。アコースティックピアノの出張買取・搬出・運送費に絞る。
//   電子ピアノは /articles/denshi-piano-kaitori-kanagawa/、楽器全般は /articles/yokohama-gakki-kaitori/ 等（書き直さない）。
// ⚠️ 事実はすべて公式（2026-12-02 取得）：
//   https://piano1.jp/kanagawa/（営業所・対応エリア・FAQ・神奈川エリアの買取実績）・https://piano1.jp/company_info/
//   https://piano-kaitoriyasan.com/lp/（店舗一覧・特殊搬出例・出張対応エリア）・https://piano-kaitoriyasan.com/lp-contact/
//   https://piano.miki.co.jp/purchase/（買取対象地域＝神奈川県は横浜市・川崎市のみ）
//   ピアノワンの「神奈川エリアの買取実績」30件の集計（メーカー別・搬出方法別の中央値）は当サイトが行ったもの。
//   グランド/アップライトの別は機種名（C1X・C3X＝グランド）で当サイトが分類。Google 口コミ・評価は転載しない。

const ASOF = "2026年12月2日";
// 県内の買取実績の集計だけ 2026-12-28 に取り直した（26件→30件）。業者の条件は ASOF の確認のまま。
const CASES_ASOF = "2026年12月28日";
const P1_KANAGAWA = "https://piano1.jp/kanagawa/";
const P1_CO = "https://piano1.jp/company_info/";
const YASAN = "https://piano-kaitoriyasan.com/lp/";
const YASAN_CO = "https://piano-kaitoriyasan.com/lp-contact/";
const MIKI = "https://piano.miki.co.jp/purchase/";

const DEALERS: { name: string; base: string; area: string; cost: string; pay: string; url: string }[] = [
  {
    name: "ピアノの買取屋さん",
    base: "運営会社 UNISOUND 株式会社（横浜市中区新山下）。公式サイトの店舗一覧に横浜店（中区万代町）・厚木店",
    area: "出張対応エリア33都府県に神奈川",
    cost: "出張査定・搬出は基本無料。クレーン専用車・分解・6階以上の階段・70段以上の外階段などは有料",
    pay: "搬出日にその場で現金",
    url: YASAN,
  },
  {
    name: "ピアノ買取ピアノワン",
    base: "神奈川横浜営業所（横浜市旭区三反田町）。本社は大阪府枚方市。営業所への持ち込みは不可",
    area: "横浜市・川崎市・相模原市の全区と、県内の全市町村",
    cost: "運送費を差し引いた額を買取価格として提示（別途請求なし）",
    pay: "引き取り当日に現金（50万円以上は振込の場合あり）",
    url: P1_KANAGAWA,
  },
];

const SUMMARY: { label: string; n: string; med: string; range: string }[] = [
  { label: "アップライト全体", n: "28件", med: "57,500円", range: "1,000〜415,000円" },
  { label: "うちヤマハ", n: "20件", med: "90,000円", range: "1,000〜415,000円" },
  { label: "うちカワイ", n: "8件", med: "5,500円", range: "2,000〜60,000円" },
  { label: "戸建て1階・通常搬出", n: "15件", med: "10,000円", range: "1,000〜390,000円" },
  { label: "マンション等・エレベーター搬出", n: "7件", med: "180,000円", range: "3,000〜415,000円" },
  { label: "戸建て2階・クレーン搬出", n: "6件", med: "65,000円", range: "20,000〜250,000円" },
];

const FAQ = [
  {
    q: "神奈川県に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、運営会社が横浜市中区にあり、店舗一覧に横浜店・厚木店を載せているピアノの買取屋さんと、横浜市旭区に神奈川横浜営業所があるピアノ買取ピアノワンの2社です（${ASOF}確認）。`,
  },
  {
    q: "横浜・川崎以外でも三木楽器に頼めますか？",
    a: "三木楽器ピアノ買取センターの買取対象地域は、神奈川県については「横浜市・川崎市」と書かれています。相模原市・藤沢市・小田原市などは対象地域の一覧に含まれていないため、申込み前に問い合わせて確認してください。ピアノワンの対応エリアには県内の全市町村が載っています。",
  },
  {
    q: "2階からクレーンで出すピアノでも値段は付きますか？",
    a: "ピアノワンが公開する神奈川エリアの実績では、戸建て2階からのクレーン搬出のアップライト6件が20,000〜250,000円で買い取られています（相模原市・南足柄市・平塚市・横浜市・鎌倉市）。同社は運送費を差し引いた額を提示するとしているため、クレーン作業があっても機種によっては値段が付きます。ピアノの買取屋さんは、トラック備え付けのクレーンで作業できない場合のクレーン専用車を有料の作業に挙げています。",
  },
  {
    q: "申し込んでから引き取りまでどれくらいかかりますか？",
    a: "ピアノワンは神奈川エリアのよくある質問で、申込み後1〜2週間前後が目安で、運送会社の予定によって前後するとしています。急ぐ場合は、申込み時に希望の引き取り日を伝えて各社に確認してください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "神奈川のピアノ買取", href: "/articles/piano-kaitori-kanagawa/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kanagawa/" },
  title: "神奈川でピアノを売るには？県内に拠点がある買取2社と、県内の買取実績30件の集計【2026年12月】",
  description:
    "神奈川県でアップライト・グランドピアノを売る場合に、県内に拠点があるピアノの買取屋さん（横浜）とピアノワン（横浜営業所）の対象地域・搬出費用・支払い方法を公式情報で比較。ピアノワンが公開する県内の買取実績30件をメーカー別・搬出方法別に集計し、三木楽器の対象地域（横浜市・川崎市のみ）も掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "神奈川でピアノを売るには？県内に拠点がある買取2社と買取実績30件の集計【2026年12月】",
    description: "対象地域・搬出費用・支払い方法と、メーカー別・搬出方法別の買取価格。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "神奈川でピアノを売るには？県内に拠点がある買取2社と、県内の買取実績30件の集計",
        datePublished: "2026-12-02",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kanagawa/",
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
          { "@type": "ListItem", position: 3, name: "神奈川のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-kanagawa/" },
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
          神奈川でピアノを売るには？県内に拠点がある買取2社と、県内の買取実績30件の集計
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトを確認して記載しています。対象はアップライトピアノ・グランドピアノです（電子ピアノは
          <Link href="/articles/denshi-piano-kaitori-kanagawa/" className="underline hover:text-accent">神奈川の電子ピアノ買取</Link>
          、ギターなど楽器全般は
          <Link href="/articles/yokohama-gakki-kaitori/" className="underline hover:text-accent">横浜の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            神奈川県に拠点があるピアノ買取業者として、<strong>ピアノの買取屋さん（運営会社 横浜市中区・横浜店／厚木店）</strong>と<strong>ピアノ買取ピアノワン（神奈川横浜営業所・横浜市旭区）</strong>を公式サイトで確認しました。
            大阪の三木楽器ピアノ買取センターは、県内では横浜市・川崎市だけを対象地域にしています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノワンが公開する県内の買取実績から、アップライト28件を当サイトで集計すると中央値は57,500円でした。
            ヤマハ20件の中央値は90,000円、カワイ8件は5,500円で、同じアップライトでもメーカーによって大きく異なります。
          </p>
        </div>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">県内に拠点があるピアノ買取2社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">県内の拠点</th>
                <th className="text-left px-3 py-3 font-medium">対象地域</th>
                <th className="text-left px-3 py-3 font-medium">搬出・運送の費用</th>
                <th className="text-left px-3 py-3 font-medium">支払い</th>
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
          <a href={YASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>・
          <a href={YASAN_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 運営会社</a>・
          <a href={P1_KANAGAWA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 神奈川ピアノ買取</a>・
          <a href={P1_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 会社概要</a>・
          <a href={MIKI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          古物商許可は、ピアノの買取屋さんの運営会社 UNISOUND 株式会社が神奈川県公安委員会（第451310006356号）、ピアノワンが大阪府公安委員会（第62227R046045号）です。
          県内の許可を持つのはピアノの買取屋さんで、ピアノワンは大阪府に本社を置き、横浜に営業所を設けています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ピアノの買取屋さんは特殊搬出の料金を一部公開しており、6階以上の階段を下ろす作業は1フロアごとにアップライト6,000円・グランド10,000円です。
          ピアノワンは背もたれのない長方形の椅子であれば、ピアノと一緒に引き取るとしています。
          このほか、全国対応のグランドギャラリー・タケモトピアノも神奈川県から依頼できます。各社の条件は
          <Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さん</Link>・
          <Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリーの買取</Link>の記事で整理しています。
        </p>

        <h2 id="cases" className="text-xl font-bold mt-12 mb-4">県内の買取実績30件の集計（ピアノワン公開分）</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノワンの神奈川ピアノ買取ページには、2025年8月〜2026年11月の県内の買取実績が30件掲載されています。
          機種名からグランドピアノと判断できる2件（ヤマハ C3X・2015年製・横浜市栄区 1,450,000円、ヤマハ C1X・2015年製・厚木市 1,150,000円）を除いたアップライト28件を、当サイトで集計しました。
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
          集計元：<a href={P1_KANAGAWA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 神奈川エリアのピアノ買取実績</a>（{CASES_ASOF}取得）。公開された事例だけの集計で、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          10万円以上のアップライトは10件で、すべてヤマハでした（最高は藤沢市の UX300Wn・1996年製 415,000円、次いで鎌倉市の YU5SXG・1999年製 390,000円）。
          ヤマハでも、川崎市の U3E（1965年製）は1,000円、横浜市の W101（1977年製）は5,000円、MC301（1985年製）は10,000円でした。11月には、鼠の被害がある横浜市の B113（2010年製）が30,000円で掲載されています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          通常搬出の中央値（10,000円）がもっとも低いのは、カワイ8件のうち6件と、古いヤマハや小型のヤマハがこの区分に入っているためです。
          クレーン搬出の6件も20,000円（MC301・SX100RBL）から250,000円（UX30Bl）まで開きがあり、搬出方法よりも機種と製造年の差が価格に表れています。
          ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">申し込む前に確認しておくこと</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>設置階・エレベーターの大きさ・トラックを停める場所：ピアノワンは、これらを確認したうえで上階からの搬出に対応するとしています。</li>
          <li>当日の金額：ピアノワンは引き取り当日に最終確認をして現金で支払い、持ち帰った後に故障が見つかっても金額を変えないとしています。ピアノの買取屋さんは、査定額に満足できなければキャンセル料・手数料はかからないとしています。</li>
          <li>市町村：三木楽器は県内では横浜市・川崎市だけが対象です。そのほかの市町村から三木楽器に頼む場合は、事前に問い合わせてください。</li>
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
          currentSlug="piano-kaitori-kanagawa"
          relatedSlugs={["piano-kaitori", "denshi-piano-kaitori-kanagawa", "yokohama-gakki-kaitori", "piano-no-kaitoriyasan", "piano-kaitori-tokyo", "piano-shobun", "grand-gallery-kaitori"]}
        />
      </article>
    </>
  );
}
