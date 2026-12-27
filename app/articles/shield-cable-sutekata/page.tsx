import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-06 20時の回）「シールド 捨て方」。競合 22soundbox.kanngakki.jp の queue から（競合の文章・構成は見ていない）。
// /articles/gakki-shobun-houhou/（楽器全般の処分）・/articles/guitar-sutekata/（ギター本体）と重ならないよう、コード類の分別区分を4自治体の公式で比べる。
// ⚠️ すべて自治体・業者の公式（2026-12-06 取得）：
//   横浜市「分け方・出し方」冊子 https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/ongen/pamphlet/wakedashi.files/16P27-34.pdf（電気コード・延長コード＝燃やすごみ・★小型家電対応）
//   広島市 家庭ごみ分別50音事典_か行 https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008420.html（コード〈電気コード〉＝不燃ごみ・ひもでしばってまとめるか袋に入れる・小型家電対象／更新日 2026年4月1日）
//   中央区 ごみの分け方・出し方一覧表-え- https://www.city.chuo.lg.jp/kurashi/gomi/bunbetsu/wakekata/ichiran/agyou/e.html（延長コード＝拠点回収〈小型家電〉／持ち込めない場合は燃やさないごみ／掲載日 2026年11月4日）
//   堺市「小型家電」回収品目早見表 https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf（コード類・電気コード・延長コード ○／投入口 縦8cm×横30cm／令和8年7月1日現在）
//   島村楽器 https://www.shimamura.co.jp/used/（買取取り扱いのない楽器に「ケーブル、スタンド類等の周辺アクセサリー類」）

const ASOF = "2026年12月6日";

const CITIES: { city: string; item: string; kubun: string; note: string; href: string }[] = [
  {
    city: "神奈川県横浜市",
    item: "電気コード・延長コード",
    kubun: "燃やすごみ",
    note: "小型家電の回収にも対応（★）",
    href: "https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/ongen/pamphlet/wakedashi.files/16P27-34.pdf",
  },
  {
    city: "広島県広島市",
    item: "コード（電気コード）",
    kubun: "不燃ごみ",
    note: "ひもでしばってまとめるか、透明・半透明の袋に入れる。小型家電の対象",
    href: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008420.html",
  },
  {
    city: "東京都中央区",
    item: "延長コード",
    kubun: "拠点回収（小型家電）",
    note: "公共施設と毎週土曜日の小学校等で回収。持ち込めない場合は燃やさないごみ",
    href: "https://www.city.chuo.lg.jp/kurashi/gomi/bunbetsu/wakekata/ichiran/agyou/e.html",
  },
  {
    city: "大阪府堺市",
    item: "コード類・電気コード・延長コード",
    kubun: "小型家電回収（○）",
    note: "回収ボックスの投入口は縦8cm×横30cm",
    href: "https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf",
  },
];

const FAQ = [
  {
    q: "ギターのシールド（ケーブル）は何ごみですか？",
    a: `自治体によって異なります。当サイトが確認した4市区では、同じ「電気コード」が横浜市は燃やすごみ、広島市は不燃ごみ、中央区は小型家電の拠点回収（持ち込めない場合は燃やさないごみ）、堺市は小型家電回収の対象でした（${ASOF}確認）。楽器用のシールドを名指しした自治体はなかったため、「コード類」の区分を目安に、お住まいの自治体の分別表で確認してください。`,
  },
  {
    q: "シールドは楽器店で買い取ってもらえますか？",
    a: "島村楽器は、買取取り扱いのない品目に「ケーブル、スタンド類等の周辺アクセサリー類」を挙げています。一方、高く売れるドットコムはギター用ケーブルの買取実績を公開しており、中古1本で200〜1,000円、未使用のBOSS BIC-10は3本セットで1,650円でした（2026年12月27日確認）。単体の額は小さいため、エフェクターやギターとまとめて査定に出す方法が現実的です。",
  },
  {
    q: "プラグ（端子）は外してから捨てますか？",
    a: "確認した4市区の分別表には、コードの端子を外すよう求める記載はありません。広島市は、まとめてひもでしばるか袋に入れて出すよう案内しています。出し方の細かい条件は自治体の分別表に従ってください。",
  },
  {
    q: "パッチケーブルやマイクケーブルも同じですか？",
    a: "確認した分別表は、いずれもケーブルの用途ではなく「コード」という品目で区分しています。長さや太さが違っても、コード類として同じ区分になると考えられますが、念のため自治体の分別表で確認してください。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "シールドの捨て方", href: "/articles/shield-cable-sutekata/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/shield-cable-sutekata/" },
  title: "シールド（ギターケーブル）の捨て方｜4自治体で燃やす・不燃・小型家電に分かれる分別区分を比較【2026年12月】",
  description:
    "ギターのシールド（ケーブル）の捨て方を、横浜市・広島市・中央区・堺市の公式の分別表で比較。同じコードでも燃やすごみ・不燃ごみ・小型家電回収に分かれます。楽器店で買い取ってもらえるかも整理。",
  openGraph: {
    images: ["/og-image.png"],
    title: "シールド（ギターケーブル）の捨て方｜4自治体の分別区分を比較【2026年12月】",
    description: "自治体公式の分別表で確認したコード類の区分と、楽器店の買取の扱い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "シールド（ギターケーブル）の捨て方｜4自治体の分別区分を比較",
        datePublished: "2026-12-06",
        dateModified: "2026-12-27",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/shield-cable-sutekata/",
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
          { "@type": "ListItem", position: 3, name: "シールドの捨て方", item: "https://gakkikaitori-biyori.com/articles/shield-cable-sutekata/" },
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
          シールド（ギターケーブル）の捨て方｜4自治体の分別区分を比較
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に各自治体の分別表（50音表・早見表）を確認して記載しています。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ギターやベースをつなぐシールドは、自治体の分別表では「コード類」にあたります。確認した4市区では、同じ電気コードが
            <strong>燃やすごみ（横浜市）・不燃ごみ（広島市）・小型家電の回収（中央区・堺市）</strong>と3通りに分かれました。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            4市区とも、コード類を粗大ごみ（有料）の品目にはしていません。楽器用のシールドを名指しした分別表はなかったため、お住まいの自治体の「コード」の欄で区分を確認してください。使える状態なら売る方法もあり、中古1本の買取実績は200〜1,000円です（<a href="#sell" className="underline">実績の一覧</a>）。
          </p>
        </div>

        <h2 id="kubun" className="text-xl font-bold mt-12 mb-4">4自治体のコード類の分別区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">自治体</th>
                <th className="text-left px-3 py-3 font-medium">品目の表記</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">区分</th>
                <th className="text-left px-3 py-3 font-medium">出し方・備考</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((c) => (
                <tr key={c.city} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {c.city}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top">{c.item}</td>
                  <td className="px-3 py-3 align-top whitespace-nowrap">{c.kubun}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">
          出典：横浜市「分け方・出し方」冊子、広島市「家庭ごみ分別50音事典」、中央区「ごみの分け方・出し方一覧表」、堺市「小型家電」回収品目早見表（いずれも{ASOF}取得）。表は当サイトが同じ項目にそろえたものです。
        </p>
        <p className="text-sm leading-relaxed mb-4">
          横浜市は燃やすごみとしつつ小型家電の回収にも対応しており、広島市は不燃ごみとしつつ小型家電の対象にも挙げています。
          この2市では、通常のごみの日に出すか、小型家電の回収に出すかを選べます。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          中央区と堺市は、回収ボックス（拠点回収）を基本にしています。堺市の投入口は縦8cm×横30cmで、束ねたシールドが通るかを事前に確かめておくと確実です。中央区は、拠点回収に持ち込めない場合を燃やさないごみとしています。
        </p>

        <h2 id="steps" className="text-xl font-bold mt-12 mb-4">捨てる前の確認</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sm leading-relaxed mb-10">
          <li>お住まいの自治体の分別表で「コード」「電気コード」の欄を探す（「シールド」では載っていないことが多い）</li>
          <li>小型家電の回収ボックスがある場合は、束ねて投入口に入るかを確かめる</li>
          <li>燃やすごみ・不燃ごみの場合は、ひもでしばるか袋に入れ、指定の収集日に出す</li>
          <li>エフェクターやチューナーなど、ケーブル以外の機材は別の品目になるため分けておく</li>
        </ol>

        <h2 id="sell" className="text-xl font-bold mt-12 mb-4">シールドは売れるか</h2>
        <p className="text-sm leading-relaxed mb-4">
          島村楽器は、買取取り扱いのない品目として「ケーブル、スタンド類等の周辺アクセサリー類」を挙げています。楽器店によっては、シールド単体では受け付けてもらえません。
          一方、出張買取の高く売れるドットコムは、ギター用ケーブルの買取実績を公開しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50"><tr><th className="text-left px-4 py-3 font-medium">品物</th><th className="text-left px-4 py-3 font-medium">状態</th><th className="text-right px-4 py-3 font-medium">買取額</th><th className="text-left px-4 py-3 font-medium">実績の日付・地域</th></tr></thead>
            <tbody>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">Monster Cable Prolink Monster Rock 約6m・1本</td><td className="px-4 py-3">中古</td><td className="px-4 py-3 text-right tabular-nums">200円</td><td className="px-4 py-3">2026年2月14日・埼玉県</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">Providence P203 パッチケーブル 3本</td><td className="px-4 py-3">中古</td><td className="px-4 py-3 text-right tabular-nums">500円</td><td className="px-4 py-3">2026年5月28日・東京都</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">Takamine TGC-1 3.3m・1本</td><td className="px-4 py-3">程度良好</td><td className="px-4 py-3 text-right tabular-nums">500円</td><td className="px-4 py-3">2024年6月7日・兵庫県</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">Jimmy Wallace シールドケーブル</td><td className="px-4 py-3">中古</td><td className="px-4 py-3 text-right tabular-nums">1,000円</td><td className="px-4 py-3">2025年4月7日・東京都</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">BOSS BIC-10 3m 3本セット</td><td className="px-4 py-3">未使用</td><td className="px-4 py-3 text-right tabular-nums">1,650円</td><td className="px-4 py-3">2025年3月27日・東京都</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">Providence P203 14本セット</td><td className="px-4 py-3">ジャンク</td><td className="px-4 py-3 text-right tabular-nums">3,000円</td><td className="px-4 py-3">2025年11月30日・千葉県</td></tr>
              <tr className="border-t border-warm-200"><td className="px-4 py-3">BOSS BIC-10A 6点セット</td><td className="px-4 py-3">未使用</td><td className="px-4 py-3 text-right tabular-nums">3,850円</td><td className="px-4 py-3">2025年11月30日・東京都</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-4">出典：<a href="https://www.takakuureru.com/keyword/%E3%82%AE%E3%82%BF%E3%83%BC%E3%80%80%E3%82%B1%E3%83%BC%E3%83%96%E3%83%AB/" target="_blank" rel="nofollow noopener" className="underline hover:text-accent">高く売れるドットコム「ギター ケーブル」の買取実績</a>（2026年12月27日確認）。1件ごとの実績で、同じ額で買い取るという意味ではありません。</p>
        <p className="text-sm leading-relaxed mb-4">
          中古1本の実績は200〜1,000円です。高い額が付いているのは、未使用品や本数をまとめた例です。1本だけ手放す場合は、バンド仲間や知人に譲る、フリマアプリに出すといった方法も比べてください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          一緒に使っていたエフェクターやアンプは買取の対象です。機材をまとめて手放す場合は、
          <Link href="/articles/effector-kaitori/" className="text-accent underline">エフェクターの買取</Link>や
          <Link href="/articles/guitar-amp-shobun/" className="text-accent underline">ギターアンプの処分方法</Link>も確認してください。
          ギター本体は<Link href="/articles/guitar-sutekata/" className="text-accent underline">ギターの捨て方</Link>、楽器全般は
          <Link href="/articles/gakki-shobun-houhou/" className="text-accent underline">楽器の処分方法</Link>にまとめています。
        </p>

        <p className="mb-12 mt-8">
          <Link
            href="/articles/effector-kaitori/"
            className="inline-block bg-accent text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            エフェクターの買取相場を見る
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
          currentSlug="shield-cable-sutekata"
          relatedSlugs={["guitar-sutekata", "guitar-amp-shobun", "effector-kaitori", "gakki-shobun-houhou", "guitar-kaitori", "band-kaisan-kizai"]}
        />
      </article>
    </>
  );
}
