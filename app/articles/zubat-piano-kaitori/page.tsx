import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-07 深夜02時の回）「ズバット ピアノ買取」。競合 wienhall.sakura.ne.jp の queue から（競合の文章・構成は見ていない）。
// 一括査定サービス単体の型（hikakaku-gakki-kaitori-kuchikomi と同じ）。口コミ・担当者名は載せない。
// ⚠️ 事実の出典（2026-12-07 取得・Cookie を受け付けると表示されるページ）：
//   トップ https://www.zba.jp/piano-kaitori/（最大5社・無料・流れ・参加32社〔2024年4月1日現在〕・査定前の確認項目・© WebCrew Inc.）
//   参加会社一覧 https://www.zba.jp/piano-kaitori/com/（一覧に表示されているのは18社＝当サイトが数えた）
//   使い方 https://www.zba.jp/piano-kaitori/howto/／Q&A https://www.zba.jp/piano-kaitori/faq/（faqd_2・4・6・7・8・9・10・15・23）
//   比較：引越し侍 https://hikkoshizamurai.jp/piano-kaitori/・ヒカカク（当サイト hikakaku-gakki-kaitori-kuchikomi の 12/7 確認値）
const ASOF = "2026年12月7日";
const ZBA = "https://www.zba.jp/piano-kaitori/";
const FAQ_URL = "https://www.zba.jp/piano-kaitori/faq/";
const FAQ = [
  {
    q: "ズバット ピアノ買取比較はどこが運営していますか？",
    a: "サイトのフッターに「Copyright © 2010 WebCrew Inc.」とあり、Q&Aの回答者も株式会社ウェブクルーのピアノ関連サイトの担当者です。保険・引越し・車買取などの比較サービス「ズバット」の一つです。"
  },
  {
    q: "何社に査定を頼めますか？",
    a: "地域と条件に合わせて、参加買取会社の中から最大5社に一括で依頼できます。参加は32社（2024年4月1日現在）と書かれていますが、参加会社一覧のページに表示されているのは18社でした（2026年12月27日に当サイトが確認）。"
  },
  {
    q: "電子ピアノも査定してもらえますか？",
    a: "Q&Aでは、電子ピアノの買取は一部地域のみの対応と回答しています。電子ピアノを売る場合は、ほかの方法もあわせて検討してください。"
  },
  {
    q: "買取会社からの電話を止めたいときは？",
    a: "Q&Aでは、ヘルプのお問い合わせから「電話による連絡停止希望」を選び、電話番号を書いて連絡するよう案内しています。査定依頼のキャンセルもヘルプページから依頼します。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/zubat-piano-kaitori/" },
  title: "ズバット ピアノ買取比較とは？最大5社の一括査定の流れ・参加会社・電話を止める方法【2026年12月】",
  description: "ズバット ピアノ買取比較（ウェブクルー）の仕組みを公式ページとQ&Aで確認。最大5社・参加会社・電子ピアノの扱い・電話連絡の止め方を整理し、引越し侍・ヒカカク！と同じ項目で比較。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ズバット ピアノ買取比較とは？最大5社の一括査定【2026年12月】",
    description: "運営・参加会社・電子ピアノ・電話の止め方。引越し侍・ヒカカク！との比較表つき。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ズバット ピアノ買取比較", href: "/articles/zubat-piano-kaitori/" },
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

const QA: [string, string][] = [
  ["引取り時に査定額が変わることは？", "依頼内容と違いがある場合は、査定額が変わる可能性があります（ズバット側の回答）。"],
  ["代金の受け取りは？", "参加会社の回答では、引取り時に現金、または振込（グランドギャラリー）、その場で現金（ピアノバンク）など、会社によって異なります。"],
  ["買取できない場合の引取り・処分費用は？", "グランドギャラリーは、楽器の機能を損なう状態や離島などの特殊な場合を除き引き取るとし、希望すれば処分料を負担して引き取ることもできると回答しています。"],
  ["全国どこでも申し込める？", "全国でピアノ買取が可能と回答しています（ズバット側の回答）。"],
  ["引取りを頼んだ後のキャンセルは？", "各買取会社によって異なるため、契約した会社に確認するよう案内しています。"],
];

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ズバット ピアノ買取比較とは？最大5社の一括査定の流れ・参加会社・電話を止める方法",
        datePublished: "2026-12-07",
        dateModified: "2026-12-27",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/zubat-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ズバット ピアノ買取比較", item: "https://gakkikaitori-biyori.com/articles/zubat-piano-kaitori/" },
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
          ズバット ピアノ買取比較とは？最大5社の一括査定の流れ・参加会社・電話を止める方法
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}にズバット ピアノ買取比較の公式ページとQ&Aを確認して記載しています。当サイトは業者の評価・ランキングを行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ズバット ピアノ買取比較は、株式会社ウェブクルーが運営する<strong>ピアノ買取の一括査定サービス</strong>です。メーカー・製造番号・設置場所などを入力すると、地域と条件に合う<strong>最大5社</strong>に査定を依頼できます。利用は無料で、参加買取会社の協力で運営していると<a href={ZBA} target="_blank" rel="noopener noreferrer" className="text-accent underline">公式ページ</a>に書かれています。</p>
          <p className="text-sm leading-relaxed mb-0">参加会社は「32社（2024年4月1日現在）」と書かれていますが、参加会社一覧に表示されていたのは18社でした（2026年12月27日確認）。電子ピアノは一部地域のみの対応です。</p>
        </div>

        <h2 id="flow" className="text-xl font-bold mt-12 mb-4">申込みから引き取りまでの流れ</h2>
        <ol className="list-decimal pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>売りたいピアノのメーカー・製造番号・設置場所と、連絡先を入力する</li>
          <li>数分〜数日のうちに、各買取会社から電話やメールで査定の連絡が来る</li>
          <li>金額やサービス内容を比べて、依頼する会社を選ぶ</li>
          <li>買取会社や運送会社が引き取りに来る。代金の受け取り方は会社によって異なる</li>
        </ol>
        <p className="text-sm leading-relaxed mb-10">公式ページは、査定の前にモデル名（型番）・製造番号・メーカー・ペダルの本数を確認するよう案内しています。型番と製造番号は、ピアノのふた（屋根）を開けた内部に書かれています。ヤマハの場合は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年を調べる方法</Link>もご覧ください。</p>

        <h2 id="members" className="text-xl font-bold mt-12 mb-4">参加している買取会社</h2>
        <p className="text-sm leading-relaxed mb-4"><a href="https://www.zba.jp/piano-kaitori/com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">参加会社一覧</a>に表示されている18社（2026年12月27日確認）のうち、当サイトに記事がある会社・屋号は次のとおりです。</p>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li><Link href="/articles/piano-plaza-kaitori/" className="text-accent underline">株式会社ピアノプラザ</Link></li>
          <li><Link href="/articles/epco-piano-kaitori/" className="text-accent underline">エプコ</Link></li>
          <li><Link href="/articles/kaitori-zamurai-piano/" className="text-accent underline">買取侍</Link>（株式会社Precious）</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">そのほか、浜名楽器・株式会社ピアノリサイクルシステム・B.B.Music 電子ピアノ再生工房・グッドサウンドピアノ・ウエダ楽器・株式会社ジャパンピアノサービスなどが並んでいます。Q&Aには、一覧に表示されていない株式会社グランドギャラリーやピアノバンク株式会社も回答者として登場します。</p>
        <p className="text-xs text-warm-gray mb-10">一覧の表示社数と「32社」の差の理由は、公式ページに書かれていません。どの会社に依頼が届くかは、入力した地域と条件で決まります。</p>

        <h2 id="qa" className="text-xl font-bold mt-12 mb-4">Q&Aで確認できる条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">質問</th>
                <th className="text-left px-3 py-3 font-medium">公式Q&Aの回答</th>
              </tr>
            </thead>
            <tbody>
              {QA.map(([q, a]) => (
                <tr key={q} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{q}</td>
                  <td className="px-3 py-3 leading-relaxed">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">出典：<a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ズバット ピアノ買取比較「ピアノ買取 Q&A」</a>の各回答ページ（{ASOF}取得）。参加会社の回答は、その会社の条件です。</p>

        <h2 id="compare" className="text-xl font-bold mt-12 mb-4">引越し侍・ヒカカク！との違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">ズバット</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">引越し侍</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">ヒカカク！</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 whitespace-nowrap">運営</td>
                <td className="px-3 py-3">ウェブクルー</td>
                <td className="px-3 py-3">エイチームグループ</td>
                <td className="px-3 py-3">じげん（2024年10月〜）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 whitespace-nowrap">1回で依頼できる数</td>
                <td className="px-3 py-3">最大5社</td>
                <td className="px-3 py-3">複数社（上限の記載なし）</td>
                <td className="px-3 py-3">最大20社</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 whitespace-nowrap">参加・掲載社数</td>
                <td className="px-3 py-3">32社（2024年4月1日現在）</td>
                <td className="px-3 py-3">記載なし</td>
                <td className="px-3 py-3">ピアノカテゴリ 616社</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 whitespace-nowrap">型番ごとの相場表</td>
                <td className="px-3 py-3">トップ・Q&Aに掲載なし</td>
                <td className="px-3 py-3">あり（利用者の口コミから算出）</td>
                <td className="px-3 py-3">買取実績の一覧あり</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 whitespace-nowrap">利用料</td>
                <td className="px-3 py-3">無料</td>
                <td className="px-3 py-3">無料</td>
                <td className="px-3 py-3">無料</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各サービスの公式ページを確認し、当サイトが同じ項目にそろえたものです。詳しくは<Link href="/articles/hikkoshi-zamurai-piano-kaitori/" className="text-accent underline">引越し侍のピアノ買取</Link>・<Link href="/articles/hikakaku-gakki-kaitori-kuchikomi/" className="text-accent underline">ヒカカク！の楽器買取</Link>をご覧ください。</p>
        <p className="text-sm leading-relaxed mb-10">1回で依頼できる上限は、3つのうちズバットが最も少ない5社です。連絡が来る会社の数を絞りたい人はズバット、型番ごとの金額の幅を先に見たい人は引越し侍の相場表、と使い分けられます。どのサービスでも、同じ型番・製造番号で依頼すると金額を比べやすくなります。</p>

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
          currentSlug="zubat-piano-kaitori"
          relatedSlugs={["piano-kaitori", "hikkoshi-zamurai-piano-kaitori", "hikakaku-gakki-kaitori-kuchikomi", "kaitori-zamurai-piano", "piano-plaza-kaitori", "epco-piano-kaitori", "yamaha-piano-seizou-bangou"]}
        />
      </article>
    </>
  );
}
