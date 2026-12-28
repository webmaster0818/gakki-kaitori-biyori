import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-01 20時の回）「タケモトピアノ 評判」。競合 pianocenter.jp の queue から。
// ⚠️ 本文の事実はすべて公式サイト www.takemotopiano.com（2026-12-01 取得）から。
//   /company/profile.html（会社概要・古物商許可・沿革・加盟団体）
//   /company/incident.html（関連会社 ピアノバンク・タケモット）
//   /kaitori/（買取の流れ・費用・対応エリア・取り扱うピアノ）
//   /news/（買取フォームの一時停止と再開・迷惑メールの注意）
//   相談窓口 https://www.kokusen.go.jp/soudan_topics/data/doorstep_purchase.html
//   口コミ・評価は載せない（第三者の投稿を転載しない方針）。/articles/piano-no-kaitoriyasan/ と同じ型。

const ASOF = "2026年12月1日";
const TOP = "https://www.takemotopiano.com/";
const PROFILE = "https://www.takemotopiano.com/company/profile.html";
const GROUP = "https://www.takemotopiano.com/company/incident.html";
const KAITORI = "https://www.takemotopiano.com/kaitori/";
const NEWS = "https://www.takemotopiano.com/news/";
const KOKUSEN = "https://www.kokusen.go.jp/soudan_topics/data/doorstep_purchase.html";

const COMPANY: { k: string; v: string }[] = [
  { k: "会社名", v: "タケモトピアノ株式会社" },
  { k: "本社", v: "大阪府堺市堺区神南辺町（南海本線 堺駅から徒歩約7分）" },
  { k: "創業", v: "1979年3月、高知県高知市で「竹本楽器」として創業。1988年に中古ピアノ買取部門を開設、2004年に現在の社名" },
  { k: "資本金", v: "1億円（2010年1月）" },
  { k: "古物商許可", v: "大阪府公安委員会 第622071006538号" },
  { k: "関連会社", v: "ピアノバンク株式会社（ピアノの卸売り・買取。古物商許可 大阪府公安委員会 第622071606171号）、タケモット株式会社" },
  { k: "加盟団体", v: "一般社団法人 日本中古ピアノ協会（2010年4月に正規会員）、公益社団法人 関西経済連合会" },
  { k: "輸出先", v: "世界50か国以上" },
];

const TERMS: { k: string; v: string }[] = [
  { k: "取り扱うピアノ", v: "アップライト・グランドピアノ・電子ピアノ" },
  { k: "対応エリア", v: "全国47都道府県。一部地域・作業内容によっては断る場合があると記載" },
  { k: "査定の受付", v: "電話は9時〜19時、インターネットは24時間" },
  { k: "見積りに必要な情報", v: "ブランド・機種名・製造番号・ペダルの本数・ピアノの設置状況" },
  { k: "費用", v: "査定や通常の運送で料金はかからない。搬出で大型重機などの特殊作業が発生する場合は別途費用" },
  { k: "支払い", v: "引き取り当日、運搬専門スタッフが現金で支払う" },
  { k: "買い取ったピアノ", v: "自社で修理し、海外へ出荷すると記載" },
];

const FAQ = [
  {
    q: "タケモトピアノの運営会社と古物商許可は？",
    a: `会社概要に、タケモトピアノ株式会社（大阪府堺市堺区）、古物商許可 大阪府公安委員会 第622071006538号と記載されています（${ASOF}確認）。関連会社のピアノバンク株式会社も、別の古物商許可（第622071606171号）でピアノの買取を事業内容に挙げています。`,
  },
  {
    q: "出張費や運送費はかかりますか？",
    a: "公式サイトのよくある質問では、査定や通常の運送で料金をもらうことはないとされています。ただし、搬出で大型重機などの特殊作業が発生する場合は別途費用が発生することがあると書かれています。費用の金額は掲載されていないため、見積りの段階で確認してください。",
  },
  {
    q: "電子ピアノも買い取ってもらえますか？",
    a: "公式サイトの「お取り扱いできるピアノの種類」には、アップライト・グランドピアノと並んで電子ピアノが挙がっています。電子ピアノの買取全般は別の記事にまとめています。",
  },
  {
    q: "「買取台数1位」の根拠は何ですか？",
    a: `公式サイトには「日本全国 ピアノ買取台数1位」と表記されていますが、${ASOF}時点でトップページと買取ページに、比較の対象や調査の出典の記載は見当たりませんでした。同社による表記として受け止めてください。`,
  },
  {
    q: "評判や口コミはどこで確認できますか？",
    a: "当サイトでは第三者の口コミ・評価を転載していません。評判を調べる場合は投稿の日付と、アコースティックピアノの出張買取についての投稿かどうかを確認してください。訪問買取で困ったときは、消費者ホットライン（188）で最寄りの消費生活センターに相談できます。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "タケモトピアノ", href: "/articles/takemoto-piano/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/takemoto-piano/" },
  title: "タケモトピアノとは？運営会社・古物商許可・費用・対応エリアを公式情報で確認【2026年12月】",
  description:
    "タケモトピアノの運営会社（タケモトピアノ株式会社・大阪府堺市）、古物商許可番号、創業からの沿革、買取の費用と特殊作業の扱い、対応エリア、支払い方法、公式サイトの告知を整理しました。口コミの転載は行っていません。",
  openGraph: {
    images: ["/og-image.png"],
    title: "タケモトピアノの運営会社・古物商許可・費用・対応エリア【2026年12月】",
    description: "公式サイトに記載の会社概要と買取の条件。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "タケモトピアノとは？運営会社・古物商許可・費用・対応エリアを公式情報で確認",
        datePublished: "2026-12-01",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/takemoto-piano/",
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
          { "@type": "ListItem", position: 3, name: "タケモトピアノ", item: "https://gakkikaitori-biyori.com/articles/takemoto-piano/" },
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
          タケモトピアノとは？運営会社・古物商許可・費用・対応エリアを公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に
          <a href={TOP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
            タケモトピアノ 公式サイト
          </a>
          を確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            タケモトピアノは、大阪府堺市に本社を置く<strong>タケモトピアノ株式会社</strong>のピアノ買取サービスです。
            1979年に高知市で楽器店として創業し、1988年に中古ピアノの買取部門を開設しました。買い取ったピアノは自社で修理し、海外へ出荷するとしています。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            査定と通常の運送は無料で、<strong>代金は引き取り当日に現金</strong>で支払われます。対応エリアは全国47都道府県ですが、一部地域や作業内容によっては断る場合があると書かれています。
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
          <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">企業情報</a>・
          <a href={GROUP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">関連会社</a>
          （{ASOF}取得）。
        </p>

        <h2 id="terms" className="text-xl font-bold mt-12 mb-4">買取の条件</h2>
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
          <a href={KAITORI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取</a>
          （{ASOF}取得）。条件は変更されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          品番と製造番号は、アップライト・グランドとも天板を開けた内側に並んで記載されていると案内されており、品番に含まれるアルファベット（U1H・U3H・U3A・U30A など）も必ず伝えるよう求めています。
          ヤマハのピアノの場合は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年を調べる方法</Link>も参考になります。
        </p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <p className="text-sm leading-relaxed mb-4">
          同じくピアノの出張買取を行う2社と、公式サイトの記載を比べると次のとおりです。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>
            対応エリア：タケモトピアノは全国47都道府県。
            <Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さん</Link>
            は33都府県、
            <Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器ピアノ買取センター</Link>
            は関東の一部・東海・近畿・中国・四国・福岡・佐賀です。
          </li>
          <li>
            電子ピアノ：タケモトピアノは取り扱うピアノの種類に電子ピアノを挙げています。三木楽器は「ご相談下さい」、ピアノの買取屋さんの公式サイトには電子ピアノについての記載がありません。
          </li>
          <li>
            価格の目安：三木楽器は機種・製造年ごとの標準買取価格一覧を公開しています。タケモトピアノの公式サイトに価格の一覧はなく、見積りで金額が連絡されます。
          </li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          複数社の見積りを並べるときは、同じ情報（品番・製造番号・ペダル数・設置階・搬入方法）を伝えると比べやすくなります。注意点は
          <Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>
          にまとめています。
        </p>

        <h2 id="news" className="text-xl font-bold mt-12 mb-4">公式サイトの告知</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>2026年10月21日 22時から買取フォームを一時停止し、10月22日に受付を再開</li>
          <li>2026年3月16日 同社のメールアドレスをかたる迷惑メールへの注意（添付ファイルや本文のリンクを不用意に開かないよう案内）</li>
          <li>年末年始の休業は2026年12月29日（火）〜2027年1月3日（日）。12月28日（月）の営業は17時30分まで。休業中に届いたメールには1月4日（月）以降、順次対応するとしています（2026年12月28日確認）</li>
        </ul>
        <p className="text-xs text-warm-gray mb-10">
          出典：
          <a href={NEWS} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">お知らせ</a>
          （{ASOF}取得）。
        </p>

        <h2 id="check" className="text-xl font-bold mt-12 mb-4">評判を確かめるときに見ておきたい点</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>投稿の日付：費用や受付の条件は変わることがあります。古い投稿は現在の公式の条件と照らし合わせてください。</li>
          <li>何を売った投稿か：アップライト・グランド・電子ピアノで、査定の仕組みも搬出の条件も異なります。</li>
          <li>
            自宅での出張買取は特定商取引法の訪問購入に当たり、書面を受け取った日から数えて8日以内はクーリング・オフができます。訪問購入の相談は2025年度に全国で7,523件寄せられています（
            <a href={KOKUSEN} target="_blank" rel="noopener noreferrer" className="text-accent underline">国民生活センター</a>
            ・2026年7月31日更新）。困ったときは消費者ホットライン（188）で最寄りの消費生活センターに相談できます。
          </li>
        </ul>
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
          currentSlug="takemoto-piano"
          relatedSlugs={["piano-kaitori", "piano-no-kaitoriyasan", "miki-gakki-kaitori", "piano-uru-chuui", "denshi-piano-kaitori", "gakki-kaitori-sagi", "piano-plaza-kaitori", "grand-gallery-kaitori", "prefla-piano-kaitori"]}
        />
      </article>
    </>
  );
}
