import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

// kw-expansion（2026-12-02 深夜02時の回）「ピアノプラザ 買取」。競合 pianocenter.jp の queue から。
// /articles/takemoto-piano/ と同じ型（業者を知る）。口コミ・評価は載せない。
// ⚠️ 事実はすべて公式サイト www.pianoplaza.co.jp（2026-12-02 取得）から：
//   /ppcorporation/（会社概要・古物営業許可・事業内容・札幌店）
//   /buy/（ピアノ買取の流れ・よくある質問）・/faq/（買取について）
//   /buy-purchase/（販売時の配送料金表＝買取の費用ではない）
// 他社との比較は同日に各社公式を取得：タケモト /kaitori/・三木 /purchase/・島村 /used/gakki/acoustic-piano
// 「ピアノプラザ」を名乗る楽器店は他地域にもある（群馬・広島）＝本ページは千葉県野田市の株式会社ピアノプラザのみ。

// 2026-12-20 再取得（UA 指定なし）：/ppcorporation/・/buy/・/faq/・/buy-purchase/・タケモト・三木・島村＝全項目一致。
//   会社概要の事業所一覧（郡山出張所・梅郷/野田/浜松のサービスセンター・埼玉倉庫）を「支店・事業所」に追加
const ASOF = "2026年12月20日";
const TOP = "https://www.pianoplaza.co.jp/";
const CORP = "https://www.pianoplaza.co.jp/ppcorporation/";
const BUY = "https://www.pianoplaza.co.jp/buy/";
const FAQ_URL = "https://www.pianoplaza.co.jp/faq/";
const PURCHASE = "https://www.pianoplaza.co.jp/buy-purchase/";
const TAKEMOTO = "https://www.takemotopiano.com/kaitori/";
const MIKI = "https://piano.miki.co.jp/purchase/";
const SHIMAMURA = "https://www.shimamura.co.jp/used/gakki/acoustic-piano";

const COMPANY: { k: string; v: string }[] = [
  { k: "会社名", v: "株式会社ピアノプラザ（販売店舗名 ピアノプラザ）" },
  { k: "本社・ショールーム", v: "千葉県野田市山崎（国道16号線沿い。1階 ピアノ、2階 輸入ピアノ、4階 防音室のショールーム）" },
  { k: "設立", v: "昭和54年（1979年）9月" },
  { k: "古物営業許可", v: "千葉県公安委員会 第441080000565号" },
  { k: "そのほかの許可・登録", v: "一般建設業 千葉県知事 許可（般－5）第56457号、日本輸出入者標準コード登録" },
  { k: "支店・事業所", v: "ピアノプラザ札幌店（札幌市中央区）、山崎サービスセンター（野田市・通販事業所。ショールームではない）、郡山出張所（福島県郡山市）、梅郷サービスセンター（野田市・ピアノセレクションセンター）。「修理工場」の項に野田サービスセンター（野田市）、サービスセンター浜松店（浜松市）、埼玉倉庫（新座市）" },
  { k: "事業内容", v: "各種楽器の買取・販売、防音室の買取・販売、楽器の輸入・輸出、音楽教室、ピアノ調律・修理・塗装、鍵盤楽器の配送・保管、ホールレンタル" },
  { k: "加盟団体など", v: "鍵盤楽器公正取引協議会会員。日本ピアノ調律師協会会員・国家試験1級調律技能士などの社員が在籍と記載" },
];

const TERMS: { k: string; v: string }[] = [
  { k: "対象", v: "アップライトピアノ・グランドピアノ（エレクトーン・ウインドシンセ・防音室は別の買取ページ）" },
  { k: "対応地域", v: "全都道府県。ただし一部地域は対応外" },
  { k: "見積りに必要な情報", v: "メーカー・機種名・製造番号・ペダル数・設置場所（一戸建て／集合住宅）・階数・エレベーターの有無" },
  { k: "回答までの時間", v: "電話はその場で、メールは48時間以内" },
  { k: "査定の有効期限", v: "1週間（先の売却は、その時点で改めて問い合わせ）" },
  { k: "費用", v: "査定は無料。運搬費用は同社負担で、伝えられる査定額がそのまま受け取る金額" },
  { k: "買取できないもの", v: "火災・水害などの天災に遭ったピアノ、響板（公式表記は共鳴板）割れのピアノ。虫食い・弦切れはその場で相談" },
  { k: "査定に関係ないもの", v: "小さなすり傷、調律の狂い、椅子などの付属品がないこと" },
  { k: "引き取り・支払い", v: "専門の業者が引き取りに来て、代金は当日現金。地域によっては振込" },
  { k: "運送保険", v: "指定のピアノ運送会社はすべて保険に加入。損傷は引き取り時に立ち会って確認するよう案内" },
];

const COMPARE: { name: string; href: string; area: string; cost: string; pay: string; valid: string }[] = [
  {
    name: "ピアノプラザ",
    href: BUY,
    area: "全都道府県（一部地域は対応外）",
    cost: "運搬費用は同社負担（査定額＝受取額）",
    pay: "当日現金（地域により振込）",
    valid: "1週間",
  },
  {
    name: "タケモトピアノ",
    href: TAKEMOTO,
    area: "全国47都道府県（一部地域・作業内容により断る場合あり）",
    cost: "査定・通常の運送は無料。大型重機などの特殊作業は別途",
    pay: "当日、運搬専門スタッフが現金で支払い",
    valid: "記載なし",
  },
  {
    name: "三木楽器ピアノ買取センター",
    href: MIKI,
    area: "関東の一部・東海・近畿・中国・四国・福岡・佐賀（千葉県は北西部）",
    cost: "査定見積りは無料",
    pay: "引き取り時に運送業者がその場で一括払い",
    valid: "記載なし",
  },
  {
    name: "島村楽器（ピアノ買取センター）",
    href: SHIMAMURA,
    area: "全国（一部地域と離島は別料金）",
    cost: "引き取り基本料は無料。階段作業などは有料で買取額から差し引き",
    pay: "引き取りの1週間後を目安に口座振込",
    valid: "記載なし",
  },
];

const FAQ = [
  {
    q: "ピアノプラザの運営会社と古物営業許可は？",
    a: `会社概要に、株式会社ピアノプラザ（千葉県野田市山崎）、古物営業許可 千葉県公安委員会 第441080000565号と記載されています（${ASOF}確認）。設立は昭和54年9月です。`,
  },
  {
    q: "群馬や広島の「ピアノプラザ」と同じ会社ですか？",
    a: "「ピアノプラザ」を店名に使う楽器店はほかの地域にもあります。当ページで扱っているのは、千葉県野田市に本社を置き、pianoplaza.co.jp を運営する株式会社ピアノプラザです。申し込みの前に、公式サイトの会社概要で所在地と許可番号を確かめてください。",
  },
  {
    q: "出張費や運搬費はかかりますか？",
    a: "買取のよくある質問では、運搬費用は同社が負担するため、伝えられる査定額がそのまま受け取る金額になるとされています。設置階やエレベーターの有無は見積りフォームの必須項目なので、正確に伝えてください。",
  },
  {
    q: "見積りの金額はいつまで有効ですか？",
    a: "査定の有効期限は1週間です。3か月後に売りたいといった場合は、その時点で改めて問い合わせるよう案内されています。",
  },
  {
    q: "古いピアノや傷のあるピアノでも売れますか？",
    a: "小さなすり傷や調律の狂い、椅子がないことは査定に関係しないとされています。一方、火災・水害に遭ったピアノと響板が割れたピアノは買取できません。虫食いや弦切れはその場で相談になります。",
  },
];

function Breadcrumb() {
  const items = [
    { name: "ホーム", href: "/" },
    { name: "記事一覧", href: "/articles/" },
    { name: "ピアノプラザの買取", href: "/articles/piano-plaza-kaitori/" },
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
  alternates: { canonical: "https://gakkikaitori-biyori.com/articles/piano-plaza-kaitori/" },
  title: "ピアノプラザのピアノ買取とは？運営会社・費用・査定の有効期限を公式情報で確認【2026年12月】",
  description:
    "千葉県野田市の株式会社ピアノプラザが行うピアノ買取について、会社概要・古物営業許可・対応地域・運搬費の扱い・査定の有効期限・買取できないピアノを公式情報で整理。タケモトピアノ・三木楽器・島村楽器との条件の違いも比較。",
  openGraph: {
    images: ["/og-image.png"],
    title: "ピアノプラザのピアノ買取とは？運営会社・費用・査定の有効期限【2026年12月】",
    description: "公式サイトに記載の会社概要と買取の条件、他社との違い。",
  },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "ピアノプラザのピアノ買取とは？運営会社・費用・査定の有効期限を公式情報で確認",
        datePublished: "2026-12-02",
        dateModified: "2026-12-20",
        author: { "@type": "Organization", name: "楽器買取びより編集部" },
        mainEntityOfPage: "https://gakkikaitori-biyori.com/articles/piano-plaza-kaitori/",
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
          { "@type": "ListItem", position: 3, name: "ピアノプラザの買取", item: "https://gakkikaitori-biyori.com/articles/piano-plaza-kaitori/" },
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
          ピアノプラザのピアノ買取とは？運営会社・費用・査定の有効期限を公式情報で確認
        </h1>
        <p className="text-xs text-warm-gray mb-8">
          {ASOF}に
          <a href={TOP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
            ピアノプラザ 公式サイト
          </a>
          を確認して記載しています。当サイトは口コミ・評価の掲載を行っていません。
        </p>

        <div className="border-l-4 border-accent bg-white p-5 mb-10">
          <p className="text-xs font-medium text-accent mb-2">概要</p>
          <p className="text-sm leading-relaxed mb-3">
            ピアノプラザは、千葉県野田市に本社とショールームを置く<strong>株式会社ピアノプラザ</strong>（1979年設立）の店舗名です。
            中古・輸入ピアノの販売と並んで、ピアノ・エレクトーン・防音室などの買取を行っており、札幌市に支店があります。
          </p>
          <p className="text-sm leading-relaxed mb-0">
            ピアノの買取は全都道府県が対象（一部地域を除く）で、<strong>運搬費用は同社負担</strong>、代金は引き取り当日に現金で支払われます（地域によっては振込）。
            また、<strong>査定の有効期限を1週間</strong>と明記しています（下の比較表の3社の公式サイトには、有効期限の記載が見当たりません）。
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
          <a href={CORP} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">会社概要</a>
          （{ASOF}取得）。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          会社概要には、同社のロゴ入りの画像を使ったり同社を名乗ったりする悪質なサイトがあるとの注意書きがあります。
          また「ピアノプラザ」を店名に使う楽器店はほかの地域にもあるため、申し込みの前に所在地（野田市山崎）と古物営業許可の番号を公式サイトで確かめておくと確実です。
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
          <a href={BUY} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ピアノ買取</a>・
          <a href={FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">よくあるご質問</a>
          （{ASOF}取得）。条件は変更されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          見積りフォームでは、メーカーをヤマハ・カワイ・その他から選び、機種名と製造番号を入力します。機種名と製造番号は屋根を開けた内部に、メーカー名は鍵盤蓋に記載されていると案内されています。
          ヤマハの場合は<Link href="/articles/yamaha-piano-seizou-bangou/" className="text-accent underline">製造番号から製造年を調べる方法</Link>も参考になります。
        </p>

        <h2 id="carry" className="text-xl font-bold mt-12 mb-4">「運搬費は同社負担」の大きさ</h2>
        <p className="text-sm leading-relaxed mb-4">
          同社は中古ピアノを販売するときの配送料金表を公開しています。買取の費用ではありませんが、ピアノ1台を運ぶのにどの程度の費用がかかるかの目安になります。
          アップライトピアノの基本料金は関東で22,000円、東北・関西で33,000円、九州で55,000円、沖縄で110,000円（いずれも税込）で、グランドピアノは関東33,000円から沖縄121,000円です。
          階段作業はアップライトで2階11,000円、クレーン（3階まで）11,000円が加算されます。
        </p>
        <p className="text-sm leading-relaxed mb-10">
          買取では、この運搬費用を同社が負担するとしています。他社の見積りと比べるときは、提示額から運搬費や特殊作業費が差し引かれるかどうかを必ず確認し、手元に残る金額でそろえて比べてください。
          出典：<a href={PURCHASE} target="_blank" rel="noopener noreferrer" className="text-accent underline">商品の購入について（配送料金）</a>（{ASOF}取得）。
        </p>

        <h2 id="other" className="text-xl font-bold mt-12 mb-4">ほかのピアノ買取業者との条件の違い</h2>
        <p className="text-sm leading-relaxed mb-4">
          アコースティックピアノを出張買取する3社と、公式サイトの記載を同じ項目で並べると次のとおりです（{ASOF}に各社公式サイトを確認）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-warm-200">
            <thead className="bg-warm-50">
              <tr>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">業者</th>
                <th className="text-left px-3 py-3 font-medium">対応地域</th>
                <th className="text-left px-3 py-3 font-medium">運搬・作業の費用</th>
                <th className="text-left px-3 py-3 font-medium">支払い</th>
                <th className="text-left px-3 py-3 font-medium whitespace-nowrap">査定の有効期限</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.name} className="border-t border-warm-200">
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      {c.name}
                    </a>
                  </td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.area}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.cost}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.pay}</td>
                  <td className="px-3 py-3 align-top leading-relaxed">{c.valid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-10">
          支払いの方法は、当日現金（ピアノプラザ・タケモトピアノ・三木楽器）と後日振込（島村楽器）に分かれます。
          島村楽器は引き取りを本人確認ができる自宅の住所に限っており、実家のピアノを別の住所から申し込む場合などは注意が必要です。
          各社の詳細は<Link href="/articles/takemoto-piano/" className="text-accent underline">タケモトピアノ</Link>・
          <Link href="/articles/miki-gakki-kaitori/" className="text-accent underline">三木楽器の買取</Link>・
          <Link href="/articles/piano-no-kaitoriyasan/" className="text-accent underline">ピアノの買取屋さん</Link>の記事、
          見積り時の確認事項は<Link href="/articles/piano-uru-chuui/" className="text-accent underline">ピアノを売るときの注意点</Link>にまとめています。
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
          currentSlug="piano-plaza-kaitori"
          relatedSlugs={["piano-kaitori", "takemoto-piano", "miki-gakki-kaitori", "piano-no-kaitoriyasan", "piano-uru-chuui", "bouonshitsu-kaitori", "grand-gallery-kaitori", "piano-kaitori-gunma", "piano1-kaitori", "piano911-kaitori", "zubat-piano-kaitori"]}
        />
      </article>
    </>
  );
}
