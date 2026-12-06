import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-07 深夜02時の回）「買取侍 怪しい」。競合 wienhall.sakura.ne.jp の queue から（競合の文章・構成は見ていない）。
// 公式の会社情報・条件ガイドの型（piano911-kaitori・piano1-kaitori と同じ）。「怪しい」とは断じず、確認できる事実だけを並べる。
// ⚠️ 事実の出典（2026-12-07 取得）：
//   ズバット ピアノ買取比較 参加会社ページ https://www.zba.jp/piano-kaitori/com/det_173.html（屋号・社名・代表・住所・設立・資本金・古物商許可・事業種類・営業時間・買取可能地域・5つの約束・口コミ16件）
//   国税庁 法人番号公表サイト（株式会社Ｐｒｅｃｉｏｕｓ 東京都渋谷区笹塚１丁目５４番７号・法人番号 8013301040160）
//   消費者庁 特定商取引法ガイド 訪問購入 https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/
//   買取侍の単独の公式サイトは検索で見つからなかった（本文にもそう書く）。口コミ16件は当サイトが項目ごとに数えた（本文の転載はしない）。
const ASOF = "2026年12月7日";
const ZBA = "https://www.zba.jp/piano-kaitori/com/det_173.html";
const FAQ = [
  {
    q: "買取侍はどこの会社ですか？",
    a: "ズバット ピアノ買取比較の参加会社ページでは、屋号「買取侍」、社名は株式会社Precious、所在地は東京都渋谷区笹塚1-54-7、古物商許可は第305501705591号です。国税庁の法人番号公表サイトにも、同じ所在地の株式会社Ｐｒｅｃｉｏｕｓ（法人番号 8013301040160）が登録されています。"
  },
  {
    q: "買取侍は怪しい業者ですか？",
    a: "当サイトでは、業者の良し悪しを断定する掲載は行っていません。確認できたのは、社名・所在地・古物商許可番号が公開されていること、国税庁に同じ所在地の法人が登録されていること、一括査定サイトの参加会社として口コミが16件載っていることです。単独の公式サイトは見つからなかったため、申込み前に電話で条件を確認し、契約書面を受け取ってください。"
  },
  {
    q: "どの地域で買い取ってもらえますか？",
    a: "参加会社ページの買取可能地域は、埼玉県・千葉県・東京都・神奈川県・岐阜県・愛知県・三重県・大阪府・兵庫県の9都府県です。それ以外の地域は記載がありません。"
  },
  {
    q: "代金はいつ受け取れますか？",
    a: "参加会社ページでは「買取金は即日現金払い」と案内しています。査定料・搬出入料金・キャンセル料は無料と書かれています。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/kaitori-zamurai-piano/" },
  title: "買取侍のピアノ買取とは？運営会社・古物商許可・対応地域・口コミ16件の集計を確認【2026年12月】",
  description: "ピアノ買取の買取侍（株式会社Precious）の運営会社・古物商許可・買取可能地域9都府県を、参加会社ページと国税庁の法人番号で確認。掲載口コミ16件の契約理由を集計し、訪問買取で確かめる点も整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "買取侍のピアノ買取とは？運営会社・古物商許可・対応地域【2026年12月】",
    description: "株式会社Precious・東京都渋谷区笹塚・古物商 第305501705591号。口コミ16件を集計。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "買取侍のピアノ買取", href: "/articles/kaitori-zamurai-piano/" },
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

const COMPANY: [string, string][] = [
  ["屋号", "買取侍"],
  ["社名", "株式会社Precious"],
  ["代表", "渡辺絵里香"],
  ["所在地", "東京都渋谷区笹塚1-54-7 KSビルヂング8階"],
  ["設立", "2017年2月23日"],
  ["資本金", "1,000万円"],
  ["古物商許可", "第305501705591号"],
  ["事業の種類", "ピアノ買取・引取り廃棄処分"],
  ["営業時間", "10:00〜19:00"],
  ["買取可能地域", "埼玉県・千葉県・東京都・神奈川県・岐阜県・愛知県・三重県・大阪府・兵庫県"],
];

const REASONS: [string, number][] = [
  ["（他社と比較して）価格が高かった", 10],
  ["その他", 5],
  ["電話・メール等での対応がよかったから", 4],
  ["サービスが良さそうだったから（例：女性スタッフ同行など）", 2],
];

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "買取侍のピアノ買取とは？運営会社・古物商許可・対応地域・口コミ16件の集計",
        datePublished: "2026-12-07",
        dateModified: "2026-12-07",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/kaitori-zamurai-piano/",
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
          { "@type": "ListItem", position: 3, name: "買取侍のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/kaitori-zamurai-piano/" },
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
          買取侍のピアノ買取とは？運営会社・古物商許可・対応地域・口コミ16件の集計
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に一括査定サイトの参加会社ページと国税庁の法人番号公表サイトを確認して記載しています。当サイトは業者の評価・ランキングを行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">買取侍は、株式会社Precious（東京都渋谷区笹塚）が使っているピアノ買取の屋号です。<a href={ZBA} target="_blank" rel="noopener noreferrer" className="text-accent underline">ズバット ピアノ買取比較の参加会社ページ</a>に、社名・代表者・所在地・古物商許可番号が掲載されています。</p>
          <p className="text-sm leading-relaxed mb-0">国税庁の法人番号公表サイトでも、同じ所在地の株式会社Ｐｒｅｃｉｏｕｓ（法人番号 8013301040160）を確認できました。一方、<strong>買取侍の単独の公式サイトは、当サイトの検索では見つかりませんでした</strong>。会社の情報は参加会社ページに頼ることになるため、申込み前に電話で条件を確かめることをおすすめします。</p>
        </div>

        <h2 id="company" className="text-xl font-bold mt-12 mb-4">運営会社（参加会社ページの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">記載内容</th>
              </tr>
            </thead>
            <tbody>
              {COMPANY.map(([k, v]) => (
                <tr key={k} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">{k}</td>
                  <td className="px-3 py-3 leading-relaxed">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href={ZBA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ズバット ピアノ買取比較「買取侍」</a>（{ASOF}取得）。法人の登録は<a href="https://www.houjin-bangou.nta.go.jp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">国税庁 法人番号公表サイト</a>で社名と所在地を検索して確認しました。</p>
        <p className="text-sm leading-relaxed mb-10">古物商許可番号の先頭3桁は「305」です。東京都公安委員会の許可を明記している楽器店（例：<a href="https://www.kurosawagakki.com/kaikuro/kiyaku.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">クロサワ楽器店の買取規約</a>「東京都公安委員会 第305509505081号」）と同じ並びですが、参加会社ページには許可を出した公安委員会の名前が書かれていません。気になる場合は電話で確認してください。</p>

        <h2 id="promise" className="text-xl font-bold mt-12 mb-4">買取の条件（参加会社ページの「5つの約束」）</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>査定料は無料</li>
          <li>最短で当日に査定</li>
          <li>搬出入の料金は無料</li>
          <li>買取金は即日に現金で支払い</li>
          <li>キャンセル料は無料</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">事業の種類に「引取り廃棄処分」も書かれているため、値段がつかないピアノの引き取りも扱っていると読めます。ただし、値段がつかない場合に引取り費用がかかるかどうかは、参加会社ページに書かれていません。古いピアノを処分したい場合は、査定の電話で費用の有無を先に聞いてください。処分の費用の考え方は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法</Link>にまとめています。</p>

        <h2 id="reviews" className="text-xl font-bold mt-12 mb-4">掲載されている口コミ16件の集計</h2>
        <p className="text-sm leading-relaxed mb-4">参加会社ページには、ズバット経由で買取侍と契約した人の口コミが16件載っています（{ASOF}時点）。当サイトでは本文を転載せず、選択式の項目だけを数えました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">契約した理由（複数選択）</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">件数</th>
              </tr>
            </thead>
            <tbody>
              {REASONS.map(([k, n]) => (
                <tr key={k} className="border-t border-warm-200">
                  <td className="px-3 py-3 leading-relaxed">{k}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{n}件</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>投稿年：2026年 11件・2025年 1件・2024年 1件・2023年 3件（最新は2026年11月21日）</li>
          <li>メーカー：ヤマハ 9件・カワイ 5件・その他 2件</li>
          <li>種類：アップライトピアノ 12件・グランドピアノ 4件</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">自由記述では、「他社が処分費を求めた中で値段をつけた」「現物を見て金額を出した」という内容が複数ありました。反対に、2023年の投稿には「実物を見ずに査定額を出したのが残念」という声が1件あります。ピアノ以外に貴金属も買い取ってもらったという投稿も1件ありました。</p>
        <p className="text-xs text-warm-gray mb-10">出典：<a href={ZBA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ズバット ピアノ買取比較「買取侍の口コミ」</a>（{ASOF}取得・16件中1〜16件を表示）。一括査定サイトが集めた口コミで、件数が少ないため傾向の参考にとどめてください。</p>

        <h2 id="check" className="text-xl font-bold mt-12 mb-4">出張買取の前に確かめること</h2>
        <p className="text-sm leading-relaxed mb-4">ピアノの出張買取は、特定商取引法の「訪問購入」にあたります。消費者庁の解説では、事業者は契約の書面を渡す義務があり、書面を受け取った日から8日以内ならクーリング・オフができます。その期間は、ピアノの引き渡しを拒むこともできます。</p>
        <p className="text-sm leading-relaxed mb-4">また、消費者庁は「単に相手方から査定の依頼があった場合に、査定を超えて勧誘を行うこと」は法に抵触すると説明しています。ピアノの査定だけを頼んだのに、ほかの品物の買取を持ちかけられた場合は、その場で断ってかまいません。</p>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>電話の段階で、型番・製造番号・設置階・搬出経路を伝え、査定額が当日変わる条件を聞いておく</li>
          <li>値段がつかない場合の引取り費用の有無を聞いておく</li>
          <li>当日は契約書面を受け取り、会社名・古物商許可番号・金額を確かめる</li>
        </ul>
        <p className="text-xs text-warm-gray mb-10">出典：<a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">消費者庁 特定商取引法ガイド「訪問購入」</a>（{ASOF}取得）。ピアノを売るときの注意は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>でも整理しています。</p>

        <h2 id="compare" className="text-xl font-bold mt-12 mb-4">ほかの業者と比べるには</h2>
        <p className="text-sm leading-relaxed mb-4">買取侍は、ズバット ピアノ買取比較の参加会社です。ズバットでは地域と条件に合う最大5社に査定を依頼でき、買取侍が対応する地域ならその中に入ることがあります。一括査定の仕組みは<Link href="/articles/zubat-piano-kaitori/" className="text-accent underline">ズバット ピアノ買取比較の使い方</Link>と<Link href="/articles/hikkoshi-zamurai-piano-kaitori/" className="text-accent underline">引越し侍のピアノ買取一括査定</Link>にまとめています。</p>
        <p className="text-sm leading-relaxed mb-10">会社情報を公式サイトで公開している業者と比べたい場合は、<Link href="/articles/piano-plaza-kaitori/" className="text-accent underline">ピアノプラザ</Link>・<Link href="/articles/epco-piano-kaitori/" className="text-accent underline">エプコ</Link>・<Link href="/articles/piano1-kaitori/" className="text-accent underline">ピアノワン</Link>の記事もご覧ください。いずれも同じ型番・製造番号で見積りを取ると、金額と条件を比べやすくなります。</p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ピアノの買取業者を比べる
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
          currentSlug="kaitori-zamurai-piano"
          relatedSlugs={["piano-kaitori", "zubat-piano-kaitori", "hikkoshi-zamurai-piano-kaitori", "piano-uru-chuui", "piano-shobun", "piano-plaza-kaitori", "epco-piano-kaitori"]}
        />
      </article>
    </>
  );
}
