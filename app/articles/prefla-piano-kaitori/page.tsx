import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-12 深夜02時の回）「プリフラ 評判」。競合 wooc.co の queue から。
// /articles/takemoto-piano/・/articles/grand-gallery-kaitori/ と同じ型（業者を知る）。title に「評判」は入れない。
// 口コミ・評価は載せない（同社サイトの「お客様の声」・査定員の紹介も転載しない）。ピアノ買取に関わる条件だけを扱う。
// ⚠️ 事実はすべて公式サイト kaitori-prince.com（2026-12-12 取得・HTMLコメントと script は除外）から：
//   /company/（会社概要・古物商許可・事業所一覧・沿革）
//   /piano/（ピアノ買取の対象・買取できないピアノ・参考価格表・流れ・本人確認書類・対応エリア・FAQ）
//   /faq/（未成年・法人・持ち込み・遠隔査定・運搬費・支払い）
//   トップ（年末年始休業・満足度調査の注記）
//   運営会社サイト https://tso-inc.jp/
// 三木楽器の標準買取価格は https://piano.miki.co.jp/purchase/（2026-12-12 取得）。
// 「満足度No.1」は同社の表示（Webアンケート）として注記つきで扱う。
// 「プリンスフラワー」の表記は公式サイトで確認できない＝旧名称は書かない（沿革の「2023年5月 出張買取事業を『プリフラ』に改題」のみ）。

const ASOF = "2026年12月12日";
const TOP = "https://kaitori-prince.com/";
const COMPANY_URL = "https://kaitori-prince.com/company/";
const PIANO = "https://kaitori-prince.com/piano/";
const FAQ_URL = "https://kaitori-prince.com/faq/";
const TSO = "https://tso-inc.jp/";
const MIKI = "https://piano.miki.co.jp/purchase/";
const CAA = "https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/";

const COMPANY: { k: string; v: string }[] = [
  { k: "サービス名", v: "出張買取のプリフラ（「プリフラ」は株式会社TSOの登録商標と記載）" },
  { k: "運営会社", v: "株式会社TSO" },
  { k: "本社", v: "東京都新宿区新宿1丁目（新宿本社）" },
  { k: "設立", v: "2016年1月25日（東京都板橋区で創業。2022年10月に本社機能を新宿区へ移転）" },
  { k: "資本金", v: "1,000万円（2022年2月に増資）" },
  { k: "従業員数", v: "300名（パート・アルバイト含む・2024年9月時点の記載。沿革には2025年12月に300名を突破とある）" },
  { k: "古物商許可", v: "東京都公安委員会 第305551604692号" },
  { k: "事業所", v: "会社概要の事業所一覧に、新宿本社と支店27か所（札幌〜福岡）など" },
  { k: "名称の変遷", v: "沿革に「2023年5月 出張買取事業を『プリフラ』に改題」" },
];

const TERMS: { k: string; v: string }[] = [
  { k: "対象", v: "アップライト・グランドピアノ・電子ピアノ。取扱ブランドの例にヤマハ・カワイ・スタインウェイ・ベーゼンドルファー・C.ベヒシュタインなど12ブランド" },
  { k: "買取できる例", v: "音の出ない箇所がある・倉庫に置きっぱなし・2階にある・獣害や水害があるかもしれない・自動装置付き・50年前のピアノ" },
  { k: "買取できない例", v: "水没したピアノ・本人のものではないピアノ・蓋や天屋根が無いなど修理不可能な損傷・搬出経路がふさがり搬出できないピアノ" },
  { k: "対応エリア", v: "38都道府県（離島・一部地域を除く）。青森・秋田・山形・鳥取・島根・高知・大分・宮崎・沖縄は一覧にない（エリア外でも相談に乗れることが多いと記載）" },
  { k: "査定の方法", v: "査定員が自宅を訪問して現物を確認。LINE・メールは予約の窓口で、写真などでの遠隔査定は不可。実店舗がないため持ち込みも不可" },
  { k: "費用", v: "出張料・査定料・キャンセル料は無料。運搬費が発生する場合は運搬費を加味した買取金額を提示し、後から追加請求はしないと記載" },
  { k: "支払い", v: "原則1,000万円以内ならその場で現金。現金か銀行振込を選べる" },
  { k: "引き取り", v: "可能な限り当日。大きな品物は平均1週間前後かかると記載" },
  { k: "利用できない人", v: "19歳以下・法人・個人事業主の依頼は受けない。会社・事業所への訪問も不可" },
  { k: "受付", v: "電話・メール・LINE。電話は8:00〜20:00（年末年始 12/29〜1/2 は休業）" },
];

// /piano/「ピアノの買取価格表（参考価格）」と三木楽器「標準買取価格一覧」から同じ型番を抜粋（2026-12-12 取得）
const PRICE_ROWS: { model: string; prefla: string; miki: string }[] = [
  { model: "ヤマハ U1H", prefla: "5万〜7万円", miki: "〜無料（昭和47年〜・50年〜・55年〜の3区分とも）" },
  { model: "ヤマハ U1A", prefla: "5万〜7万円", miki: "3万円程度（昭和57年〜）・4万円程度（昭和59年〜）" },
  { model: "ヤマハ U3H", prefla: "5万〜7万円", miki: "3万〜6万円程度（昭和47年〜55年〜の4区分）" },
  { model: "ヤマハ U3A", prefla: "9万〜11万円", miki: "10万円程度（昭和57年〜）・11万円程度（昭和59年〜）" },
  { model: "ヤマハ U30A", prefla: "9万〜11万円", miki: "17万円程度（平成1年〜）" },
];

const FAQ = [
  {
    q: "プリフラの運営会社と古物商許可は？",
    a: `会社概要に、株式会社TSO（東京都新宿区・2016年1月設立）、古物商許可番号 東京都 第305551604692（東京都公安委員会）と記載されています（${ASOF}確認）。沿革では、2023年5月に出張買取事業の名称を「プリフラ」に改めています。`,
  },
  {
    q: "電話や写真でピアノの査定額を出してもらえますか？",
    a: "よくある質問では、LINEやメールは予約受付用の窓口で、遠隔査定はできないとしています。査定員が自宅に訪問し、現物を見て金額を提示する流れです。機種名と製造番号で電話見積りを出すピアノ専門の買取業者とは、ここが大きく違います。",
  },
  {
    q: "金額を見てから断れますか？費用はかかりますか？",
    a: "出張料・査定料・キャンセル料は無料で、金額を見てから売るかどうかを決められると記載されています。その場で決めず、後日の連絡でも問題ないとしています。",
  },
  {
    q: "ピアノの運び出しの費用は別にかかりますか？",
    a: "運搬費が発生する場合は、運搬費を加味した買取金額を提示し、後から追加で請求することはないと記載されています。金額の内訳（運搬費をいくら差し引いたか）を知りたい場合は、査定のときに確認してください。",
  },
  {
    q: "売ったあとで取り消せますか？",
    a: "自宅での出張買取は特定商取引法の「訪問購入」に当たり、消費者庁の案内では、契約書面を受け取った日から8日以内であればクーリング・オフができ、その期間は品物の引渡しを拒むこともできます。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "プリフラのピアノ買取", href: "/articles/prefla-piano-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/prefla-piano-kaitori/" },
  title: "プリフラのピアノ買取とは？運営会社・古物商許可・訪問査定の条件を公式情報で確認【2026年12月】",
  description:
    "出張買取のプリフラ（株式会社TSO）のピアノ買取について、会社概要・古物商許可・対応エリア・訪問査定と支払いの条件・買取できないピアノ・参考価格表を公式情報で整理。ピアノ専門の買取業者との違いも掲載。",
  openGraph: {
    images: ["/og-image.png"],
    title: "プリフラのピアノ買取とは？運営会社・古物商許可・訪問査定の条件【2026年12月】",
    description: "公式サイトに記載の会社概要とピアノ買取の条件、ピアノ専門業者との違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "プリフラのピアノ買取とは？運営会社・古物商許可・訪問査定の条件を公式情報で確認",
        datePublished: "2026-12-12",
        dateModified: "2026-12-12",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/prefla-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "プリフラのピアノ買取", item: "https://gakkikaitori-biyori.com/articles/prefla-piano-kaitori/" },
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
          プリフラのピアノ買取とは？運営会社・古物商許可・訪問査定の条件を公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に
          <a href={TOP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
            プリフラ 公式サイト
          </a>
          を確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            プリフラは、東京都新宿区に本社を置く<strong>株式会社TSO</strong>（2016年設立）の出張買取サービスです。
            ピアノ専門ではなく、家電・骨董品・楽器・ブランド品など20以上の品目を扱う総合の出張買取で、ピアノはその品目の1つです。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノ専門の買取業者との一番の違いは、<strong>電話や写真では査定せず、査定員が自宅に来て現物を見てから金額を出す</strong>ことです。
            出張料・査定料・キャンセル料は無料で、金額に納得すれば原則その場で現金で支払われます。対応エリアは38都道府県です。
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
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">会社概要</a>・
          <a href={TSO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">株式会社TSO</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          公式サイトのトップと会社概要には「出張買取サービス部門 総合顧客満足度No.1」の表示があります。注記によると、日本マーケティングリサーチ機構による2025年7月期のWebアンケート（n数1,000）の結果で、同社自身が「効果効能等や優位性を保証するものではございません」と書き添えています。
          また会社概要には、プリフラを装ったサイトや業者が報告されているとして注意を呼びかける記載と、「お客様の許可なく、ご自宅にご訪問することは一切行っておりません」という記載があります。予約していない訪問を受けた場合は、公式の電話番号（会社概要に記載）に確認してください。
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
          <a href={PIANO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取</a>・
          <a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">よくある質問</a>・
          <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">会社概要</a>
          （{ASOF}取得）。条件は変更されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ピアノ買取ページには「関東一円無料出張」とも書かれていますが、よくある質問の訪問可能エリアは関東を含む38都道府県です。トップのお知らせでは、2026年9月に富山県・福井県、10月に北海道函館エリア・長崎県の対応を始めたとしています。
          査定当日は、古物営業法に基づく本人確認のため、運転免許証・マイナンバーカード・パスポート・在留カード・住民票（発行から3か月以内の原本）などのいずれかが必要です。機種名と製造番号はアップライトなら天屋根、グランドなら大屋根を開けた内側で確認できると案内されています。ヤマハは
          <Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年を調べられます</Link>。
        </p>

        <h2 id="price" className="text-xl font-bold mt-12 mb-4">参考価格表の見方（三木楽器の標準買取価格と並べた例）</h2>
        <p className="text-sm leading-relaxed mb-4">
          プリフラのピアノ買取ページには、ヤマハ・カワイのアップライトとグランドの「買取価格表（参考価格）」が型番ごとに載っています。実際の金額は現物の査定後に提示するとされています。
          同じ型番について、製造年ごとに標準買取価格を出している三木楽器ピアノ買取センターの一覧と並べると次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead>
              <tr className="bg-warm-50 border-b border-warm-200">
                <th className="text-left px-4 py-3 font-medium">型番</th>
                <th className="text-left px-4 py-3 font-medium">プリフラ 参考価格</th>
                <th className="text-left px-4 py-3 font-medium">三木楽器 標準買取価格（製造年の目安）</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((r) => (
                <tr key={r.model} className="border-b border-warm-200 last:border-0">
                  <td className="px-4 py-3 whitespace-nowrap">{r.model}</td>
                  <td className="px-4 py-3">{r.prefla}</td>
                  <td className="px-4 py-3 leading-relaxed">{r.miki}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">
          出典：
          <a href={PIANO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">プリフラ ピアノ買取</a>・
          <a href={MIKI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a>
          （いずれも{ASOF}取得）。どちらも各社が掲示した目安で、査定額を約束するものではありません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          プリフラの参考価格は型番ごとに1つの幅で、製造年による区分はありません。三木楽器の一覧は同じ型番でも製造年で金額が分かれ、U1H は「〜無料」です。
          また、プリフラの金額は運搬費が発生する場合にそれを加味した金額とされているため、表の幅どおりに受け取れるとは限りません。
          ピアノ買取ページには「他社の買取金額との比較」の表もありますが、比較先はA社・B社と表示されていて社名や比較の条件は書かれていません。金額を比べるときは、ほかの業者からも同じ機種・製造番号で見積りを取るのが確実です。
          三木楽器の条件は<Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器の買取の記事</Link>にまとめています。
        </p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ピアノ専門の買取業者との違い</h2>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>
            見積りの出し方：
            <Link href="/articles/takemoto-piano/" className="text-accent underline">タケモトピアノ</Link>・
            <Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリー</Link>
            などのピアノ専門業者は、機種名・製造番号・ペダル数・設置状況などを伝えて、電話やフォームで見積りを受ける流れです。プリフラは査定員の訪問で金額が決まります。
          </li>
          <li>
            運び出し：プリフラは訪問した査定員が金額を提示し、大きな品物の引き取りは平均1週間前後かかるとしています。運搬費は買取金額に含めて提示されます。
          </li>
          <li>
            ほかの品目：総合の出張買取なので、ピアノと一緒に楽器・オーディオ・家具などを同じ訪問で見てもらえます（品目一覧に楽器・オーディオ・家具・レコードなど）。
          </li>
          <li>
            対応エリア：プリフラは38都道府県（エリア外でも相談に乗れることがあると記載）、タケモトピアノとグランドギャラリーは全国47都道府県を対応エリアとしています（一部地域・離島は断る場合や相談の場合あり）。
          </li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          自宅での出張買取は特定商取引法の「訪問購入」に当たります。
          <a href={CAA} target="_blank" rel="noopener noreferrer" className="text-accent underline">消費者庁の案内</a>
          では、契約書面を受け取った日から8日以内であればクーリング・オフができ、その期間は品物の引渡しを拒むこともできます。
          申し込む前の確認事項は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>、
          不審な業者の見分け方は<Link href="/articles/gakki-kaitori-sagi/" className="text-accent underline">楽器買取の詐欺・トラブルの記事</Link>にまとめています。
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
          currentSlug="prefla-piano-kaitori"
          relatedSlugs={["piano-kaitori", "takemoto-piano", "grand-gallery-kaitori", "miki-gakki-kaitori", "piano-uru-chuui", "piano-plaza-kaitori", "denshi-piano-kaitori", "gakki-kaitori-sagi"]}
        />
      </article>
    </>
  );
}
