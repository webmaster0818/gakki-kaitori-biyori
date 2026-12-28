import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 深夜02時の回）「ピアノ 下取り」。競合 sellpiano-highprc.net の queue から。
// /articles/piano-kaitori/ に GSC「ピアノ 下取り 相場」1回（67位）のみ＝重複扱いにせず、下取りと買取の違い（新品購入時の条件）に絞る。
// ⚠️ 事実は公式（2026-12-06 取得・2026-12-28 再取得で一致）：
//   島村楽器 https://www.shimamura.co.jp/used/gakki/acoustic-piano（下取と買取の定義・査定5%UPの条件・下取の流れ・支払い）
//   河合楽器製作所 よくあるご質問「ピアノを買い取ってほしい」（直営店で製造後の年数に応じた査定基準価格）
//   比較の買取専門業者は既存記事と同じ公式：ピアノプラザ /buy/・/faq/、タケモトピアノ /kaitori/
//   古いピアノの実績（2026-12-28 追加）：ピアノワン https://piano1.jp/item/old/ の実績83件のうちアップライト82件を製造年・メーカーで集計
// 島村の店舗ブログにある「下取り10%UP」等は期間・店舗限定の告知のため使わない（本体ページの記載だけ）。

const ASOF = "2026年12月28日";
const SHIMAMURA = "https://www.shimamura.co.jp/used/gakki/acoustic-piano";
const KAWAI_FAQ =
  "https://www.kawai.jp/support_faq/%E3%83%94%E3%82%A2%E3%83%8E%E3%82%92%E8%B2%B7%E3%81%84%E5%8F%96%E3%81%A3%E3%81%A6%E3%81%BB%E3%81%97%E3%81%84/";
const PP_BUY = "https://www.pianoplaza.co.jp/buy/";
const TAKEMOTO = "https://www.takemotopiano.com/kaitori/";

const P1_OLD = "https://piano1.jp/item/old/";
const OLD_ROWS: { k: string; n: string; range: string; med: string }[] = [
  { k: "ヤマハ 1980〜1984年製", n: "29件", range: "20,000〜205,000円", med: "95,000円" },
  { k: "ヤマハ 1970年代製", n: "40件", range: "2,000〜105,000円", med: "35,000円" },
  { k: "カワイ 1986〜1989年製", n: "4件", range: "2,000〜30,000円", med: "9,000円" },
];
const OLD_MODELS: { k: string; v: string }[] = [
  { k: "ヤマハ UX3（1983〜1984年製・5件）", v: "130,000〜205,000円" },
  { k: "ヤマハ U3A（1983〜1984年製・3件）", v: "135,000〜185,000円" },
  { k: "ヤマハ U3M（1980〜1982年製・4件）", v: "100,000〜120,000円" },
  { k: "ヤマハ YUS（1981〜1982年製・5件）", v: "45,000〜75,000円" },
  { k: "ヤマハ U3H（1977年製・6件）", v: "30,000〜55,000円" },
  { k: "ヤマハ U1M（1981〜1982年製・2件）", v: "20,000〜25,000円" },
  { k: "ヤマハ U1H（1972〜1979年製・8件）", v: "2,000〜10,000円" },
];

const COMPARE: { k: string; shita: string; kai: string }[] = [
  { k: "意味（島村楽器の定義）", shita: "新しく楽器を買うときに、お持ちの楽器を売ること", kai: "お持ちの楽器を売ること" },
  { k: "新しいピアノの購入", shita: "必要（下取りを申し込む店で購入）", kai: "不要" },
  { k: "査定額の上乗せ", shita: "島村楽器：買い替え時の下取は査定5%UP（グランドピアノは対象外）", kai: "島村楽器：同社で購入した商品は5%UP（購入から10年以内・保証書やレシートが必要／グランドピアノは対象外）" },
  { k: "引き取りの時期", shita: "新しいピアノの納品とあわせて引き上げ", kai: "申し込み後、エリアごとの訪問日に引き上げ" },
  { k: "代金の受け取り", shita: "購入代金と相殺。買取価格が購入額を上回る場合は全額を後日口座振込", kai: "引き取りの1週間後を目安に口座振込" },
];

const FAQ = [
  {
    q: "ピアノの下取りと買取はどう違いますか？",
    a: `島村楽器は、買取を「お持ちの楽器を売ること」、下取を「新しく楽器を買うときに、お持ちの楽器を売ること」と説明しています（${ASOF}確認）。下取りは新しいピアノの購入が前提で、査定額は購入代金に充てられます。`,
  },
  {
    q: "下取りにすると査定額は上がりますか？",
    a: "島村楽器は、買い替え時の下取は査定5%UPと案内しています。ただしグランドピアノは対象外です。買取専門の業者と比べるときは、5%上乗せした後の金額と、買取専門業者の提示額（運搬費の扱いを含む）を並べて比べてください。",
  },
  {
    q: "メーカーに下取りしてもらえますか？",
    a: "河合楽器製作所は、カワイのグランドピアノとアップライトピアノについて、製造後の年数に応じた査定基準価格で買取価格を提案し、査定は全国の直営店で受け付けると回答しています。製造年数が古いピアノや壊れているピアノは査定額が付かず、有料の廃棄処分になる可能性があるとも記載しています。",
  },
  {
    q: "40年前のピアノの買取相場はいくらですか？",
    a: `型番で大きく変わります。買取業者のピアノワンが古いピアノのページに載せている実績（${ASOF}確認）を当サイトで集計すると、1980〜1984年製のヤマハのアップライトは29件で20,000〜205,000円（中央値95,000円）、1986〜1989年製のカワイは4件で2,000〜30,000円でした。掲載された事例の集計で、相場そのものではありません。`,
  },
  {
    q: "古いピアノでも下取りしてもらえますか？",
    a: "島村楽器は、音が出ないなど通常の使用に支障があるものは買取できないとしています。カワイも古いピアノは査定額が付かない場合があると案内しています。値段が付かない場合は、引き取りの費用が発生するかどうかを先に確認してください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノの下取り", href: "/articles/piano-shitadori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-shitadori/" },
  title: "ピアノの下取りとは？買取との違い・査定5%UPの条件・メーカー直営店の査定を公式情報で確認【2026年12月】",
  description:
    "ピアノを買い替えるときの下取りについて、島村楽器の下取と買取の違い（査定5%UP・グランドは対象外・納品時の引き上げ・支払い）と、河合楽器製作所の直営店での買取査定を公式情報で整理。買取専門業者と比べるときの注意点も。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノの下取りとは？買取との違いと条件【2026年12月】",
    description: "楽器店とメーカーの公式情報で確認した、下取りと買取の違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノの下取りとは？買取との違い・査定5%UPの条件・メーカー直営店の査定を公式情報で確認",
        datePublished: "2026-12-06",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-shitadori/",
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
          { "@type": "ListItem", position: 3, name: "ピアノの下取り", item: "https://gakkikaitori-biyori.com/articles/piano-shitadori/" },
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
          ピアノの下取りとは？買取との違い・査定5%UPの条件・メーカー直営店の査定を公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に島村楽器・河合楽器製作所などの公式サイトを確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ピアノの<strong>下取り</strong>は、新しいピアノを買う店に、いま使っているピアノを売る方法です。査定額は購入代金に充てられ、古いピアノは新しいピアノの納品と同じ日に引き取られます。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            島村楽器は、買い替え時の下取は<strong>査定5%UP</strong>（グランドピアノは対象外）と案内しています。
            ただし、買い替えをしない場合や、より高い買取額を探したい場合は、買取専門業者の見積りと比べる価値があります。運搬費の扱いが業者ごとに異なるため、手元に残る金額でそろえて比べてください。
          </p>
        </div>

        <h2 id="diff" className="text-xl font-bold mt-12 mb-4">下取りと買取の違い（島村楽器の場合）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">項目</th>
                <th className="text-left px-3 py-3 font-medium">下取</th>
                <th className="text-left px-3 py-3 font-medium">買取</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.k} className="border-t border-warm-200">
                  <th className="text-left align-top px-3 py-3 bg-warm-50 font-medium whitespace-nowrap">{c.k}</th>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.shita}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.kai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：
          <a href={SHIMAMURA} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">島村楽器 アップライトピアノ・グランドピアノ 出張買取</a>
          （{ASOF}取得）。表は当サイトが下取と買取を同じ項目で並べたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          島村楽器の下取は、Web査定の結果に納得したら最寄りの店舗で新しい商品を購入し、同時に下取りを申し込む流れです。
          指定の引き上げ業者が、購入した商品の納品とあわせて下取りのピアノを引き取ります。買い替えの間にピアノが2台並ぶ期間や、ピアノがない期間を作らずに済む点が下取りの利点です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          下取・買取ともに無料出張の対象は全国（一部地域と離島は別料金）で、引き上げ先は本人確認ができる自宅住所に限られます（古物営業法による）。
          階段作業などの特殊作業は有料で、その代金は買取金額から差し引かれます。
          スタインウェイ・ベヒシュタイン・ベーゼンドルファーなどの輸入ピアノは、事前に訪問査定をする場合があります。
        </p>

        <h2 id="old" className="text-xl font-bold mt-12 mb-4">40年前のピアノはいくらで売れているか（買取実績の集計）</h2>
        <p className="text-sm leading-relaxed mb-4">
          下取りの査定額が安いか高いかを見るときは、買取業者が公開している実績が手がかりになります。ピアノワンが古いピアノのページに載せている実績から、アップライトを製造年ごとに集計しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">メーカー・製造年</th>
                <th className="text-left px-3 py-3 font-medium">件数</th>
                <th className="text-left px-3 py-3 font-medium">買取額の範囲</th>
                <th className="text-left px-3 py-3 font-medium">中央値</th>
              </tr>
            </thead>
            <tbody>
              {OLD_ROWS.map((r) => (
                <tr key={r.k} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{r.k}</td>
                  <td className="px-3 py-3 align-top">{r.n}</td>
                  <td className="px-3 py-3 align-top">{r.range}</td>
                  <td className="px-3 py-3 align-top">{r.med}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4">
          同じ年代でも型番で差が出ます。ヤマハの主な型番は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">型番</th>
                <th className="text-left px-3 py-3 font-medium">買取額の範囲</th>
              </tr>
            </thead>
            <tbody>
              {OLD_MODELS.map((r) => (
                <tr key={r.k} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{r.k}</td>
                  <td className="px-3 py-3 align-top">{r.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-10">
          集計元：<a href={P1_OLD} target="_blank" rel="nofollow noopener noreferrer" className="underline hover:text-accent">ピアノワン 古いピアノの買取</a>（{ASOF}取得）。掲載された事例だけの集計で、相場そのものではありません。同じページの参考表では、ヤマハ U1E・U1F（1970年製）やカワイ BL51（1975年製）などは「有料引取費用」と書かれ、引き取りに費用がかかる扱いです。
        </p>

        <h2 id="maker" className="text-xl font-bold mt-12 mb-4">メーカー（カワイ）の直営店での査定</h2>
        <p className="text-sm leading-relaxed mb-4">
          河合楽器製作所は、よくある質問「ピアノを買い取ってほしい」で、カワイのグランドピアノ・アップライトピアノについて
          <strong>製造後の年数に応じた査定基準価格</strong>で買取価格を提案していると回答しています。査定は全国の直営店が受け付け、最寄りの直営店の担当者が対応します。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          同じ回答で、製造年数が古いピアノや壊れているピアノは査定額が付かず、有料の廃棄処分になる可能性があること、その場合は取引先の処分業者を紹介することも記載されています（
          <a href={KAWAI_FAQ} target="_blank" rel="noopener noreferrer" className="text-accent underline">河合楽器製作所 よくあるご質問</a>
          ・{ASOF}確認）。カワイのピアノの売り方は<Link href="/articles/kawai-piano-kaitori/" className="text-accent underline">カワイピアノの買取</Link>にまとめています。
        </p>

        <h2 id="compare" className="text-xl font-bold mt-12 mb-4">買取専門業者と比べるときの注意点</h2>
        <p className="text-sm leading-relaxed mb-4">
          買い替えの予定がない場合は、下取りではなく買取専門業者に売ることになります。
          <a href={PP_BUY} target="_blank" rel="noopener noreferrer" className="text-accent underline">ピアノプラザ</a>
          は運搬費用を同社負担として提示額がそのまま受取額になり、査定の有効期限を1週間としています。
          <a href={TAKEMOTO} target="_blank" rel="noopener noreferrer" className="text-accent underline">タケモトピアノ</a>
          は引き取り当日に現金で支払う方式です（{ASOF}確認）。
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>下取り額は購入代金からの値引きとして示されることがあるため、「下取り額」と「新しいピアノの値引き」を分けて確認する</li>
          <li>査定5%UPなどの上乗せは、条件（購入履歴・グランドの扱い）を満たすかを確認する</li>
          <li>階段作業やクレーン作業の費用が査定額から差し引かれるかを、各社で同じ条件にそろえて比べる</li>
          <li>査定額の有効期限と、引き取り日までに金額が変わる条件を確認する</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">
          業者ごとの見積りの違いは<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>、
          運び出しの費用に関わる重さは<Link href="/articles/piano-omosa/" className="text-accent underline">ピアノの重さ</Link>で確認できます。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/piano-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            ピアノ買取の業者と相場を見る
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
          currentSlug="piano-shitadori"
          relatedSlugs={["piano-kaitori", "piano-uru-chuui", "kawai-piano-kaitori", "piano-plaza-kaitori", "takemoto-piano", "piano-omosa", "grand-piano-kaitori"]}
        />
      </article>
    </>
  );
}
