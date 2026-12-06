import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";
// kw-expansion（2026-12-07 深夜02時の回）「引越し侍 ピアノ買取」。競合 wienhall.sakura.ne.jp の queue から（競合の文章・構成は見ていない）。
// 一括査定サービス単体の型（hikakaku-gakki-kaitori-kuchikomi と同じ）。口コミ本文は転載しない。
// ⚠️ 事実の出典（2026-12-07 取得）：
//   引越し侍 ピアノ買取 https://hikkoshizamurai.jp/piano-kaitori/（相場表・定義・集計期間・満足度ランキング・FAQ・流れ・フッター © Ateam LifeDesign Inc.）
//   エイチーム ニュース 2015/01/15 https://www.a-tm.co.jp/news/service-3361/（サービス開始・株式会社引越し侍）
//   /piano-kaitori/company/ と /flow/ は 403（回避していない）。
//   ヤマハ アップライト21機種の「最高値÷最安値」と差額は当サイトの計算。
const ASOF = "2026年12月7日";
const HZ = "https://hikkoshizamurai.jp/piano-kaitori/";
const FAQ = [
  {
    q: "引越し侍のピアノ買取はどんなサービスですか？",
    a: "ピアノの情報と連絡先を入力すると、条件に合う複数のピアノ買取業者にまとめて査定を依頼できる一括査定サービスです。利用は無料で、運営費は買取業者からの広告費でまかなっていると公式ページに書かれています。2015年1月にエイチームのグループ会社（株式会社引越し侍）が開始を発表しました。"
  },
  {
    q: "相場表の「最高値」「最安値」とは何ですか？",
    a: "公式ページの定義では、最高値は一括査定で最も高い金額を出した業者の料金、最安値は最も安い金額を出した業者の料金です。2022年7月〜2024年6月に引越し侍でピアノを売った人の口コミから算出したもので、ピアノの状態で大きく変わると注記されています。"
  },
  {
    q: "タケモトピアノにも査定を頼めますか？",
    a: "頼めません。公式ページのよくある質問で、引越し侍の一括査定からはタケモトピアノに依頼できないと案内しています。"
  },
  {
    q: "40年前のピアノでも売れますか？",
    a: "公式ページのよくある質問では、40年前でも売れる場合があるのはグランドピアノに限るとし、アップライトピアノは30年以上前のものに値段がつかない場合があると説明しています。"
  }
];

export const metadata: Metadata = {
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/hikkoshi-zamurai-piano-kaitori/" },
  title: "引越し侍のピアノ買取とは？一括査定の仕組みと相場表21機種の価格差を集計【2026年12月】",
  description: "引越し侍のピアノ買取一括査定の仕組み・運営・利用料を公式ページで確認。公式の相場表からヤマハのアップライト21機種の最高値と最安値の差を計算し、安く見積もられやすい機種ほど業者ごとの差が大きいことを整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "引越し侍のピアノ買取とは？一括査定の仕組みと価格差【2026年12月】",
    description: "ヤマハ21機種で最高値は最安値の中央値1.8倍。U2Hは3.05倍。",
  },
};

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "引越し侍のピアノ買取", href: "/articles/hikkoshi-zamurai-piano-kaitori/" },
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

// 公式の相場表（ヤマハ アップライト）から、差が大きい順・小さい順に抜粋。倍率・差額は当サイトの計算。
const SPREAD: [string, string, string, string, string][] = [
  ["U2H", "83,300円", "27,300円", "10件", "3.05倍"],
  ["U5AS", "157,800円", "57,500円", "10件", "2.74倍"],
  ["U3E", "70,200円", "25,900円", "11件", "2.71倍"],
  ["U2", "61,600円", "24,500円", "11件", "2.51倍"],
  ["U1H", "81,300円", "35,200円", "82件", "2.31倍"],
  ["U3H", "101,700円", "51,200円", "140件", "1.99倍"],
  ["U30A", "249,300円", "162,300円", "23件", "1.54倍"],
  ["UX10A", "320,600円", "217,900円", "13件", "1.47倍"],
  ["YUX", "181,600円", "123,200円", "19件", "1.47倍"],
];

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "引越し侍のピアノ買取とは？一括査定の仕組みと相場表21機種の価格差",
        datePublished: "2026-12-07",
        dateModified: "2026-12-07",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/hikkoshi-zamurai-piano-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "引越し侍のピアノ買取", item: "https://gakkikaitori-biyori.com/articles/hikkoshi-zamurai-piano-kaitori/" },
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
          引越し侍のピアノ買取とは？一括査定の仕組みと相場表21機種の価格差
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に引越し侍のピアノ買取ページとエイチームの発表を確認して記載しています。当サイトは業者の評価・ランキングを行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">引越し侍のピアノ買取は、引越し比較サイト「引越し侍」の中にある<strong>ピアノ買取の一括査定サービス</strong>です。ピアノの情報を一度入力すると、条件に合う複数の買取業者から連絡が来ます。利用は無料で、運営費は買取業者からの広告費でまかなっていると<a href={HZ} target="_blank" rel="noopener noreferrer" className="text-accent underline">公式ページ</a>に書かれています。</p>
          <p className="text-sm leading-relaxed mb-0">公式ページには、利用者の口コミから作ったメーカー・型番ごとの相場表があります。当サイトでヤマハのアップライト21機種を計算すると、<strong>最高値は最安値の中央値1.8倍</strong>で、最安値が低い機種ほど業者ごとの差が大きい傾向でした。</p>
        </div>

        <h2 id="about" className="text-xl font-bold mt-12 mb-4">運営と始まり</h2>
        <p className="text-sm leading-relaxed mb-4">エイチームの2015年1月15日の発表によると、グループ会社の株式会社引越し侍（愛知県名古屋市）が、引越し侍のサービスを広げて「ピアノ買取一括査定サービス」を始めました。現在のピアノ買取ページのフッターには「© 2026 Ateam LifeDesign Inc.」とあり、引越し侍は株式会社エイチームホールディングス（東証プライム上場・証券コード3662）のグループ企業のサービスと書かれています。</p>
        <p className="text-xs text-warm-gray mb-10">出典：<a href="https://www.a-tm.co.jp/news/service-3361/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">エイチーム ニュース（2015年1月15日）</a>・<a href={HZ} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">引越し侍 ピアノ買取</a>（{ASOF}取得）。</p>

        <h2 id="flow" className="text-xl font-bold mt-12 mb-4">申込みから引き取りまでの流れ</h2>
        <ol className="list-decimal pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>サイトでピアノとお客様の情報を入力する（メーカー・機種名・製造番号を控えておくと入力が早い）</li>
          <li>条件に合う買取業者から連絡が来るので、査定額・サービス内容・対応を比べて依頼先を決める</li>
          <li>指定日に買取業者が引き取りに来る。建物によってはクレーン作業が必要になる</li>
          <li>代金は現金手渡しや振込など、業者によって異なる</li>
        </ol>
        <p className="text-sm leading-relaxed mb-10">公式ページは、ピアノの状態や業者によっては買取前の調律やクリーニングが必要になる場合があるとしています。連絡が来た業者には、支払い方法と、当日に金額が変わる条件を先に聞いておくと比べやすくなります。</p>

        <h2 id="spread" className="text-xl font-bold mt-12 mb-4">相場表から見る業者ごとの価格差</h2>
        <p className="text-sm leading-relaxed mb-4">公式の相場表は、2022年7月〜2024年6月に引越し侍でピアノを売った人の口コミから作られています。「最高値」は一括査定で最も高い金額を出した業者、「最安値」は最も安い金額を出した業者の料金です。ヤマハのアップライト21機種（口コミ計676件）について、当サイトで最高値を最安値で割りました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">型番</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">最高値</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">最安値</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">口コミ件数</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">最高値÷最安値</th>
              </tr>
            </thead>
            <tbody>
              {SPREAD.map(([m, hi, lo, n, r]) => (
                <tr key={m} className="border-t border-warm-200">
                  <td className="px-3 py-3 whitespace-nowrap">{m}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{hi}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{lo}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{n}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href={HZ} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">引越し侍「ヤマハピアノの買取相場」</a>（{ASOF}取得）。21機種のうち、倍率が大きい5機種・口コミ最多のU3H・倍率が小さい3機種を抜粋しました。倍率は当サイトの計算です。</p>
        <ul className="list-disc pl-6 text-sm leading-relaxed mb-4 space-y-1">
          <li>21機種の倍率の中央値は<strong>1.80倍</strong>、差額の中央値は<strong>66,600円</strong>でした。</li>
          <li>倍率が2倍を超えたのは U2H・U5AS・U3E・U2・U1H・U1 の6機種で、最安値はいずれも6万円未満でした。</li>
          <li>倍率が1.6倍未満だったのは UX10A・YUX・U30A・UX1 で、いずれも最安値が10万円を超える機種でした。</li>
        </ul>
        <p className="text-sm leading-relaxed mb-10">最安値が低い機種ほど、業者による金額の差が倍率で大きく出ています。安く見積もられやすいピアノほど、1社だけで決めずに複数社の金額を見る意味が大きいといえます。見積りの前に、<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">ヤマハの製造番号</Link>で製造年を確かめておくと、各社の回答を比べやすくなります。</p>

        <h2 id="kawai" className="text-xl font-bold mt-12 mb-4">カワイ・その他のメーカー</h2>
        <p className="text-sm leading-relaxed mb-4">カワイのアップライトは10機種が載っており、BL-31（最安値15,333円〜最高値34,333円）から US-70（80,960円〜263,200円）まで幅があります。グランドピアノとヤマハ・カワイ以外のメーカーは件数が少なく、公式ページも「参考価格」としています。</p>
        <p className="text-sm leading-relaxed mb-10">ヤマハ・カワイ以外ではディアパソン 183E（3件・52,500円〜187,500円）やボストン GP178（1件）などが載っています。輸入ピアノや国産の他メーカーは、<Link href="/articles/diapason-piano-kaitori/" className="text-accent underline">ディアパソンの買取</Link>や<Link href="/articles/grand-piano-kaitori/" className="text-accent underline">グランドピアノの買取</Link>の記事もあわせてご覧ください。</p>

        <h2 id="ranking" className="text-xl font-bold mt-12 mb-4">公式ページの「満足度ランキング」の見方</h2>
        <p className="text-sm leading-relaxed mb-4">公式ページには、利用者アンケート（グランド・アップライト 2,323件、電子ピアノ 236件、いずれも2022年7月〜2024年6月）をもとにした業者の満足度ランキングがあります。受付・作業員の対応・スピード・コスパの4項目を5点満点で聞き、その平均を総合満足度としています。</p>
        <p className="text-sm leading-relaxed mb-10">総合ランキングに名前があるのは、九州ピアノセンター・富士楽器・グランドギャラリーピアノ買取センター・ピアノプラザ・EPCO（エプコ）・冨田ピアノなどです。業者ごとの公式の条件は、当サイトの<Link href="/articles/grand-gallery-kaitori/" className="text-accent underline">グランドギャラリー</Link>・<Link href="/articles/piano-plaza-kaitori/" className="text-accent underline">ピアノプラザ</Link>・<Link href="/articles/epco-piano-kaitori/" className="text-accent underline">エプコ</Link>の記事で確認できます。なお、一括査定からタケモトピアノには依頼できないと公式ページに書かれています（<Link href="/articles/takemoto-piano/" className="text-accent underline">タケモトピアノの条件</Link>）。</p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかの一括査定サービスとの違い</h2>
        <p className="text-sm leading-relaxed mb-10">ピアノの一括査定には、<Link href="/articles/zubat-piano-kaitori/" className="text-accent underline">ズバット ピアノ買取比較</Link>（最大5社）や<Link href="/articles/hikakaku-gakki-kaitori-kuchikomi/" className="text-accent underline">ヒカカク！</Link>（最大20社）もあります。引越し侍は、型番ごとの相場表と満足度ランキングを公開している点が特徴です。3つのサービスを同じ項目で並べた表は、ズバットの記事に載せています。</p>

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
          currentSlug="hikkoshi-zamurai-piano-kaitori"
          relatedSlugs={["piano-kaitori", "zubat-piano-kaitori", "hikakaku-gakki-kaitori-kuchikomi", "kaitori-zamurai-piano", "yamaha-piano-seizou-bangou", "piano-uru-chuui", "grand-gallery-kaitori"]}
        />
      </article>
    </>
  );
}
