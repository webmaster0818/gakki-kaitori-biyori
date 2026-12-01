import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜02時の回）「グランドギャラリー 買取」。競合 pianocenter.jp の queue から。
// /articles/takemoto-piano/ と同じ型（業者を知る）。口コミ・評価は載せない（同社サイトの「お客様の声」も転載しない）。
// ⚠️ 事実はすべて公式サイト www.grandg.com（2026-12-02 取得）から：
//   /f/company_profile（会社概要・古物営業許可・拠点・特約店）
//   /ggblog/ggpianokaitori/（買取の対象・対応地域・強化買取ブランド）・/ggblog/ggpianokaitori/store/（営業所・配送拠点）
//   /ggblog/kaitorifaq1/〜-7/（有効期限・当日の再査定・キャンセル料・椅子・立ち会い）
//   /f/buyback（同社で購入した中古ピアノの買戻し＝購入者向け）
// 「年間買取・販売台数20,000台」は同社の表記（出典の記載なし）として扱う。

const ASOF = "2026年12月2日";
const TOP = "https://www.grandg.com/";
const PROFILE = "https://www.grandg.com/f/company_profile";
const KAITORI = "https://www.grandg.com/ggblog/ggpianokaitori/";
const STORE = "https://www.grandg.com/ggblog/ggpianokaitori/store/";
const FAQ1 = "https://www.grandg.com/ggblog/kaitorifaq1/";
const FAQ2 = "https://www.grandg.com/ggblog/kaitorifaq-2/";
const FAQ3 = "https://www.grandg.com/ggblog/kaitorifaq-3/";
const FAQ5 = "https://www.grandg.com/ggblog/kaitorifaq-5/";
const BUYBACK = "https://www.grandg.com/f/buyback";

const COMPANY: { k: string; v: string }[] = [
  { k: "会社名", v: "株式会社グランドギャラリー（Grand Gallery Co.,Ltd.）" },
  { k: "本社", v: "愛知県岡崎市大平町字榎田（本社ショールーム。定休日は水曜日）" },
  { k: "国内の拠点", v: "グランドギャラリー 東京（東京都中央区日本橋茅場町・世界三大ピアノ専門店。定休日は火・水曜日）" },
  { k: "設立", v: "2002年5月13日" },
  { k: "古物営業許可", v: "愛知県公安委員会許可 第543850204300号" },
  { k: "事業内容", v: "ピアノ小売・高級ピアノ小売・買取・修理・輸出・物流・不動産など。海外拠点に上海" },
  { k: "加盟・特約", v: "鍵盤楽器公正取引協議会会員。C.ベヒシュタイン・カワイ・ディアパソン・アポロなどの特約店" },
];

const TERMS: { k: string; v: string }[] = [
  { k: "対象", v: "アップライト・グランドピアノ。電子ピアノ・エレクトーン・オルガンは対象外" },
  { k: "対応地域", v: "全国47都道府県（離島は相談）。各地のピアノ運送会社を配送拠点として掲載" },
  { k: "見積りに必要な情報", v: "機種名・製造番号・ペダル数・色・消音や自動演奏の有無・傷や水害などの状態・設置階・搬入方法・外階段の段数" },
  { k: "回答", v: "電話・メール・LINEで回答。電話の場合は10分以内と記載" },
  { k: "査定の有効期限", v: "1週間。過ぎた場合は状態を聞き直して再査定" },
  { k: "値段が付かない場合", v: "値段が付かなかったピアノも引き取りは可能。ブランド・年式によっては引取り費用が発生するピアノもある" },
  { k: "搬出", v: "2名または2tユニック車で作業できれば追加費用なし。心配な場合は下見を提案" },
  { k: "引き取り日", v: "配送センターと直接日程を決める（時間指定不可）。日程の変更は無料" },
  { k: "キャンセル", v: "引き取り日が決まった後のキャンセルは1万円" },
  { k: "椅子", v: "背もたれのない角椅子は1脚無料で引き取り。丸椅子・トムソン椅子は対象外。椅子の有無で金額は変わらない" },
];

const FAQ = [
  {
    q: "グランドギャラリーの運営会社と古物営業許可は？",
    a: `会社概要に、株式会社グランドギャラリー（愛知県岡崎市）、古物営業許可 愛知県公安委員会許可 第543850204300号と記載されています（${ASOF}確認）。設立は2002年5月で、東京・日本橋にもショールームがあります。`,
  },
  {
    q: "引き取りの当日に金額が下がることはありますか？",
    a: "買取のよくある質問では、申告した内容と相違がなければ当日に査定金額が下がることはないとしています。申告にない著しいダメージ（ネズミの被害、火災・水害の跡など）があれば現地で再査定し、金額の変更に納得できない場合は無料でキャンセルできると記載されています。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "引き取り日が決まった後のキャンセルには1万円のキャンセル料がかかると記載されています。一方、体調不良などによる日程の変更は無料です。申し込む前に、ほかの業者の見積りと比べ終えておくと安心です。",
  },
  {
    q: "電子ピアノも買い取ってもらえますか？",
    a: "査定フォームと買取のよくある質問で、電子ピアノ・エレクトーン・オルガンは対象外とされています。電子ピアノは扱う業者が異なるため、電子ピアノ買取の記事をご覧ください。",
  },
  {
    q: "本人が立ち会えない場合は？",
    a: "契約者以外でも20歳以上の方であれば立ち会いができるとされています。現地で代金を渡す場合は、立ち会う方の本人確認書類を配送業者が確認します（コピーは不要）。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "グランドギャラリーの買取", href: "/articles/grand-gallery-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/grand-gallery-kaitori/" },
  title: "グランドギャラリーのピアノ買取とは？運営会社・当日の再査定・キャンセル料を公式情報で確認【2026年12月】",
  description:
    "愛知県岡崎市の株式会社グランドギャラリーが行うピアノ買取について、会社概要・古物営業許可・対応地域・査定の有効期限・当日の再査定の条件・キャンセル料・椅子の扱いを公式情報で整理。ほかのピアノ買取業者との条件の違いも掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "グランドギャラリーのピアノ買取とは？運営会社・当日の再査定・キャンセル料【2026年12月】",
    description: "公式サイトに記載の会社概要と買取の条件、他社との違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "グランドギャラリーのピアノ買取とは？運営会社・当日の再査定・キャンセル料を公式情報で確認",
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/grand-gallery-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "グランドギャラリーの買取", item: "https://gakkikaitori-biyori.com/articles/grand-gallery-kaitori/" },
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
          グランドギャラリーのピアノ買取とは？運営会社・当日の再査定・キャンセル料を公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に
          <a href={TOP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
            グランドギャラリー 公式サイト
          </a>
          を確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            グランドギャラリーは、愛知県岡崎市に本社を置く<strong>株式会社グランドギャラリー</strong>（2002年設立）のピアノ販売・買取サービスです。
            買い取ったピアノは自社工房でメンテナンスし、岡崎と東京・日本橋のショールームや海外で販売するとしています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            買取の対象はアップライト・グランドピアノで、対応地域は全国47都道府県（離島は相談）です。
            申し込む前に押さえておきたいのは、<strong>査定の有効期限が1週間</strong>であることと、<strong>引き取り日が決まった後のキャンセル料が1万円</strong>であることです。
          </p>
        </div>

        <h2 id="company" className="text-xl font-bold mt-12 mb-4">会社概要（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <tbody>
              {COMPANY.map((f) => (
                <tr key={f.k} className="border-b border-warm-200 last:border-0">
                  <th className="text-left align-top px-4 py-3 bg-warm-50 font-medium whitespace-nowrap w-36">{f.k}</th>
                  <td className="px-4 py-3 leading-relaxed">{f.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：
          <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">会社概要</a>・
          <a href={STORE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">営業所一覧</a>
          （{ASOF}取得）。買取ページの「年間買取・販売台数20,000台突破」は同社の表記で、集計の出典は記載されていません。
        </p>

        <h2 id="terms" className="text-xl font-bold mt-12 mb-4">ピアノ買取の条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <tbody>
              {TERMS.map((f) => (
                <tr key={f.k} className="border-b border-warm-200 last:border-0">
                  <th className="text-left align-top px-4 py-3 bg-warm-50 font-medium whitespace-nowrap w-36">{f.k}</th>
                  <td className="px-4 py-3 leading-relaxed">{f.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={KAITORI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取</a>・
          <a href={FAQ1} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">よくある質問（査定・買取依頼）</a>・
          <a href={FAQ3} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">（配送からの連絡・搬出）</a>・
          <a href={FAQ5} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">（椅子の引き取り）</a>
          （{ASOF}取得）。条件は変更されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          強化買取ブランドとして、ヤマハ・カワイのほか、スタインウェイ・ベーゼンドルファー・C.ベヒシュタイン・ボストン・ディアパソン・アポロ・ブリュートナー・グロトリアンなど18ブランドが挙がっています。
          機種名と製造番号は、アップライトなら屋根を開けた右側面か中央のエンブレムの下にあると案内されています。ヤマハは
          <Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年を調べられます</Link>。
        </p>

        <h2 id="recheck" className="text-xl font-bold mt-12 mb-4">当日に再査定になる場合</h2>
        <p className="text-sm leading-relaxed mb-4">
          同社は、査定金額は初めから限度額で出しており、申告内容と相違がなければ当日に下がることはないとしています。再査定の対象として挙がっているのは次のような状態です。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>ネズミがかじった跡、ペットの尿・かじり跡</li>
          <li>火災・水害・煙害の跡（雨漏り、エアコンや花瓶の水を含む）</li>
          <li>木肌が見えるほどの深い傷、錆・カビ・虫食い</li>
          <li>ピアノの設置場所の住所が申告と異なる場合</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          反対に、生活傷や経年劣化、ペダルの変色（機能に問題がない場合）、椅子がないことでは金額は変わらないと記載されています。
          再査定の金額に納得できなければ無料でキャンセルできるとされているので、気になる箇所は申し込み時に写真で送っておくのが確実です。
          出典：<a href={FAQ2} target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問（査定金額の変更・減額）</a>（{ASOF}取得）。
        </p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>
            査定の有効期限：グランドギャラリーと
            <Link href="/articles/piano-plaza-kaitori/" className="text-accent underline">ピアノプラザ</Link>
            はどちらも1週間と明記しています。
            <Link href="/articles/takemoto-piano/" className="text-accent underline">タケモトピアノ</Link>・
            <Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器ピアノ買取センター</Link>
            の買取ページには有効期限の記載が見当たりません。
          </li>
          <li>
            電子ピアノ：グランドギャラリーは対象外です。タケモトピアノは取り扱うピアノに電子ピアノを挙げています。
          </li>
          <li>
            同社で中古ピアノを買った人向けに、納品後6か月以内に修理できない故障が起きた場合の「買戻しサービス」があります（本体価格を24か月で減価償却して算出・上限95％）。通常の売却とは別の制度です（
            <a href={BUYBACK} target="_blank" rel="noopener noreferrer" className="text-accent underline">中古ピアノ買戻しサービス</a>
            ）。
          </li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          複数社の見積りを並べるときは、同じ情報（機種名・製造番号・ペダル数・設置階・搬入方法）を伝え、有効期限内にそろえて比べると判断しやすくなります。注意点は
          <Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>
          にまとめています。
        </p>

        <p className="mb-12 mt-8">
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
          currentSlug="grand-gallery-kaitori"
          relatedSlugs={["piano-kaitori", "grand-piano-kaitori", "takemoto-piano", "piano-plaza-kaitori", "miki-gakki-kaitori", "piano-uru-chuui", "piano-kaitori-tokyo", "piano-kaitori-aichi"]}
        />
      </article>
    </>
  );
}
