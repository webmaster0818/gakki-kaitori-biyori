import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-10 深夜02時の回）「エピフォン レスポール 買取」。競合 trade-mania.com の queue から（競合の文章・構成は見ていない）。
// /articles/epiphone-kaitori/（ブランド全体）と重ならないよう、レスポールの型番だけを島村楽器の掲示買取価格で集計する。
// ⚠️ 一次情報：島村楽器「買取価格検索」型番 "Les Paul"（2026-12-30 再取得・全895件・9ページ）
//   https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=Les%20Paul&num=100&pg=1
//   うち Epiphone 204件。エレキベース5件・SG型2件を除く197件を集計（当サイト計算）。
//   ランク定義（同ページ）：A＝新品同様で傷や汚れがなく機能などにも問題がない／B＝多少の傷や汚れがあるが機能などに問題がない／C＝使用感があり傷や汚れが目立つが機能などに問題がない。付属品欠品は別途減額・目安の価格。
//   比較用：同じ検索結果の Gibson「Les Paul Standard 50s (TB)」Aランク 124,000円。
// 系統の分け方は型番の名前による当サイトの分類（メーカーの公式区分ではない）。

// 2026-12-30: 島村 895件・Epiphone 197型番を取り直し＝全項目一致。イシバシ楽器「買取価格検索」の掲示額と、日本製・旧エピフォンジャパンの2店比較を追加。
const ASOF = "2026年12月30日";
const ISHI = "https://reuse.ishibashi.co.jp/ja/search?search_text=Epiphone%20Les%20Paul&sort=desc";
const SRC = "https://www.shimamura.co.jp/used/search.html?cat=&inst=&brand=&model=Les%20Paul&num=100&pg=1";

const GROUPS: { name: string; n: number; med: string; range: string; ex: string }[] = [
  { name: "Inspired By Gibson Custom", n: 5, med: "83,000円", range: "77,000〜83,000円", ex: "1959 Les Paul Standard・Les Paul Custom" },
  { name: "Elite／Elitist の名がつく型番", n: 16, med: "54,000円", range: "19,000〜78,000円", ex: "Elitist Les Paul Custom 56,000円・Elite Tak Matsumoto Les Paul 78,000円" },
  { name: "アーティスト名のつく型番", n: 49, med: "44,000円", range: "20,000〜96,000円", ex: "Slash Les Paul 54,000円・Adam Jones 1979 Les Paul Custom 96,000円" },
  { name: "Les Paul Standard 50s／60s・Inspired by Gibson Les Paul Custom", n: 11, med: "40,000円", range: "34,000〜48,000円", ex: "Les Paul Standard 50s 37,000円・Les Paul Custom(Ebony) 48,000円" },
  { name: "その他の型番（Studio・Special・Classic など）", n: 87, med: "28,000円", range: "12,000〜77,000円", ex: "Les Paul Studio 29,000円・Les Paul Special 28,000円" },
  { name: "Limited Edition の名がつく型番", n: 29, med: "24,000円", range: "12,000〜37,000円", ex: "Limited Edition Les Paul Custom 31,000円" },
];

const MODELS: { model: string; a: number; b: number; c: number; i?: string }[] = [
  { model: "Les Paul Standard 50s", a: 37000, b: 30000, c: 21000, i: "33,000／30,000／26,000円" },
  { model: "Les Paul Standard 60s", a: 37000, b: 30000, c: 21000, i: "35,000／32,000／28,000円" },
  { model: "Inspired by Gibson Les Paul Custom(Ebony)", a: 48000, b: 39000, c: 27000, i: "38,000／34,000／30,000円" },
  { model: "Les Paul Modern", a: 37000, b: 30000, c: 21000, i: "32,000／29,000／25,000円" },
  { model: "Les Paul Classic", a: 31000, b: 25000, c: 17000, i: "25,000／22,000／19,000円" },
  { model: "Les Paul Studio", a: 29000, b: 24000, c: 17000, i: "20,000／18,000／16,000円" },
  { model: "Les Paul Special", a: 28000, b: 23000, c: 16000, i: "26,000／23,000／20,000円" },
  { model: "Les Paul Muse", a: 27000, b: 21000, c: 15000, i: "22,000／20,000／17,500円" },
  { model: "Les Paul Standard", a: 23000, b: 18000, c: 13000, i: "21,000／19,000／16,000円" },
  { model: "Les Paul Player Pack", a: 14000, b: 12000, c: 8000 },
  { model: "Les Paul Studio LT", a: 12000, b: 10000, c: 7000 },
];

// 日本製・エピフォンジャパンの型番（製造地・年代の表記はイシバシ楽器の型番欄による）。島村の LPS／LPC／LPSP は「Les Paul」の検索に出ないため型番で検索（197型番の集計には含めない）。
const JAPAN: { model: string; s: string; i: string }[] = [
  { model: "LPS-80（スタンダード）", s: "31,000／25,000／18,000円", i: "70,000／60,000／50,000円" },
  { model: "LPS-85F（スタンダード）", s: "33,000／27,000／19,000円", i: "75,000／68,000／60,000円" },
  { model: "LPC-80（カスタム）", s: "31,000／25,000／18,000円", i: "65,000／58,000／50,000円" },
  { model: "LPC-90（カスタム）", s: "35,000／29,000／20,000円", i: "75,000／68,000／60,000円" },
  { model: "LPSP-75（スペシャル）", s: "29,000／24,000／17,000円", i: "42,000／38,000／33,000円" },
  { model: "Elite 50s Les Paul Standard Flametop", s: "62,000／50,000／35,000円", i: "100,000／88,000／75,000円" },
  { model: "Elite 50s Les Paul Standard Plaintop", s: "54,000／44,000／30,000円", i: "87,000／76,000／65,000円" },
  { model: "Elite 60s Les Paul Custom", s: "54,000／44,000／30,000円", i: "90,000／80,000／70,000円" },
  { model: "Elite Tak Matsumoto Les Paul", s: "78,000／63,000／43,000円", i: "190,000／170,000／150,000円" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const FAQ = [
  {
    q: "エピフォンのレスポールの買取価格はいくらですか？",
    a: `島村楽器が掲示しているエピフォンのレスポール197型番（${ASOF}確認）では、Aランク（新品同様）の買取価格の中央値が34,000円、範囲は12,000〜96,000円でした。現行の Les Paul Standard 50s／60s はAランク37,000円、Les Paul Studio は29,000円です。`,
  },
  {
    q: "傷があるとどのくらい下がりますか？",
    a: "同じ197型番で比べると、Bランク（多少の傷や汚れ）はAランクの約8割（中央値81%）、Cランク（使用感があり傷や汚れが目立つ）は約5.5割（中央値56%）でした。付属品の欠品は別に減額されると島村楽器は記載しています。",
  },
  {
    q: "ギブソンのレスポールと比べてどのくらい違いますか？",
    a: "同じ検索結果で、ギブソンの Les Paul Standard 50s (TB) はAランク124,000円、エピフォンの Les Paul Standard 50s は37,000円で、約3割の水準でした。",
  },
  {
    q: "日本製のエピフォンのレスポールは高く売れますか？",
    a: `店によって大きく違います。イシバシ楽器の掲示額（美品）は LPS-80 が70,000円、LPC-80 が65,000円、Elite Tak Matsumoto Les Paul が190,000円で、島村楽器のAランク（31,000円・31,000円・78,000円）の約2.1〜2.4倍です（${ASOF}確認）。一方、Elitist Les Paul Custom や Elite Les Paul Studio は島村楽器のほうが高く、型番で逆になります。日本製は2店以上の掲示額を見てから売り先を決めてください。`,
  },
  {
    q: "型番が分からない場合はどうすればよいですか？",
    a: "島村楽器は、メーカーなど詳細が不明な場合はLINE査定の利用を案内しています。ヘッドの表記・ヘッド裏のシリアル番号・購入時の箱や書類を写真で送ると、型番の確認が進みやすくなります。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "エピフォン レスポールの買取", href: "/articles/epiphone-lespaul-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/epiphone-lespaul-kaitori/" },
  title: "エピフォン レスポールの買取価格｜島村楽器の掲示197型番を集計・中央値34,000円【2026年12月】",
  description:
    "Epiphone（エピフォン）レスポールの買取価格を、島村楽器が掲示する197型番で集計。Aランク中央値34,000円、Standard 50s/60s・Studio など現行モデルの価格、傷によるB/Cランクの下がり幅、系統別の違い。",
  openGraph: {
    images: ["/og-image.png"],
    title: "エピフォン レスポールの買取価格｜掲示197型番を集計【2026年12月】",
    description: "島村楽器の掲示買取価格で、エピフォンのレスポールを型番別・系統別に集計。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "エピフォン レスポールの買取価格｜島村楽器の掲示197型番を集計",
        datePublished: "2026-12-10",
        dateModified: "2026-12-30",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/epiphone-lespaul-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "エピフォン レスポールの買取", item: "https://gakkikaitori-biyori.com/articles/epiphone-lespaul-kaitori/" },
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
          エピフォン レスポールの買取価格｜島村楽器の掲示197型番を集計
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に島村楽器の「買取価格検索」で型番「Les Paul」を検索し、Epiphone の掲示価格を当サイトで集計しています。イシバシ楽器の掲示額も同じ日に確認しました。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            島村楽器はエピフォンのレスポールを<strong>197型番</strong>（エレキベース・SG型を除く）掲示しています。Aランク（新品同様）の買取価格は<strong>中央値34,000円</strong>、範囲は12,000〜96,000円でした。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            現行の Les Paul Standard 50s／60s はAランク37,000円、Les Paul Studio は29,000円です。傷や汚れのあるBランクはAの約8割、使用感の目立つCランクは約5.5割になります。
          </p>
          <p className="text-sm leading-relaxed mt-3 mb-0">
            <strong>日本製（エピフォンジャパン・Elite）はイシバシ楽器のほうが高い型番が多く</strong>、LPS-80 の美品は70,000円と島村楽器のAランク31,000円の2倍を超えます（<a href="#japan" className="text-accent underline">日本製の2店比較</a>）。
            Casino・Sheraton・SG などレスポール以外の価格は<Link href="/articles/epiphone-kaitori/" className="text-accent underline">エピフォン買取ガイド</Link>にまとめています。
          </p>
        </div>

        <h2 id="models" className="text-xl font-bold mt-12 mb-4">主な型番の掲示買取価格</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium min-w-[11rem]">型番（島村楽器の表記）</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">島村 Aランク</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">Bランク</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">Cランク</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">イシバシ（美品／良品／並品）</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m) => (
                <tr key={m.model} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{m.model}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{yen(m.a)}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{yen(m.b)}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{yen(m.c)}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{m.i ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：<a href={SRC} target="_blank" rel="noopener noreferrer" className="underline">島村楽器「買取価格検索」</a>（{ASOF}取得・税込・目安の価格）。
          A＝新品同様で傷や汚れがなく機能に問題がない／B＝多少の傷や汚れがあるが機能に問題がない／C＝使用感があり傷や汚れが目立つが機能に問題がない（同ページの定義）。
          イシバシ楽器は<a href={ISHI} target="_blank" rel="noopener noreferrer" className="underline">買取価格検索</a>（{ASOF}確認）の「Inspired by Gibson Collection（2020-）」の行で、Les Paul Standard だけは「Les Paul Standard」の行です。Les Paul Studio の2004〜2019年製は22,000／20,000／17,000円と別の行になっています。「—」は対応する行を確認していないものです。どちらの店も現物の査定で金額が変わります。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          名前に「Standard」とだけある型番（23,000円）と、現行の「Les Paul Standard 50s／60s」（37,000円）は別の行で掲示されています。ヘッドやボディの表記だけでは区別しにくいため、型番が分からない場合は購入時期や箱・書類も添えて確認してください。
          入門用セットの Player Pack は14,000円、Studio LT は12,000円で、掲示の中では低い価格帯です。
        </p>

        <h2 id="japan" className="text-xl font-bold mt-12 mb-4">日本製・エピフォンジャパンのレスポール（2店比較）</h2>
        <p className="text-sm leading-relaxed mb-4">
          LPS・LPC で始まる型番や Elite シリーズは、2店の掲示額の差が大きいモデルです。下の9型番はイシバシ楽器のほうが高く、差は美品とAランクの比較で13,000〜112,000円ありました。逆に、Elitist Les Paul Custom は島村楽器56,000円・イシバシ楽器50,000円、Elite Les Paul Studio は37,000円・23,000円で、島村楽器のほうが高く掲示されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium min-w-[8rem]">型番</th>
                <th className="text-right px-2 py-3 font-medium whitespace-nowrap">島村 A<span className="block text-xs font-normal text-warm-gray">B／C</span></th>
                <th className="text-right px-2 py-3 font-medium whitespace-nowrap">イシバシ 美品<span className="block text-xs font-normal text-warm-gray">良品／並品</span></th>
              </tr>
            </thead>
            <tbody>
              {JAPAN.map((j) => (
                <tr key={j.model} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{j.model}</td>
                  <td className="px-2 py-3 align-top text-right whitespace-nowrap">{j.s.split("／")[0].replace("円", "")}{j.s === "—" ? "" : "円"}{j.s !== "—" && <span className="block text-xs text-warm-gray">{j.s.split("／").slice(1).join("／")}</span>}</td>
                  <td className="px-2 py-3 align-top text-right whitespace-nowrap">{j.i.split("／")[0].replace("円", "")}{j.i === "—" ? "" : "円"}{j.i !== "—" && <span className="block text-xs text-warm-gray">{j.i.split("／").slice(1).join("／")}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：島村楽器・<a href={ISHI} target="_blank" rel="noopener noreferrer" className="underline">イシバシ楽器</a>の買取価格検索（{ASOF}確認）。イシバシ楽器の型番欄では、LPS・LPC・LPSP は「2002年まで・Epiphone Japan（LPS-85F は Made in Japan）」、Elite 50s／60s は「Made in Japan（2002〜2005年）」と表記されています。島村楽器の Elite は「Elite 50 Les Paul Standard FT／PT」「Elite 60 Les Paul Custom」の行です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          反対に、現行の Les Paul Standard 50s／60s・Custom・Studio は島村楽器のAランクのほうが高く掲示されています。傷のあるCランクと並品で比べると、同じ型番でもイシバシ楽器のほうが高くなるものがあります（Standard 50s は21,000円と26,000円）。
        </p>

        <h2 id="groups" className="text-xl font-bold mt-12 mb-4">系統別の買取価格（Aランク）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium">系統（型番の名前で分類）</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">件数</th>
                <th className="text-right px-3 py-3 font-medium whitespace-nowrap">中央値</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">範囲</th>
                <th className="text-left px-3 py-3 font-medium">例</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((g) => (
                <tr key={g.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top">{g.name}</td>
                  <td className="px-3 py-3 align-top text-right">{g.n}</td>
                  <td className="px-3 py-3 align-top text-right whitespace-nowrap">{g.med}</td>
                  <td className="px-3 py-3 align-top whitespace-nowrap">{g.range}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{g.ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">集計：当サイト（{ASOF}・197型番）。系統は型番の名前による当サイトの分類で、メーカーの公式区分ではありません。</p>
        <p className="text-sm leading-relaxed mb-4">
          最も高いのは「Inspired By Gibson Custom」の5型番で、Aランク77,000〜83,000円でした。アーティスト名のつく型番（49件）は中央値44,000円ですが、20,000円台から96,000円まで幅があります。
          「Limited Edition」の名がつく型番は中央値24,000円で、限定品であることが高い価格に結びついているとはいえません。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          価格帯で見ると、Aランク2万円未満が24型番、2万円台52、3万円台48、4〜5万円台42、6万円以上31でした。
          同じ検索結果で、ギブソンの Les Paul Standard 50s (TB) はAランク124,000円です。エピフォンの Les Paul Standard 50s（37,000円）はその約3割にあたります。
        </p>

        <h2 id="rank" className="text-xl font-bold mt-12 mb-4">傷・使用感による下がり幅</h2>
        <p className="text-sm leading-relaxed mb-4">
          197型番すべてでB・Cランクの価格が掲示されています。Aランクに対する比率の中央値は、<strong>Bランク81%</strong>、<strong>Cランク56%</strong>でした。
          たとえば Les Paul Standard 50s はA 37,000円・B 30,000円・C 21,000円です。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          島村楽器は、再販時に修理や調整が必要な場合はその費用を買取価格から差し引き、状態や最終調整からの年月によっては大幅な減額や買取を断る場合があると記載しています。
          ネックの反りや電装の不具合がある場合は、申し込みの際に伝えておくと査定額の食い違いを避けられます。
        </p>

        <p className="text-sm leading-relaxed mb-10">
          エピフォン全体（Casino・Sheraton など）は<Link href="/articles/epiphone-kaitori/" className="text-accent underline">エピフォン買取ガイド</Link>、
          ギブソンのレスポールは<Link href="/articles/gibson-lespaul-standard-kaitori/" className="text-accent underline">ギブソン レスポール スタンダードの買取</Link>、
          エレキギター全般は<Link href="/articles/guitar-kaitori/" className="text-accent underline">ギター買取</Link>で紹介しています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/epiphone-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            エピフォン買取ガイドを見る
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
          currentSlug="epiphone-lespaul-kaitori"
          relatedSlugs={["epiphone-kaitori", "gibson-lespaul-standard-kaitori", "gibson-lespaul-custom-kaitori", "guitar-kaitori", "kaizou-guitar-kaitori"]}
        />
      </article>
    </>
  );
}
