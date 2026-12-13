import type { Metadata } from "next";
import ColumnFigure from "@/components/column/ColumnFigure";
import ColumnShell from "@/components/column/ColumnShell";
import { columnMetadata } from "@/lib/metadata";

export const metadata: Metadata = columnMetadata("daily-calories", {
  title: "1日の摂取・消費カロリーの目安｜男女・年代別の早見表と自分の数字の出し方 | サクメシ",
  description:
    "成人男性・女性の1日の消費カロリーの目安を、厚生労働省の食事摂取基準（2025年版）の表で年代・活動量別に紹介。ダイエット中の摂取カロリーを自分で出す3ステップと、減らしすぎの危険ラインも解説します。",
});

const TOC = [
  { id: "quick", label: "結論：先に数字だけ知りたい人へ" },
  { id: "official", label: "成人男性・女性の1日の消費カロリー｜年代・活動量別（厚労省の目安）" },
  { id: "why", label: "「1日1,500kcal」が当てにならない理由" },
  { id: "steps", label: "計算は3ステップで終わる" },
  { id: "example", label: "実際に計算してみる" },
  { id: "table", label: "体格別の維持カロリー早見表（計算式・控えめ版）" },
  { id: "women", label: "女性は「−500kcal」が使えないことが多い" },
  { id: "floor", label: "減らしすぎの危険ライン" },
  { id: "experience", label: "92kgの頃に計算して分かったこと" },
  { id: "adjust", label: "2週間ごとの微調整のしかた" },
  { id: "ng", label: "よくある勘違い" },
  { id: "faq", label: "よくある質問" },
  { id: "next", label: "数字を決めたあとにやること" },
  { id: "summary", label: "まとめ" },
];

/** Ages used for each decade column in the reference tables. */
const AGE_COLUMNS = ["20代", "30代", "40代", "50代"];

/**
 * Maintenance calories (TDEE) computed from the Harris-Benedict equation in
 * this article, activity factor 1.2, at ages 25 / 35 / 45 / 55, rounded to 10.
 */
const FEMALE_TABLE = [
  { body: "150cm / 50kg", values: ["1,520", "1,470", "1,420", "1,360"] },
  { body: "155cm / 55kg", values: ["1,590", "1,540", "1,490", "1,440"] },
  { body: "160cm / 55kg", values: ["1,610", "1,560", "1,510", "1,460"] },
  { body: "160cm / 60kg", values: ["1,670", "1,620", "1,560", "1,510"] },
  { body: "165cm / 65kg", values: ["1,740", "1,690", "1,640", "1,590"] },
];

const MALE_TABLE = [
  { body: "165cm / 60kg", values: ["1,850", "1,780", "1,710", "1,650"] },
  { body: "170cm / 70kg", values: ["2,040", "1,970", "1,900", "1,840"] },
  { body: "175cm / 75kg", values: ["2,150", "2,080", "2,010", "1,950"] },
  { body: "175cm / 85kg", values: ["2,310", "2,240", "2,170", "2,110"] },
  { body: "180cm / 80kg", values: ["2,260", "2,190", "2,120", "2,050"] },
];

/**
 * Estimated energy requirements (kcal/day), adults, from the MHLW Dietary
 * Reference Intakes for Japanese (2025), reference table 2.
 * Columns: activity level low / moderate / high. "—" = not set.
 */
const OFFICIAL_TABLE = [
  { age: "18〜29歳", male: ["2,250", "2,600", "3,000"], female: ["1,700", "1,950", "2,250"] },
  { age: "30〜49歳", male: ["2,350", "2,750", "3,150"], female: ["1,750", "2,050", "2,350"] },
  { age: "50〜64歳", male: ["2,250", "2,650", "3,000"], female: ["1,700", "1,950", "2,250"] },
  { age: "65〜74歳", male: ["2,100", "2,350", "2,650"], female: ["1,650", "1,850", "2,050"] },
  { age: "75歳以上", male: ["1,850", "2,250", "—"], female: ["1,450", "1,750", "—"] },
];

const ACTIVITY_LEVELS = ["低い", "ふつう", "高い"];

const FAQS = [
  {
    q: "成人男性の1日の消費カロリーはどれくらい？",
    a: "厚生労働省の食事摂取基準（2025年版）では、30〜49歳の男性は身体活動レベル「低い」で2,350kcal、「ふつう」で2,750kcal、「高い」で3,150kcalです。同じ年代の女性は1,750・2,050・2,350kcalです。いずれも、その年代の平均的な体格の人が体重を保つための目安です。減量の目標カロリーは、この値から引くより、この記事の3ステップで自分の体格から出した維持カロリーを基準に300〜500kcal引くほうが安全です。",
  },
  {
    q: "体脂肪1kgは何カロリー？",
    a: "約7,700kcalが目安です。1日500kcalの赤字なら約2週間（15〜16日）、1日300kcalなら約26日で体脂肪1kg分になります。1ヶ月で何kg落とせるかは「1ヶ月で3kg痩せるには？」の記事で計算しています。",
  },
  {
    q: "計算した数字と、アプリで出た数字が違います",
    a: "使っている計算式が違うためです。ハリス・ベネディクト式、国立健康・栄養研究所の式など複数あり、同じ体格でも数百kcalの差が出ます。どれが正解かを探すより、ひとつ選んで固定し、2週間ごとの体重の動きで補正するほうが実用的です。",
  },
  {
    q: "1日の摂取カロリーは、毎日ぴったり守らないと意味がない？",
    a: "1日単位ではなく1週間の合計で見てください。体脂肪1kgは約7,700kcalなので、1日の数百kcalのズレが体脂肪に直結することはありません。飲み会で超えた分を翌日から数日かけてならせば、週の赤字は保てます。",
  },
  {
    q: "運動した分は食べ足してもいいですか？",
    a: "全部は足さないほうが安全です。ウォッチやアプリの消費カロリー表示は多めに出る傾向があり、表示どおり食べ足すと赤字が消えます。どうしても足すなら表示の半分までにしてください。",
  },
  {
    q: "計算結果が1,200kcalを下回りました",
    a: "その数字では設定しないでください。赤字を−300kcal程度に緩めるか、歩数や活動量を増やして維持カロリー側を引き上げます。1,200kcalを切ると必要な栄養素が食事だけでは満たしにくくなり、筋肉も削られます。",
  },
  {
    q: "体重が減ったら計算し直す必要はありますか？",
    a: "あります。体重が下がれば基礎代謝も維持カロリーも下がります。目安として体重が3〜5kg動いたら、または1ヶ月に1回は計算をやり直してください。開始時の数字のまま続けると、いつか赤字が消えて停滞します。",
  },
  {
    q: "活動係数はどれを選べばいいか分かりません",
    a: "迷ったら低いほうです。人は自分の活動量を多めに見積もる傾向があり、高い係数を選ぶと「計算どおり食べているのに減らない」状態になります。低めで始めて、減りすぎたら上げるほうが調整しやすいです。",
  },
  {
    q: "カロリーだけ守れば中身は何でもいいですか？",
    a: "カロリーは枠、PFC（タンパク質・脂質・炭水化物）は中身です。同じ1,500kcalでもタンパク質が足りないと筋肉が落ち、維持カロリーがさらに下がります。枠が決まったら次はPFCに割り振ってください。",
  },
];

/** Example 1 from the article: BMR -> TDEE -> -500 / -300, against the 1,200kcal floor. */
function ExampleBreakdownDiagram() {
  // Scale: 1,800kcal = 560px, bars start at x=24
  const x0 = 24;
  const scale = 560 / 1800;
  const floorX = x0 + 1200 * scale;
  const rows = [
    { label: "基礎代謝（BMR）", kcal: 1347, value: "約1,347kcal", fill: "#F3F4F6", text: "#374151" },
    { label: "維持カロリー（BMR×1.2）", kcal: 1616, value: "約1,616kcal", fill: "#E8F5E9", text: "#2E7D32" },
    { label: "−500kcal → 下限割れ ✕", kcal: 1116, value: "約1,116kcal", fill: "#F57C00", text: "#FFFFFF" },
    { label: "−300kcal → これに設定 ✓", kcal: 1316, value: "約1,316kcal", fill: "#2E7D32", text: "#FFFFFF" },
  ];
  return (
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <text x={x0} y={28} fontSize={18} fontWeight="bold" fill="#374151">
        例1：35歳女性・160cm・60kg・運動ほぼなし
      </text>
      {/* 1,200kcal floor line (drawn first so bars sit on top) */}
      <line x1={floorX} y1={74} x2={floorX} y2={386} stroke="#374151" strokeWidth={2} strokeDasharray="6 5" />
      <text x={floorX} y={66} fontSize={16} textAnchor="middle" fill="#374151">
        下限 1,200kcal
      </text>
      {rows.map((r, i) => {
        const top = 80 + i * 78;
        const w = r.kcal * scale;
        return (
          <g key={r.label}>
            <text x={x0} y={top + 20} fontSize={18} fontWeight="bold" fill="#374151">
              {r.label}
            </text>
            <rect x={x0} y={top + 30} width={w} height={34} rx={4} fill={r.fill} />
            <text x={x0 + w - 10} y={top + 53} fontSize={18} fontWeight="bold" textAnchor="end" fill={r.text}>
              {r.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Female maintenance range (table) vs the same range minus 500kcal, against the 1,200kcal floor. */
function FemaleDeficitDiagram() {
  // Scale: 800kcal at x=40, 1,800kcal at x=600
  const toX = (kcal: number) => 40 + (kcal - 800) * 0.56;
  const floorX = toX(1200);
  return (
    <svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Row 1: maintenance range */}
      <text x={40} y={36} fontSize={18} fontWeight="bold" fill="#374151">
        女性の維持カロリー（早見表の範囲）
      </text>
      <rect x={toX(1360)} y={50} width={toX(1740) - toX(1360)} height={36} rx={4} fill="#4CAF50" />
      <text x={toX(1360)} y={110} fontSize={16} textAnchor="middle" fill="#374151">1,360</text>
      <text x={toX(1740)} y={110} fontSize={16} textAnchor="middle" fill="#374151">1,740</text>

      {/* Row 2: minus 500kcal */}
      <text x={40} y={164} fontSize={18} fontWeight="bold" fill="#374151">
        −500kcal すると
      </text>
      <line x1={floorX} y1={150} x2={floorX} y2={226} stroke="#374151" strokeWidth={2} strokeDasharray="6 5" />
      <text x={floorX} y={144} fontSize={16} textAnchor="middle" fill="#374151">下限 1,200</text>
      <rect x={toX(860)} y={176} width={floorX - toX(860)} height={36} rx={4} fill="#F57C00" />
      <rect x={floorX} y={176} width={toX(1240) - floorX} height={36} fill="#E8F5E9" stroke="#4CAF50" strokeWidth={1.5} />
      <text x={toX(860)} y={240} fontSize={16} textAnchor="middle" fill="#374151">860</text>
      <text x={toX(1240) + 6} y={240} fontSize={16} textAnchor="start" fill="#374151">1,240</text>
      <text x={toX(1240) + 30} y={201} fontSize={18} fontWeight="bold" fill="#F57C00">
        ← ほぼ全部が下限割れ
      </text>
    </svg>
  );
}

export default function DailyCalories() {
  return (
    <ColumnShell
      slug="daily-calories"
      h1="1日の摂取・消費カロリーの目安｜自分に必要な数字の出し方"
      toc={TOC}
      faqs={FAQS}
    >
      {/* リード文 */}
      <div className="space-y-4">
        <p>「ダイエット中は1日1,500kcal」——よく見る数字ですが、これは<strong>誰かにとっての正解であって、あなたの正解ではありません</strong>。</p>
        <p>
          身長160cmの40代女性と、身長180cmで週3回運動する20代男性では、必要なカロリーが1,000kcal以上違います。同じ数字を目指したら、片方は痩せず、片方は栄養不足になります。
        </p>
        <p>この記事では、<strong>自分に必要なカロリーを自分で出す方法</strong>を、電卓ひとつでできる形にして解説します。急ぐ方は次の結論だけ読んでください。</p>
      </div>

      <hr className="border-green-100" />

      <section>
        <h2 id="quick" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          結論：先に数字だけ知りたい人へ
        </h2>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-xl p-5 border border-green-100 space-y-3">
            <p className="text-sm font-bold text-green-700">減量中の1日の摂取カロリーの目安</p>
            <p className="text-sm text-gray-700">
              <strong>維持カロリー −300〜500kcal</strong>（ただし1,200kcalは下回らない）
            </p>
            <p className="text-sm text-gray-700">
              維持カロリーがまだ分からない人向けのざっくり値：デスクワーク中心なら
              <strong>体重1kgあたり25〜30kcal</strong>
              が維持カロリーの目安です。体重60kgなら約1,500〜1,800kcal、体重80kgなら約2,000〜2,400kcal。
            </p>
            <p className="text-sm text-gray-700">
              厚生労働省の目安では、30〜49歳で
              <strong>男性2,350〜3,150kcal・女性1,750〜2,350kcal</strong>
              です（活動量によって変わります）。これは平均的な体格の人の値で、活動量を多めに見込んでいるぶん、上のざっくり値より高めに出ます。ダイエットの出発点には、上の控えめな値を使ってください（詳しくは
              <a href="#official" className="text-green-700 underline hover:no-underline">年代別の表</a>
              へ）。
            </p>
          </div>
          <p className="text-sm text-gray-600">
            この「25〜30kcal」は、後述の計算式に一般的な体格を入れて割り戻した幅です。あくまで出発点なので、
            <a href="#table" className="text-green-700 underline hover:no-underline">体格別の早見表</a>
            か
            <a href="#steps" className="text-green-700 underline hover:no-underline">3ステップの計算</a>
            で自分の数字に置き換えてください。年齢と活動量で200〜500kcalは簡単に変わります。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="official" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          成人男性・女性の1日の消費カロリー｜年代・活動量別（厚労省の目安）
        </h2>
        <div className="space-y-4">
          <p>
            体重が増えも減りもしない状態なら、<strong>1日の消費カロリーと維持カロリー（その体重を保てる摂取量）は同じ量</strong>
            になります。この量は、厚生労働省の「日本人の食事摂取基準（2025年版）」で「推定エネルギー必要量」として、性別・年代・身体活動レベル別に示されています。
          </p>
          {([
            { label: "男性", key: "male" },
            { label: "女性", key: "female" },
          ] as const).map((sex) => (
            <div key={sex.key}>
              <p className="text-sm font-bold text-gray-700 mb-2">{sex.label}・1日の消費カロリー（kcal）</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-green-50">
                      <th className="text-left p-2 border border-green-100 font-semibold text-green-800">年代</th>
                      {ACTIVITY_LEVELS.map((level) => (
                        <th key={level} className="text-center p-2 border border-green-100 font-semibold text-green-800 whitespace-nowrap">{level}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    {OFFICIAL_TABLE.map((row, i) => (
                      <tr key={row.age} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                        <td className="p-2 border border-green-100 font-medium whitespace-nowrap">{row.age}</td>
                        {row[sex.key].map((v, j) => (
                          <td key={ACTIVITY_LEVELS[j]} className="p-2 border border-green-100 text-center whitespace-nowrap">{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="text-sm text-gray-500">
            ※ 単位は kcal/日。出典：厚生労働省「日本人の食事摂取基準（2025年版）」参考表2「推定エネルギー必要量」。その年代の平均的な身長・体重（参照体位）の人の値です。75歳以上は「ふつう」が自立している人、「低い」が自宅にいてほとんど外出しない人に相当し、「高い」は設定されていません。
          </p>
          <div className="bg-white rounded-xl p-4 border border-green-100 space-y-2">
            <p className="text-sm font-bold text-green-700">身体活動レベルの選び方</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li>・<strong>低い</strong>：生活の大部分を座って過ごし、静かな活動が中心</li>
              <li>・<strong>ふつう</strong>：座り仕事が中心だが、職場内の移動や立ち作業・接客、通勤や買い物での歩行、家事、軽いスポーツのどれかを含む</li>
              <li>・<strong>高い</strong>：移動や立ち作業が多い仕事をしている、またはスポーツなど活発な運動習慣がある</li>
            </ul>
          </div>
          <p>
            この表の数字は、後半の早見表より<strong>2〜3割高めに出ます</strong>。主な理由は活動量の見込み方の違いです。公的な表は、74歳までは活動レベル「低い」でも基礎代謝の1.5倍を1日の消費量としています（75歳以上は1.4倍）。これに対し、この記事の計算は減量の出発点として控えめに1.2倍で見積もっています。また、公的な表はその年代の平均的な身長・体重の人の値なので、体格が平均から離れている人ほど自分の数字とのずれが大きくなります。
          </p>
          <p>
            公的な表は、日本人の成人で測った消費量をもとにした平均値なので、実態に近い数字です。一方、この記事の1.2倍は、減量中に「食べすぎ」の方向へ外さないための、安全寄りの見積もりです。
            <strong>目標カロリーを決めるなら、控えめな数字から始めて、2週間の体重の動きで上げ下げする</strong>
            ほうが失敗しにくいです。公的な表は「自分の数字が極端に外れていないか」を確かめる物差しとして使ってください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="why" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          「1日1,500kcal」が当てにならない理由
        </h2>
        <div className="space-y-4">
          <p>必要カロリーは、次の5つでほぼ決まります。</p>
          <div className="space-y-2">
            {[
              { title: "体重", desc: "体が大きいほど、じっとしていても消費するエネルギーは多い。ここが最も影響が大きい。" },
              { title: "身長", desc: "同じ体重でも背が高いほど体表面積が広く、消費が増える。" },
              { title: "年齢", desc: "年齢とともに基礎代謝は下がる。20代と50代では同じ体格でも150〜200kcal違う（後述の早見表で実際の差が見られます）。" },
              { title: "性別", desc: "平均すると男性のほうが筋肉量が多く、基礎代謝が高い。" },
              { title: "活動量", desc: "デスクワーク中心か、立ち仕事か、週に何回運動するか。ここで最大3割変わる。" },
            ].map((item) => (
              <div key={item.title} className="flex gap-2 bg-green-50 rounded-lg p-3 border border-green-100">
                <span className="text-green-600 shrink-0">✓</span>
                <div>
                  <p className="text-sm font-bold text-green-700">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p>
            つまり、<strong>雑誌やSNSで見た数字をそのまま使うのは、他人の靴を履くようなもの</strong>です。大きすぎれば脱げるし、小さすぎれば足を痛めます。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="steps" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          計算は3ステップで終わる
        </h2>
        <div className="space-y-3">
          {[
            { n: "1", title: "基礎代謝（BMR）を出す", desc: "1日じっと寝ていても消費するエネルギー。体温維持や内臓の活動に使われる分で、総消費の6〜7割を占める。" },
            { n: "2", title: "活動量をかけて消費カロリー（TDEE）にする", desc: "BMR に活動係数をかけると、生活込みで1日に消費する総カロリーが出る。これが「維持カロリー」。" },
            { n: "3", title: "目標に応じて増減させる", desc: "痩せたいなら TDEE から引く、増やしたいなら足す。この最後の引き算がダイエットの本体。" },
          ].map((item) => (
            <div key={item.n} className="bg-white rounded-xl border border-green-100 p-4">
              <p className="text-sm font-bold text-gray-800 mb-1">
                <span className="text-green-700">{item.n}. {item.title}</span>
              </p>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <p className="text-sm font-bold text-gray-700">BMR の計算式（ハリス・ベネディクト式）</p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100 space-y-3">
            <div>
              <p className="text-sm font-bold text-green-700 mb-1">男性</p>
              <p className="text-sm text-gray-600">88.36 ＋（13.40 × 体重kg）＋（4.80 × 身長cm）−（5.68 × 年齢）</p>
            </div>
            <div>
              <p className="text-sm font-bold text-green-700 mb-1">女性</p>
              <p className="text-sm text-gray-600">447.59 ＋（9.25 × 体重kg）＋（3.10 × 身長cm）−（4.33 × 年齢）</p>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            サクメシの診断も、この記事とまったく同じ式で計算しています。記事の数字とサービスの数字がずれないようにするためです。
          </p>

          <p className="text-sm font-bold text-gray-700">活動係数（BMR にかける数字）</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">運動の頻度</th>
                  <th className="text-center p-2 border border-green-100 font-semibold text-green-800">係数</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">こんな人</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr>
                  <td className="p-2 border border-green-100 font-medium">ほぼ運動しない</td>
                  <td className="p-2 border border-green-100 text-center">1.2</td>
                  <td className="p-2 border border-green-100">デスクワーク中心・通勤も座りがち</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium">週1〜2回</td>
                  <td className="p-2 border border-green-100 text-center">1.375</td>
                  <td className="p-2 border border-green-100">たまにジム・週末に運動する</td>
                </tr>
                <tr>
                  <td className="p-2 border border-green-100 font-medium">週3回以上</td>
                  <td className="p-2 border border-green-100 text-center">1.55</td>
                  <td className="p-2 border border-green-100">習慣的にトレーニング・立ち仕事</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            迷ったら<strong>低めを選ぶ</strong>のが安全です。人は自分の活動量を多めに見積もりがちで、高い係数を選ぶと「食べていいはずなのに減らない」状態になります。
          </p>
          <p className="text-sm text-gray-500">
            ※ この係数は、厚労省の表の「低い・ふつう・高い」とは別の物差しです。この計算では上の3つから選んでください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="example" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          実際に計算してみる
        </h2>
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-green-100 p-4 space-y-3">
            <p className="text-sm font-bold text-gray-800">例1：35歳女性・身長160cm・体重60kg・ほぼ運動しない</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li>・BMR ＝ 447.59 ＋（9.25×60）＋（3.10×160）−（4.33×35） ＝ <strong>約1,347kcal</strong></li>
              <li>・TDEE ＝ 1,347 × 1.2 ＝ <strong>約1,616kcal</strong>（計算上の維持カロリー。控えめな見積もり）</li>
              <li>・−500kcal だと 1,116kcal で下限割れ → <strong>−300kcal の 約1,316kcal</strong> に設定</li>
            </ul>
          </div>

          <ColumnFigure
            caption="例1は −500kcal だと下限割れ。−300kcal の約1,316kcalに設定する"
            alt="例1（35歳女性・160cm・60kg・ほぼ運動しない）の計算を横棒で比較。基礎代謝約1,347kcal、維持カロリー約1,616kcal、そこから500kcal引くと約1,116kcalで下限の1,200kcalを下回り、300kcal引いた約1,316kcalなら下限を上回る。"
          >
            <ExampleBreakdownDiagram />
          </ColumnFigure>

          <div className="bg-white rounded-xl border border-green-100 p-4 space-y-3">
            <p className="text-sm font-bold text-gray-800">例2：28歳男性・身長175cm・体重80kg・週1〜2回運動</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li>・BMR ＝ 88.36 ＋（13.40×80）＋（4.80×175）−（5.68×28） ＝ <strong>約1,841kcal</strong></li>
              <li>・TDEE ＝ 1,841 × 1.375 ＝ <strong>約2,531kcal</strong></li>
              <li>・減量目標 ＝ 2,531 − 500 ＝ <strong>約2,031kcal</strong></li>
            </ul>
          </div>

          <p>
            同じ「ダイエット中」でも、目標カロリーが<strong>1,316kcal と 2,031kcal</strong>。700kcal以上の差があります。世の中の「1日1,500kcal」がいかに乱暴な数字か分かると思います。
          </p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100">
            <p className="text-sm text-gray-700">
              <strong className="text-green-700">なぜ −500kcal なのか</strong><br />
              体脂肪1kgを減らすには約7,700kcalの赤字が必要です。1日500kcalの赤字なら、7日で3,500kcal＝<strong>週あたり約0.45kg</strong>のペース。これが続けやすさと確実さのバランスが取れた標準的な設定です。−300kcalなら週あたり約0.27kg、1ヶ月で約1.2kgのペースになります。
            </p>
          </div>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="table" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          体格別の維持カロリー早見表（計算式・控えめ版）
        </h2>
        <div className="space-y-6">
          <p>
            計算が面倒な人向けに、上の式をそのまま使って<strong>維持カロリー</strong>を計算した表を用意しました。いずれも活動係数1.2（ほぼ運動しない）の値です。減量目標はここから300〜500kcal引いてください。
          </p>

          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">女性・維持カロリー（運動習慣なし）</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-green-50">
                    <th className="text-left p-2 border border-green-100 font-semibold text-green-800">体格</th>
                    {AGE_COLUMNS.map((age) => (
                      <th key={age} className="text-center p-2 border border-green-100 font-semibold text-green-800">{age}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  {FEMALE_TABLE.map((row, i) => (
                    <tr key={row.body} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                      <td className="p-2 border border-green-100 font-medium whitespace-nowrap">{row.body}</td>
                      {row.values.map((v, j) => (
                        <td key={AGE_COLUMNS[j]} className="p-2 border border-green-100 text-center whitespace-nowrap">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">男性・維持カロリー（運動習慣なし）</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-green-50">
                    <th className="text-left p-2 border border-green-100 font-semibold text-green-800">体格</th>
                    {AGE_COLUMNS.map((age) => (
                      <th key={age} className="text-center p-2 border border-green-100 font-semibold text-green-800">{age}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  {MALE_TABLE.map((row, i) => (
                    <tr key={row.body} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                      <td className="p-2 border border-green-100 font-medium whitespace-nowrap">{row.body}</td>
                      {row.values.map((v, j) => (
                        <td key={AGE_COLUMNS[j]} className="p-2 border border-green-100 text-center whitespace-nowrap">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-green-50 rounded-xl p-4 border border-green-100 space-y-2">
            <p className="text-sm font-bold text-green-700">この表から読み取れること</p>
            <ul className="space-y-1.5 text-sm text-gray-700">
              <li>・<strong>年代が1つ上がるごとに約50kcal下がる</strong>。20代と50代では同じ体格でも150〜200kcalの差。</li>
              <li>・体重が10kg違うと<strong>150kcal前後</strong>変わる。痩せるほど維持カロリーも下がっていく。</li>
              <li>・週1〜2回運動する人は、表の値を<strong>1.15倍</strong>（1.375÷1.2）してください。週3回以上なら<strong>1.3倍</strong>です。</li>
            </ul>
          </div>

          <p className="text-sm text-gray-500">
            ※ 推定式による目安です。同じ体格でも筋肉量によって実際の代謝は変わります。表の値から始めて、体重の動きで補正してください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="women" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          女性は「−500kcal」が使えないことが多い
        </h2>
        <div className="space-y-4">
          <p>
            上の女性の表をもう一度見てください。維持カロリーは1,360〜1,740kcalの範囲です。ここから定番の−500kcalを引くと、<strong>860〜1,240kcal</strong>。
            <strong>ほぼ全部が下限の1,200kcalを割り込みます</strong>。
          </p>
          <p className="text-sm text-gray-500">
            ※ ここでの維持カロリーは控えめな計算（係数1.2）の値です。−300kcalを2週間続けてみて減りすぎるようなら、摂取量を厚労省の目安に近づける方向で戻してください。
          </p>
          <ColumnFigure
            caption="女性の維持カロリーから −500kcal すると、ほぼ全部が1,200kcalを割る"
            alt="女性の維持カロリーの範囲1,360〜1,740kcalと、そこから500kcal引いた860〜1,240kcalの範囲を横棒で比較。下限1,200kcalの線より下の部分がほとんどを占める。"
            note="早見表（女性・運動習慣なし）の範囲をもとにした図"
          >
            <FemaleDeficitDiagram />
          </ColumnFigure>
          <p>
            「−500kcal」はネット上でいちばんよく見る設定ですが、体格の大きい男性を念頭に置いた数字です。女性がそのまま使うと、最初から続かない設定になります。
          </p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100 space-y-2">
            <p className="text-sm font-bold text-green-700">女性におすすめの組み立て方</p>
            <ul className="space-y-1.5 text-sm text-gray-700">
              <li>・赤字は<strong>−300kcal</strong>から始める（週あたり約0.27kg、1ヶ月で約1.2kgのペース）</li>
              <li>・足りない赤字は<strong>活動量で作る</strong>。1日の歩数を+3,000歩増やすほうが、食事を100kcal削るより続きます</li>
              <li>・それでも1,200kcalを割るなら、<strong>減量ペースのほうを落とす</strong>。期間を延ばすのが正解です</li>
            </ul>
          </div>
          <p className="text-sm text-gray-600">
            運動を増やすのがハードルなら、
            <a href="/column/no-exercise-diet" className="text-green-700 underline hover:no-underline">
              運動なしで痩せる食事の組み立て方
            </a>
            も参考にしてください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="floor" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          減らしすぎの危険ライン
        </h2>
        <div className="space-y-4">
          <p>
            計算結果が低く出ても、<strong>1日1,200kcalを下回る設定はしない</strong>のが基本です。理由は「つらいから」ではなく、実際に不利になるからです。
          </p>
          <div className="space-y-3">
            {[
              { habit: "必要な栄養素が物理的に入らない", desc: "1,200kcalを切ると、タンパク質・鉄・カルシウムなどを食事だけで満たすのがかなり難しくなる。" },
              { habit: "筋肉が削れて代謝が落ちる", desc: "極端な赤字では脂肪だけでなく筋肉も分解される。筋肉が減ると維持カロリーも下がり、後で痩せにくくなる。" },
              { habit: "反動の食欲が強くなる", desc: "強い制限のあとの過食はほぼ生理的な反応。意志の問題ではないので、我慢で対抗しても勝てない。" },
              { habit: "続かないので結局リバウンドする", desc: "3日で挫折する1,000kcalより、3ヶ月続く1,600kcalのほうが最終的に減る。" },
            ].map((item) => (
              <div key={item.habit} className="bg-red-50 rounded-xl p-4 border border-red-100">
                <p className="font-bold text-red-700 text-sm mb-1">⚠️ {item.habit}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <p>
            計算上の目標が1,200kcalを割り込む場合は、<strong>赤字を−300kcal程度に緩めるか、活動量を増やして分母を上げる</strong>ほうが現実的です。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="experience" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          92kgの頃に計算して分かったこと
        </h2>
        <div className="space-y-4">
          <p>
            自分（173cm）が92kgあった頃、この計算を初めてやりました。デスクワーク中心なので活動係数は1.2。出てきた維持カロリーは
            <strong>約2,350kcal</strong>
            でした。
          </p>
          <p>
            当時の食事を書き出して積み上げると、1日あたり
            <strong>2,400〜2,900kcal</strong>
            。飲んだ日は2,900kcal前後でした（
            <a href="/column/eating-out-92kg" className="text-green-700 underline hover:no-underline">
              92kgの頃に食べていたものを書き出した記事
            </a>
            に内訳があります）。
          </p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100">
            <p className="text-sm text-gray-700">
              つまり<strong>維持カロリーちょうど〜少し上</strong>を毎日食べていたわけです。暴食していた自覚はまったくありませんでしたが、数字にすると「増えも減りもしない量」をきれいに維持していました。92kgで止まっていたのは意志の弱さではなく、単に計算どおりでした。
            </p>
          </div>
          <p>
            もうひとつ、あとから効いてきたのが<strong>維持カロリーは痩せると下がる</strong>という点です。同じ173cm・同じ年齢で計算すると、92kgのときの維持カロリーが約2,350kcal、78kgになった今は
            <strong>約2,120kcal</strong>
            。14kg落とした結果、1日あたり約230kcal分の余裕が消えています。
          </p>
          <p>
            これを知らずに「最初に決めた数字」を守り続けると、ある時点から必ず止まります。自分も一度そこで止まり、原因が分からず食事を減らしすぎて反動の過食に振れました。
            <strong>体重が動いたら計算もやり直す</strong>
            。これだけで防げます。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="adjust" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          2週間ごとの微調整のしかた
        </h2>
        <div className="space-y-4">
          <p>
            計算で出した数字は推定なので、最初から当たっているとは限りません。<strong>2週間の体重の動きを見て補正する</strong>のが現実的な運用です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">2週間の体重変化</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">やること</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr>
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">−0.5〜−1.0kg</td>
                  <td className="p-2 border border-green-100">ちょうどいいペース。数字は変えない</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">ほぼ変わらない</td>
                  <td className="p-2 border border-green-100">目標を100〜200kcal下げる。または活動量を増やす</td>
                </tr>
                <tr>
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">−1.5kg以上</td>
                  <td className="p-2 border border-green-100">速すぎ。100〜200kcal戻す。筋肉が落ちている可能性が高い</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">増えた</td>
                  <td className="p-2 border border-green-100">記録の漏れを疑う。3日だけ調味料・飲み物まで全部書き出す</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            比べるのは<strong>毎朝の体重そのものではなく、1週間の平均値どうし</strong>です。体重は水分と食事内容で1〜2kg簡単に動くので、日々の増減を見ても判断できません。詳しくは
            <a href="/column/weight-weekly-average" className="text-green-700 underline hover:no-underline">
              体重を週平均で見る話
            </a>
            にまとめています。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="ng" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          よくある勘違い
        </h2>
        <div className="space-y-3">
          {[
            { habit: "計算結果は1kcal単位で正しい", desc: "推定式なので誤差は当然あります。2週間の体重推移を見て、減らなければ100〜200kcal下げる、という運用で十分。数字は出発点であってゴールではない。" },
            { habit: "運動した分を全部食べていい", desc: "アプリやウォッチの消費カロリー表示は多めに出がち。「運動したから追加で食べる」は赤字を消しやすい典型パターン。" },
            { habit: "カロリーさえ守れば中身は何でもいい", desc: "同じ1,500kcalでも、タンパク質が足りないと筋肉が落ちる。カロリーは枠、PFCは中身。両方いる。" },
            { habit: "毎日ぴったり守らないと意味がない", desc: "見るべきは週の合計。飲み会の日に超えても、他の日で調整すれば流れは変わらない。" },
            { habit: "基礎代謝ぶんだけ食べれば安全", desc: "基礎代謝は「寝たきりの消費量」なので、それを目標カロリーにすると赤字が大きくなりすぎる。基準にするのは基礎代謝ではなく維持カロリー（TDEE）。" },
          ].map((item) => (
            <div key={item.habit} className="bg-red-50 rounded-xl p-4 border border-red-100">
              <p className="font-bold text-red-700 text-sm mb-1">❌ {item.habit}</p>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="faq" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          よくある質問
        </h2>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <div key={item.q} className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="font-bold text-green-700 text-sm mb-1">Q. {item.q}</p>
              <p className="text-sm text-gray-600">A. {item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="next" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          数字を決めたあとにやること
        </h2>
        <div className="space-y-4">
          <p>カロリーが決まっても、それだけでは献立になりません。次にやることは2つです。</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm font-bold text-green-700 mb-2">① PFCに割り振る</p>
              <p className="text-sm text-gray-600">
                タンパク質・脂質・炭水化物の配分を決める。タンパク質は体重1kgあたり1.2〜1.6gを目安に確保するのが優先。手順は
                <a href="/column/pfc-calculation" className="text-green-700 underline hover:no-underline">
                  PFCバランスの計算方法
                </a>
                にまとめています。
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm font-bold text-green-700 mb-2">② 具体的な献立に落とす</p>
              <p className="text-sm text-gray-600">
                ここが一番の関門。毎食カロリーを調べて組み立てるのは、まず続きません。仕組みで解決するのが正解。
              </p>
              <p className="text-sm text-gray-600 mt-2">
                作れない日は1食だけ、カロリー表示のある冷凍の宅食に置き換える手もあります。自炊より費用はかかるので、コンビニも含めた費用の差を<a href="/column/meal-delivery-diet" className="text-green-700 underline hover:no-underline">ダイエットに宅食は高い？</a>で確かめてみてください。
              </p>
            </div>
          </div>
          <p>
            サクメシは、この記事の計算をそのまま自動でやります。年齢・身長・体重・活動量・目標を答えるだけで、BMR・TDEE・目標カロリー・PFCを計算し、<strong>その数字に沿った7日分の献立まで一気に作ります</strong>。電卓を叩く必要はありません。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="summary" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          まとめ
        </h2>
        <div className="space-y-4">
          <ol className="space-y-2 bg-green-50 rounded-xl p-4 border border-green-100">
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">1.</span><span>必要カロリーは<strong>体重・身長・年齢・性別・活動量</strong>で決まる。共通の正解はない</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">2.</span><span>手順は<strong>BMR → ×活動係数 → −300〜500kcal</strong>の3ステップ</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">3.</span><span><strong>1,200kcalは下回らない</strong>。女性は−500だとほぼ割り込むので、−300から始める</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">4.</span><span>数字は出発点。<strong>2週間の体重平均を比べて微調整</strong>する運用が現実的</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">5.</span><span>痩せると維持カロリーも下がる。<strong>体重が3〜5kg動いたら計算し直す</strong></span></li>
          </ol>
          <p>
            自分の数字が分かったら、あとはそれを毎日の食事に変えるだけです。サクメシなら計算から献立まで無料でまとめて作れるので、まずは自分の数字を見てみてください。
          </p>
        </div>
      </section>
    </ColumnShell>
  );
}
