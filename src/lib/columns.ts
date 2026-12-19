export type ColumnCategory = "basics" | "meals" | "eating-out" | "habits" | "trouble";

/** Display order and copy for the /column index. */
export const COLUMN_CATEGORIES: {
  id: ColumnCategory;
  label: string;
  emoji: string;
  description: string;
}[] = [
  {
    id: "basics",
    label: "カロリー・栄養の基本",
    emoji: "📊",
    description: "必要なカロリーとPFC、タンパク質の量など、食事管理の土台になる数字の話",
  },
  {
    id: "meals",
    label: "献立・食材選び",
    emoji: "🍱",
    description: "痩せやすい食材、作り置き、減量期・増量期の1週間の献立例",
  },
  {
    id: "eating-out",
    label: "外食・コンビニ・お酒",
    emoji: "🏪",
    description: "自炊できない日や飲み会がある日でも、崩れにくい選び方",
  },
  {
    id: "habits",
    label: "食べ方・生活習慣",
    emoji: "⏰",
    description: "食べる順番・時間・空腹との付き合い方、睡眠や運動との組み合わせ",
  },
  {
    id: "trouble",
    label: "停滞期・体重の悩み",
    emoji: "📉",
    description: "体重が落ちない・増えた・戻った。年代や体のリズムによる違いも",
  },
];

export interface ColumnMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** set when the article is substantially revised; drives the byline and sitemap */
  updated?: string;
  emoji: string;
  /** groups the article on the /column index */
  category: ColumnCategory;
  /** slugs of related columns shown at the bottom of the article */
  related: string[];
}

export const COLUMNS: ColumnMeta[] = [
  {
    slug: "lowcarb-vs-lowfat",
    title: "低糖質と低脂質、結局どっちがいいの？",
    description: "低糖質と低脂質のメリット・デメリットと選び方を解説",
    date: "2026-03-20",
    updated: "2026-09-13",
    emoji: "🥗",
    category: "basics",
    related: ["pfc-calculation", "boost-metabolism", "diet-plateau"],
  },
  {
    slug: "pfc-calculation",
    title: "PFCバランスの計算方法を分かりやすく解説！",
    description: "ダイエット初心者でも5分で分かるPFC計算の4ステップと早見表",
    date: "2026-03-20",
    updated: "2026-09-23",
    emoji: "📊",
    category: "basics",
    related: ["daily-calories", "lowcarb-vs-lowfat", "protein-intake"],
  },
  {
    slug: "diet-snacks",
    title: "ダイエット中の間食、何食べていい？太らないおやつの選び方",
    description: "目的別のおすすめ間食とコンビニで買えるダイエットおやつを紹介",
    date: "2026-03-21",
    updated: "2026-09-13",
    emoji: "🥜",
    category: "meals",
    related: ["appetite-control", "convenience-diet", "alcohol-diet"],
  },
  {
    slug: "boost-metabolism",
    title: "基礎代謝を上げる食事とは？痩せやすい体を作る食べ方",
    description: "食事で基礎代謝を上げる5つのポイントとやってはいけない食事法",
    date: "2026-03-29",
    emoji: "🔥",
    category: "basics",
    related: ["no-exercise-diet", "gut-health-diet", "protein-intake"],
  },
  {
    slug: "convenience-diet",
    title: "コンビニで買えるダイエット飯の選び方",
    description: "セブン・ファミマ・ローソン別おすすめ商品と避けるべき商品を徹底解説",
    date: "2026-05-09",
    updated: "2026-08-08",
    emoji: "🏪",
    category: "eating-out",
    related: ["diet-foods", "meal-prep", "meal-delivery-diet"],
  },
  {
    slug: "workout-meal-timing",
    title: "筋トレ前後の食事タイミング｜何をいつ食べるか完全解説",
    description: "トレーニング前後に何をいつ食べるか、プロテインのタイミングも解説",
    date: "2026-05-09",
    updated: "2026-08-08",
    emoji: "💪",
    category: "habits",
    related: ["protein-intake", "pfc-calculation", "boost-metabolism"],
  },
  {
    slug: "eating-order",
    title: "食べる順番ダイエット｜血糖値を抑えて太りにくい食べ方",
    description: "野菜→タンパク質→炭水化物の順番で血糖値スパイクを防ぐ方法",
    date: "2026-05-09",
    updated: "2026-10-10",
    emoji: "🥢",
    category: "habits",
    related: ["gi-index", "eating-out", "gut-health-diet"],
  },
  {
    slug: "eating-out",
    title: "外食でも太らない食べ方｜定食・ラーメン・居酒屋シーン別",
    description: "外食中でもダイエットを続けるためのシーン別メニュー選びガイド",
    date: "2026-05-09",
    updated: "2026-08-08",
    emoji: "🍽️",
    category: "eating-out",
    related: ["late-night-meal", "alcohol-diet", "convenience-diet"],
  },
  {
    slug: "no-rebound",
    title: "リバウンドしない食習慣｜落とした体重を維持する方法",
    description: "なぜリバウンドが起きるのか、維持期の食事の考え方と習慣化のポイント",
    date: "2026-05-09",
    updated: "2026-09-13",
    emoji: "⚖️",
    category: "trouble",
    related: ["lose-3kg-month", "diet-plateau", "sleep-diet"],
  },
  {
    slug: "alcohol-diet",
    title: "お酒を飲んでも太らない方法は？焼酎・ウイスキーの選び方と量の目安",
    description: "量・種類・おつまみの3つで太りにくくする。ウイスキー・焼酎の向き不向きと飲み方ルール",
    date: "2026-05-09",
    updated: "2026-12-19",
    emoji: "🍺",
    category: "eating-out",
    related: ["quit-drinking-diet", "eating-out", "diet-snacks"],
  },
  {
    slug: "gut-health-diet",
    title: "腸活×ダイエット｜食物繊維・発酵食品で痩せやすい体に",
    description: "腸内環境を整えて代謝を上げる食物繊維・発酵食品の摂り方を解説",
    date: "2026-05-09",
    updated: "2026-08-08",
    emoji: "🌿",
    category: "habits",
    related: ["eating-order", "boost-metabolism", "water-intake"],
  },
  {
    slug: "protein-intake",
    title: "タンパク質は1日何グラム？男女別の推奨量とプロテインの活用法",
    description: "厚労省の男女・年代別の推奨量、減量中の体重別の目安、プロテインは1日何杯までかを解説",
    date: "2026-07-19",
    updated: "2026-12-12",
    emoji: "🍗",
    category: "basics",
    related: ["pfc-calculation", "workout-meal-timing", "meal-prep"],
  },
  {
    slug: "diet-plateau",
    title: "ダイエットで体重が減らないのは停滞期？原因チェックと対処法",
    description: "体重が減らない原因を停滞期とそれ以外に分けて見分け方と対処を解説",
    date: "2026-07-19",
    updated: "2026-12-19",
    emoji: "⛰️",
    category: "trouble",
    related: ["lose-3kg-month", "salt-swelling", "no-rebound"],
  },
  {
    slug: "sleep-diet",
    title: "睡眠とダイエットの関係｜寝不足だと太るって本当？",
    description: "睡眠不足が食欲ホルモンに与える影響と、痩せるための睡眠習慣を解説",
    date: "2026-07-19",
    updated: "2026-09-13",
    emoji: "😴",
    category: "habits",
    related: ["late-night-meal", "appetite-control", "boost-metabolism"],
  },
  {
    slug: "water-intake",
    title: "ダイエット中の水分補給｜水は1日どれくらい飲めばいい？",
    description: "水分摂取が代謝・食欲に与える影響と、無理なく飲む量を増やすコツ",
    date: "2026-07-19",
    updated: "2026-09-13",
    emoji: "💧",
    category: "basics",
    related: ["salt-swelling", "boost-metabolism", "gut-health-diet"],
  },
  {
    slug: "meal-prep",
    title: "作り置きダイエット｜週末2時間で平日5日を乗り切る",
    description: "挫折しない作り置きの始め方・おすすめおかず・保存のコツを解説",
    date: "2026-07-19",
    updated: "2026-08-08",
    emoji: "🍱",
    category: "meals",
    related: ["diet-foods", "convenience-diet", "meal-delivery-diet"],
  },
  {
    slug: "diet-over-40",
    title: "40代からのダイエット｜若い頃と同じやり方が通用しない理由",
    description: "代謝が落ちた40代が無理なく痩せるための食事戦略を実体験ベースで解説",
    date: "2026-07-19",
    updated: "2026-09-13",
    emoji: "👔",
    category: "trouble",
    related: ["boost-metabolism", "sleep-diet", "protein-intake"],
  },
  {
    slug: "female-cycle-diet",
    title: "生理周期とダイエット｜痩せやすい時期・停滞する時期を知る",
    description: "ホルモンの波に合わせた無理しない食事管理の考え方を解説",
    date: "2026-07-19",
    updated: "2026-08-08",
    emoji: "🌸",
    category: "trouble",
    related: ["diet-plateau", "sleep-diet", "diet-snacks"],
  },
  {
    slug: "gi-index",
    title: "GI値一覧表｜主食・果物・お菓子・飲み物の目安と太りにくい選び方",
    description: "約45品目のGI値一覧表と低GI・高GIの区分、置き換え例、GI値だけに頼らない注意点を解説",
    date: "2026-07-19",
    updated: "2026-11-07",
    emoji: "🍚",
    category: "basics",
    related: ["eating-order", "lowcarb-vs-lowfat", "convenience-diet"],
  },
  {
    slug: "intermittent-fasting",
    title: "16時間断食の効果は？1ヶ月で何キロ痩せるかの目安と正しいやり方",
    description: "16時間断食の効果を冷静に検証。1ヶ月で何キロ痩せるかの早見表、効果が出るまでの期間、痩せない理由を解説",
    date: "2026-07-19",
    updated: "2026-11-01",
    emoji: "⏰",
    category: "habits",
    related: ["eating-order", "diet-plateau", "lowcarb-vs-lowfat"],
  },
  {
    slug: "appetite-control",
    title: "食欲・空腹を抑える方法｜我慢しない7つのコツと食べ物一覧",
    description: "今すぐ空腹を抑える3ステップと低カロリーの食べ物一覧、食欲が止まらない原因別の対策を解説",
    date: "2026-07-25",
    updated: "2026-10-18",
    emoji: "🧠",
    category: "habits",
    related: ["diet-snacks", "gi-index", "sleep-diet"],
  },
  {
    slug: "no-exercise-diet",
    title: "運動なしで痩せる？食事だけダイエットの現実的なやり方",
    description: "運動する時間がない人向けに、食事だけで痩せる進め方とデメリット対策を解説",
    date: "2026-07-25",
    updated: "2026-09-13",
    emoji: "🚶",
    category: "habits",
    related: ["daily-calories", "pfc-calculation", "meal-prep"],
  },
  {
    slug: "salt-swelling",
    title: "体重が一晩で2kg増えた｜むくみと塩分の関係を正しく理解する",
    description: "急な体重増の正体は水分。塩分1gで約110gの水を溜める計算と翌日のリセット方法を解説",
    date: "2026-07-25",
    updated: "2026-11-29",
    emoji: "🧂",
    category: "trouble",
    related: ["water-intake", "diet-plateau", "convenience-diet"],
  },
  {
    slug: "daily-calories",
    title: "1日の摂取・消費カロリーの目安｜自分に必要な数字の出し方",
    description: "成人男女の1日の消費カロリー（厚労省・年代別）と、自分の摂取カロリーを出す3ステップ、減らしすぎの危険ラインを解説",
    date: "2026-07-26",
    updated: "2026-11-29",
    emoji: "🔢",
    category: "basics",
    related: ["pfc-calculation", "lose-3kg-month", "no-exercise-diet"],
  },
  {
    slug: "lose-3kg-month",
    title: "1ヶ月で3kg痩せるには？必要な数字と現実的なペース",
    description: "3kg減に必要な赤字カロリーを計算し、体重別に無理のないペースかどうかを判定する",
    date: "2026-07-26",
    emoji: "📅",
    category: "basics",
    related: ["daily-calories", "diet-plateau", "no-rebound"],
  },
  {
    slug: "diet-foods",
    title: "痩せる食材リスト｜スーパーで買える定番をカテゴリ別に",
    description: "低カロリー高タンパクの主菜食材から主食・間食まで、迷ったら選べる定番をまとめて紹介",
    date: "2026-07-26",
    emoji: "🛒",
    category: "meals",
    related: ["convenience-diet", "protein-intake", "meal-prep"],
  },
  {
    slug: "late-night-meal",
    title: "夜遅い食事で太らない方法｜帰宅が22時以降の人へ",
    description: "夜遅く食べると太る理由と、分食・メニュー選び・翌朝の調整で現実的に対処する方法",
    date: "2026-07-26",
    emoji: "🌙",
    category: "eating-out",
    related: ["sleep-diet", "convenience-diet", "appetite-control"],
  },
  {
    slug: "slow-weight-gain",
    title: "太るのは、一晩ではない｜25kg増を1日あたりに割ってみた",
    description:
      "運営者が92kgになるまでの25kg増を1日あたりのカロリーに割り戻すと約53kcal。じわじわ太る仕組みと、同じ計算が減量にも効く話を実体験から解説します。",
    date: "2026-08-29",
    emoji: "📉",
    category: "trouble",
    related: ["daily-calories", "no-rebound", "lose-3kg-month"],
  },
  {
    slug: "eating-out-92kg",
    title: "92kgのとき、外食で何を食べていたか｜メニューより回数が変わった話",
    description:
      "運営者が92kgだった頃の外食メニューを書き出してカロリーを積み上げ、「選び方で削れる量」と「回数で削れる量」を比較します。昼を作り置き弁当に置き換えた実例つき。",
    date: "2026-09-05",
    emoji: "🍱",
    category: "eating-out",
    related: ["eating-out", "slow-weight-gain", "convenience-diet"],
  },
  {
    slug: "chicken-bento-1year",
    title: "同じ鶏むね弁当を1年続けている。飽きなかった理由は味ではなかった",
    description:
      "低温調理の鶏むね弁当を1年続けた実数と、加熱で不安になった話",
    date: "2026-09-06",
    emoji: "🐔",
    category: "meals",
    related: ["meal-prep", "eating-out-92kg", "meal-delivery-diet"],
  },
  {
    slug: "scale-vs-mirror",
    title: "運動なしで体重は落ちた。鏡が変わったのは半年以上あとだった",
    description:
      "最初の1〜3ヶ月は運動ゼロで3〜5kg。見た目が変わるまでの実際の時間",
    date: "2026-09-13",
    emoji: "🪞",
    category: "trouble",
    related: ["no-exercise-diet", "slow-weight-gain", "protein-intake"],
  },
  {
    slug: "weight-weekly-average",
    title: "毎朝の体重に一喜一憂して、昼を抜いていた｜週平均に変えるまで",
    description:
      "毎朝の体重が増えていると昼を抜き、夕方に反動で食べていた頃の話。1日で増えた1kgが脂肪ではありえないことを当時の実数で計算します。",
    date: "2026-09-19",
    emoji: "🧮",
    category: "trouble",
    related: ["salt-swelling", "no-rebound", "diet-plateau"],
  },
  {
    slug: "quit-drinking-diet",
    title: "酒を2〜3ヶ月やめて分かったこと｜いまは週4回飲んでも戻っていない",
    description:
      "運営者が大会準備で2〜3ヶ月だけ完全に断酒した実体験。効いたのは酒のカロリーではなく、酒が連れてくる食事の連鎖でした。維持期のいまの飲み方を実数で比較します。",
    date: "2026-09-20",
    emoji: "🥃",
    category: "eating-out",
    related: ["alcohol-diet", "eating-out-92kg", "no-rebound"],
  },
  {
    slug: "cutting-meal-plan",
    title: "減量期の食事メニュー｜会社員が平日続けられる1週間の献立例",
    description:
      "平日の朝・昼・間食は固定、夜は主菜だけ日替わり。飲み会のある1週間の献立例とカロリーの合計、弁当にできない日の代わりまで、会社員向けに数字で組み立てます。",
    date: "2026-10-03",
    emoji: "🍱",
    category: "meals",
    related: ["bulking-meal-plan", "daily-calories", "meal-prep"],
  },
  {
    slug: "bulking-meal-plan",
    title: "増量期の食事メニュー｜太りすぎない会社員の1週間の献立例",
    description:
      "増量期は維持カロリー＋300kcalで十分。減量期の型に主食を足す形で、食が細い会社員でも入る1日の型と筋トレ週3回の1週間の献立例、太りすぎていないかの確かめ方をまとめます。",
    date: "2026-10-04",
    emoji: "🍙",
    category: "meals",
    related: ["cutting-meal-plan", "protein-intake", "workout-meal-timing"],
  },
  {
    slug: "cheat-day",
    title: "チートデイは意味ある？頻度・量・翌日の体重増の正体と戻し方",
    description: "1回で1週間の赤字がどれだけ消えるかを計算。頻度と量の目安、何を食べるか、翌日に体重が増える理由と戻し方",
    date: "2026-11-03",
    emoji: "🍰",
    category: "trouble",
    related: ["diet-plateau", "weight-weekly-average", "salt-swelling"],
  },
  {
    slug: "meal-delivery-diet",
    title: "ダイエットに宅食は高い？1食約1,400円を自炊・コンビニと比べて分かる「使うべき人」",
    description: "自炊・コンビニ弁当と、高たんぱくの宅食（約1,400円）・おかずだけの宅食（約560円）を1食あたりの費用と手間で比較。向いている人、選ぶときの5つのチェック項目",
    date: "2026-11-08",
    updated: "2026-11-21",
    emoji: "🍱",
    category: "meals",
    related: ["chicken-bento-1year", "cutting-meal-plan", "convenience-diet"],
  },
];

export function getColumn(slug: string): ColumnMeta | undefined {
  return COLUMNS.find((c) => c.slug === slug);
}

/** COLUMNS sorted by date descending (newest first), stable for same-date entries */
export function columnsByDateDesc(): ColumnMeta[] {
  return [...COLUMNS].sort((a, b) => b.date.localeCompare(a.date));
}

/** COLUMNS grouped by category in COLUMN_CATEGORIES order, newest first within each */
export function columnsByCategory() {
  const sorted = columnsByDateDesc();
  return COLUMN_CATEGORIES.map((category) => ({
    ...category,
    columns: sorted.filter((c) => c.category === category.id),
  }));
}

/** "Start here" reading path shown at the top of /column, in reading order. */
export const STARTER_COLUMNS: { slug: string; step: string }[] = [
  { slug: "daily-calories", step: "自分に必要なカロリーを知る" },
  { slug: "pfc-calculation", step: "何をどれだけ食べるかを決める" },
  { slug: "diet-foods", step: "実際に買って食べるものを選ぶ" },
  { slug: "diet-plateau", step: "体重が落ちなくなったときの対処" },
];

export function starterColumns(): (ColumnMeta & { step: string })[] {
  return STARTER_COLUMNS.flatMap(({ slug, step }) => {
    const column = getColumn(slug);
    return column ? [{ ...column, step }] : [];
  });
}

export function getRelatedColumns(slug: string): ColumnMeta[] {
  const current = getColumn(slug);
  const slugs = current?.related ?? [];
  const related = slugs
    .map((s) => getColumn(s))
    .filter((c): c is ColumnMeta => Boolean(c));
  if (related.length > 0) return related;
  return columnsByDateDesc()
    .filter((c) => c.slug !== slug)
    .slice(0, 3);
}
