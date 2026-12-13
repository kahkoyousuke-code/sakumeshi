import { describe, it, expect } from "vitest";
import { activeMealDeliveryServices, MEAL_DELIVERY_SERVICES } from "./mealDelivery";

describe("activeMealDeliveryServices", () => {
  it("url が空の案件（提携審査待ち）を出さない", () => {
    const active = activeMealDeliveryServices();
    expect(active.every((s) => s.url !== "")).toBe(true);
    expect(active).toHaveLength(MEAL_DELIVERY_SERVICES.filter((s) => s.url !== "").length);
  });

  it("宅食コラムの比較表に載せている2社が有効になっている", () => {
    const ids = activeMealDeliveryServices().map((s) => s.id);
    expect(ids).toEqual(expect.arrayContaining(["muscle-deli", "watami-direct"]));
  });
});
