import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-01 20時の回）「ピアノ 売る 注意」。競合 pianocenter.jp の queue から。
// ⚠️ 本文の事実はすべて公式ページ（2026-12-01 取得）から。
//   三木楽器ピアノ買取センター https://piano.miki.co.jp/purchase/（見積りに必要な情報・当日減額の条件・FAQ）
//   タケモトピアノ https://www.takemotopiano.com/kaitori/ ・ https://www.takemotopiano.com/news/（迷惑メールの注意 2026.3.16）
//   ピアノの買取屋さん https://piano-kaitoriyasan.com/lp/
//   消費者庁 特定商取引法ガイド 訪問購入 https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/
//   同 施行令第34条の物品の具体例 https://www.no-trouble.caa.go.jp/pdf/20230421la02_10.pdf（ピアノ・楽器は具体例に記載なし＝当サイトが確認）
//   処分（自治体の扱い・無料引取）は /articles/piano-shobun/ に分けている。

const ASOF = "2026年12月1日";
const MIKI = "https://piano.miki.co.jp/purchase/";
const TAKEMOTO = "https://www.takemotopiano.com/kaitori/";
const TAKEMOTO_NEWS = "https://www.takemotopiano.com/news/";
const KAITORIYASAN = "https://piano-kaitoriyasan.com/lp/";
const CAA = "https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/";
const CAA34 = "https://www.no-trouble.caa.go.jp/pdf/20230421la02_10.pdf";

const COMPARE: { k: string; takemoto: string; miki: string; yasan: string }[] = [
  {
    k: "見積りに必要な情報",
    takemoto: "ブランド・機種名・製造番号・ペダルの本数・設置状況",
    miki: "種類・メーカー・機種・製造番号・ペダルの数（すべて必要）、設置階・エレベーターの有無・購入時の搬入方法",
    yasan: "事前の査定見積りで設置環境を把握すると記載",
  },
  {
    k: "引き取り当日の扱い",
    takemoto: "運搬専門スタッフが梱包して搬出し、当日に現金で支払い",
    miki: "申告どおりなら見積り額が下がることは原則なし。特殊な例は100台に1〜2台",
    yasan: "買取成立なら搬出時に現金",
  },
  {
    k: "追加費用が出る条件",
    takemoto: "搬出で大型重機などの特殊作業が発生する場合",
    miki: "階段・エレベーターを申告していない場合など",
    yasan: "クレーン専用車などの特殊作業、メーカー・モデル・状態による引き取り費用",
  },
  {
    k: "キャンセル",
    takemoto: "（公式サイトに記載なし）",
    miki: "当日の減額に納得できない場合、キャンセル料・出張費は請求しない",
    yasan: "見積り後のキャンセル可",
  },
];

const FAQ = [
  {
    q: "ピアノを売る前に何を調べておけばよいですか？",
    a: "メーカー・機種名（品番）・製造番号・ペダルの本数です。タケモトピアノ・三木楽器ピアノ買取センターとも見積りにこれらを求めています。アップライトは天板を開けた内側に品番と製造番号が並んで書かれていると、タケモトピアノが案内しています。あわせて設置階・エレベーターの有無・購入時の搬入方法（クレーンを使ったか）も控えてください。",
  },
  {
    q: "引き取り当日に査定額が下がることはありますか？",
    a: "三木楽器ピアノ買取センターは、申告した情報に間違いがなければ見積り額が下がることは原則ないとし、例外としてネズミの害・塗装膜のひび割れ・調律ピンのひどい錆・化粧板や合板の剥がれ・ハンマーフェルトの剥がれ・外装の極端な損傷や欠品を挙げています。こうした例は100台に1〜2台程度としています。",
  },
  {
    q: "消音装置付きのピアノは高く売れますか？",
    a: "三木楽器ピアノ買取センターは、消音装置はメーカーが修理用電子部品を長期には保有しないため、原則として評価の対象にならないとしています。ただし、製造から10年以内のピアノは消音装置が故障していてもプラスになる場合が多いとしています。",
  },
  {
    q: "自宅に来てもらう買取でもクーリング・オフはできますか？",
    a: "自宅での出張買取は、特定商取引法の「訪問購入」に当たります。消費者庁の案内では、契約書面を受け取った日から数えて8日以内であればクーリング・オフができ、その期間は品物の引渡しを拒むこともできます。規制の対象外となる物品は施行令第34条に列挙されていますが、当サイトが具体例を確認したところ、ピアノ・楽器は挙げられていませんでした。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノを売るときの注意点", href: "/articles/piano-uru-chuui/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-uru-chuui/" },
  title: "ピアノを売るときの注意点｜買取3社の見積り条件・当日減額の例・クーリング・オフ【2026年12月】",
  description:
    "ピアノを売る前に控えておく情報（品番・製造番号・ペダル数・搬出条件）、引き取り当日に減額される例、追加費用が出る条件、消音装置の評価、訪問購入のクーリング・オフを、買取業者3社の公式サイトと消費者庁の案内で整理しました。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノを売るときの注意点｜買取3社の見積り条件と当日減額の例【2026年12月】",
    description: "買取業者3社の公式の条件と、消費者庁の訪問購入の案内。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノを売るときの注意点｜買取3社の見積り条件・当日減額の例・クーリング・オフ",
        datePublished: "2026-12-01",
        dateModified: "2026-12-01",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-uru-chuui/",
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
          { "@type": "ListItem", position: 3, name: "ピアノを売るときの注意点", item: "https://gakkikaitori-biyori.com/articles/piano-uru-chuui/" },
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
          ピアノを売るときの注意点｜買取3社の見積り条件・当日減額の例・クーリング・オフ
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に、ピアノの出張買取を行う3社の公式サイトと消費者庁の特定商取引法ガイドを確認して記載しています。対象はアップライトピアノ・グランドピアノです。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ピアノの買取は、電話やフォームで伝えた情報をもとに見積りを出し、<strong>実物を見るのは引き取り当日</strong>という流れが一般的です。
            そのため、申告した品番・製造番号・搬出条件と実物が食い違うと、当日の減額や追加費用につながります。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            注意点は、①品番・製造番号・ペダル数を正確に伝える、②設置階・エレベーター・クレーン搬入の有無を伝える、③当日の減額とキャンセルの条件を事前に確認する、④訪問購入のクーリング・オフを知っておく、の4つです。
          </p>
        </div>

        <h2 id="compare" className="text-xl font-bold mt-12 mb-4">買取3社の条件を同じ項目で比べる</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">項目</th>
                <th className="text-left px-3 py-3 font-medium">タケモトピアノ</th>
                <th className="text-left px-3 py-3 font-medium">三木楽器ピアノ買取センター</th>
                <th className="text-left px-3 py-3 font-medium">ピアノの買取屋さん</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.k} className="border-t border-warm-200">
                  <th className="text-left align-top px-3 py-3 bg-warm-50 font-medium whitespace-nowrap">{r.k}</th>
                  <td className="px-3 py-3 align-top leading-relaxed">{r.takemoto}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{r.miki}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{r.yasan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          出典：
          <a href={TAKEMOTO} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">タケモトピアノ ピアノ買取</a>・
          <a href={MIKI} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">三木楽器ピアノ買取センター</a>・
          <a href={KAITORIYASAN} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノの買取屋さん</a>
          （{ASOF}取得）。「記載なし」は当サイトが公式サイトで該当する記載を見つけられなかったことを示します。
        </p>

        <h2 id="info" className="text-xl font-bold mt-12 mb-4">注意点1：品番・製造番号・ペダル数を正確に伝える</h2>
        <p className="text-sm leading-relaxed mb-4">
          タケモトピアノは、アップライト・グランドとも天板を開けた内側に品番と製造番号（4〜7桁）が並んで記載されていると案内し、品番に含まれるアルファベット（U1H・U3H・U30A など）も必ず含めるよう求めています。
          同じ U1 系でも、三木楽器ピアノ買取センターの標準買取価格一覧では U1H（昭和55年〜）が「〜無料」、U1A（昭和59年〜）が4万円程度と分かれています。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          ヤマハのピアノは、製造番号から製造年を調べられます。手順は
          <Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハピアノの製造番号</Link>
          にまとめています。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">注意点2：搬出の条件を申込み時に伝える</h2>
        <p className="text-sm leading-relaxed mb-10">
          三木楽器ピアノ買取センターの申込みフォームには、建物の種類・エレベーターの有無・設置階・購入時の搬入方法（階段・エレベーター・クレーン）を入れる欄があり、階段やエレベーターについて知らせていない場合は追加料金が発生する場合があるとしています。
          トラック備え付けの小型クレーンが使えない場合は、大型クレーンや人力での引き取りになり、事前の下見が必要になると説明しています。
          ピアノの買取屋さんも、高層階や設置環境によっては費用が発生する場合があるとし、別途費用がかかる場合は事前に提示すると記載しています。
        </p>

        <h2 id="day" className="text-xl font-bold mt-12 mb-4">注意点3：当日の減額とキャンセルの条件</h2>
        <p className="text-sm leading-relaxed mb-4">
          三木楽器ピアノ買取センターは、申告した情報（メーカー・品番・製造番号・ペダルの本数・状態・搬出方法）に間違いがなければ、見積り額が下がることは原則ないとしています。例外として挙げているのは次の6つで、100台に1〜2台程度としています。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-1 mb-4">
          <li>ネズミの害</li>
          <li>塗装膜のひび割れ</li>
          <li>調律ピンのひどい錆</li>
          <li>化粧板や下地・合板の剥がれ</li>
          <li>ハンマーフェルトの剥がれ</li>
          <li>外装の極端な損傷やパーツの欠品</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          反対に、すり傷・カビ・鍵盤のシールやマジック書き・鍵盤フタの打ち傷は修理できるため問題ないとしています。減額に納得できない場合はキャンセルでき、キャンセル料や出張費は請求しないとされています。
          消音装置は、修理用電子部品の保有期間の関係で原則として評価の対象外です（製造10年以内はプラスになる場合が多いとしています）。
        </p>

        <h2 id="law" className="text-xl font-bold mt-12 mb-4">注意点4：訪問購入のルールとクーリング・オフ</h2>
        <p className="text-sm leading-relaxed mb-4">
          自宅に来てもらう出張買取は、特定商取引法の「訪問購入」に当たります。消費者庁の
          <a href={CAA} target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法ガイド</a>
          では、次のルールが示されています。
        </p>
        <ul className="list-disc pl-6 text-sm leading-relaxed space-y-2 mb-4">
          <li>依頼していない人への飛び込み勧誘や、査定の依頼を超えた勧誘は禁止（不招請勧誘の禁止）</li>
          <li>事業者は、購入価格・代金の支払時期・クーリング・オフに関する事項などを書いた書面を渡さなければならない</li>
          <li>書面を受け取った日から数えて8日以内であればクーリング・オフができ、その間は品物の引渡しを拒むことができる</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4">
          規制の対象外となる物品は施行令第34条で定められています。消費者庁の
          <a href={CAA34} target="_blank" rel="noopener noreferrer" className="text-accent underline">物品の具体例</a>
          は、自動車・家庭用電気機械器具（携行が容易なものを除く）・家具・書籍・有価証券・レコードやCD等の6種類で、当サイトが確認した範囲では<strong>ピアノ・楽器は挙げられていません</strong>。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          また、タケモトピアノは2026年3月16日に、同社のメールアドレスをかたる迷惑メールへの注意を公式サイトで呼びかけています（
          <a href={TAKEMOTO_NEWS} target="_blank" rel="noopener noreferrer" className="text-accent underline">お知らせ</a>
          ）。業者からの連絡は、公式サイトに載っている電話番号や申込みフォームの返信かどうかを確かめてください。訪問買取のトラブル事例は
          <Link href="/articles/gakki-kaitori-sagi/" className="text-accent underline">楽器買取のトラブル事例</Link>
          にまとめています。
        </p>

        <p className="text-sm leading-relaxed mb-8">
          売らずに手放す場合（自治体の扱い・無料で引き取られる機種）は<Link href="/articles/piano-shobun/" className="text-accent underline">ピアノの処分方法と費用</Link>、
          業者の比較は<Link href="/articles/piano-kaitori/" className="text-accent underline">ピアノ買取の記事</Link>をご覧ください。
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
          currentSlug="piano-uru-chuui"
          relatedSlugs={["piano-kaitori", "piano-shobun", "yamaha-piano-seizou-bangou", "gakki-kaitori-sagi", "piano-no-kaitoriyasan", "grand-piano-kaitori", "piano-shitadori", "kaitori-zamurai-piano"]}
        />
      </article>
    </>
  );
}
