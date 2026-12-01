import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜04時の回）「ピアノ 買取 東京」。競合 pianocenter.jp の queue から。
// 🚨 decisions-20261201.json の条件：都内に拠点・対象地域の明記がある業者を公式で2社以上確認した県だけ作る。
//   東京都＝ピアノ買取ピアノワン（東京営業所 新宿区西新宿）／グランドギャラリー 東京（中央区日本橋茅場町）
//   ＋ピアノの買取屋さん（公式の店舗一覧に池袋店・上野店）＝3社。アコースティックピアノの出張買取・搬出・運送費に絞る。
//   電子ピアノは /articles/denshi-piano-kaitori-tokyo/、楽器全般は /articles/tokyo-gakki-kaitori/（書き直さない）。
// ⚠️ 事実はすべて公式（2026-12-02 取得）：
//   https://piano1.jp/tokyo/（東京営業所・対応エリア・FAQ・東京エリアの買取実績）・https://piano1.jp/company_info/（会社概要・古物商）
//   https://www.grandg.com/f/company_profile ・ https://www.grandg.com/ggblog/ggpianokaitori/
//   https://piano-kaitoriyasan.com/lp/（店舗一覧・特殊搬出例）・https://piano-kaitoriyasan.com/lp-contact/（運営会社・古物商）
//   ピアノワンの「東京エリアの買取実績」27件の集計（メーカー別・搬出方法別の中央値）は当サイトが行ったもの。
//   グランド/アップライトの別は機種名（C3 系＝グランド）で当サイトが分類（公式の表記は C3LSTSN も「アップライト」）。
//   同ページの Google 口コミ・評価は転載しない。

const ASOF = "2026年12月2日";
const P1_TOKYO = "https://piano1.jp/tokyo/";
const P1_CO = "https://piano1.jp/company_info/";
const GG_PROFILE = "https://www.grandg.com/f/company_profile";
const GG_KAITORI = "https://www.grandg.com/ggblog/ggpianokaitori/";
const YASAN = "https://piano-kaitoriyasan.com/lp/";
const YASAN_CO = "https://piano-kaitoriyasan.com/lp-contact/";

const DEALERS: { name: string; base: string; area: string; cost: string; change: string; url: string }[] = [
  {
    name: "ピアノ買取ピアノワン",
    base: "東京営業所（新宿区西新宿）。本社は大阪府枚方市。営業所への持ち込みは不可",
    area: "東京23区と多摩地域の全市町村。島しょ部は要問い合わせ",
    cost: "搬出費・運送費を差し引いた額を買取価格として提示（後からの別途請求なし）",
    change: "事前の申告と違う不具合で当日減額になった場合は無料でキャンセル可",
    url: P1_TOKYO,
  },
  {
    name: "グランドギャラリー",
    base: "グランドギャラリー 東京（中央区日本橋茅場町）。本社は愛知県岡崎市",
    area: "全国47都道府県（離島は相談）",
    cost: "2名または2tユニック車で作業できれば追加費用なし",
    change: "申告どおりなら当日の減額なし。引き取り日決定後のキャンセルは1万円",
    url: GG_KAITORI,
  },
  {
    name: "ピアノの買取屋さん",
    base: "公式サイトの店舗一覧に池袋店（豊島区）・上野店（台東区）。運営会社は横浜市",
    area: "出張対応エリア33都府県に東京",
    cost: "出張査定・搬出は基本無料。6階以上の階段はアップライト1フロア6,000円など特殊搬出は有料",
    change: "査定額に満足できなければキャンセル料・手数料なし",
    url: YASAN,
  },
];

const SUMMARY: { label: string; n: string; med: string; range: string }[] = [
  { label: "アップライト全体", n: "26件", med: "37,500円", range: "1,000〜280,000円" },
  { label: "うちヤマハ", n: "16件", med: "75,000円", range: "1,000〜280,000円" },
  { label: "うちカワイ", n: "10件", med: "14,000円", range: "1,000〜50,000円" },
  { label: "戸建て1階・通常搬出", n: "15件", med: "65,000円", range: "1,000〜240,000円" },
  { label: "マンション等・エレベーター搬出", n: "7件", med: "35,000円", range: "15,000〜205,000円" },
  { label: "戸建て2階・クレーン搬出", n: "4件", med: "12,500円", range: "1,000〜280,000円" },
];

const FAQ = [
  {
    q: "東京に拠点があるピアノ買取業者はどこですか？",
    a: `当サイトが公式サイトで確認したのは、新宿区西新宿に東京営業所があるピアノ買取ピアノワンと、中央区日本橋茅場町にショールーム「グランドギャラリー 東京」があるグランドギャラリーです。ピアノの買取屋さんも公式サイトの店舗一覧に池袋店・上野店を掲載しています（${ASOF}確認）。`,
  },
  {
    q: "タワーマンションの高層階からでも売れますか？",
    a: "ピアノワンは東京エリアのよくある質問で、高層マンション・タワーマンションからの搬出も可能と回答しています。同社が公開する都内の買取実績のうち、アップライト26件中7件はマンション等からのエレベーター搬出で、価格は15,000〜205,000円でした。エレベーターに載らない場合はクレーンなどの特殊作業になるため、申込み時に設置階とエレベーターの大きさを伝えてください。",
  },
  {
    q: "多摩地域や島しょ部でも出張してもらえますか？",
    a: "ピアノワンの東京都内の対応エリアには23区と多摩地域の全市町村が載っており、大島・八丈島など島しょ部は「要問合せ」とされています。グランドギャラリーは離島を相談としています。",
  },
  {
    q: "カワイのピアノは値段が付きにくいのですか？",
    a: "ピアノワンが公開する東京エリアの実績では、カワイのアップライト10件は1,000〜50,000円（中央値14,000円）で、ヤマハの16件（中央値75,000円）より低い結果でした。ただし公開された事例だけの集計で、機種や製造年の違いが大きく影響します。ぴあの屋ドットコムのように国産ブランドを限って買い取る業者もあるため、カワイの場合も複数社で見積りを比べてください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "東京のピアノ買取", href: "/articles/piano-kaitori-tokyo/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-kaitori-tokyo/" },
  title: "東京でピアノを売るには？都内に拠点がある買取3社と、都内の買取実績27件の集計【2026年12月】",
  description:
    "東京都でアップライト・グランドピアノを売る場合に、都内に営業所・店舗があるピアノワン・グランドギャラリー・ピアノの買取屋さんの対象地域・搬出費用・当日減額の扱いを公式情報で比較。ピアノワンが公開する都内の買取実績27件をメーカー別・搬出方法別に集計しました。",
  openGraph: {
    images: ["/og-image.png"],
    title: "東京でピアノを売るには？都内に拠点がある買取3社と買取実績27件の集計【2026年12月】",
    description: "対象地域・搬出費用・当日減額の扱いと、メーカー別・搬出方法別の買取価格。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "東京でピアノを売るには？都内に拠点がある買取3社と、都内の買取実績27件の集計",
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-kaitori-tokyo/",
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
          { "@type": "ListItem", position: 3, name: "東京のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/piano-kaitori-tokyo/" },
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
          東京でピアノを売るには？都内に拠点がある買取3社と、都内の買取実績27件の集計
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社の公式サイトを確認して記載しています。対象はアップライトピアノ・グランドピアノです（電子ピアノは
          <Link href="/articles/denshi-piano-kaitori-tokyo/" className="underline hover:text-accent">東京の電子ピアノ買取</Link>
          、ギターなど楽器全般は
          <Link href="/articles/tokyo-gakki-kaitori/" className="underline hover:text-accent">東京の楽器買取</Link>
          で扱っています）。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            都内に拠点があるピアノ買取業者として、<strong>ピアノ買取ピアノワン（東京営業所・新宿区西新宿）</strong>と<strong>グランドギャラリー（日本橋茅場町のショールーム）</strong>を公式サイトで確認しました。
            ピアノの買取屋さんも、公式サイトの店舗一覧に池袋店・上野店を載せています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノワンが公開する都内の買取実績27件を当サイトで集計すると、アップライトの中央値は37,500円でした。
            ヤマハ（中央値75,000円）とカワイ（同14,000円）で大きな差があり、メーカーと機種名が価格を左右することが読み取れます。
          </p>
        </div>

        <h2 id="dealers" className="text-xl font-bold mt-12 mb-4">都内に拠点があるピアノ買取3社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">都内の拠点</th>
                <th className="text-left px-3 py-3 font-medium">対象地域</th>
                <th className="text-left px-3 py-3 font-medium">搬出・運送の費用</th>
                <th className="text-left px-3 py-3 font-medium">当日の減額・キャンセル</th>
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
                  <td className="px-3 py-3 align-top leading-relaxed">{d.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={P1_TOKYO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 東京ピアノ買取</a>・
          <a href={P1_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 会社概要</a>・
          <a href={GG_PROFILE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">グランドギャラリー 会社概要</a>・
          <a href={GG_KAITORI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 ピアノ買取</a>・
          <a href={YASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>・
          <a href={YASAN_CO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">同 運営会社</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          3社の古物商許可は、ピアノワンが大阪府公安委員会（第62227R046045号）、グランドギャラリーが愛知県公安委員会（第543850204300号）、ピアノの買取屋さんの運営会社 UNISOUND 株式会社が神奈川県公安委員会（第451310006356号）です。
          いずれも本社は都外で、都内の拠点はピアノを持ち込む窓口ではありません（ピアノワンは営業所への持ち込みを断ると明記しています）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          支払いは、ピアノワンが引き取り当日に現金（50万円以上は振込の場合あり）、ピアノの買取屋さんが搬出日にその場で現金です。
          このほか、大阪の三木楽器ピアノ買取センターも買取対象地域に東京都を挙げています。各社の詳しい条件は
          <Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリーの買取</Link>・
          <Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さん</Link>の記事で整理しています。
        </p>

        <h2 id="cases" className="text-xl font-bold mt-12 mb-4">都内の買取実績27件の集計（ピアノワン公開分）</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノワンの東京ピアノ買取ページには、2025年7月〜2026年10月の都内の買取実績が27件掲載されています。
          機種名からグランドピアノと判断できる1件（ヤマハ C3LSTSN・2006年製・台東区・800,000円）を除いたアップライト26件を、当サイトでメーカー別・搬出方法別に集計しました。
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
          集計元：<a href={P1_TOKYO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノワン 東京エリアのピアノ買取実績</a>（{ASOF}取得）。公開された事例だけの集計で、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          10万円以上は7件で、すべてヤマハ（UX3・U30A・UX30Bl・YU1・U100・U3M）でした。最高は文京区の U30A（1991年製）280,000円で、戸建て2階からのクレーン搬出の事例です。
          一方、1万円未満は7件あり、カワイの HA20・HAT20・KU10S・BS25・AT22 と、ヤマハの U1H（1976年製）・SX100RBl（自動演奏装置の故障あり）でした。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          クレーン搬出の4件は1,000〜280,000円と幅があり、搬出方法よりも機種の差のほうが価格に表れています。
          ピアノワンは搬出費・運送費を差し引いた額を提示するとしているため、クレーンが必要なピアノでも、機種によっては値段が付くことが分かります。
          ヤマハの製造年は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から調べられます</Link>。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">申し込む前に確認しておくこと</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>機種名・製造番号・設置階・搬出経路：ピアノワンは東京エリアのよくある質問で、メーカー名・機種名・製造番号・設置場所・搬出経路を査定に使うとしています。</li>
          <li>引き取りの時間：ピアノワンは引き取り日の指定はできるものの時間の指定はできず、前日の夕方に到着時刻を連絡するとしています。グランドギャラリーも時間指定は不可です。</li>
          <li>キャンセルの条件：グランドギャラリーは引き取り日が決まった後のキャンセルに1万円がかかります。ほかの業者と比べ終えてから日程を決めると安心です。</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          売れなかった場合の手放し方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>（板橋区はピアノを粗大ごみとして受け付けていません）、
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
          currentSlug="piano-kaitori-tokyo"
          relatedSlugs={["piano-kaitori", "denshi-piano-kaitori-tokyo", "tokyo-gakki-kaitori", "grand-gallery-kaitori", "piano-no-kaitoriyasan", "piano-shobun", "piano-kaitori-kanagawa"]}
        />
      </article>
    </>
  );
}
