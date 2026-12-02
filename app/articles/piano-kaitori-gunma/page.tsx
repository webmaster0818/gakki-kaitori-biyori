import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 20時の回）「ピアノ 買取 群馬」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：県内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   群馬県＝日本ピアノホールディング株式会社（ピアノプラザ群馬・高崎市問屋町西の本社/高崎本店・いせさき店・自社ピアノ再生工房）
//   ／ピアノの買取屋さん（運営 UNISOUND 株式会社 横浜市中区・店舗一覧に群馬桐生店）＝2社。
//   アコースティックピアノの買取・搬出・費用に絞る。電子ピアノは /articles/denshi-piano-kaitori-gunma/、
//   楽器全般は /articles/gunma-gakki-kaitori/（書き直さない）。
//   ⚠️「ピアノプラザ」は千葉県野田市の株式会社ピアノプラザ（/articles/piano-plaza-kaitori/）と別会社。
// ⚠️ 事実はすべて公式（2026-12-02 取得）：
//   https://www.nihonpianohd.co.jp/purchase_rental/purchase.html（ピアノ買取サービス・5つのポイント・流れ・対象メーカー）
//     ※同ページの「ピアノ買取事例」（価格表）は HTML コメントアウトで非表示＝使わない
//   https://www.nihonpianohd.co.jp/（会社概要・店舗・沿革）・https://www.pianoplaza.com/（ピアノ買取サービスの案内）
//   https://piano-kaitoriyasan.com/lp/（店舗一覧・出張対応エリア・FAQ・特殊作業）
//   前橋市 家庭ごみの分け方・出し方ガイドブック（ピアノ＝市では取り扱えないごみ）
//   https://www.city.maebashi.gunma.jp/material/files/group/47/gaidobukkusyuuseibann20250826.pdf
//   比較表は当サイトが同じ項目でそろえたもの。お客様の声・口コミは転載しない。

const ASOF = "2026年12月2日";
const NPH_BUY = "https://www.nihonpianohd.co.jp/purchase_rental/purchase.html";
const NPH_CO = "https://www.nihonpianohd.co.jp/";
const PPG = "https://www.pianoplaza.com/";
const YASAN = "https://piano-kaitoriyasan.com/lp/";
const MAEBASHI = "https://www.city.maebashi.gunma.jp/material/files/group/47/gaidobukkusyuuseibann20250826.pdf";

const COMPARE: { k: string; nph: string; yasan: string }[] = [
  {
    k: "県内の拠点",
    nph: "日本ピアノホールディング株式会社（ピアノプラザ群馬）。本社・高崎本店は高崎市問屋町西、いせさき店は伊勢崎市宮子町。高崎本店の敷地内に自社のピアノ再生工房",
    yasan: "運営会社は UNISOUND 株式会社（横浜市中区）。公式サイトの店舗一覧に群馬桐生店（桐生市相生町）",
  },
  {
    k: "創業・会社",
    nph: "1974年に前橋市で創業、1975年に株式会社設立（会社概要）",
    yasan: "神奈川県公安委員会の古物商許可（楽器の買取屋さんと同じ運営会社）",
  },
  {
    k: "対象のピアノ",
    nph: "国内・海外メーカーを問わない。対象メーカーにヤマハ・カワイのほか、スタインウェイ・ベーゼンドルファー・ベヒシュタインなど輸入ピアノを列挙",
    yasan: "グランド・アップライト。古いピアノ、壊れているもの、聞いたことのないメーカーも査定するとしている",
  },
  {
    k: "査定の方法",
    nph: "電話またはフォームで申し込み、専門スタッフが電話・メールで査定。希望すれば訪問査定（出張料がかかる場合あり）",
    yasan: "出張買取のみ。指定の日時に訪問し、現場を確認してその場で査定額を提示",
  },
  {
    k: "費用",
    nph: "査定費用はかからない。出張料・運送の負担は公式サイトに記載なし（申込み時に確認）",
    yasan: "出張・査定・搬出は基本無料。クレーン専用車を使う作業など特殊作業は有料",
  },
  {
    k: "支払い",
    nph: "原則、運送業者による引き取り時にその場で支払い。高額の場合は指定口座へ振込",
    yasan: "提示額に納得した場合、その場で現金",
  },
];

const FAQ = [
  {
    q: "群馬に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、高崎市に本社がある日本ピアノホールディング株式会社（ピアノプラザ群馬）と、店舗一覧に群馬桐生店を載せているピアノの買取屋さんの2社です（${ASOF}確認）。ピアノプラザ群馬は高崎本店の敷地内に自社のピアノ再生工房を持ち、買い取ったピアノを整備して販売するとしています。`,
  },
  {
    q: "ピアノプラザ群馬と千葉のピアノプラザは同じ会社ですか？",
    a: "別の会社です。ピアノプラザ群馬の運営は日本ピアノホールディング株式会社（群馬県高崎市）で、千葉県野田市の株式会社ピアノプラザとは会社概要の所在地・設立年が異なります。千葉の会社の買取条件はピアノプラザの買取の記事で扱っています。",
  },
  {
    q: "申し込む前に何を調べておけばよいですか？",
    a: "日本ピアノホールディングは、問い合わせ前に「メーカー名・機種・製造番号・ペダルの数・ピアノの色」の5点をメモしておくよう案内しています。設置階や搬出経路の段差も、搬出費用に関わるため一緒に伝えると見積りが早くなります。",
  },
  {
    q: "前橋市でピアノを粗大ごみに出せますか？",
    a: "前橋市のごみ分別ガイドブックでは、ピアノは「前橋市では取り扱えないごみ」に入っており、販売店や専門処理業者に依頼するよう書かれています。エレクトーン・オルガンは粗大ごみの扱いです。アコースティックピアノは、まず買取業者に値段が付くかを聞くのが現実的です。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "群馬のピアノ買取", href: "/articles/piano-kaitori-gunma/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-gunma/" },
  title: "群馬でピアノを売るには？県内に拠点がある買取2社の査定方法・費用・前橋市のごみ区分【2026年12月】",
  description:
    "群馬県でアップライト・グランドピアノを売る場合に、高崎市のピアノプラザ群馬（日本ピアノホールディング）と桐生店があるピアノの買取屋さんの査定方法・費用・支払いを公式情報で比較。前橋市のごみ区分でのピアノの扱いも掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "群馬でピアノを売るには？県内に拠点がある買取2社【2026年12月】",
    description: "電話・メール査定と出張査定の違い、費用と支払い、前橋市のごみ区分でのピアノの扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "群馬でピアノを売るには？県内に拠点がある買取2社の査定方法・費用・前橋市のごみ区分",
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-gunma/",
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
          { "@type": "ListItem", position: 3, name: "群馬のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-gunma/" },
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
          群馬でピアノを売るには？県内に拠点がある買取2社の査定方法・費用・前橋市のごみ区分
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトと前橋市のガイドブックを確認して記載しています。対象はアップライトピアノ・グランドピアノです（電子ピアノは
          <Link href="/articles/denshi-piano-kaitori-gunma/" className="underline hover:text-accent">群馬の電子ピアノ買取</Link>
          、ギターなど楽器全般は
          <Link href="/articles/gunma-gakki-kaitori/" className="underline hover:text-accent">群馬県の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            群馬県内に拠点があるピアノ買取業者として、<strong>高崎市のピアノプラザ群馬（日本ピアノホールディング株式会社）</strong>と、
            店舗一覧に群馬桐生店を載せている<strong>ピアノの買取屋さん</strong>を公式サイトで確認しました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノプラザ群馬は販売・調律・教室を営む楽器店で、買い取ったピアノを自社の再生工房で整備して販売する流れです。査定は電話・メールが基本で、訪問査定は希望した場合に行います。
            ピアノの買取屋さんは出張買取のみで、自宅で実物を見てその場で金額を出し、納得すれば現金で支払う方式です。
          </p>
        </div>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">県内に拠点があるピアノ買取2社の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium">
                  <a href={NPH_BUY} target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノプラザ群馬</a>
                </th>
                <th className="text-left px-3 py-3 font-medium">
                  <a href={YASAN} target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノの買取屋さん</a>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.k} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap font-medium">{c.k}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.nph}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.yasan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={NPH_BUY} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">日本ピアノホールディング ピアノ買取サービス</a>・
          <a href={NPH_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 会社概要</a>・
          <a href={PPG} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノプラザ群馬</a>・
          <a href={YASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>
          （{ASOF}取得）。表は当サイトが同じ項目にそろえて整理したものです。
        </p>

        <h2 id="plaza" className="text-xl font-bold mt-12 mb-4">ピアノプラザ群馬の買取の流れ</h2>
        <p className="text-sm leading-relaxed mb-4">
          日本ピアノホールディングの買取ページでは、申し込みから支払いまでを次の順に案内しています。問い合わせフォームまたは電話で申し込み、専門スタッフが査定価格を提示します（査定費用はかからないと明記）。
          金額に納得した場合に引き取り日時を決め、専門の運送業者が引き取る際に原則その場で支払い、高額の場合は指定口座へ振り込みます。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          申し込みの前には、メーカー名・機種・製造番号・ペダルの数・ピアノの色の5点をメモしておくよう求めています。電話やメールでの査定はこの情報が頼りになるため、製造番号が読めないと金額の幅が広くなります。
          製造番号の場所と読み方は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハの製造番号の調べ方</Link>で説明しています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          同社はスタインウェイ・ベヒシュタインなど輸入ピアノの特約店で、買取対象メーカーにもスタインウェイ・ベーゼンドルファー・ベヒシュタイン・ブリュートナーなどを並べています。輸入ピアノや、国産でも製造の古いグランドピアノは、販売・修理を自社で行う店のほうが価値を見てもらいやすい場合があります。
          一方、訪問査定には「出張料がかかる場合がございます」と書かれているため、自宅での査定を頼む場合は申込み時に費用の有無を確かめてください。
          なお、千葉県野田市の<Link href="/articles/piano-plaza-kaitori/" className="text-accent underline">株式会社ピアノプラザ</Link>は名前が似ていますが別の会社です。
        </p>

        <h2 id="yasan" className="text-xl font-bold mt-12 mb-4">ピアノの買取屋さんの出張買取の条件</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノの買取屋さんは、ピアノの買取を出張買取に限っています。出張対応エリアの33都府県に群馬が入っており、公式サイトの店舗一覧には群馬桐生店（桐生市相生町）があります。
          出張・査定・搬出は基本無料としつつ、クレーン専用車を使う作業などの特殊作業は別料金で、費用がかかる場合は事前に説明するとしています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          提示額に納得すればその場で現金で支払い、金額に納得できなければキャンセル料・手数料はかからないと書かれています。全てのお客様に本人確認書類の提示を求めています。
          運営会社や古物商許可は<Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さんの記事</Link>にまとめています。
          2社とも、搬出の条件（設置階・階段・吊り上げの要否）で手取り額が変わるため、同じ情報を伝えて比べると差が分かりやすくなります。
        </p>

        <h2 id="gomi" className="text-xl font-bold mt-12 mb-4">前橋市のごみ区分でのピアノの扱い</h2>
        <p className="text-sm leading-relaxed mb-10">
          <a href={MAEBASHI} target="_blank" rel="noopener noreferrer" className="text-accent underline">前橋市の家庭ごみの分け方・出し方ガイドブック</a>では、ピアノはタイヤや農機具と並んで「前橋市では取り扱えないごみ」に入っており、販売店や専門処理業者に依頼するよう書かれています（エレクトーン・オルガンは粗大ごみ）。
          値段が付かなかった場合の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>、
          売る前の確認事項は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>をご覧ください。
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
          currentSlug="piano-kaitori-gunma"
          relatedSlugs={["piano-kaitori", "denshi-piano-kaitori-gunma", "gunma-gakki-kaitori", "takasaki-gakki-kaitori", "piano-no-kaitoriyasan", "piano-plaza-kaitori", "piano-shobun", "yamaha-piano-seizou-bangou"]}
        />
      </article>
    </>
  );
}
