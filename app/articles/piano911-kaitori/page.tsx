import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-06 深夜04時の回）「ピアノ買取911」。競合 sellpiano-highprc.net の queue から（競合の文章・構成は見ていない）。
// 公式の会社情報・条件ガイドの型（piano-plaza-kaitori・grand-gallery-kaitori と同じ）。口コミ・評価は載せない（公式の「お客様の声」も転載しない）。
// ⚠️ 事実はすべて公式（2026-12-06 取得）：
//   会社案内 https://piano911.jp/company/（運営 センチュリー・オー・カンパニー・千葉県公安委員会 第441210001041号）
//   ピアノ買取について https://piano911.jp/usp/（ヤマハ・カワイのアコースティックピアノのみ・北海道/沖縄/離島を除く・引取運搬無料・現金払い・3〜4日）
//   買取実績 https://piano911.jp/jisseki/（一覧1ページ目の12件の地域・年代を当サイトが数えた）／寄贈 https://piano911.jp/kizou/
//   比較の相手：ヤマハピアノサービス https://www.yamahapianoservice.co.jp/kaitori/・ピアノワン https://piano1.jp/flow/
const ASOF = "2026年12月29日";
const FAQ = [
  {
    q: "ピアノ買取911はどこの会社ですか？",
    a: "公式サイトの会社案内では、運営はセンチュリー・オー・カンパニー（代表者 小川世紀）、本社は千葉県長生郡一宮町、古物商許可は千葉県公安委員会 第441210001041号です。"
  },
  {
    q: "ヤマハ・カワイ以外のピアノも売れますか？",
    a: "売れません。公式サイトは「ヤマハ・カワイだけしか買取りません」とし、ほかのメーカーのピアノ、電子ピアノ、エレクトーン、オルガンを買い取れないものに挙げています。"
  },
  {
    q: "北海道や沖縄でも利用できますか？",
    a: "対象外です。公式サイトは、北海道・沖縄・離島を除く全国を対象としています。"
  },
  {
    q: "代金はいつ受け取れますか？",
    a: "引取日に、査定額と同額をその場で現金で支払うと案内しています。電話で伝えた内容が実際と大きく違う場合や、特殊作業が加わる場合は、金額が変わることがあります。"
  },
  {
    q: "ピアノ買取911の買取価格はいくらですか？",
    a: "公式サイトの買取実績に買取額の記載はなく、電話で査定額が決まります。比べる目安として、別会社のピアノワンが公開する1都3県の実績では、アップライトの中央値がヤマハ73件で70,000円、カワイ35件で5,000円でした（2026年12月29日に当サイトが集計）。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano911-kaitori/" },
  title: "ピアノ買取911とは？ヤマハ・カワイ専門の条件・対応地域・支払い方法を公式情報で確認【2026年12月】",
  description: "ピアノ買取911（センチュリー・オー・カンパニー）の買取条件を公式サイトで確認。対象はヤマハ・カワイのアコースティックピアノのみ、北海道・沖縄・離島は対象外、引取日に現金払い。他社との条件の違いも整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノ買取911とは？ヤマハ・カワイ専門の条件・対応地域【2026年12月】",
    description: "運営会社・買取できるピアノ・支払い方法を公式情報で確認。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノ買取911の買取条件", href: "/articles/piano911-kaitori/" },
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

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノ買取911とは？ヤマハ・カワイ専門の買取条件と対応地域",
        datePublished: "2026-12-06",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano911-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ピアノ買取911の買取条件", item: "https://gakkikaitori-biyori.com/articles/piano911-kaitori/" },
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
          ピアノ買取911とは？ヤマハ・カワイ専門の買取条件と対応地域
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に公式サイトを確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">ピアノ買取911は、センチュリー・オー・カンパニーが運営するピアノ買取サービスです（<a href="https://piano911.jp/company/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 会社案内</a>）。本社は千葉県長生郡一宮町、総合受付は東京都中央区日本橋人形町にあります。</p>
          <p className="text-sm leading-relaxed mb-0">買い取るのは<strong>ヤマハとカワイのアコースティックピアノだけ</strong>です。電子ピアノ・エレクトーン・他メーカーのピアノは対象外で、北海道・沖縄・離島も対象外です。査定は電話で行い、引取日に査定額と同額を現金で支払うと案内しています。</p>
        </div>

        <h2 id="price" className="text-xl font-bold mt-12 mb-4">査定額を比べる目安：ヤマハ・カワイの買取額（別会社の公開実績）</h2>
        <p className="text-sm leading-relaxed mb-4">
          ピアノ買取911の公式サイトの買取実績には、買取額の記載がありません。電話で出た金額を比べられるように、<strong>別会社のピアノワン</strong>が公開する東京・神奈川・千葉・埼玉の買取実績から、アップライト108件をメーカーと製造年で集計しました。ピアノ買取911の買取額ではありません。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">メーカー・製造年</th>
                <th className="text-left px-3 py-3 font-medium">件数</th>
                <th className="text-left px-3 py-3 font-medium">中央値</th>
                <th className="text-left px-3 py-3 font-medium">範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ（全体）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">73件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">70,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜415,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1979年以前</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">19件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">30,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜70,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1980年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">24件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">97,500円</td>
                <td className="px-3 py-3 leading-relaxed">10,000〜250,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・1990年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">23件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">150,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜415,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">ヤマハ・2000年以降</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">3件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">60,000円</td>
                <td className="px-3 py-3 leading-relaxed">30,000〜290,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">カワイ（全体）</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">35件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">5,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜60,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">カワイ・1980年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">13件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">8,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜40,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">カワイ・1990年代</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">13件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">4,000円</td>
                <td className="px-3 py-3 leading-relaxed">1,000〜50,000円</td>
              </tr>
              <tr className="border-t border-warm-200 align-top">
                <td className="px-3 py-3 leading-relaxed font-medium">カワイ・2000年以降</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">8件</td>
                <td className="px-3 py-3 leading-relaxed whitespace-nowrap">12,500円</td>
                <td className="px-3 py-3 leading-relaxed">2,000〜60,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          集計元：ピアノワンの<a href="https://piano1.jp/tokyo/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">東京</a>・<a href="https://piano1.jp/kanagawa/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">神奈川</a>・<a href="https://piano1.jp/chiba/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">千葉</a>・<a href="https://piano1.jp/saitama/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">埼玉</a>の買取実績（2026年12月30日取得）。グランドピアノと、利用者が費用を支払う「有料引取費用」の1件（千葉県君津市・U1G・1973年製）は除きました。製造年の記載がない実績は「全体」にだけ含めています。公開された事例だけの集計で、相場そのものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ヤマハは1990年代製が高く、1979年以前の製造でも値段が付いています。カワイは半数が5,000円以下です。同じ年代でも機種と状態で大きく変わるため、型番と製造番号を伝えて2社以上の金額を比べてください。
        </p>

        <h2 id="company" className="text-xl font-bold mt-12 mb-4">運営会社（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">運営会社</td>
                <td className="px-3 py-3 leading-relaxed">センチュリー・オー・カンパニー</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">代表者</td>
                <td className="px-3 py-3 leading-relaxed">小川世紀</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">本社</td>
                <td className="px-3 py-3 leading-relaxed">千葉県長生郡一宮町一宮2555-5</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">総合受付</td>
                <td className="px-3 py-3 leading-relaxed">東京都中央区日本橋人形町3丁目6-8 7F</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">事業内容</td>
                <td className="px-3 py-3 leading-relaxed">ピアノ買取、修理、再生</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">古物商許可</td>
                <td className="px-3 py-3 leading-relaxed">千葉県公安委員会 第441210001041号</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">出典：<a href="https://piano911.jp/company/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取911 会社案内</a>（{ASOF}取得）。公式サイトの会社案内に設立年・資本金の記載はありません。</p>

        <h2 id="terms" className="text-xl font-bold mt-12 mb-4">買取できるピアノ・できないピアノ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">区分</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">買い取る</td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ・カワイのアコースティックピアノ。古いもの、音がずれているもの、傷があるものも可</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">相談</td>
                <td className="px-3 py-3 leading-relaxed">ペットやネズミによる被害があるピアノ</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">買い取らない</td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ・カワイ以外のピアノ／電子・電気ピアノ、キーボード、エレクトーン、オルガン／解体・分解したピアノ／ペットやネズミによる大きな傷があるピアノ</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap">地域</td>
                <td className="px-3 py-3 leading-relaxed">東京・神奈川・千葉・埼玉を中心に全国。北海道・沖縄・離島は対象外</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href="https://piano911.jp/usp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取911 ピアノ買取について</a>（{ASOF}取得）。</p>
        <p className="text-sm leading-relaxed mb-10">メーカーをヤマハ・カワイに絞っている点が、この業者のいちばん大きな特徴です。ディアパソン・アポロ・輸入ピアノなどは最初から対象外のため、ほかのメーカーのピアノは別の業者に見積りを依頼する必要があります。</p>

        <h2 id="flow" className="text-xl font-bold mt-12 mb-4">査定から支払いまでの流れ</h2>
        <p className="text-sm leading-relaxed mb-4">公式サイトの流れは、電話でピアノの情報を伝える→その電話で査定額が決まる→引取日を決める→ピアノ専門の運送スタッフが引き取り、その場で現金を支払う、の順です。引き取りは「おおよそ3〜4日」で伺うと案内しています。</p>
        <p className="text-sm leading-relaxed mb-10">査定・引取り・運搬の費用は無料で、査定額から差し引かないと明記しています。ただし、搬出に特殊な作業が必要な場合は別に費用がかかることがあり、電話で伝えた内容が実際と大きく違う場合は、査定額を保証する対象から外れます。電話の前に、ピアノの型番・製造番号・設置階・搬出経路を確かめておくと、伝え漏れを防げます。</p>

        <h2 id="record" className="text-xl font-bold mt-12 mb-4">公開されている買取実績の傾向</h2>
        <p className="text-sm leading-relaxed mb-4"><a href="https://piano911.jp/jisseki/" target="_blank" rel="noopener noreferrer" className="text-accent underline">買取実績の一覧</a>の1ページ目（12件）を当サイトが数えたところ、所在地は横浜市・栃木県・群馬県・埼玉県が3件ずつで、すべて関東でした。製造年が書かれたものは1985年製・1987年製・1989年製・1990年代製など、1980〜1990年代のピアノが中心です。</p>
        <p className="text-sm leading-relaxed mb-10">実績の各記事には金額が載っていません。金額を比べたい場合は、<a href="#price" className="text-accent underline">ピアノワンの公開実績の集計</a>と見比べてください。</p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">対象メーカー</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">支払い</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">対象外の地域</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano911.jp/usp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノ買取911</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ・カワイのみ</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金</td>
                <td className="px-3 py-3 leading-relaxed">北海道・沖縄・離島</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://www.yamahapianoservice.co.jp/kaitori/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ヤマハピアノサービス</a></td>
                <td className="px-3 py-3 leading-relaxed">ヤマハ製のみ</td>
                <td className="px-3 py-3 leading-relaxed">引取後1週間〜10日で振込</td>
                <td className="px-3 py-3 leading-relaxed">なし（北海道・沖縄・一部離島は運送費が割高）</td>
              </tr>
              <tr className="border-t border-warm-200">
                <td className="px-3 py-3 align-top whitespace-nowrap"><a href="https://piano1.jp/flow/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノワン</a></td>
                <td className="px-3 py-3 leading-relaxed">国産・輸入とも</td>
                <td className="px-3 py-3 leading-relaxed">引取時に現金（50万円以上は振込の場合あり）</td>
                <td className="px-3 py-3 leading-relaxed">記載なし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">{ASOF}に各社の公式サイトを確認し、当サイトが同じ項目にそろえたものです。各社の詳しい条件は<Link href="/articles/yamaha-piano-service-kaitori/" className="text-accent underline">ヤマハピアノサービスの買取</Link>・<Link href="/articles/piano1-kaitori/" className="text-accent underline">ピアノワンの買取</Link>にまとめています。</p>
        <p className="text-sm leading-relaxed mb-10">ヤマハ・カワイのピアノであれば、ピアノ買取911を含めて複数の業者に同じ情報で見積りを取ると、金額と条件を比べられます。見積りの前に<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハの製造番号</Link>で年式を確かめておくと、各社の回答を比べやすくなります。</p>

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
          currentSlug="piano911-kaitori"
          relatedSlugs={["piano-kaitori", "yamaha-piano-seizou-bangou", "piano-no-kaitoriyasan", "piano-plaza-kaitori", "grand-gallery-kaitori", "piano-uru-chuui", "piano-shobun"]}
        />
      </article>
    </>
  );
}
