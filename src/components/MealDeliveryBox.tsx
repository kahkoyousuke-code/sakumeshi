import Link from "next/link";
import {
  activeMealDeliveryServices,
  DEFAULT_MEAL_DELIVERY_COPY,
  GOAL_MEAL_DELIVERY_COPY,
} from "@/lib/mealDelivery";
import type { Goal } from "@/lib/types";

// 宅食（ASP アフィリエイト）の広告枠。結果ページとコラム記事末尾で共通。
// 提携済みの案件が無ければ何も描画しない。ステマ規制のため「PR」表記は外さないこと。
// goal を渡すと（結果ページ）、文言が目標別になり、比較コラムへのリンクも出る。
export default function MealDeliveryBox({ className = "", goal }: { className?: string; goal?: Goal }) {
  const services = activeMealDeliveryServices();
  if (services.length === 0) return null;
  const copy = goal ? GOAL_MEAL_DELIVERY_COPY[goal] : DEFAULT_MEAL_DELIVERY_COPY;

  return (
    <section className={className}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-bold px-1.5 py-0.5 rounded border border-gray-400 text-gray-600">
          PR
        </span>
        <h3 className="text-lg font-semibold text-gray-700">🍱 {copy.title}</h3>
      </div>
      <p className="text-xs text-gray-600 mb-4">
        {copy.lead}
        <span className="whitespace-nowrap">※広告リンクを含みます</span>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service) => (
          <a
            key={service.id}
            href={service.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="relative flex items-start gap-3 bg-amber-50 rounded-xl p-3 border border-amber-100 hover:border-amber-300 transition-colors"
          >
            <span className="text-2xl leading-none mt-0.5">{service.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-amber-900">{service.name}</p>
              <p className="text-xs text-amber-700 mt-0.5">{goal ? service.goalDetail[goal] : service.detail}</p>
              <p className="text-xs font-bold text-amber-800 mt-2">公式サイトを見る →</p>
            </div>
            {service.pixel && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={service.pixel} width={1} height={1} alt="" className="absolute w-px h-px opacity-0" />
            )}
          </a>
        ))}
      </div>
      {goal && (
        <div className="mt-4 space-y-2">
          <p className="text-sm text-gray-600">
            1食あたりの費用や定期便の条件は、コラム
            <Link
              href="/column/meal-delivery-diet"
              className="text-[var(--primary)] font-semibold underline hover:no-underline"
            >
              「ダイエットに宅食は高い？」
            </Link>
            で比べています。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            ※宅食のメニューからは、フォームで選んだアレルギー・苦手な食材は除外されません。注文前に公式サイトで原材料を確認してください。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            ※カロリーとたんぱく質は、2026年11月時点の各公式サイトの記載をもとにしています（「いつでも三菜」の平均は、掲載メニューから運営者が計算）。実際の値はメニューによって異なります。
          </p>
        </div>
      )}
    </section>
  );
}
