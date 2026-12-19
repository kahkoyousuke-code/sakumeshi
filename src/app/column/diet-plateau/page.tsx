import type { Metadata } from "next";
import ColumnFigure from "@/components/column/ColumnFigure";
import ColumnShell from "@/components/column/ColumnShell";
import { columnMetadata } from "@/lib/metadata";

export const metadata: Metadata = columnMetadata("diet-plateau", {
  title: "ダイエットで体重が減らないのは停滞期？原因チェックと対処法 | サクメシ",
  description:
    "ダイエット中に体重が減らないのは停滞期か、それ以外の原因か。見分け方と対処を表で整理し、停滞期が続く期間、やってはいけないこと、ダイエットブレイクなどの抜け出し方も解説します。",
});

const TOC = [
  { id: "what", label: "停滞期はなぜ起きる？" },
  { id: "check", label: "それ、本当に停滞期？【チェックリスト】" },
  { id: "causes", label: "停滞期じゃないのに体重が減らない5つの原因" },
  { id: "hidden", label: "隠れカロリーの正体" },
  { id: "duration", label: "止まった期間別の対応" },
  { id: "ng", label: "停滞期にやってはいけないこと" },
  { id: "actions", label: "停滞期を抜けるための5つの対処法" },
  { id: "metrics", label: "体重以外に見るべき3つの指標" },
  { id: "break", label: "ダイエットブレイクという選択肢" },
  { id: "cheatday", label: "チートデイを入れるなら（要点）" },
  { id: "experience", label: "停滞期かどうか、当時の自分には判定できなかった" },
  { id: "faq", label: "よくある質問" },
  { id: "summary", label: "まとめ" },
];

const HIDDEN = [
  { item: "ドレッシング 大さじ1", kcal: "約60kcal" },
  { item: "マヨネーズ 大さじ1", kcal: "約80kcal" },
  { item: "調理に使う油 大さじ1", kcal: "約110kcal" },
  { item: "加糖コーヒー・カフェラテ 1本", kcal: "100〜200kcal" },
  { item: "職場でもらうお菓子 1個", kcal: "50〜100kcal" },
  { item: "調理中の味見・つまみ食い", kcal: "100〜200kcal" },
  { item: "お酒 1杯", kcal: "70〜200kcal" },
  { item: "ナッツ ひとつかみ", kcal: "約150kcal" },
  { item: "ヨーグルトにかけるはちみつ", kcal: "30〜60kcal" },
];

const CAUSES = [
  {
    cause: "隠れカロリー",
    sign: "調味料・飲み物・味見・もらい物を記録していない",
    fix: "3日だけ、口に入れたものを全部記録する（次の「隠れカロリーの正体」を参照）",
  },
  {
    cause: "週末の食べすぎ",
    sign: "平日は予定どおりでも、土日の食事が崩れている",
    fix: "記録する3日のうち1日を土日にする。平日の赤字を週末で帳消しにしていないか、1週間単位で考える",
  },
  {
    cause: "目標カロリーが今の体重に合っていない",
    sign: "開始時から5kg以上減ったのに、カロリーを見直していない",
    fix: "今の体重で目標カロリーを計算し直す",
  },
  {
    cause: "水分・むくみ",
    sign: "前日に塩辛いものを食べた、生理前、筋トレを始めたばかり",
    fix: "1日の数字で判断せず、1週間の平均で見る",
  },
  {
    cause: "活動量が減った",
    sign: "在宅の日が増えた、寒くて歩かなくなった",
    fix: "運動を足す前に、歩く量など日常の動きを元に戻す",
  },
];

const FAQS = [
  {
    q: "あまり食べていないのに体重が減らないのはなぜ？",
    a: "多いのは、①食べた量を少なく見積もっている（調味料・飲み物・週末が抜けやすい）、②目標カロリーが今の体重や活動量に合っていない、のどちらかです。3日だけ全部記録して実際の量を確かめ、今の体重で目標カロリーを計算し直してください。むくみで減ったぶんが数字に表れていないこともあるので、体重は1週間の平均で見ます。",
  },
  {
    q: "停滞期はどれくらい続く？",
    a: "2週間から1ヶ月程度が一般的です。ただし「本当の停滞期」の場合の話で、隠れカロリーや目標カロリーの設定ミスが原因なら、直すまでずっと続きます。まず原因の切り分けをしてください。",
  },
  {
    q: "運動を増やせば抜けられる？",
    a: "有効な手段のひとつですが、優先順位としては後ろです。まず記録の見直しと目標カロリーの再計算をしてください。それでも動かないときに、日常の活動量を増やすほうが体への負担も少なく続きます。",
  },
  {
    q: "停滞期に糖質制限を始めるのは？",
    a: "一時的に体重は落ちますが、その多くは水分です。数字が動くので抜けたように見えますが、脂肪が減ったわけではありません。やり方を大きく変えるより、今のやり方を続けるほうが確実です。",
  },
  {
    q: "何ヶ月も止まっている",
    a: "それは停滞期ではなく、摂取と消費が釣り合っている状態です。体重が減ったぶん必要カロリーも下がっているので、今の体重で計算し直してください。記録に見落としがないかも、あわせて確認してください。",
  },
];

/** Bars to scale: a 400kcal daily deficit vs ~300kcal of hidden calories (560px = 400kcal). */
function HiddenCalorieDiagram() {
  return (
    <svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <text x="40" y="40" fontSize="18" fontWeight="bold" fill="#374151">目標の赤字（1日）</text>
      <rect x="40" y="54" width="560" height="56" rx="8" fill="#2E7D32" />
      <text x="320" y="90" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#FFFFFF">約400kcal</text>

      <text x="40" y="152" fontSize="18" fontWeight="bold" fill="#374151">隠れカロリーが3つ重なると</text>
      <rect x="40" y="166" width="420" height="56" rx="8" fill="#F57C00" />
      <text x="250" y="202" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#FFFFFF">約300kcal</text>
      <rect x="462" y="167" width="137" height="54" rx="8" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="6 4" />
      <text x="530" y="201" textAnchor="middle" fontSize="16" fill="#374151">残る赤字</text>

      <text x="40" y="252" fontSize="16" fill="#374151">ドレッシングたっぷり＋職場のお菓子1個＋ナッツ</text>
      <text x="320" y="292" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#374151">→ 赤字はほぼ帳消し</text>
    </svg>
  );
}

export default function DietPlateau() {
  return (
    <ColumnShell
      slug="diet-plateau"
      h1="ダイエットで体重が減らないのは停滞期？原因チェックと対処法"
      toc={TOC}
      ctaLabel="サクメシで食事プランを見直す →"
      faqs={FAQS}
    >
      {/* リード文 */}
      <div className="space-y-4">
        <p>「順調に落ちてた体重が、ピタッと止まった…」「始めたのに、そもそもなかなか減らない…」</p>
        <p>
          ダイエット中に体重が減らないとき、原因は大きく2つです。体が減った体重に慣れようとする<strong>停滞期</strong>か、
          <strong>食べる量と必要な量がいつの間にか釣り合っている</strong>か。前者なら待てば抜けることが多いですが、後者は待っても減りません。
        </p>
        <p>
          この記事では、まずどちらなのかをチェックリストで見分け、それぞれの対処を紹介します。
        </p>
      </div>

      <hr className="border-green-100" />

      <section>
        <h2 id="what" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          停滞期はなぜ起きる？
        </h2>
        <div className="space-y-4">
          <p>
            主な原因は<strong>体の防衛反応（ホメオスタシス）</strong>です。体重が減り続けると、体は「飢餓状態かもしれない」と判断して省エネモードに入ります。
          </p>
          <div className="space-y-2">
            {[
              { title: "基礎代謝の低下", desc: "体重が減った分、そもそも消費カロリーは減る。さらに省エネモードで代謝が抑えられる。" },
              { title: "食欲ホルモンの変化", desc: "レプチン（満腹ホルモン）が減り、グレリン（空腹ホルモン）が増える。空腹を感じやすくなる。" },
              { title: "水分・グリコーゲンの変動", desc: "糖質を摂ると体内に水分が保持され、脂肪が減っていても体重の数字は動かないことがある。" },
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
            タイミングは<strong>体重の約5%が減った頃</strong>（70kgの人なら3.5kg減あたり）、期間は2週間〜1ヶ月程度とよく言われます。はっきりした基準があるわけではありませんが、本当の停滞期が来たのなら、それまで順調に減ってきた証拠でもあります。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="check" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          それ、本当に停滞期？【チェックリスト】
        </h2>
        <div className="space-y-4">
          <p>「停滞期だと思ってたら、単に食べすぎていた」はあるあるです。まず以下を確認してください。</p>
          <div className="space-y-3">
            {[
              { q: "体重が2週間以上、まったく動いていない？", a: "1週間程度の足踏みは誤差の範囲。水分・便通・むくみで1〜2kgは普通に変動します。" },
              { q: "摂取カロリーが増えていない？", a: "慣れてくると調味料・間食・味見が増えがち。下の表で原因を確認してください。" },
              { q: "「痩せた自分」の消費カロリーで計算し直した？", a: "体重が5kg減ったら必要カロリーも減ります。開始時の目標カロリーのままでは、いつか釣り合ってしまいます。" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-green-100 p-4">
                <p className="text-sm font-bold text-gray-800 mb-1">☑️ {item.q}</p>
                <p className="text-sm text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
          <p>
            3つすべて YES なら、停滞期の可能性が高いです（対処は下の「停滞期を抜けるための5つの対処法」へ）。1つめが NO ならまだ誤差の範囲、2つめか3つめが NO なら、次の5つの原因のどれかを疑ってください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="causes" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          停滞期じゃないのに体重が減らない5つの原因
        </h2>
        <div className="space-y-4">
          <p>
            体重がなかなか減らないからといって、停滞期とは限りません。むしろ多いのは、
            <strong>食べる量と必要な量がいつの間にか釣り合っている</strong>
            ケースです。当てはまるものがないか、上から順に確認してください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">原因</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">こんな人は要注意</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">対処</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {CAUSES.map((c, i) => (
                  <tr key={c.cause} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                    <td className="p-2 border border-green-100 font-medium">{c.cause}</td>
                    <td className="p-2 border border-green-100">{c.sign}</td>
                    <td className="p-2 border border-green-100">{c.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            上の3つ（隠れカロリー・週末・目標カロリー）は、どれも「思ったより食べている」か「必要量が下がった」かのどちらかです。今の体重での必要カロリーは
            <a href="/column/daily-calories" className="text-green-700 underline hover:no-underline">1日の摂取・消費カロリーの目安</a>
            で出せます。
          </p>
          <p>
            むくみは塩分の影響が大きく、塩辛い食事の翌日に体重が増えることは珍しくありません（
            <a href="/column/salt-swelling" className="text-green-700 underline hover:no-underline">塩分で体重が増える仕組み</a>
            ）。日ごとの上下に振り回されないよう、
            <a href="/column/weight-weekly-average" className="text-green-700 underline hover:no-underline">体重は1週間の平均で見る</a>
            のがおすすめです。
          </p>
          <p className="text-sm bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-yellow-800">
            ⚠️ 記録も再計算もしたのに数ヶ月まったく減らない、むくみが続く、だるさや寒がりなど体調の変化もある場合は、甲状腺の病気や服用中の薬が影響している場合もあります。自己判断で食事をさらに減らさず、医療機関に相談してください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="hidden" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          隠れカロリーの正体
        </h2>
        <div className="space-y-4">
          <p>
            「停滞期だと思っていたら、実は食べていた」——これが本当に多い。しかも
            <strong>本人はまったく自覚していない</strong>
            のが厄介なところです。記録に残らないカロリーの代表例を挙げます。
          </p>
          <div className="space-y-1.5">
            {HIDDEN.map((h) => (
              <div key={h.item} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 border border-green-100">
                <span className="text-sm">{h.item}</span>
                <span className="text-sm font-bold text-amber-700 whitespace-nowrap ml-3">{h.kcal}</span>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <p className="font-bold text-amber-800 text-sm mb-1">⚠ 3つ重なれば300kcal</p>
            <p className="text-sm text-gray-600">
              ドレッシングをたっぷりかけて、午後に職場のお菓子を1つもらって、夜にナッツをつまむ。これだけで
              <strong>1日300kcal前後</strong>
              。目標の赤字が400kcalなら、ほぼ帳消しです。体重が動かないのは当然ということになります。
            </p>
          </div>
          <ColumnFigure
            caption="隠れカロリー3つで、1日400kcalの赤字がほぼ消える"
            alt="長さをカロリーに比例させた横棒の比較。上は1日の目標の赤字約400kcal。下は、ドレッシングをたっぷり、職場のお菓子1個、ナッツの3つで約300kcalになり、残る赤字はわずかで、ほぼ帳消しになる。"
            note="本文の例（目標の赤字400kcal、隠れカロリー1日300kcal前後）を図にしたもの"
          >
            <HiddenCalorieDiagram />
          </ColumnFigure>
          <p>
            対策は難しくありません。
            <strong>3日だけ、口に入れたものを全部記録する</strong>
            。ずっと続ける必要はなく、3日で十分に原因は見えます。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="duration" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          止まった期間別の対応
        </h2>
        <div className="space-y-4">
          <p>止まってからの期間で、やるべきことは変わります。焦って全部やらないでください。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">期間</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">状態</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">やること</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr>
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">〜1週間</td>
                  <td className="p-2 border border-green-100">誤差の範囲</td>
                  <td className="p-2 border border-green-100">何もしない。水分と便通で1〜2kgは動きます</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">2〜3週間</td>
                  <td className="p-2 border border-green-100">本物の停滞期の可能性</td>
                  <td className="p-2 border border-green-100">3日間の記録で隠れカロリーを確認。問題なければ続ける</td>
                </tr>
                <tr>
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">1ヶ月</td>
                  <td className="p-2 border border-green-100">設定が合っていない可能性</td>
                  <td className="p-2 border border-green-100">今の体重で目標カロリーを再計算する</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium whitespace-nowrap">2ヶ月以上</td>
                  <td className="p-2 border border-green-100">停滞期ではなく「釣り合っている」</td>
                  <td className="p-2 border border-green-100">ダイエットブレイクを挟むか、活動量を増やす</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            2ヶ月以上動かないものを「停滞期」と呼ぶのは正確ではありません。それは
            <strong>摂取と消費が釣り合った状態</strong>
            です。待っても抜けないので、どこかを変える必要があります。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="ng" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          停滞期にやってはいけないこと
        </h2>
        <div className="space-y-3">
          {[
            { habit: "さらにカロリーを減らす", desc: "省エネモードの体をさらに飢餓に追い込むと、代謝がもっと下がる悪循環に。停滞期の追いカロリーカットは逆効果。" },
            { habit: "毎日体重計に一喜一憂する", desc: "停滞期の体重は本当に動かない。数字を見てストレスを溜めるくらいなら、週1回の測定に切り替えるのもアリ。" },
            { habit: "ヤケ食い・ダイエット中断", desc: "「どうせ痩せないし」と食べてしまうと、落とした体重が戻りやすい。一番もったいないパターン。" },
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
        <h2 id="actions" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          停滞期を抜けるための5つの対処法
        </h2>
        <div className="space-y-5">
          <div className="space-y-4">
            <div>
              <p className="font-bold text-gray-800 mb-1">1. 何も変えずに続ける（チェックリストで停滞期と判断できた場合）</p>
              <p>
                拍子抜けするかもしれませんが、停滞期と判断できたなら、まずはこれ。体が新しい体重に慣れれば、<strong>また落ち始めることが多い</strong>です。「体が調整中なんだな」と割り切って淡々と続けましょう。ただし1ヶ月以上動かなければ、2の再計算に進んでください。
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-800 mb-1">2. 目標カロリーを再計算する</p>
              <p>
                開始時から体重が5kg以上減っているなら、今の体重で計算し直しましょう。サクメシでもう一度プランを作り直すのが手っ取り早いです。
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-800 mb-1">3. 体重以外の指標を見る</p>
              <p>
                ウエスト・体脂肪率・見た目の写真。体重が止まっていても、体は変わり続けていることが多い。<strong>特にウエストのサイズは正直</strong>です。
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-800 mb-1">4. 睡眠とストレスを整える</p>
              <p>
                寝不足とストレスはホルモンバランスを乱し、停滞を長引かせます。ダイエットの見直しと同じくらい、生活の見直しが効きます。
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-800 mb-1">5. チートデイを入れる（上級者向け）</p>
              <p>代謝を戻す効果ははっきりしていませんが、気持ちの区切りとして使う人は多い方法です。やり方を間違えると単なる食べすぎになるので、次で要点を紹介します。</p>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="metrics" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          体重以外に見るべき3つの指標
        </h2>
        <div className="space-y-4">
          <p>
            停滞期でつらいのは「進んでいる実感がないこと」です。体重が止まっていても
            <strong>体は変わり続けていることが多い</strong>
            ので、別の物差しを持っておくと精神的にかなり楽になります。
          </p>
          <div className="space-y-3">
            {[
              { title: "腹囲（ウエスト）", how: "へその高さで、息を吐いた状態で測る。週1回、同じ曜日・同じ時間に。体重より正直に動くことがあります。" },
              { title: "写真", how: "同じ場所・同じ照明・同じ姿勢で、2週間に1回。毎日見ていると気づかない変化が、並べると一目で分かります。" },
              { title: "服のサイズ感", how: "ベルトの穴、パンツのウエスト。数字を測らなくても分かる指標として優秀です。" },
            ].map((m) => (
              <div key={m.title} className="bg-green-50 rounded-xl p-4 border border-green-100">
                <p className="font-bold text-green-700 text-sm mb-1">{m.title}</p>
                <p className="text-sm text-gray-600">{m.how}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            体組成計の体脂肪率は、水分量の影響を受けやすく日々のブレが大きい指標です。1回の値ではなく、同じ条件で測った1ヶ月分の傾向で見てください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="break" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          ダイエットブレイクという選択肢
        </h2>
        <div className="space-y-4">
          <p>
            チートデイより先に検討してほしいのが
            <strong>ダイエットブレイク</strong>
            です。1日だけ多く食べるのではなく、
            <strong>1〜2週間まるごと維持カロリーに戻す</strong>
            というやり方です。
          </p>
          <div className="bg-white rounded-xl p-5 border border-green-100 space-y-3">
            <p className="text-sm font-bold text-green-700">やり方</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span className="font-bold text-green-700 shrink-0">1.</span><span>今の体重で計算した<strong>維持カロリー（TDEE）</strong>に戻す</span></li>
              <li className="flex gap-2"><span className="font-bold text-green-700 shrink-0">2.</span><span>タンパク質は減らさない。増やす枠は主食（糖質）に回す</span></li>
              <li className="flex gap-2"><span className="font-bold text-green-700 shrink-0">3.</span><span>1〜2週間続ける。体重は1kg前後増えるが、大半は水分</span></li>
              <li className="flex gap-2"><span className="font-bold text-green-700 shrink-0">4.</span><span>期間が終わったら、また赤字に戻す</span></li>
            </ol>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm font-bold text-green-700 mb-2">チートデイより優れている点</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>・1日で暴走するリスクがない</li>
                <li>・精神的な休憩になる</li>
                <li>・トレーニングの調子が戻る</li>
                <li>・食事管理の練習になる（維持期の予行演習）</li>
              </ul>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <p className="text-sm font-bold text-amber-800 mb-2">注意点</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>・その期間は当然、体重は落ちない</li>
                <li>・「維持カロリー」を守る必要がある</li>
                <li>・そのまま終わってしまう人もいる</li>
                <li>・終わる日を先に決めておくこと</li>
              </ul>
            </div>
          </div>
          <p>
            減量が長期化している人ほど有効です。半年ずっと赤字を続けるより、
            <strong>2ヶ月落として2週間戻す</strong>
            を繰り返すほうが、続けやすく体調も保てます。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="cheatday" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          チートデイを入れるなら（要点）
        </h2>
        <div className="space-y-4">
          <p>
            チートデイとは、<strong>あらかじめ決めた日だけ意図的に多く食べる</strong>方法です。レプチンを回復させて省エネモードを解除する、とよく言われますが、研究はまだ少なく、効果ははっきりしていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">項目</th>
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">ルール</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr>
                  <td className="p-2 border border-green-100 font-medium">頻度</td>
                  <td className="p-2 border border-green-100">2週間〜1ヶ月に1回まで。「週1のご褒美」はチートデイではなくただの食べすぎ</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium">量</td>
                  <td className="p-2 border border-green-100">維持カロリー〜+500kcal程度。「無制限に食べていい日」ではない</td>
                </tr>
                <tr>
                  <td className="p-2 border border-green-100 font-medium">中身</td>
                  <td className="p-2 border border-green-100">糖質中心に増やす（ごはん・餅・和菓子など）。脂質の爆食いは脂肪に直行しやすい</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 border border-green-100 font-medium">翌日</td>
                  <td className="p-2 border border-green-100">体重が1〜2kg増えるが、ほぼ水分。3〜4日で戻るので慌てて絶食しない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-yellow-800">
            ⚠️ チートデイが向いているのは、体脂肪率がある程度低く、食事管理がきっちりできている人。<strong>「食べたい言い訳」になりそうなら、やらないほうが着実です。</strong>
          </p>
          <p className="text-sm text-gray-500">
            1回のチートデイで1週間の赤字がどれだけ消えるか、何を食べるか、翌日からの戻し方は
            <a href="/column/cheat-day" className="text-green-700 underline hover:no-underline">チートデイは意味ある？</a>
            で詳しく解説しています。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="experience" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          停滞期かどうか、当時の自分には判定できなかった
        </h2>
        <div className="space-y-4">
          <p>
            この記事の前半で、停滞期かどうかを見分けるチェックリストを出しました。正直に書くと、92kgから落としていた当時の自分は、
            <strong>あの3つを1つも確認できませんでした</strong>。体重も食事も、ほとんど記録していなかったからです。
          </p>
          <p>
            なので「何週間止まった」と具体的に書くことができません。残っているのは、
            <strong>最初の1〜3ヶ月は食事だけで3〜5kg落ちた</strong>
            という大まかな記憶だけで、その先の週ごとの推移は数字として存在しません。ここに具体的な日数や体重を書けば読み物としては締まりますが、それは記録ではなく創作になります。
          </p>
          <div className="bg-red-50 rounded-xl p-4 border border-red-100 space-y-2">
            <p className="text-sm font-bold text-red-700">記録がないと、こうなります</p>
            <p className="text-sm text-gray-700">
              止まったかどうかが<strong>分からない</strong>。「止まった気がする」で判断することになる
            </p>
            <p className="text-sm text-gray-700">
              原因が<strong>特定できない</strong>。摂取が増えたのか、消費が減ったのか、ただの誤差なのかを区別できない
            </p>
            <p className="text-sm text-gray-700">
              対処が<strong>当てずっぽうになる</strong>。とりあえずもっと減らす、という一番危ない選択に向かいやすい
            </p>
          </div>
          <p>
            もうひとつ、今なら分かることがあります。92kgに対する3〜5kgは
            <strong>約3〜5%</strong>
            です。この程度だと体重計の数字は動いていても見た目はほとんど変わりません。記録がなければ、この時期を「止まっている」と受け取ってもおかしくない。実際に止まっていたのか、動いていたのに気づけなかっただけなのかは、
            <strong>今となっては確かめようがありません</strong>
            （この時期の話は
            <a
              href="/column/scale-vs-mirror"
              className="text-green-700 underline hover:no-underline"
            >
              別記事
            </a>
            に書きました）。
          </p>
          <p>
            だから、自分の経験から一番実用的なことを書くとしたら、停滞期の抜け方ではありません。
            <strong>停滞期かどうかを判定できる記録を、止まる前から持っておくこと</strong>
            です。毎日でなくてかまいません。同じ条件（起床後・トイレのあと）で測って残しておくだけで、次に止まったときに「本当に止まったのか」を確かめられます。
          </p>
          <p>
            この記事の前半に書いた対処法は、どれも
            <strong>止まったことを確認できている人のためのもの</strong>
            です。当時の自分はその手前で、使える状態にありませんでした。
          </p>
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
        <h2 id="summary" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          まとめ
        </h2>
        <div className="space-y-4">
          <ol className="space-y-2 bg-green-50 rounded-xl p-4 border border-green-100">
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">1.</span><span>体重が減らない原因は<strong>停滞期か、食べる量と必要量の釣り合い</strong>のどちらか</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">2.</span><span>まず<strong>3日間の記録で隠れカロリー</strong>を、次に<strong>今の体重での目標カロリー</strong>を確認する。原因の多くはこの2つ</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">3.</span><span>1週間は誤差、2〜3週で確認、<strong>1ヶ月で再計算</strong></span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">4.</span><span>基本は<strong>変えずに待つ</strong>。追いカロリーカットは逆効果</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">5.</span><span>体重が止まっても<strong>腹囲・写真・服のサイズ</strong>は動いている</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">6.</span><span>長期化しているなら<strong>ダイエットブレイク（1〜2週間の維持）</strong>を挟む</span></li>
          </ol>
          <p>
            体重が減ったら目標カロリーも変わります。停滞期を感じたら、サクメシで今の体重をもとにプランを作り直してみてください。「痩せた後の自分」に合った食事量にアップデートできます。
          </p>
        </div>
      </section>
    </ColumnShell>
  );
}
