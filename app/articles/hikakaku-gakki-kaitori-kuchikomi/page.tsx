import type { Metadata } from "next";
import Link from "next/link";
import RelatedArticles from "@/components/RelatedArticles";

const PUBLISHED = "2026-10-08";
const UPDATED = "2026-12-27";
const UPDATED_JA = "2026年12月27日";
const URL = "https://gakkikaitori-biyori.com/articles/hikakaku-gakki-kaitori-kuchikomi/";
const TITLE = "ヒカカクの楽器買取 口コミ・評判は？一括査定の仕組み・流れ・注意点【2026年12月最新】";
const DESC =
  "ヒカカク！で楽器を売る前に知りたい口コミ・評判を、公式クチコミの評価分布（総合3.4・1,083件）と傾向から出典付きで整理。無料・最大20社の一括査定の仕組み、楽器を出した人の投稿17件の集計、楽器カテゴリ（1,132社）の使い方、送料・電話連絡・本人確認・未成年・出張のクーリング・オフ、向いている人まで解説。";

const faqs = [
  {
    q: "ヒカカク！の楽器買取は無料ですか？",
    a: "公式のよくあるご質問に「無料でご利用いただけます」と明記されています。利用規約第6条でも「当社がユーザーに対して請求する費用は原則無料」です。査定結果を見て売らない選択をしても料金はかかりません。",
  },
  {
    q: "ヒカカク！が楽器を査定・買取するのですか？",
    a: "いいえ。公式FAQに「ヒカカク！では買取業者のご紹介のみ行っており、査定や買取に関しましては直接買取業者よりご連絡」とあります。査定額を出すのも買い取るのも、紹介先の各買取店です。",
  },
  {
    q: "ピアノやドラムなど大型の楽器も一括査定できますか？",
    a: "できます。ピアノは「ピアノ」の専用カテゴリ（2026年12月27日時点で616社掲載）、ドラム・ギター・管楽器などは「楽器」カテゴリ（同1,132社掲載）です。大型楽器は申込時の買取方法で「出張」を選んでおくと、自宅まで引き取りに来る業者が見つかりやすくなります。",
  },
  {
    q: "査定後にキャンセルしたいときは？",
    a: "公式FAQでは、申込後は買取業者と直接取引になるため、キャンセルは業者へ直接連絡するよう案内されています。ヒカカク！側でまとめて取り消す仕組みはありません。査定価格に納得しなければ買取依頼をやめてよいことは、使い方ガイドに明記されています。",
  },
  {
    q: "査定結果はいつ届きますか？届かないこともありますか？",
    a: "使い方ガイドには「最短1日で登録したアドレスにメールが届きます」とあります。一方でFAQには、商品の状態や年代によっては買取不可となり、1社からも査定結果が返信されないことがあると明記されています。",
  },
  {
    q: "ヒカカク！の口コミは悪いものが多いのですか？",
    a: "公式クチコミページ（2026年12月27日時点）では総合評価3.4、星5が425件、星1が266件で、公式自身が「悪い・ひどい・買取が安いというクチコミの比率は32.5%」と表示しています。気になる内容は電話の多さと見積もり業者数の少なさに集中しています。運営がじげんに移った2024年10月以降の52件に限ると、星1〜2は5件（9.6%）です。楽器を出したと読める投稿17件の平均は3.59でした。詳しくは本文の評判の章をご覧ください。",
  },
  {
    q: "楽器の査定額は業者によってどのくらい違いますか？",
    a: "品物によります。公式の「楽器の査定実績」（2026年12月27日確認）では、同じテナーサックスに4社が1万円〜6万5,000円、同じEpiphoneのエレキギターに6社が5,000円〜3万3,000円を付けた例がある一方、Gibson J-45は2社とも11万円前後でした。いずれも査定額で、実際の買取額は実物の確認で変わることがあります。",
  },
  {
    q: "ヒカカク！の店舗に楽器を持ち込めますか？",
    a: "ヒカカク！自体は査定も買取もしないため、持ち込める店舗はありません。申込時に買取方法として「店頭」を選ぶと、店頭買取に対応する業者から査定が届く場合があります。出張・店頭に対応できるかは、査定を返した各業者の対応範囲によります。",
  },
  {
    q: "楽器を宅配で送るときの送料や返送料は誰が負担しますか？",
    a: "ヒカカク！の利用自体は無料ですが、利用規約第6条で、梱包費用・郵送費用などの費用負担や入金方法・入金時期は、利用者と買取事業者の間で決めると定められています。業者ごとに条件が違うので、発送前に送料・梱包資材・振込手数料と、買取不成立時の返送料をどちらが負担するかを確認してください。",
  },
  {
    q: "査定後に届くメールは止められますか？電話で問い合わせできますか？",
    a: "公式FAQによると、査定申込後のメールには配信停止の手続きがありません。ヒカカク！への問い合わせは電話には対応しておらず、お問い合わせフォームか公式LINEから行います。業者からの連絡を断る場合は、各業者へ直接連絡します。",
  },
  {
    q: "未成年でもヒカカク！で楽器を売れますか？",
    a: "ヒカカク！の申込自体に年齢の項目はありませんが、売買契約は買い取る業者と結びます。民法では18歳で成年とされ（第4条）、未成年者が契約するには親権者などの同意が必要で、同意のない契約は取り消すことができます（第5条）。そのため業者から保護者の同意書や保護者の身分証明書を求められることがあり、宅配買取は未成年本人では受け付けない業者もあります。申込の前に保護者と相談してください。",
  },
  {
    q: "出張買取で楽器を売った後にクーリング・オフできますか？",
    a: "業者が自宅に来て買い取る出張買取は、特定商取引法の「訪問購入」にあたり、法律で決められた書面を受け取った日から8日以内なら書面または電磁的記録で契約を解除できます（消費者庁 特定商取引法ガイド）。期間中は楽器の引き渡しを拒むこともできます。店頭買取・宅配買取は訪問購入ではないため対象外です。",
  },
  {
    q: "ヒカカク！はやばい・怪しいサイトですか？",
    a: "運営は東証プライム上場の株式会社じげんで、事業を取得したときの適時開示（2024年8月26日）では「ユーザーを集客し、提携先の中古品買い取り業者へ紹介」する事業と説明されています。利用は無料（利用規約第6条）で、自社では査定も買取もしません。「やばい」と言われる主な理由は、申込後に複数の業者から電話やメールが来ることと、実物を見て査定額が下がることがある点で、楽器の査定額や対応に責任を持つのは紹介先の各業者です。",
  },
  {
    q: "業者とトラブルになったらどこに相談すればいいですか？",
    a: "利用規約第5条で、利用者と業者の取引のトラブルにヒカカク！は関与しないと定められているため、売買の内容はまず取引相手の業者へ直接連絡します。サイトの使い方や不当な値下げはヒカカク！のお問い合わせフォームか公式LINEへ。業者と話がつかないときは、消費者庁の消費者ホットライン188で近くの消費生活センターなどに相談できます。出張買取なら、書面を受け取った日から8日以内はクーリング・オフもできます。",
  },
  {
    q: "ヒカカク！の運営会社はどこですか？",
    a: "運営者情報によると、現在の運営は株式会社じげん（東京都港区虎ノ門3-4-8）です。以前は株式会社ジラフが運営しており、じげんの適時開示（2024年8月26日）では、ジラフの会社分割で新設された株式会社ヒカカクの全株式をじげんが取得し、2024年10月1日を効力発生日として吸収合併するとされています。",
  },
];

function CtaBox({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="bg-cream border border-warm-border rounded-2xl p-6 my-8 text-center not-prose">
      <p className="font-bold text-base mb-2 text-accent-dark">{title}</p>
      <p className="text-sm text-warm-gray mb-4">{lead}</p>
      <p className="text-xs text-warm-gray mb-3">
        <span className="inline-block align-middle border border-warm-gray/50 rounded px-1.5 py-0.5 mr-2 text-[11px] font-bold tracking-wide">PR</span>
        ヒカカク！（買取価格比較サイト・最大20社に一括査定・無料）
      </p>
      <a
        href="https://hikakaku.com"
        target="_blank"
        rel="noopener noreferrer nofollow sponsored"
        className="inline-flex items-center gap-2 bg-gold text-white font-medium px-6 py-3 rounded-full hover:bg-gold-dark transition-colors text-sm shadow-md"
      >
        楽器の一括査定で最高値を調べる →
      </a>
    </div>
  );
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { images: ["/og-image.png"], title: TITLE, description: DESC, url: URL, type: "article" },
};

function Schemas() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESC,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    mainEntityOfPage: URL,
    author: { "@type": "Organization", name: "楽器買取びより", url: "https://gakkikaitori-biyori.com/author/" },
    publisher: { "@type": "Organization", name: "楽器買取びより" },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://gakkikaitori-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://gakkikaitori-biyori.com/articles/" },
      { "@type": "ListItem", position: 3, name: "ヒカカクの楽器買取 口コミ・評判", item: URL },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
    </>
  );
}

export default function HikakakuGakkiKuchikomiPage() {
  return (
    <>
      <Schemas />
      <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 py-3">
        <ol className="flex flex-wrap items-center text-xs text-warm-gray">
          <li className="flex items-center"><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><Link href="/articles/" className="hover:text-accent transition-colors">記事一覧</Link></li>
          <li className="flex items-center"><span className="breadcrumb-sep" /><span className="text-foreground font-medium">ヒカカクの楽器買取 口コミ・評判</span></li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-8" style={{ ["--subhero" as string]: "url(/images/subhero/howto-hikakaku-gakki-kaitori-kuchikomi.webp)", ["--subhero-m" as string]: "url(/images/subhero/howto-hikakaku-gakki-kaitori-kuchikomi-m.webp)" }}>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-gold/10 text-gold-dark text-xs font-bold px-3 py-1 rounded-full">サービス評判</span>
            <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">2026年12月最新</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">ヒカカクの楽器買取 口コミ・評判は？一括査定の仕組み・流れ・注意点</h1>
          <p className="text-warm-gray text-sm leading-relaxed">
            「楽器を一括査定に出したいけれど、ヒカカク！の評判は実際どうなのか」を知りたい方向けに、公式サイトと公式クチコミページを2026年10月8日に確認して整理しました。2026年11月27日に公式クチコミの一覧（全13ページ・1,083件）を1件ずつ数え直し、{UPDATED_JA}にクチコミの総合評価・星別件数・最新の投稿日（いずれも変化なし）と、カテゴリの掲載数と買取実績・よくあるご質問・利用規約・運営者情報を再確認しています。本文の口コミは転載せず、件数・評価の集計と内容の要約だけを出典付きで示します。本記事は広告（PR）リンクを含みます。
          </p>
          <p className="text-xs text-warm-gray mt-2">公開日: 2026年10月8日／更新日: {UPDATED_JA}（公式の査定実績から、同じ楽器に付いた査定額の差を追加。カテゴリの掲載数と、カテゴリ内の最新のクチコミを更新。12月17日に運営会社・無料の仕組みとトラブルの相談先、12月7日に本人確認書類・未成年の同意・出張買取のクーリング・オフ・業者ごとのクチコミページの見方を追加）</p>
        </header>

        <section className="article-body space-y-4 text-[15px] leading-relaxed">
          <h2 id="conclusion">ヒカカクの楽器買取が適している方</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>ヒカカク！は<strong>買取店を紹介する比較サイト</strong>で、自社では査定も買取もしない。利用は<strong>無料</strong>、最大20社から査定結果がメールで届く。</li>
            <li>楽器カテゴリは<strong>1,132社・39,780点</strong>、ピアノは別カテゴリで<strong>616社・864点</strong>の掲載（2026年12月27日時点の公式カテゴリページ表記）。</li>
            <li>公式の査定実績では、<strong>同じテナーサックスに1万円〜6万5,000円</strong>と業者で大きく開いた例も、ほぼ同額だった例もある（<a href="#satei-rei" className="text-accent underline">査定額の差</a>）。</li>
            <li>公式クチコミは<strong>総合3.4・1,083件</strong>。良い声は「一度の入力で複数社から返事」「買取不可でも丁寧」、気になる声は「電話が多い」「見積もり業者が少ない」。投稿は2020〜2023年に集中し、最新は2026年3月19日（当サイトが一覧1,083件を年別に集計）。</li>
            <li>楽器を出したと読める投稿は<strong>17件・平均3.59</strong>。ギター専門店など楽器に詳しい業者に当たった人は高評価、「楽器の専門性のない業者ばかり」「仮査定より大きく下がった」という不満もある。</li>
            <li>無料なのはサイトの利用まで。<strong>送料・梱包費・入金方法などの取引条件は、利用者と各業者の間で決める</strong>と利用規約第6条に定められている。売るときは業者から<strong>本人確認書類</strong>を求められ（古物営業法第15条）、18歳未満は保護者の同意が要る。</li>
            <li>向いているのは<strong>型番が分かる楽器で複数社の相見積もりを取りたい人</strong>。電話連絡を避けたい人や、今日中に現金化したい人には向かない。</li>
          </ul>

          <CtaBox title="楽器の買取価格を複数社で比較" lead="メーカー・型番・状態を入力するだけ。査定額に納得できなければ、売却しなくても問題ありません。" />

          <h2 id="about">ヒカカク！とは（仕組み・運営会社・楽器カテゴリ）</h2>
          <p>
            ヒカカク！（hikakaku.com）は「買取価格比較サイト」です。公式の使い方ガイドでは、できることを「一括査定の申し込み」「買取業者を見つける」「買取相場を知る」の3つに整理しています。
            本記事で扱う一括査定は、<strong>商品情報を送ると最大20社から査定結果がメールで届き、価格を比較して納得した業者にだけ買取を申し込む</strong>仕組みです。
          </p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream w-36">サービス名</th><td className="px-4 py-3">ヒカカク！（買取価格比較サイト）</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">運営会社</th><td className="px-4 py-3">株式会社じげん（ZIGExN Co., Ltd.）東京都港区虎ノ門3-4-8／代表責任者 平尾 丈</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">運営の変遷</th><td className="px-4 py-3">以前は株式会社ジラフが運営。ジラフの会社分割で新設された株式会社ヒカカクの全株式をじげんが取得し、2024年10月1日を効力発生日として吸収合併（じげんの適時開示 2024年8月26日）。「運営はジラフ」と書かれた記事は旧情報です</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">許可・表記</th><td className="px-4 py-3">古物営業法に基づき都道府県公安委員会の許可を取得と表記。アフィリエイトプログラムを利用したサービス紹介を行う旨も明記</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">料金</th><td className="px-4 py-3">無料（利用規約第6条「当社がユーザーに対して請求する費用は原則無料」）</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">査定社数</th><td className="px-4 py-3">最大20社から査定結果（買取不可の場合は返信がないこともある）</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">買取方法</th><td className="px-4 py-3">宅配・出張・店頭から最大3つを希望として選択</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">対応エリア</th><td className="px-4 py-3">申込フォームで47都道府県から「お住まいの地域」を選択（必須）。出張・店頭に対応できるかは、査定を返した各業者の対応範囲による。ヒカカク！自体に持ち込める店舗はない</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">楽器カテゴリ</th><td className="px-4 py-3">掲載 39,780点・1,132社。直近1年の買取実績は「最低1円〜最高1,100,000円」と表示。絞り込みにギター・ベース・アンプ・エフェクター・管楽器・弦楽器・ドラム・電子ピアノ・DTM機材・PA機器など</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">ピアノカテゴリ</th><td className="px-4 py-3">掲載 864点・616社。直近1年の買取実績は「最低1,000円〜最高1,000,000円」と表示。ヤマハ・カワイのアップライト／グランドで絞り込み可</td></tr>
                <tr className="bg-white"><th className="px-4 py-3 text-left font-medium bg-cream">利用規模</th><td className="px-4 py-3">「月間300万人以上が利用する買取比較サイト」（使い方ガイドの記載）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※ 数値はいずれも2026年12月27日に公式サイトの各ページを確認したもの（初回の確認は2026年10月8日。11月17日は楽器 39,480点・1,125社、ピアノ 858点・616社。11月27日は楽器 39,558点・1,128社・最高1,700,000円、ピアノ 861点・616社。12月7日は楽器 39,643点・1,129社、ピアノ 864点・616社。12月17日は楽器 39,719点・1,131社、ピアノは同じ。楽器の「直近1年の最高」は期間の入れ替わりで下がっています）。掲載点数・社数は日々変動します。</p>
          <p>
            押さえておきたいのは、<strong>ヒカカク！自身は査定も買取もしない</strong>点です。公式FAQに「買取業者のご紹介のみ行っており、査定や買取に関しましては直接買取業者よりご連絡」とあり、利用規約第5条でも「一切の買取業務は行わず、金銭の授受には関与しない」「取引の成立・内容について保証しない」と定められています。
            査定額の妥当性や対応の良し悪しは<strong>紹介先の買取店ごとに違う</strong>ため、届いた査定を比べて選ぶ作業が利用者側に残ります。当サイトの<Link href="/articles/gakki-kaitori-osusume/" className="text-accent underline hover:text-accent-dark">楽器買取おすすめ業者3社の比較</Link>では、この一括査定と出張専門・店頭型の業者を方式別に整理しています。
          </p>
          <h3>ヒカカクは「やばい」「怪しい」？運営会社と無料の仕組みを公開資料で確認</h3>
          <p>
            「ヒカカク やばい」「怪しい」と検索される理由として多いのは、申し込んだ直後から複数の業者の電話やメールが来ることと、楽器では仮の査定額が実物の確認で下がったという声です（注意点と評判の章で扱います）。サービスそのものの実体は公開資料で確かめられます。運営の株式会社じげんは東証プライム上場で、ヒカカク！の事業を取得したときの適時開示（2024年8月26日）では、ヒカカク！を<strong>「不用品の売却を検討しているユーザーを集客し、提携先の中古品買い取り業者へ紹介」する事業</strong>と説明し、承継した事業の売上高は2024年3月期で3億3,100万円、営業利益は1億200万円と開示しています。
          </p>
          <p>
            利用者には費用を請求しない（利用規約第6条）ので、売上は利用者以外、つまり紹介を受ける買取業者の側などから生じていると読めます。古物営業法に基づく表記のページにも、アフィリエイトプログラムを利用したサービス紹介を行う旨が書かれています。業者がいくら払っているか、どの業者を優先して表示するかは公開されていません。<strong>サイトとしての実体ははっきりしているが、楽器の査定額や対応に責任を持つのは紹介先の各業者</strong>（利用規約第5条）と理解しておくのが実態に合います。上場企業の運営であることは、届いた業者の楽器の目利きを保証するものではないので、業者選びは注意点5・10の方法で行ってください。
          </p>

          <h2 id="flow">楽器を一括査定に出す流れ</h2>
          <p>公式の「査定申込の流れ」をもとに、楽器を出す場合の実務に置き換えると次の5ステップです。</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>査定フォームを起動</strong>：トップの「一括査定・見積もり」から。写真でAI査定（品名・型番が分からなくても可能）と、自分で入力する方式の2つがあります。型番が分からないヴィンテージ品や貰い物は写真方式が便利です。
            </li>
            <li>
              <strong>商品情報を入力</strong>：商品カテゴリは「楽器・ピアノ」を選び、商品名にメーカー・型番・年式（例：Fender USA Stratocaster 2015・Gibson Les Paul Standard）を入れます。商品状態は「新品・未開封」「中古美品」「中古品・使用感あり」「目立つ傷がある」「故障品」から選択。
              公式ガイドは「詳細などの任意項目を詳しく入力いただくとより正確な査定結果」としているので、<strong>ハードケース・保証書・純正パーツの有無、ネックの反りや電装の不具合、シリアル番号</strong>を備考に書いておくと、実物査定での減額を避けやすくなります（<Link href="/articles/takaku-uru-kotsu/" className="text-accent underline hover:text-accent-dark">楽器を高く売るコツ</Link>参照）。
            </li>
            <li>
              <strong>お客様情報を入力</strong>：氏名・メール・電話番号・地域が必須で、買取方法（宅配・出張・店頭）を最大3つ選びます。公式フォームには「『宅配』にチェックを入れると、たくさん業者が見つかる可能性が高まります」と注記があります。<strong>ピアノ・ドラム・大型アンプは「出張」を必ず入れる</strong>のが実務上のポイントです。
            </li>
            <li>
              <strong>SMS認証→申込完了</strong>：携帯のSMSで届く6桁コードを入力して完了。登録アドレスに確認メールが届きます。
            </li>
            <li>
              <strong>査定結果を比較して業者を選ぶ</strong>：公式ガイドでは「最短1日」でメールが届くとされています。当サイトの<Link href="/souba-ranking/" className="text-accent underline hover:text-accent-dark">楽器買取相場ランキング</Link>（中古実勢の週次データ）と照らし、極端に低い提示を除外します。納得した業者にだけ買取を申し込みます。
            </li>
          </ol>

          <h2 id="caution">楽器を出す前の注意点</h2>
          <p>公式FAQ・利用規約・プライバシーポリシー・申込フォームの記載から、楽器を出す人が事前に知っておくべき点を抜き出します。</p>
          <h3>1. キャンセルは「各業者へ直接」</h3>
          <p>
            FAQでは「査定のお申込み後は、買取業者とお客様で直接お取引していただいております。キャンセルをご希望の場合、業者へ直接ご連絡」と案内されています。ヒカカク！側で一括して取り消す機能はありません。<strong>査定価格に納得しなければ買取依頼をやめてよい</strong>ことは使い方ガイドに明記されていますが、断る連絡は自分で各業者に行います。
          </p>
          <h3>2. 申込後は商品情報・個人情報を変更できない／削除もできない</h3>
          <p>
            FAQに「お申込み完了後は、ご記入いただいた商品情報や個人情報の変更はできかねます」「お客様からいただいた情報は削除することができません」とあります。型番や状態を書き間違えると修正が効かないので、送信前に確認してください。
          </p>
          <h3>3. 電話連絡が来る前提で申し込む</h3>
          <p>
            電話番号は必須項目で、査定・買取の連絡は各業者から直接来ます。利用規約第4条でも、サイト上・電話・メールで各種連絡をすることがあると定められています。後述の口コミでも電話の多さは指摘が多い点のため、<strong>連絡が取りやすい時間帯に申し込む</strong>か、備考にメール希望と書いておくのが現実的な対処です。
            ただし、2026年11月27日に公式の申込フォームを確認したところ、お客様情報の入力項目は氏名・メールアドレス・電話番号・お住まいの地域・買取方法で、<strong>連絡手段を選ぶ欄はありません</strong>。メール希望と書いても、各業者がそれに従うとは限りません。
          </p>
          <p>
            また公式FAQによると、<strong>査定申込後に届くメールには配信停止の手続きがありません</strong>（会員登録の有無にかかわらず、申込に関する一連のメールが届きます）。ヒカカク！への問い合わせは電話では受け付けておらず、お問い合わせフォームか公式LINEからになります。会員登録をしておくと、業者とのやり取りをチャットでも行えます。
          </p>
          <h3>4. 査定額は「実物を見て変わる」ことがある</h3>
          <p>
            使い方ガイドのQ&amp;Aには「商品状態を詳しく鑑定する中で当初想定していた状態と違っていた際に買取価格が変更となる場合があります」とあります。楽器は<strong>ネックの状態・フレットの減り・電装の動作・付属品</strong>で差が付くので、状態を正確に記載することで、取引が円滑に進みます。
            一方で、あまりに不当な値下げをされた場合は「買取業者へ注意喚起を行うので、お問い合わせフォームからご連絡ください」とも案内されています。悪質な手口の見分け方は<Link href="/articles/gakki-kaitori-sagi/" className="text-accent underline hover:text-accent-dark">楽器買取の詐欺・トラブル対策</Link>にまとめています。
          </p>
          <h3>5. 楽器専門でない業者が混じることがある</h3>
          <p>
            紹介先は総合買取店から楽器専門店まで幅があります。ヴィンテージギターや高級管楽器は、楽器の専門知識がある業者の査定額が高くなりやすいため、届いた査定のうち<strong>楽器買取の実績を公開している業者</strong>を優先して比較してください。フリマとの使い分けは<Link href="/articles/mercari-vs-gyosha/" className="text-accent underline hover:text-accent-dark">メルカリと買取業者どっちが得？</Link>で解説しています。
          </p>
          <h3>6. 無料なのはサイトの利用まで（送料・梱包・返送料は業者ごと）</h3>
          <p>
            利用規約第6条は、ヒカカク！が利用者に請求する費用を「原則無料」としたうえで、<strong>取引価格・費用負担（梱包費用、郵送費用等）・入金方法・入金時期・買取形式などの取引条件は、利用者と買取事業者の間で決める</strong>と定めています。第5条では、利用者と業者の取引で生じたトラブルにヒカカク！は関与しないとされています。
          </p>
          <p>
            楽器はギターのハードケースやアンプなど、梱包の大きさで送料が変わりやすい品です。宅配に出す前に、<strong>送料・梱包資材（専用の箱を送ってもらえるか）・振込手数料・買取不成立時の返送料</strong>をどちらが負担するかを業者に確認し、発送時の伝票番号を控えておくと、到着や査定の連絡が来ないときに状況を確かめられます。宅配買取の流れと梱包のポイントは<Link href="/articles/gakki-takuhai-kaitori/" className="text-accent underline hover:text-accent-dark">楽器の宅配買取</Link>にまとめています。
          </p>
          <p>
            条件の決め方は業者ごとにまったく違います。一例として、ヒカカク！経由で査定を受けた人向けの案内ページを公開している加盟業者（楽器買取Qsic、2026年12月27日確認）では、宅配は<strong>指定の宅配便の着払いのみ</strong>（元払いや他社便は送料が利用者負担になる場合あり）、<strong>事前査定の合計額に応じて送料が無料になる梱包数が決まる</strong>、同封物は買取申込書と身分証明書のコピー、という条件でした。これは1社の例で、ほかの業者に同じ条件が当てはまるわけではありません。査定が届いたら、業者ごとにこうした案内ページがあるかを確かめてから発送してください。
          </p>
          <h3>7. 入力した情報は「ヒカカク！が適切と判断した提携業者」に渡る</h3>
          <p>
            プライバシーポリシー第4条（最終改定2024年12月16日）では、一括査定を依頼した場合、氏名・住所・連絡先など見積依頼フォームに入力した内容を、「当社が適切と判断した場合」に提携業者へ見積依頼のため提供すると定めています。<strong>一括査定では送り先の業者を申込時に自分で選ぶわけではなく</strong>、どの業者に送られたかは申込後の確認メールで確認する流れです（公式の使い方ガイド）。一括査定で楽器専門店だけに絞ることはできないため、前項のとおり届いた査定の中から専門店を選ぶことになります（同じ第4条には、利用者が業者を指定して依頼する「指定査定」の場合は指定した提携業者に提供する、という定めもあります）。
          </p>
          <p>
            FAQでは送信後の情報の変更・削除はできないとされていますが、プライバシーポリシー第5条には、開示・訂正・利用停止の請求先として「株式会社じげん 個人情報相談窓口」（書面・電子メールで請求）が定められています。なお、扱える業者を紹介できなかった場合は、別のおすすめ業者を案内する運用であるとFAQに記載されています。
          </p>

          <h3>8. 売るときは本人確認書類が要る・18歳未満は保護者の同意が要る</h3>
          <p>
            ヒカカク！の申込フォームで求められるのは氏名・連絡先・地域などで、身分証明書の提出はありません。ただし実際に楽器を売る段階では、買い取る業者（古物商）が<strong>古物営業法第15条</strong>により、相手方の住所・氏名・職業・年齢を確認する措置をとらなければならないと定められています（対価の総額が少額の取引などの例外あり）。そのため店頭では身分証明書の提示、宅配では身分証明書のコピーの同封を求められることが多く、上の例の業者は「現住所・生年月日が印字されたもの」を指定しています。必要な書類の種類は業者の案内に従ってください。一般的な書類の整理は<Link href="/articles/hitsuyou-shorui/" className="text-accent underline hover:text-accent-dark">楽器買取に必要な書類</Link>にまとめています。
          </p>
          <p>
            売る人が<strong>18歳未満</strong>の場合は、民法第4条（18歳で成年）・第5条により、売買契約に法定代理人（親権者など）の同意が必要で、同意のない契約は取り消すことができます。業者からは保護者の同意書や保護者の身分証明書を求められることがあり、上の例の業者は「未成年は宅配買取を利用できず、保護者が代わりに申し込む」としています。高校生が自分の楽器を一括査定に出す場合は、申込の前に保護者と相談し、保護者名義で申し込むかどうかを決めておくと、業者とのやり取りが止まりません。
          </p>
          <h3>9. 出張買取なら、書面を受け取った日から8日間はクーリング・オフできる</h3>
          <p>
            ヒカカク！で「出張」を選び、業者が自宅に来て楽器を買い取る場合は、特定商取引法の<strong>訪問購入</strong>にあたります。消費者庁の特定商取引法ガイドによると、法律で決められた書面を受け取った日から数えて<strong>8日以内なら、書面または電磁的記録で契約を解除（クーリング・オフ）でき</strong>、その期間中は楽器の引き渡しを拒むこともできます。業者がクーリング・オフについて事実と違うことを告げたり威迫したりした場合は、8日を過ぎても解除できます。
          </p>
          <p>
            ただし、政令で対象外とされる品目（自動車・持ち運びにくい家電・家具・書籍・CDやDVDなど）があり、消費者庁の具体例一覧には「ステレオ」が含まれています。楽器そのものはこの一覧に挙がっていませんが、ステレオなどのオーディオ機器を一緒に売る場合は、その品が対象外になることがあります。また、店頭に持ち込む買取や宅配買取は訪問購入ではないため、この制度は使えません。出張買取の当日の流れと注意点は<Link href="/articles/gakki-shucchou-kaitori/" className="text-accent underline hover:text-accent-dark">楽器の出張買取</Link>で解説しています。
          </p>
          <h3>10. 査定を返してきた業者は「業者ごとのクチコミページ」で確かめる</h3>
          <p>
            本記事の評判の章で扱う公式クチコミ（総合3.4・1,083件）は、<strong>ヒカカク！というサイトそのものへの評価</strong>です。これとは別に、ヒカカク！には掲載業者ごとのページ（hikakaku.com/company/業者番号/）があり、その業者に対するクチコミの総合評価・星別の件数・「悪い・ひどい・買取が安い」の比率・星の数での絞り込み・AIによる要約・査定実績を見られます。
          </p>
          <p>
            たとえば「ヒカカク 口コミ」の検索で上位に出る楽器の買取屋さんの業者ページ（2026年12月27日確認・12月7日から変化なし）は、総合4.64・星5が2,673件／星1が65件で、悪い比率は2.5%と表示されていました。サイト全体の評価とは数字の出方がまったく違うため、<strong>査定が届いたら、その業者のクチコミページで星1〜2の投稿に絞って内容を読む</strong>のが、楽器に詳しい業者かどうかを見分ける近道です。業者ページの評価もヒカカク！が掲載しているもので、掲載基準は公開されていない点はサイト全体のクチコミと同じです。
          </p>
          <h3>11. 業者とトラブルになったときの相談先は3つに分かれる</h3>
          <p>
            利用規約第5条は、利用者と買取業者の取引でトラブルや紛争が起きても<strong>ヒカカク！は一切関与しない</strong>と定めています。困ったときは、内容によって連絡先を分けます。
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>売買そのもの（減額・送った楽器の返送・入金・キャンセル）</strong>：取引の相手である買取業者へ直接。宅配なら伝票番号、出張なら受け取った書面を手元に置いて連絡します。</li>
            <li><strong>サイトの使い方・業者のあまりに不当な値下げ</strong>：ヒカカク！のお問い合わせフォームか公式LINE（電話窓口はありません）。不当な値下げは「買取業者へ注意喚起を行う」と使い方ガイドに書かれています。</li>
            <li><strong>業者と話がつかない・強引な出張買取</strong>：消費者庁の「消費者ホットライン」<strong>188</strong>。近くの市区町村や都道府県の消費生活センターなどの相談窓口につながります（相談は無料・通話料はかかる）。</li>
          </ul>
          <p>
            出張買取で売った楽器を取り戻したいときは、注意点9のクーリング・オフ（書面を受け取った日から8日以内）が先です。楽器買取でよくある手口と対処は<Link href="/articles/gakki-kaitori-sagi/" className="text-accent underline hover:text-accent-dark">楽器買取の詐欺・トラブル対策</Link>にまとめています。
          </p>

          <h2 id="reviews">良い評判・気になる評判（出典付き）</h2>
          <p>
            口コミは、ヒカカク！が自社サイトで公開している「ヒカカク！のクチコミ・評判」ページ（2026年10月8日確認・2026年11月27日に全13ページを再確認・12月7日・12月17日・12月27日に総合評価と件数の内訳を再確認）を出典にしています。本文の転載はせず、評価分布と内容の傾向だけを整理しました。このページは運営会社が自社サイトに掲載しているもので、掲載・非掲載の基準は公開されていません。利用者全体の評価ではなく、公開されている投稿の範囲での傾向としてお読みください。
          </p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">項目</th><th className="px-4 py-3 text-left font-medium">公式クチコミページの表示（2026年12月27日時点・10月8日から変化なし）</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">総合評価</td><td className="px-4 py-3">3.4（5点満点）</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">件数の内訳</td><td className="px-4 py-3">星5：425件／星4：200件／星3：106件／星2：86件／星1：266件（合計1,083件）</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">公式の注記</td><td className="px-4 py-3">「悪い・ひどい・買取が安いというクチコミの比率は32.5%」と自サイトに表示</td></tr>
              </tbody>
            </table>
          </div>
          <h3>良い評判に多い内容</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>一度の入力で複数社から査定が返る</strong>：ピックアップ掲載の高評価では、1回の依頼で3〜4社から結果が届き、個人情報の入力も一度で済む点が便利とされています。</li>
            <li><strong>買取不可でも連絡や代替案がある</strong>：2026年の投稿でも「買取不可であっても迅速丁寧に対応」「他の方法も提案」といった評価が複数見られます。</li>
            <li><strong>複数社から速やかに金額提示があった</strong>：他カテゴリの事例ですが、8社から丁寧に査定額が提示され比較できたという声があります。</li>
          </ul>
          <h3>気になる評判に多い内容</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>見積もり業者が少ない・1社しか来ない</strong>：「事前見積もりの業者数が少ない」「一社しか価格提示がなく桁違いに安かった」という星1の投稿があります。公式FAQも、商品によっては1社も返信がないことがあると認めています。</li>
            <li><strong>電話がひっきりなしに来る</strong>：申込直後から電話が続いた、価格を明示せず「実物を見せてほしい」と言われたという星1の投稿があります。</li>
            <li><strong>店舗で相場より低い提示</strong>：持ち込み後に相場変動を理由に低い額を出されたという声。実物査定で変わりうることは公式も明記しています。</li>
            <li><strong>操作が分かりにくい</strong>：返信方法が分からなかったという星3の投稿があり、会員登録・マイページの使い方は事前に確認した方が安心です。</li>
          </ul>
          <h3>楽器カテゴリのクチコミ欄で見える傾向</h3>
          <p>
            公式の楽器カテゴリ・ピアノカテゴリのページには、紹介先の買取店に対する利用者のクチコミが掲載されています。2026年10月上旬の投稿では、「ネットの仮査定と実際の買取額に差がなかった」「終活で電子ピアノを整理した」「遺品のピアノを型番が分からない状態から査定してもらえた」といった高評価が目立ちました。12月27日に見たときは、楽器カテゴリの最新3件（12月5日〜18日）が星5・星4・星5、ピアノカテゴリの最新3件（12月9日〜21日）が3件とも星5で、出張買取で重い機材やピアノを運ばずに済んだこと、家族が同席して説明を聞けたことが評価されていました。一方で、楽器とレコードなどをまとめて売り、合計額だけが書かれた投稿もあり、楽器1点の値段は分かりません。表示されるのは新しい順の数件だけです。<strong>評価はヒカカク！そのものより、紹介先の業者ごとに分かれる</strong>というのがカテゴリ欄から読み取れる傾向です。
          </p>
          <p className="text-xs text-warm-gray">※ この章の総合評価・星別の件数は公式サイトの表示を転記したものです。投稿本文の引用はしていません。</p>

          <h3>投稿の時期と評価の推移（当サイトが年別に集計）</h3>
          <p>
            公式クチコミの一覧（全13ページ）に載っている投稿を、2026年11月27日に1件ずつ投稿日と星の数で数えました。各ページ先頭に固定表示される1件（2020年6月）を含めて<strong>1,083件</strong>で、ページ上部の内訳（星5：425件〜星1：266件）と一致します。
          </p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">投稿年</th><th className="px-4 py-3 text-left font-medium">件数</th><th className="px-4 py-3 text-left font-medium">平均の星</th><th className="px-4 py-3 text-left font-medium">星1〜2の割合</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">2020年（6月〜）</td><td className="px-4 py-3">200件</td><td className="px-4 py-3">3.57</td><td className="px-4 py-3">26.5%</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2021年</td><td className="px-4 py-3">268件</td><td className="px-4 py-3">3.62</td><td className="px-4 py-3">27.2%</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2022年</td><td className="px-4 py-3">261件</td><td className="px-4 py-3">3.28</td><td className="px-4 py-3">36.0%</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2023年</td><td className="px-4 py-3">214件</td><td className="px-4 py-3">3.04</td><td className="px-4 py-3">42.5%</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2024年</td><td className="px-4 py-3">104件</td><td className="px-4 py-3">3.33</td><td className="px-4 py-3">34.6%</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2025年</td><td className="px-4 py-3">33件</td><td className="px-4 py-3">4.06</td><td className="px-4 py-3">12.1%</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2026年（〜3月19日）</td><td className="px-4 py-3">3件</td><td className="px-4 py-3">3.33</td><td className="px-4 py-3">（件数が少なく参考外）</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>投稿の8割以上（943件）は2020〜2023年のもの</strong>で、2025年以降は36件しかありません。公式ページの見出しは「2026年12月最新」ですが、最新の投稿は2026年3月19日で、12月27日時点でもそれ以降の投稿はありません。
          </p>

          <h3>運営がじげんに移った2024年10月の前後で比べると</h3>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">投稿時期</th><th className="px-4 py-3 text-left font-medium">件数</th><th className="px-4 py-3 text-left font-medium">平均の星</th><th className="px-4 py-3 text-left font-medium">星1〜2の割合</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">2024年9月30日以前（ジラフ運営期）</td><td className="px-4 py-3">1,031件</td><td className="px-4 py-3">3.37</td><td className="px-4 py-3">33.7%</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2024年10月1日以降（じげん運営後）</td><td className="px-4 py-3">52件</td><td className="px-4 py-3">4.04</td><td className="px-4 py-3">9.6%</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            2024年10月以降の52件は平均4.04で、それ以前より評価は高めです。ただし件数が少なく、掲載基準も公開されていないため、運営会社の変更が評価の改善につながったと判断できる材料ではありません。52件のうち星1〜2の<strong>5件の内容は、仮査定から現物確認後に大きく下がった（2件）、価格を出したのが1社だけ・見積もり業者が少ない（2件）、申込直後からの電話の多さ（1件）</strong>でした。星3の11件では、出品の取り下げや通知の個別停止ができない（2件）、業者ごとに連絡の時刻がばらばら（2件）といった仕組みへの要望が目立ちます。52件のうち楽器の投稿は、ギブソンのアコースティックギターをギター専門店に売却できたという星5の1件でした。
          </p>

          <h2 id="gakki-reviews">楽器を出した人のクチコミ17件（当サイト集計）</h2>
          <p>
            1,083件のうち、本文から<strong>楽器（ギター・電子ピアノ・エレクトーン・トランペット・バイオリンなど）を査定に出したと読める投稿は17件</strong>でした（楽器名・メーカー名を含む投稿を全件読んで判定。オーディオ機器・カメラは除外し、投稿者名だけが楽器名で本文に品目がない2件も除外）。星の内訳は<strong>星5が8件・星4が2件・星3が1件・星2が4件・星1が2件、平均3.59</strong>で、全体の3.4をやや上回ります。投稿年は2020年4件・2021年6件・2022年2件・2023年3件・2024年2件で、最新は2024年11月です。
          </p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">投稿日</th><th className="px-4 py-3 text-left font-medium">星</th><th className="px-4 py-3 text-left font-medium">内容の要約</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">2024年11月</td><td className="px-4 py-3">5</td><td className="px-4 py-3">ギブソンのアコースティックギター。地元の買取先は楽器への理解が足りないと感じたが、紹介された専門店で妥当な価格が出た</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2023年9月</td><td className="px-4 py-3">5</td><td className="px-4 py-3">ギブソンのエレキギターをギターショップが22万円で買取</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2023年7月</td><td className="px-4 py-3">1</td><td className="px-4 py-3">楽器の専門性のない業者がほとんどだった</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2023年4月</td><td className="px-4 py-3">2</td><td className="px-4 py-3">依頼してくるのはリサイクル系の何でも買う店で、ネットオークションの相場が基準。弦楽器・管楽器・和楽器などカテゴリを分けてほしい</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2022年8月</td><td className="px-4 py-3">2</td><td className="px-4 py-3">1970年代のヴィンテージのエレキギターで利用したが、あまり参考にならなかった</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2021年5月</td><td className="px-4 py-3">4</td><td className="px-4 py-3">エレクトーンはどの店も買取不可。処分のため、費用の安い業者に引き取りを依頼した（対応は良かった）</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2021年1月</td><td className="px-4 py-3">2</td><td className="px-4 py-3">ギターを宅配で送ったら、上限15万円の提示が実査定では8万円。送り返す手間を考えて売ってしまった</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">2020年11月</td><td className="px-4 py-3">3</td><td className="px-4 py-3">子どものバイオリン・ピアノ。最初の業者にはジュエリーやブランド品はないかと聞かれたが、次の音楽専門の業者は丁寧だった</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">2020年8月</td><td className="px-4 py-3">4</td><td className="px-4 py-3">電子ピアノ。2社から電話があり金額が違ったので、条件の良い方に出張で引き取ってもらった</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            楽器を売る人が読み取れるのは3点です。1つ目は、<strong>評価が「楽器に詳しい業者に当たったかどうか」で分かれる</strong>こと。高評価の多くはギター専門店や音楽専門の業者に売れた例で、低評価には「専門性のない業者ばかり」「オークション相場が基準」という声が並びます。届いた査定は、楽器の買取実績を公開している業者から先に見てください（<Link href="/articles/vintage-gakki-kaitori/" className="text-accent underline hover:text-accent-dark">ヴィンテージ楽器の買取</Link>も参照）。2つ目は、<strong>仮査定の上限額と実査定の差</strong>です。ネックや電装の状態は写真では伝わりにくいので、備考に不具合まで書き、宅配なら返送料の負担を先に確認しておくと、減額されたときに断りやすくなります。3つ目は、<strong>エレクトーンや古い電子ピアノは買取にならず、引き取り（処分）になることがある</strong>点です。値段が付くかの目安は<Link href="/articles/electone-shobun/" className="text-accent underline hover:text-accent-dark">エレクトーンの処分方法</Link>や<Link href="/articles/denshi-piano-kaitori/" className="text-accent underline hover:text-accent-dark">電子ピアノの買取</Link>で先に確認できます。
          </p>
          <p className="text-xs text-warm-gray">※ 年別の件数・平均・割合、運営移管前後の比較、楽器に関する投稿の抽出・要約は、公式の一覧（2026年11月27日時点・1,083件）を当サイトが数えたものです。投稿本文の引用はしていません。表は17件のうち内容に具体性がある9件を抜き出したものです。</p>

          <h2 id="satei-rei">同じ楽器でも査定額は業者でどれだけ違う？公式の査定実績で確認</h2>
          <p>
            ヒカカク！の楽器カテゴリには、業者が返した査定額を日付・業者名つきで並べた「査定実績一覧」があります。{UPDATED_JA}に1ページ目の40件（12月19日〜26日の査定）を開き、<strong>同じ品に2社以上が額を付けたもの</strong>から7点を抜き出して、最低額と最高額を並べました。
          </p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">品名（公式の表示を短縮）</th><th className="px-4 py-3 text-left font-medium">査定した業者</th><th className="px-4 py-3 text-left font-medium">最低の査定額</th><th className="px-4 py-3 text-left font-medium">最高の査定額</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3">Epiphone Les Paul Special-II（海賊コラボ）</td><td className="px-4 py-3">6社</td><td className="px-4 py-3">5,000円</td><td className="px-4 py-3">33,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Bill Lawrence BTIIIM-70P（エレキギター）</td><td className="px-4 py-3">5社</td><td className="px-4 py-3">10,000円</td><td className="px-4 py-3">32,000円</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">Tokai シルバースター（エレキギター）</td><td className="px-4 py-3">5社</td><td className="px-4 py-3">18,000円</td><td className="px-4 py-3">30,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Guyatone LG-350T（目立つ傷がある）</td><td className="px-4 py-3">5社</td><td className="px-4 py-3">10,000円</td><td className="px-4 py-3">50,000円</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">Antigua スタンダード（テナーサックス）</td><td className="px-4 py-3">4社</td><td className="px-4 py-3">10,000円</td><td className="px-4 py-3">65,000円</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3">Gibson J-45 Walnut AG（アコースティックギター）</td><td className="px-4 py-3">2社</td><td className="px-4 py-3">108,000円</td><td className="px-4 py-3">110,000円</td></tr>
                <tr className="bg-white"><td className="px-4 py-3">K.Yairi SMR-1C（アコースティックギター）</td><td className="px-4 py-3">2社</td><td className="px-4 py-3">44,000円</td><td className="px-4 py-3">45,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Antigua のテナーサックスは1万円から6万5,000円まで、Epiphone は5,000円から3万3,000円まで開いています。一方、Gibson J-45 と K.Yairi は2社の差が1,000〜2,000円でした。<strong>業者によって何倍も違う楽器と、ほとんど差が出ない楽器がある</strong>ので、最初に届いた1社の額だけで売り先を決めないほうが安全です。最高額を付けた業者は品物ごとに違い、いつも同じ業者が高いわけでもありません。
          </p>
          <p>
            この一覧は<Link href="/souba-ranking/" className="text-accent underline">相場ランキング</Link>と並べて、自分の楽器に近い品がいくらで査定されたかを見る使い方もできます。ただし載っているのは申込時の情報に対する<strong>査定額で、実際に支払われた買取額ではありません</strong>。実物の確認で変わることがある点は注意点4のとおりです。
          </p>
          <p className="text-xs text-warm-gray">※ 出典: ヒカカク！「楽器の査定実績・事例」1ページ目（{UPDATED_JA}確認）。状態の表示は、傷ありと書いた1点を除き「中古美品」。新しい査定が入ると一覧は入れ替わります。最低・最高は当サイトが抜き出したものです。</p>

          <h2 id="fit">向いている人・向かない人</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 not-prose">
            <div className="border border-gold/40 bg-gold/5 rounded-xl p-4">
              <p className="font-bold text-foreground mb-2">向いている人</p>
              <ul className="text-sm space-y-1 list-disc pl-5">
                <li>メーカー・型番が分かる楽器で、<strong>複数社の相見積もり</strong>を取りたい</li>
                <li>Fender・Gibson・Martin・YAMAHAなど<strong>業者間で差が出やすいブランド</strong>を売る</li>
                <li>ピアノ・ドラム・まとめ売りで<strong>出張対応の業者</strong>を探したい</li>
                <li>電話・メールのやり取りが苦にならない</li>
              </ul>
            </div>
            <div className="border border-warm-border rounded-xl p-4">
              <p className="font-bold text-foreground mb-2">向かない人</p>
              <ul className="text-sm space-y-1 list-disc pl-5">
                <li>複数の業者からの<strong>電話連絡を避けたい</strong></li>
                <li>今日中に現金化したい（店頭買取に直接持ち込む方が早い）</li>
                <li>ノーブランドの入門機・故障品だけを売りたい（返信が来ない可能性がある）</li>
                <li>申込後に情報を修正・削除したい</li>
              </ul>
            </div>
          </div>
          <p>
            迷う場合は、まず<Link href="/souba-ranking/" className="text-accent underline hover:text-accent-dark">相場ランキング</Link>で手持ちモデルの中古実勢を把握し、差が出やすい楽器だけ一括査定に出す、という使い分けが無駄がありません。買取方式ごとの違いは<Link href="/articles/kaitori-houhou-hikaku/" className="text-accent underline hover:text-accent-dark">出張・店頭・宅配買取の比較</Link>にまとめています。
          </p>

          <h2 id="compare">ヒカカク！と他の売り方の使い分け</h2>
          <p>ヒカカク！は「複数社に見積もりを取る入口」で、売る相手は届いた査定を見て選びます。楽器の場合、他の売り方と次のように使い分けるのが現実的です。</p>
          <div className="table-wrapper mb-6">
            <table className="w-full text-sm border border-warm-border rounded-lg overflow-hidden">
              <thead className="bg-accent-dark text-white"><tr><th className="px-4 py-3 text-left font-medium">売り方</th><th className="px-4 py-3 text-left font-medium">向いている楽器・状況</th><th className="px-4 py-3 text-left font-medium">気をつける点</th></tr></thead>
              <tbody className="divide-y divide-warm-border">
                <tr className="bg-white"><td className="px-4 py-3 font-medium">一括査定（ヒカカク！）</td><td className="px-4 py-3">型番が分かるギター・管楽器など、業者で差が出やすい楽器</td><td className="px-4 py-3">複数社から電話・メールが来る。返信がない楽器もある</td></tr>
                <tr className="bg-cream/50"><td className="px-4 py-3 font-medium">出張買取を1社に依頼</td><td className="px-4 py-3">琴・ドラム・アンプなど運べない楽器、他の品物とのまとめ売り</td><td className="px-4 py-3">対応エリアの確認が必要。売る物を先に決め、8日間のクーリングオフを知っておく</td></tr>
                <tr className="bg-white"><td className="px-4 py-3 font-medium">店頭に持ち込む</td><td className="px-4 py-3">今日中に現金化したい、持ち運べる楽器</td><td className="px-4 py-3">1店だけだと比較ができない</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            一括査定で相場の目安をつかんでから、大型の楽器だけ出張買取に出す、という組み合わせもできます。出張買取が中心のウリエルの評判・対応エリア・手数料は<Link href="/articles/uriel-gakki-kaitori-kuchikomi/" className="text-accent underline hover:text-accent-dark">ウリエルの楽器買取 口コミ・評判</Link>、出張・店頭・宅配の違いは<Link href="/articles/kaitori-houhou-hikaku/" className="text-accent underline hover:text-accent-dark">買取方法の比較</Link>で解説しています。
          </p>

          <CtaBox title="型番を入力して複数社の査定額を比較" lead="ケース・保証書・不具合の有無を書き添えると、実物査定での減額を避けやすくなります。" />

          <h2 id="faq">よくある質問</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>Q. {f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}

          <h2 id="sources">出典</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            <li><a href="https://hikakaku.com/lp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ サイトの使い方（一括査定の流れ・無料・最大20社・よくある質問）</a></li>
            <li><a href="https://hikakaku.com/hikakaku_reviews/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！のクチコミ・評判（総合評価・件数内訳）</a></li>
            <li><a href="https://hikakaku.com/category/all-category/musical-instruments/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">楽器の買取価格を比較（掲載点数・社数・買取実績・カテゴリ内クチコミ）</a>／<a href="https://hikakaku.com/category/all-category/musical-instruments/assessment_achievements/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">楽器の査定実績・事例</a></li>
            <li><a href="https://hikakaku.com/category/all-category/piano/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ピアノの買取価格を比較（掲載点数・社数・買取実績）</a></li>
            <li><a href="https://hikakaku.com/%e3%82%88%e3%81%8f%e3%81%82%e3%82%8b%e3%81%94%e8%b3%aa%e5%95%8f/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ よくあるご質問（紹介のみ・キャンセル・情報変更・削除・配信停止）</a></li>
            <li><a href="https://hikakaku.com/%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ サイト利用規約（第4〜6条・最終改定2024年10月1日）</a></li>
            <li><a href="https://hikakaku.com/%E3%83%97%E3%83%A9%E3%82%A4%E3%83%90%E3%82%B7%E3%83%BC%E3%83%9D%E3%83%AA%E3%82%B7%E3%83%BC/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ プライバシーポリシー（第4条 第三者への提供・第5条 開示等の請求先・最終改定2024年12月16日）</a></li>
            <li><a href="https://hikakaku.com/estimate_form/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ 査定フォーム（お客様情報の入力項目・お住まいの地域・買取方法）</a></li>
            <li><a href="https://hikakaku.com/pages/company/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">運営者情報</a>／<a href="https://hikakaku.com/pages/kobutsu_hyoki/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">古物営業法に基づく表記</a></li>
            <li><a href="https://hikakaku.com/company/1763/reviews/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">ヒカカク！ 業者ごとのクチコミページの例（楽器の買取屋さん・総合評価と星別件数）</a></li>
            <li><a href="https://laws.e-gov.go.jp/law/324AC0000000108" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">古物営業法（第15条 確認等及び申告）e-Gov法令検索</a>／<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">民法（第4条 成年・第5条 未成年者の法律行為）</a></li>
            <li><a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">消費者庁 特定商取引法ガイド「訪問購入」（クーリング・オフ 8日・引き渡しの拒絶・適用除外）</a>／<a href="https://www.no-trouble.caa.go.jp/pdf/20230421la02_10.pdf" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">施行令第34条で規定する物品の具体例</a></li>
            <li><a href="https://www.gakkikaitori.com/assessment/flow.html" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">楽器買取Qsic「電話査定・LINE査定・ヒカカク・J-Guitarをご利用のお客様へ」（加盟業者の条件の例）</a></li>
            <li><a href="https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">消費者庁「消費者ホットライン」188（2026年12月27日確認）</a></li>
            <li><a href="https://www2.jpx.co.jp/disc/36790/140120240826576688.pdf" target="_blank" rel="noopener noreferrer nofollow" className="text-accent underline">株式会社じげん「株式会社ヒカカクの株式取得（連結子会社化）及び吸収合併（簡易合併）に関するお知らせ」（2024年8月26日・適時開示）</a></li>
          </ul>
          <p className="text-xs text-warm-gray">※ いずれも2026年10月8日に公式サイトの生ページを確認して記載しています（クチコミ一覧の全件は2026年11月27日に再確認。適時開示・法令・訪問購入の解説は2026年12月17日に確認。クチコミの総合評価と件数の内訳・カテゴリの掲載数と買取実績・査定実績・申込フォーム・運営者情報・よくあるご質問・利用規約・プライバシーポリシー・業者ごとのクチコミページ・消費者ホットライン・加盟業者の案内は{UPDATED_JA}に確認）。サービス内容・件数は変更されることがあるため、最新情報は公式サイトでご確認ください。本記事はPRリンクを含みます。</p>
        </section>

        <RelatedArticles currentSlug="hikakaku-gakki-kaitori-kuchikomi" relatedSlugs={["gakki-kaitori-osusume", "uriel-gakki-kaitori-kuchikomi", "kaitori-houhou-hikaku", "takaku-uru-kotsu", "mercari-vs-gyosha", "gakki-kaitori-sagi", "ihin-gakki-kaitori", "zubat-piano-kaitori", "hikkoshi-zamurai-piano-kaitori"]} />
      </article>
    </>
  );
}
