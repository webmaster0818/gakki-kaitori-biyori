import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 20時の回）「楽器 LINE査定」。競合 22soundbox.kanngakki.jp の queue から（競合の文章・構成は見ていない）。
// 既存の /articles/kaitori-nagare/・/articles/satei-yomikata/ は LINE査定を扱っていない。3社の LINE査定ページを同じ項目で比べる。
// ⚠️ すべて各社の公式（2026-12-06 取得）：
//   島村楽器 LINE査定 https://www.shimamura.co.jp/used/apply/line/（簡易査定で買取価格の上限額・2営業日以内・高額/希少楽器は現物確認・電子ピアノ/ピアノ/エレクトーンは可・防音室は不可・結果は買取価格を保証しない）
//   イシバシ楽器 LINE鑑定 https://www.ishibashi.co.jp/ec/sp/line-kantei/（11時〜17時は当日中・それ以外は24時間以内・モデル名不明でも画像だけ可・店頭/出張/宅配どれでも・鑑定NO.）
//   楽器の買取屋さん LINE査定 https://gakkikaitori.co.jp/kaitori/line/（大まかな見積もり・実際の買取価格は現物確認で変わる場合あり・写真のみ可・買取方法は LINE 上で相談・買取以外の問い合わせ不可）

const ASOF = "2026年12月6日";

const SHOPS: { name: string; result: string; timing: string; after: string; note: string; href: string }[] = [
  {
    name: "島村楽器",
    result: "買取価格の上限額（簡易査定）",
    timing: "申し込みから2営業日以内",
    after: "LINEメニューの「買取の申し込み」から買取方法を選ぶ",
    note: "高額・希少楽器は現物確認を求める場合あり。電子ピアノ・ピアノ・エレクトーンは可、防音室は不可（Web査定フォーム）",
    href: "https://www.shimamura.co.jp/used/apply/line/",
  },
  {
    name: "イシバシ楽器",
    result: "鑑定額（LINE鑑定）",
    timing: "11時〜17時の依頼は当日中、それ以外は24時間以内",
    after: "店頭・出張・宅配のどれでも利用可。申し込み時に鑑定NO.を伝える",
    note: "モデル名がわからなくても画像だけで依頼できる",
    href: "https://www.ishibashi.co.jp/ec/sp/line-kantei/",
  },
  {
    name: "楽器の買取屋さん",
    result: "大まかな買取見積もり",
    timing: "公式ページに目安時間の記載なし",
    after: "買取方法は LINE 上で担当者と相談して決める",
    note: "写真のみでも依頼可。買取査定以外の問い合わせは LINE では受け付けない",
    href: "https://gakkikaitori.co.jp/kaitori/line/",
  },
];

const FAQ = [
  {
    q: "LINE査定の金額で必ず買い取ってもらえますか？",
    a: `いいえ。確認した3社とも、LINEで出る金額は事前の目安としています。島村楽器は「査定結果は買取価格を保証するものではありません」、楽器の買取屋さんは「楽器の状態によって買取価格が事前お見積り金額と変わる場合」があると明記しています（${ASOF}確認）。最終的な金額は、現物を確認したうえで決まります。`,
  },
  {
    q: "型番がわからなくてもLINE査定できますか？",
    a: "できます。イシバシ楽器は「モデル名がわからない場合は画像だけでもOK」、楽器の買取屋さんは「全く分からない場合は写真のみでもOK」と案内しています。ただし型番やシリアル番号が写っているほど、事前の金額は正確になります。",
  },
  {
    q: "ピアノもLINEで査定できますか？",
    a: "島村楽器は、出張買取のみの大型商品のうち、電子ピアノ・アップライトピアノ・グランドピアノ・エレクトーンをLINE査定の対象にしています。防音室はLINE査定の対象外で、専用のWeb査定フォームから申し込みます。",
  },
  {
    q: "LINE査定のあと断ることはできますか？",
    a: "LINE査定は申し込みの前の目安を知るためのもので、金額に納得できなければ買取の申し込みに進まなければよい仕組みです。島村楽器・楽器の買取屋さんとも、金額に納得した場合に次の買取手続きへ進む流れを案内しています。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "楽器のLINE査定", href: "/articles/gakki-line-satei/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/gakki-line-satei/" },
  title: "楽器のLINE査定を3社で比較｜返答までの時間・出る金額の意味・送る写真【2026年12月】",
  description:
    "島村楽器・イシバシ楽器・楽器の買取屋さんの楽器LINE査定を公式ページで比較。返答の目安（当日〜2営業日）、出る金額が「上限額」か「見積もり」か、査定後の申し込み方法、送る写真のポイントを整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "楽器のLINE査定を3社で比較【2026年12月】",
    description: "楽器店3社のLINE査定の返答時間・金額の意味・申し込み方法を公式ページで比較。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "楽器のLINE査定を3社で比較｜返答までの時間・出る金額の意味・送る写真",
        datePublished: "2026-12-06",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/gakki-line-satei/",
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
          { "@type": "ListItem", position: 3, name: "楽器のLINE査定", item: "https://gakkikaitori-biyori.com/articles/gakki-line-satei/" },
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
          楽器のLINE査定を3社で比較｜返答までの時間・出る金額の意味・送る写真
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各社のLINE査定（LINE鑑定）の公式ページを確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            楽器のLINE査定は、写真を送るだけで買取金額の目安がわかるサービスです。島村楽器・イシバシ楽器・楽器の買取屋さんの3社を比べると、
            返答の目安は<strong>当日中〜2営業日以内</strong>で、出る金額の性格（上限額・鑑定額・見積もり）が少しずつ違います。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            3社に共通するのは、LINEの金額が<strong>確定した買取価格ではない</strong>点です。最終的な金額は、店頭・出張・宅配で現物を確認して決まります。
          </p>
        </div>

        <h2 id="hikaku" className="text-xl font-bold mt-12 mb-4">3社のLINE査定の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">出る金額</th>
                <th className="text-left px-3 py-3 font-medium">返答の目安</th>
                <th className="text-left px-3 py-3 font-medium">査定後の申し込み</th>
                <th className="text-left px-3 py-3 font-medium">注意点</th>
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
                  <td className="px-3 py-3 align-top leading-relaxed">{s.result}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{s.timing}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{s.after}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：島村楽器「LINE査定」、イシバシ楽器「LINE鑑定」、楽器の買取屋さん「LINE査定」の各公式ページ（{ASOF}確認）。表は当サイトが同じ項目にそろえたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          島村楽器が案内するのは「買取価格の上限額」です。現物の状態で下がることはあっても、LINEの金額より上がる前提ではない、と読める書き方です。
          イシバシ楽器は依頼の時間帯で返答が変わり、11時〜17時に送れば当日中に鑑定結果が届きます。楽器の買取屋さんは「大まかな買取お見積もり」としており、返答時間の目安は公式ページに書かれていません。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          <strong>年末年始のイシバシ楽器</strong>：12月31日は16時までの依頼分が当日中の返答、1月1日は LINE鑑定が休業、1月2日から通常営業です（公式ページ・2026年12月28日確認）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          査定後の進め方にも違いがあります。イシバシ楽器は、LINE鑑定のあと店頭・出張・宅配のどの方法でも申し込め、そのときに鑑定NO.を伝えます。
          島村楽器はLINEメニューの「買取の申し込み」から買取方法を選び、楽器の買取屋さんは買取方法を担当者とLINE上で相談して決めます。
        </p>

        <h2 id="photo" className="text-xl font-bold mt-12 mb-4">送る写真：3社の案内に共通する点</h2>
        <p className="text-sm leading-relaxed mb-4">3社の撮影の案内を突き合わせると、求められている写真は次の4種類にまとまります。</p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li><strong>全体</strong>：表と裏。1枚だけでなく角度を変えた複数枚（島村楽器・イシバシ楽器）</li>
          <li><strong>メーカー名・型番</strong>：ヘッドのロゴ、背面のラベル、保証書の型番欄（3社）</li>
          <li><strong>シリアル番号</strong>：わかれば正確な鑑定ができる（イシバシ楽器）</li>
          <li><strong>傷・付属品</strong>：傷やへこみの拡大、ケース・アダプター・ケーブルなどの付属品（3社）</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          ピントを合わせることは3社が、明るい場所で撮ることは島村楽器と楽器の買取屋さんが挙げています。写真の情報が足りないと、追加の写真を求められたり、現物確認が必要と返されたりします。
          島村楽器は、高額楽器・希少楽器は写真での査定が難しい場合があるとしています。
        </p>

        <h2 id="tsukaikata" className="text-xl font-bold mt-12 mb-4">LINE査定の使い分け</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-4">
          <li><strong>早く目安を知りたい</strong>：昼の時間帯ならイシバシ楽器（当日中）</li>
          <li><strong>ピアノ・エレクトーンなど大型の楽器</strong>：島村楽器（出張買取のみの大型商品もLINE査定の対象）</li>
          <li><strong>型番がまったくわからない</strong>：イシバシ楽器・楽器の買取屋さん（写真だけで依頼できると明記）</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          複数の業者にLINE査定を送り、金額と条件を比べてから申し込むこともできます。買取の申し込みから入金までの流れは
          <Link href="/articles/kaitori-nagare/" className="text-accent underline">楽器買取の流れ</Link>、
          査定額の見方は<Link href="/articles/satei-yomikata/" className="text-accent underline">査定額の読み方</Link>、
          送って売る方法は<Link href="/articles/gakki-takuhai-kaitori/" className="text-accent underline">楽器の宅配買取</Link>で解説しています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/kaitori-houhou-hikaku/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            買取方法（店頭・出張・宅配）を比べる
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
          currentSlug="gakki-line-satei"
          relatedSlugs={["kaitori-nagare", "satei-yomikata", "gakki-takuhai-kaitori", "kaitori-houhou-hikaku", "takaku-uru-kotsu", "gakki-no-kaitoriyasan"]}
        />
      </article>
    </>
  );
}
