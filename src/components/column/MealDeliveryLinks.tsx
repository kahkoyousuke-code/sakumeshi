import { activeMealDeliveryServices } from "@/lib/mealDelivery";

// 宅食コラムの比較表の直後に置く、公式サイトへの広告リンク。
// 記事末尾の MealDeliveryBox が計測ピクセルを出すので、ここでは出さない（表示回数の二重計上を避ける）。
// ステマ規制のため「PR」表記は外さないこと。
export default function MealDeliveryLinks({ ids }: { ids: string[] }) {
  const services = activeMealDeliveryServices().filter((s) => ids.includes(s.id));
  if (services.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
      <p className="text-xs text-gray-600 mb-3">
        <span className="font-bold px-1.5 py-0.5 mr-2 rounded border border-gray-300 text-gray-500 bg-white">
          PR
        </span>
        最新の価格とメニューは、公式サイトで確認できます。
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service) => (
          <a
            key={service.id}
            href={service.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex items-center justify-center text-center min-h-12 bg-white rounded-xl px-3 py-2 border border-amber-200 text-sm font-bold text-amber-900 hover:border-amber-400 transition-colors"
          >
            {service.name}の公式サイト →
          </a>
        ))}
      </div>
    </div>
  );
}
