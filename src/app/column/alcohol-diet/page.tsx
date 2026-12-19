import type { Metadata } from "next";
import ColumnShell from "@/components/column/ColumnShell";
import ColumnFigure from "@/components/column/ColumnFigure";
import { columnMetadata } from "@/lib/metadata";

export const metadata: Metadata = columnMetadata("alcohol-diet", {
  title: "お酒を飲んでも太らない方法は？焼酎・ウイスキーの選び方と量の目安 | サクメシ",
  description:
    "お酒を飲んでも太りにくくする方法は「量・種類・おつまみ」の3つ。ウイスキー・焼酎は減量中に向くのか、お酒別のカロリーと純アルコール量の早見表、飲み会1回のカロリー試算、翌日のリカバリーまで数字で解説します。",
});

const TOC = [
  { id: "relation", label: "アルコールがダイエットに影響する仕組み" },
  { id: "empty", label: "「エンプティカロリー」の本当の意味" },
  { id: "table", label: "お酒別カロリー・純アルコール早見表" },
  { id: "spirits", label: "ウイスキー・焼酎は減量中に向く？" },
  { id: "amount", label: "どれくらいまでなら飲んでいい？" },
  { id: "simulation", label: "飲み会1回のカロリーを試算してみる" },
  { id: "rules", label: "飲み方の5つのルール" },
  { id: "snacks", label: "おつまみの選び方" },
  { id: "next-day", label: "飲んだ翌日のリカバリー" },
  { id: "experience", label: "禁止より条件付きのほうが続く" },
  { id: "faq", label: "よくある質問" },
  { id: "summary", label: "まとめ" },
];

const DRINKS = [
  { name: "ハイボール（ウイスキー30ml）", kcal: "約70kcal", alc: "約10g", sugar: "0g", good: true },
  { name: "焼酎 水割り（25度の焼酎100ml）", kcal: "約140kcal", alc: "約20g", sugar: "0g", good: true },
  { name: "辛口ワイン（グラス120ml）", kcal: "約90kcal", alc: "約12g", sugar: "約2g", good: true },
  { name: "糖質ゼロビール（350ml・5%）", kcal: "約95kcal", alc: "約14g", sugar: "0g", good: true },
  { name: "生ビール 中ジョッキ（500ml）", kcal: "約200kcal", alc: "約20g", sugar: "約16g", good: false },
  { name: "日本酒 1合（180ml）", kcal: "約190kcal", alc: "約22g", sugar: "約8g", good: false },
  { name: "甘い缶チューハイ（350ml・7%）", kcal: "約200kcal", alc: "約20g", sugar: "約20g", good: false },
  { name: "梅酒 ロック（60ml）", kcal: "約95kcal", alc: "約6g", sugar: "約12g", good: false },
];

const RULES = [
  { rule: "空腹で飲み始めない", desc: "空腹だと酔いが早く回り、判断力が落ちるタイミングが前倒しになります。行く前にゆで卵1個やプロテイン1杯を入れておくだけで、頼むものがかなり変わります。" },
  { rule: "水と交互に飲む（チェイサー）", desc: "アルコールには利尿作用があり、飲むほど水分が失われます。1杯ごとに水を挟むと、脱水も飲みすぎも同時に抑えられます。翌日の残り方もはっきり違います。" },
  { rule: "最初の1杯を決めておく", desc: "「とりあえず生」を「とりあえずハイボール」に変えるだけで、3杯飲むなら約400kcal（生ビール中600kcal→ハイボール210kcal）変わります。店に入る前に決めておくのがコツです。" },
  { rule: "〆の炭水化物は最初から予定に入れない", desc: "飲んだあとのラーメン・お茶漬けは、判断力が落ちた状態での追加600kcal前後です。断るのが難しいなら、店を出る時間を先に決めておくほうが確実です。" },
  { rule: "週に2日は飲まない日をつくる", desc: "肝臓を休める意味に加えて、「飲まない日が普通にある」状態を作っておくと、飲む日の量もコントロールしやすくなります。" },
];

const FAQS = [
  {
    q: "お酒を飲んでも太らない方法は？",
    a: "飲んだ分のカロリーがゼロになる方法はありません。ただ、太りにくくすることはできます。ポイントは3つです。①量は1日の純アルコール20g程度（ハイボール2杯）までにする。女性やお酒に弱い人はさらに少なめにする。②蒸留酒を無糖の割り材で飲む。③揚げ物と締めを頼まない。飲む日も、お酒とおつまみを含めて1日の目標カロリーの中に収めれば、体重は増えにくくなります。",
  },
  {
    q: "ウイスキーと焼酎、ダイエット中はどっちがいい？",
    a: "純アルコール量が同じなら、カロリーはほぼ同じです（純アルコール20gあたり、どちらも約140kcal）。どちらも糖質はゼロなので、差がつくのは割り方と飲む量です。ソーダや水で割って、ゆっくり飲めるほうを選んでください。",
  },
  {
    q: "ハイボールなら何杯飲んでも太らない？",
    a: "太ります。糖質はゼロでもアルコール自体に約7kcal/gのエネルギーがあり、ハイボール1杯で約70kcalです。5杯なら350kcal——おにぎり2個分に相当します。糖質ゼロ＝カロリーゼロではありません。",
  },
  {
    q: "飲む前にウコンやヘパリーゼを飲めば大丈夫？",
    a: "二日酔いの体感が変わる人はいますが、摂取カロリーが減るわけではありません。ダイエットの観点では、飲む量と締めを管理するほうがはるかに効きます。",
  },
  {
    q: "お酒を飲むと筋トレの効果が消える？",
    a: "「消える」は言いすぎですが、大量の飲酒は筋肉の合成やトレーニング後の回復にとって不利に働きます。トレーニング日の直後に大量に飲むのは避け、飲む日はトレーニングを入れない日に寄せるのが現実的です。",
  },
  {
    q: "毎日少量なら健康にいいと聞いたことがある",
    a: "近年は「少量でも飲まないほうがリスクは低い」という見方が主流になっています。健康のために飲み始める理由はありません。あくまで「飲みたい人がどう付き合うか」という話として読んでください。",
  },
];

export default function AlcoholDiet() {
  return (
    <ColumnShell
      slug="alcohol-diet"
      h1="お酒を飲んでも太らない方法は？焼酎・ウイスキーの選び方と飲み方ルール"
      toc={TOC}
      faqs={FAQS}
    >
      {/* リード文 */}
      <div className="space-y-4">
        <p>「お酒はやめたくない。でも痩せたい」——ダイエットで一番よく聞く悩みかもしれません。</p>
        <p>
          結論から言うと、
          <strong>断酒しなくても減量はできます</strong>
          。ただし「太りにくいお酒を選ぶ」だけでは足りません。実際にカロリーを押し上げているのは、酒そのものより
          <strong>おつまみと締め</strong>だからです。
        </p>
        <p>この記事では、お酒別のカロリーと純アルコール量、飲み会1回の実際の試算、そして翌日のリカバリーまでを具体的にまとめます。</p>
        <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-sm space-y-1">
          <p className="font-bold text-green-700">結論：お酒を飲んでも太りにくくする3つの方法</p>
          <p>・<strong>量</strong>：1日の純アルコール20g程度まで（ビール中ジョッキ1杯・ハイボール2杯）。女性は少なめに</p>
          <p>・<strong>種類</strong>：ウイスキーや焼酎などの蒸留酒を、ソーダや水など無糖の割り材で</p>
          <p>・<strong>おつまみ</strong>：揚げ物と締めは頼まず、タンパク質と野菜を最初に注文する</p>
          <p className="text-gray-500 pt-1">飲んだ分のカロリーが消えるわけではありません。ただ、お酒とおつまみを含めて1日の目標カロリーの中に収めれば、減量のペースは崩れにくくなります（カロリーとは別に、飲酒そのものの健康リスクは量に応じて上がります）。</p>
        </div>
      </div>

      <hr className="border-green-100" />

      <section>
        <h2 id="relation" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          アルコールがダイエットに影響する仕組み
        </h2>
        <div className="space-y-4">
          <p>アルコールは1gあたり約7kcal。糖質・タンパク質の4kcalより高く、脂質の9kcalに近い数字です。そのうえで、飲酒には次のような影響があります。</p>
          <div className="space-y-2">
            {[
              "肝臓はアルコールの分解を優先するため、その間ほかの代謝が後回しになる",
              "食欲が増しやすく、普段なら頼まないものを頼んでしまう",
              "判断力が落ちる時間帯に、揚げ物や締めのメニューが目に入る",
              "睡眠が浅くなり、翌日の食欲コントロールと活動量が落ちる",
            ].map((item) => (
              <div key={item} className="flex gap-2 bg-red-50 rounded-lg p-3 border border-red-100">
                <span className="text-red-500 shrink-0">!</span>
                <p className="text-sm">{item}</p>
              </div>
            ))}
          </div>
          <p>
            注目すべきは、後半の3つが
            <strong>すべて「酒以外を食べすぎる」経路</strong>
            だという点です。だから対策も、酒の種類を変えることより、周辺の行動を設計するほうが効きます。
          </p>
          <ColumnFigure
            caption="飲酒の影響のうち3つは「酒以外を食べすぎる」経路"
            alt="飲酒から4つの影響へ矢印が出ている図。ほかの代謝が後回しになる、食欲が増す、判断力が落ちる、睡眠が浅くなる。このうち後半の3つがまとめられ、酒以外を食べすぎることにつながっている。"
          >
            <AlcoholPathDiagram />
          </ColumnFigure>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="empty" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          「エンプティカロリー」の本当の意味
        </h2>
        <div className="space-y-4">
          <p>
            お酒はよく「エンプティカロリーだから太らない」と言われます。これは
            <strong>誤解を招く言い方</strong>です。
          </p>
          <p>
            エンプティ（空っぽ）が指しているのは、
            <strong>ビタミン・ミネラルなどの栄養がほとんど含まれない</strong>
            こと、そして<strong>アルコールとして体に蓄えておく仕組みがない</strong>ことです。カロリーがゼロという意味ではありません。
          </p>
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <p className="font-bold text-amber-800 text-sm mb-1">⚠ 「蓄えられない」＝「太らない」ではない</p>
            <p className="text-sm text-gray-600">
              アルコールのエネルギーが優先的に使われるということは、その間<strong>一緒に食べた脂質や糖質のほうが余りやすくなる</strong>ということでもあります。太る経路は消えておらず、担当が入れ替わっているだけです。
            </p>
          </div>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="table" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          お酒別カロリー・純アルコール早見表
        </h2>
        <div className="space-y-4">
          <p>1杯あたりのおおよその数字です。糖質だけでなくカロリーと純アルコール量も並べると、選び方の判断がしやすくなります。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-50">
                  <th className="text-left p-2 border border-green-100 font-semibold text-green-800">お酒（1杯）</th>
                  <th className="text-center p-2 border border-green-100 font-semibold text-green-800">カロリー</th>
                  <th className="text-center p-2 border border-green-100 font-semibold text-green-800">純アルコール</th>
                  <th className="text-center p-2 border border-green-100 font-semibold text-green-800">糖質</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {DRINKS.map((d) => (
                  <tr key={d.name} className={d.good ? "" : "bg-red-50"}>
                    <td className="p-2 border border-green-100 font-medium">
                      <span className={d.good ? "text-green-700" : "text-red-700"}>{d.good ? "◎ " : "△ "}</span>
                      {d.name}
                    </td>
                    <td className="p-2 border border-green-100 text-center whitespace-nowrap">{d.kcal}</td>
                    <td className="p-2 border border-green-100 text-center whitespace-nowrap">{d.alc}</td>
                    <td className="p-2 border border-green-100 text-center whitespace-nowrap">{d.sugar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            ※ 日本食品標準成分表（八訂）増補2023年の値をもとに1杯の量で計算した目安です。商品や注ぎ方で幅があります。純アルコール量は「飲んだ量(ml) × 度数(%) ÷ 100 × 0.8」で計算できます。
          </p>
          <p>
            表を見ると分かるとおり、
            <strong>糖質が少ない＝カロリーが低い、ではありません</strong>
            。焼酎の水割りは糖質ゼロですが、量を飲めばビール並みのカロリーになります。度数が高い酒ほど、同じ量でもカロリーは高くなります。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="spirits" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          ウイスキー・焼酎は減量中に向く？
        </h2>
        <div className="space-y-4">
          <p>
            先に答えると、<strong>ビールや甘いチューハイよりは太りにくい選択肢です。ただし「割り方」と「量」が条件</strong>です。なお、「飲むと痩せるお酒」はありません。選べるのは「同じだけ飲んだときに太りにくいお酒」です。
          </p>
          <p>
            ウイスキーや焼酎は蒸留酒なので糖質がゼロで、カロリーはほぼアルコールの分だけです。上の早見表の数字を
            <strong>純アルコール20gあたり</strong>にそろえて比べると、差がはっきりします。
          </p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-sm space-y-1">
            <p className="font-bold text-green-700 mb-1">純アルコール約20gで比べると</p>
            <p className="flex justify-between"><span>ハイボール 2杯（ウイスキー60ml）</span><span>約135kcal</span></p>
            <p className="flex justify-between"><span>焼酎 水割り（25度の焼酎100ml）</span><span>約140kcal</span></p>
            <p className="flex justify-between"><span>生ビール 中ジョッキ 1杯</span><span>約200kcal</span></p>
            <p className="flex justify-between"><span>甘い缶チューハイ（350ml・7%）</span><span>約200kcal</span></p>
          </div>
          <p>
            同じ純アルコール量なら、蒸留酒はビールや甘いチューハイより<strong>約3割カロリーが低い</strong>計算です。この差は糖質の分です。一方で、ウイスキーと焼酎のあいだにはほとんど差がありません。
          </p>
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <p className="font-bold text-amber-800 text-sm mb-1">⚠ 蒸留酒で太る2つのパターン</p>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>・<strong>甘い割り材を使う</strong>：ジンジャーエールやコーラで割ると、200mlで約70〜100kcalが上乗せされます。ソーダ・水・お湯・無糖のお茶で割れば上乗せはありません。居酒屋ならウーロンハイや緑茶ハイが糖質ゼロです。レモンサワーはシロップ入りの店が多いので、「甘くないもの」を頼むと確実です</li>
              <li>・<strong>1杯あたりの量を少なく見積もる</strong>：缶ハイボール（7%・350ml）は1本で純アルコール約20g、9%の500ml缶なら約36gです。お店でもロックやストレートはダブル（60ml）で出ることが多く、1杯あたりの純アルコール量が多くなりがちです</li>
            </ul>
          </div>
          <p>
            減量中に選ぶなら、<strong>ハイボールか焼酎の水割り・お湯割りを、水を挟みながら2杯まで</strong>が目安です。「どの酒なら太らないか」より「何杯で止めるか」のほうが、結果への影響は大きくなります。焼酎の甲類・乙類（本格焼酎）の違いでもカロリーはほぼ変わりません。決め手は純アルコール量です。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="amount" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          どれくらいまでなら飲んでいい？
        </h2>
        <div className="space-y-4">
          <p>
            厚生労働省の「健康に配慮した飲酒に関するガイドライン」では、
            <strong>生活習慣病のリスクを高める飲酒量を、1日あたりの平均純アルコール量で男性40g以上・女性20g以上</strong>
            としています。女性は男性より少量で影響を受けやすいとされ、基準も低く設定されています。
          </p>
          <p>
            注意しておきたいのは、ガイドラインが
            <strong>「この量までなら安全」という線を引いているわけではない</strong>
            ことです。がんや高血圧などのリスクは飲む量が増えるほど上がり、少ないほどよいという整理になっています。以下はあくまで
            <strong>自分の飲酒量を把握するための目盛り</strong>
            として使ってください。
          </p>
          <div className="bg-green-50 rounded-xl p-5 border border-green-100 space-y-2">
            <p className="text-sm font-bold text-green-700">純アルコール20gの目安</p>
            {[
              "ビール中ジョッキ 1杯（500ml・5%）",
              "日本酒 1合弱（180ml・15%）",
              "ハイボール 2杯（ウイスキー30ml×2）",
              "焼酎（25度）100ml",
              "ワイン グラス2杯弱（120ml×2）",
            ].map((m) => (
              <p key={m} className="text-sm text-gray-600 flex gap-2"><span className="text-green-500">・</span>{m}</p>
            ))}
          </div>
          <p>
            ダイエットの観点で言えば、この20gという線は
            <strong>カロリーで150〜200kcal前後</strong>
            にあたります。1日の目標カロリーの中に収めやすい量なので、「週に何回、1回何杯まで」を先に決めておくと管理がぐっと楽になります。
          </p>
          <p className="text-sm text-gray-500">
            ※ 20歳未満、妊娠中・授乳中の方、体質的にお酒を受けつけない方、服薬中の方は飲酒しないでください。飲酒量に不安がある場合は医療機関にご相談ください。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="simulation" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          飲み会1回のカロリーを試算してみる
        </h2>
        <div className="space-y-4">
          <p>「酒の種類より周辺が問題」という話を、実際の数字で見てみます。同じ2時間の飲み会でも、頼むものでここまで変わります。</p>
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-red-50 rounded-xl p-4 border border-red-100">
              <p className="text-sm font-bold text-red-700 mb-2">❌ よくあるパターン</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex justify-between"><span>生ビール中 3杯</span><span>約600kcal</span></li>
                <li className="flex justify-between"><span>唐揚げ</span><span>約400kcal</span></li>
                <li className="flex justify-between"><span>フライドポテト</span><span>約300kcal</span></li>
                <li className="flex justify-between"><span>締めのラーメン</span><span>約600kcal</span></li>
              </ul>
              <p className="mt-2 pt-2 border-t border-red-200 text-sm font-bold text-red-700 flex justify-between">
                <span>合計</span><span>約1,900kcal</span>
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm font-bold text-green-700 mb-2">◎ 整えたパターン</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex justify-between"><span>ハイボール 3杯</span><span>約210kcal</span></li>
                <li className="flex justify-between"><span>枝豆</span><span>約80kcal</span></li>
                <li className="flex justify-between"><span>刺身盛り合わせ</span><span>約150kcal</span></li>
                <li className="flex justify-between"><span>焼き鳥（塩）3本</span><span>約210kcal</span></li>
              </ul>
              <p className="mt-2 pt-2 border-t border-green-200 text-sm font-bold text-green-700 flex justify-between">
                <span>合計</span><span>約650kcal</span>
              </p>
            </div>
          </div>
          <p>
            差は<strong>約1,250kcal</strong>。飲む回数は同じでも、選ぶものだけでこれだけ動きます。しかも酒の杯数はどちらも3杯です。
            <strong>削るべきは酒より揚げ物と締め</strong>だと分かります。
          </p>
          <ColumnFigure
            caption="同じ3杯でも約1,250kcalの差。大きいのは揚げ物と締め"
            alt="飲み会2パターンの積み上げ棒グラフ。よくあるパターンは酒600、揚げ物700、締め600で約1,900kcal。整えたパターンは酒210、おつまみ440、締めなしで約650kcal。差は約1,250kcal。"
            note="本文の試算例（生ビール中3杯・唐揚げ・ポテト・締めのラーメン／ハイボール3杯・枝豆・刺身・焼き鳥）"
          >
            <DrinkingPartyDiagram />
          </ColumnFigure>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="rules" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          飲み方の5つのルール
        </h2>
        <div className="space-y-3">
          {RULES.map((item) => (
            <div key={item.rule} className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="font-bold text-green-700 text-sm mb-1">✓ {item.rule}</p>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="snacks" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          おつまみの選び方
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm font-bold text-green-700 mb-2">◎ おすすめ</p>
              <ul className="space-y-1">
                {[
                  "枝豆（タンパク質と食物繊維。最初の1品に最適）",
                  "刺身・カルパッチョ（高タンパク・低脂質）",
                  "焼き鳥は塩（タレは砂糖・みりんで糖質が上がる）",
                  "冷奴・だし巻き卵・湯豆腐",
                  "サラダ・お浸し・キムチ（先に頼んでおく）",
                  "砂肝・ハツ・レバー（低脂質で満足感がある）",
                ].map((m) => (
                  <li key={m} className="text-sm flex gap-2"><span className="text-green-500">・</span>{m}</li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-100">
              <p className="text-sm font-bold text-red-700 mb-2">❌ 量に気をつけたいもの</p>
              <ul className="space-y-1">
                {[
                  "唐揚げ・フライドポテト（脂質＋衣の糖質）",
                  "ピザ・グラタン・チーズ系（脂質が一気に増える）",
                  "タレの焼き鳥・煮込み（糖質が上乗せされる）",
                  "ポテトサラダ・マカロニサラダ（野菜の顔をした炭水化物）",
                  "締めのラーメン・お茶漬け・デザート",
                ].map((m) => (
                  <li key={m} className="text-sm flex gap-2"><span className="text-red-400">・</span>{m}</li>
                ))}
              </ul>
            </div>
          </div>
          <p>
            コツは<strong>最初にタンパク質と野菜を頼んでしまうこと</strong>です。揚げ物が来る頃にはある程度お腹が落ち着いているので、自然と量が減ります。禁止するより、順番で解決するほうが続きます。
          </p>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="next-day" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          飲んだ翌日のリカバリー
        </h2>
        <div className="space-y-4">
          <p>
            飲んだ翌朝、体重が1〜2kg増えているのはよくあることです。ただし、その大半は脂肪ではなく、塩分や糖質と一緒にため込んだ水分と、まだ消化しきれていない食べ物の重さです。塩分で何kgほど増えるかは
            <a href="/column/salt-swelling#salt-math" className="text-green-700 underline hover:no-underline">塩分で体重が増える仕組み</a>
            の早見表にまとめています。
          </p>
          <div className="space-y-3">
            {[
              { title: "水をしっかり飲む", desc: "アルコールの利尿作用で失われた水分を戻します。むくみが気になるからと水を控えるのは逆効果です。" },
              { title: "朝食を抜かない", desc: "抜くと昼と夜に反動が来ます。卵・納豆・ヨーグルトなどタンパク質を入れておくほうが1日が安定します。" },
              { title: "カリウムを含む食材を足す", desc: "野菜・果物・海藻・大豆製品など。ナトリウムの排出を助け、むくみが引きやすくなります。" },
              { title: "1日だけ極端に減らさない", desc: "「昨日食べすぎたから今日は絶食」は反動を生みます。前後2〜3日の合計で調整するくらいがちょうどいいです。" },
            ].map((item) => (
              <div key={item.title} className="bg-green-50 rounded-xl p-4 border border-green-100">
                <p className="font-bold text-green-700 text-sm mb-1">✓ {item.title}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="border-green-100" />

      <section>
        <h2 id="experience" className="text-xl font-bold text-green-700 mb-4 pb-2 border-b border-green-100">
          禁止より条件付きのほうが続く
        </h2>
        <div className="space-y-4">
          <p>
            減量中のお酒は「やめる」から入りたくなりますが、付き合いの席で飲まないでいるのはストレスが大きく、
            <strong>反動でかえって飲む量が増える</strong>
            という流れになりやすいやり方です。長く続けることを考えるなら、禁止より条件を決めるほうが現実的です。
          </p>
          <p>
            条件は少ないほど守れます。たとえば次の3つだけに絞ります。
            <strong>①1杯目から蒸留酒系にする ②揚げ物は自分から頼まない ③締めには行かない</strong>
            。飲み会のたびに判断しなくて済むので、飲んだ週でも体重の動きが読みやすくなります。
          </p>
          <p>
            運営者が実際に2〜3ヶ月お酒をやめ、また飲むようになるまでの記録は
            <a href="/column/quit-drinking-diet" className="text-green-700 underline hover:no-underline">酒を2〜3ヶ月やめて分かったこと</a>
            にまとめています。
          </p>
          <p>
            3つのうち、数字への影響が大きいのは締めです。お酒の種類を変えるより、
            <strong>飲み終わったあとに1食分を丸ごと上乗せしない</strong>
            ほうが効きます。締めは時間帯が遅く、食べてすぐ寝ることになりがちなので、上乗せ分がそのまま残りやすくなります。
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
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">1.</span><span>アルコールは約<strong>7kcal/g</strong>。エンプティカロリー＝ゼロカロリーではない</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">2.</span><span><strong>糖質ゼロでもカロリーはある</strong>。ただし同じ純アルコール量なら、ウイスキー・焼酎はビールよりカロリーが約3割低い</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">3.</span><span>目安は<strong>1日の純アルコール20g程度</strong>（ビール中1杯・ハイボール2杯）。女性はこれより少なめに</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">4.</span><span>差がつくのは酒より<strong>揚げ物と締め</strong>。同じ3杯でも約1,250kcal変わる</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">5.</span><span>最初に<strong>タンパク質と野菜</strong>を頼み、水を挟みながら飲む</span></li>
            <li className="flex gap-2 text-sm"><span className="font-bold text-green-700 shrink-0">6.</span><span>翌日は<strong>水分とタンパク質</strong>をしっかりとる。絶食で取り返そうとしない</span></li>
          </ol>
          <p>
            完全にやめるより、条件を決めて付き合うほうが結果的に長続きします。まずは次の飲み会で「1杯目に何を頼むか」と「締めに行かない」の2つだけ決めてみてください。
          </p>
          <p>
            自分の1日の目標カロリーが分かっていれば、飲み会に何kcal使えるかも計算できます。サクメシで今の必要カロリーを出しておくと、調整しやすくなります。
          </p>
        </div>
      </section>
    </ColumnShell>
  );
}

/** Causal paths: three of the four effects of drinking lead to eating more non-alcohol food. */
function AlcoholPathDiagram() {
  const boxes = [
    { y: 20, label: "ほかの代謝が後回し", path: false },
    { y: 96, label: "食欲が増す", path: true },
    { y: 172, label: "判断力が落ちる", path: true },
    { y: 248, label: "睡眠が浅くなる", path: true },
  ];
  return (
    <svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <marker id="alc-path-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>
      <rect x="16" y="125" width="110" height="70" rx="12" fill="#2E7D32" />
      <text x="71" y="168" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#FFFFFF">飲酒</text>
      {boxes.map((b) => (
        <g key={b.label}>
          <line x1="126" y1="160" x2="166" y2={b.y + 28} stroke="#9CA3AF" strokeWidth="2" markerEnd="url(#alc-path-arrow)" />
          <rect
            x="170"
            y={b.y}
            width="250"
            height="56"
            rx="10"
            fill={b.path ? "#E8F5E9" : "#F3F4F6"}
            stroke={b.path ? "#4CAF50" : "#9CA3AF"}
            strokeWidth="2"
          />
          <text x="295" y={b.y + 35} textAnchor="middle" fontSize="20" fill="#374151">{b.label}</text>
        </g>
      ))}
      <path d="M432 96 H448 V304 H432" fill="none" stroke="#F57C00" strokeWidth="3" />
      <line x1="448" y1="200" x2="466" y2="200" stroke="#F57C00" strokeWidth="3" />
      <rect x="470" y="150" width="154" height="100" rx="12" fill="#FFFFFF" stroke="#F57C00" strokeWidth="3" />
      <text x="547" y="193" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#F57C00">酒以外を</text>
      <text x="547" y="225" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#F57C00">食べすぎる</text>
    </svg>
  );
}

/** Stacked columns comparing the two drinking-party patterns from the simulation above. */
function DrinkingPartyDiagram() {
  return (
    <svg viewBox="0 0 640 460" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <marker id="alc-diff-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#374151" />
        </marker>
      </defs>
      {/* baseline */}
      <line x1="80" y1="400" x2="480" y2="400" stroke="#9CA3AF" strokeWidth="2" />

      {/* usual pattern: 600 + 700 + 600 = 1,900 kcal (0.16 px/kcal) */}
      <rect x="110" y="304" width="140" height="96" fill="#4CAF50" />
      <text x="180" y="345" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFFFFF">酒（3杯）</text>
      <text x="180" y="370" textAnchor="middle" fontSize="18" fill="#FFFFFF">600</text>
      <rect x="110" y="192" width="140" height="112" fill="#F57C00" stroke="#FFFFFF" strokeWidth="2" />
      <text x="180" y="242" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFFFFF">揚げ物</text>
      <text x="180" y="267" textAnchor="middle" fontSize="18" fill="#FFFFFF">700</text>
      <rect x="110" y="96" width="140" height="96" fill="#F57C00" stroke="#FFFFFF" strokeWidth="2" />
      <text x="180" y="138" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFFFFF">締め</text>
      <text x="180" y="163" textAnchor="middle" fontSize="18" fill="#FFFFFF">600</text>
      <text x="180" y="80" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#374151">約1,900kcal</text>

      {/* adjusted pattern: 210 + 440 = 650 kcal */}
      <rect x="310" y="366" width="140" height="34" fill="#4CAF50" />
      <text x="380" y="390" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFFFFF">酒 210</text>
      <rect x="310" y="296" width="140" height="70" fill="#E8F5E9" stroke="#4CAF50" strokeWidth="2" />
      <text x="380" y="325" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#2E7D32">おつまみ</text>
      <text x="380" y="350" textAnchor="middle" fontSize="18" fill="#2E7D32">440</text>
      <text x="380" y="252" textAnchor="middle" fontSize="16" fill="#9CA3AF">締めなし</text>
      <text x="380" y="282" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#2E7D32">約650kcal</text>

      {/* difference */}
      <line x1="250" y1="96" x2="500" y2="96" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="5 5" />
      <line x1="450" y1="296" x2="500" y2="296" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="5 5" />
      <line x1="490" y1="104" x2="490" y2="288" stroke="#374151" strokeWidth="2" markerStart="url(#alc-diff-arrow)" markerEnd="url(#alc-diff-arrow)" />
      <text x="504" y="186" fontSize="20" fill="#374151">差は約</text>
      <text x="504" y="214" fontSize="20" fontWeight="bold" fill="#374151">1,250kcal</text>

      <text x="180" y="432" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#374151">よくある</text>
      <text x="380" y="432" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#374151">整えた</text>
    </svg>
  );
}
