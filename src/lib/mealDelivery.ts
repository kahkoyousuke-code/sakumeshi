// ── 宅食（ASP アフィリエイト） ──────────────────────────────
// 結果ページの「7日間の食事メニュー」直後に出す。献立を見て「毎日作るのは大変」と
// 感じた人向け。1件あたりの報酬が数千円と高く、少ない PV でも収益になる。
// url が空の案件は表示しない（提携審査待ちの案件を先に登録しておける）。
// 全件 url が空ならセクションごと非表示。

import type { Goal } from "./types";

export interface MealDeliveryService {
  /** React key 用 */
  id: string;
  /** 表示名 */
  name: string;
  /** 絵文字アイコン */
  emoji: string;
  /** 一言メリット（30文字以内目安） */
  detail: string;
  /** 結果ページで目標に合わせて出す一言。数値は各公式サイトで確認したものだけ（2026年11月時点） */
  goalDetail: Record<Goal, string>;
  /** ASP の広告リンク（A8.net / afb の管理画面で発行したもの）。空なら非表示 */
  url: string;
  /** ASP のインプレッション計測用 1x1 画像の src（任意） */
  pixel?: string;
}

export const MEAL_DELIVERY_SERVICES: MealDeliveryService[] = [
  {
    id: "muscle-deli",
    name: "マッスルデリ",
    emoji: "💪",
    detail: "高タンパクの宅食。筋トレ・減量中の食事管理に",
    goalDetail: {
      lose: "減量向けは2種類。LEAN は1食350〜450kcal・たんぱく質30g以上、MAINTAIN は450〜550kcal・35g以上。主食入り",
      maintain: "MAINTAIN は1食450〜550kcal・たんぱく質35g以上。主食入り",
      gain: "増量向けの GAIN は1食550〜750kcal・たんぱく質50g以上。主食入り",
    },
    url: "https://px.a8.net/svt/ejp?a8mat=3HGD1K+D0KDKY+4CPY+5YRHE",
    pixel: "https://www17.a8.net/0.gif?a8mat=3HGD1K+D0KDKY+4CPY+5YRHE",
  },
  {
    id: "watami-direct",
    name: "ワタミの宅食ダイレクト",
    emoji: "🥢",
    detail: "管理栄養士が設計した冷凍おかず。ごはんの量は自分で決められる",
    goalDetail: {
      lose: "「いつでも三菜」は、おかずだけで1食平均約250kcal・たんぱく質約12g。ごはんの量は自分で決められる",
      maintain: "「いつでも三菜」は、おかずだけで1食平均約250kcal・たんぱく質約12g。いつもの量のごはんに合わせやすい",
      gain: "「いつでも三菜」は、おかずだけで1食平均約250kcal・たんぱく質約12g。増量中は、ごはんとたんぱく質のおかずを足すのが前提",
    },
    url: "https://px.a8.net/svt/ejp?a8mat=4BGLS3+2J3K1U+3YYE+BX3J6",
    pixel: "https://www18.a8.net/0.gif?a8mat=4BGLS3+2J3K1U+3YYE+BX3J6",
  },
  {
    id: "nosh",
    name: "nosh（ナッシュ）",
    emoji: "🍱",
    detail: "糖質控えめの冷凍弁当。レンジで温めるだけ",
    goalDetail: {
      lose: "糖質控えめの冷凍弁当。レンジで温めるだけ",
      maintain: "糖質控えめの冷凍弁当。レンジで温めるだけ",
      gain: "糖質控えめの冷凍弁当。レンジで温めるだけ",
    },
    url: "",
  },
];

/** 宅食枠の見出しと導入文。目標が分からない場所（コラム末尾）では DEFAULT を使う */
export interface MealDeliveryCopy {
  title: string;
  lead: string;
}

export const DEFAULT_MEAL_DELIVERY_COPY: MealDeliveryCopy = {
  title: "作れない日は宅食に頼る",
  lead: "忙しい日は、届いた冷凍弁当を温めるだけでも大丈夫です。",
};

export const GOAL_MEAL_DELIVERY_COPY: Record<Goal, MealDeliveryCopy> = {
  lose: {
    title: "作れない日は、量の決まった1食に頼る",
    lead: "献立どおりに作れない日は、1食だけ、カロリーが表示された冷凍の宅食に置き換える手もあります。",
  },
  maintain: {
    title: "作れない日は宅食に頼る",
    lead: "忙しい日は、献立の1食を冷凍の宅食に置き換える手もあります。",
  },
  gain: {
    title: "作れない日も食べる量を落とさない",
    lead: "増量中は、1食抜くと1日のカロリーが足りなくなりがちです。冷凍庫に宅食を置いておくと、作れない日も食事を抜かずに済みます。",
  },
};

export function activeMealDeliveryServices(): MealDeliveryService[] {
  return MEAL_DELIVERY_SERVICES.filter((s) => s.url);
}
