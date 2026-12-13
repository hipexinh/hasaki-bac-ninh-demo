import type { Product, SkinType, Sku } from './catalog';

const recipes = {
  cleansing: { name: 'Làm sạch kép', steps: ['Tẩy trang', 'Bông tẩy trang', 'Rửa mặt'], pools: ['face-02', 'accessory-01', 'face-01'] },
  daytime: { name: 'Dưỡng da ban ngày', steps: ['Rửa mặt', 'Dưỡng ẩm', 'Chống nắng'], pools: ['face-01', 'face-04', 'face-03'] },
  evening: { name: 'Chăm sóc buổi tối', steps: ['Tẩy trang', 'Tinh chất', 'Dưỡng ẩm'], pools: ['face-02', 'face-05', 'face-04'] },
};
export type ComboId = keyof typeof recipes;
export const comboIds = Object.keys(recipes) as ComboId[];
export const comboSteps = (id: ComboId) => recipes[id].steps;

export interface Combo {
  id: ComboId;
  name: string;
  percent: number;
  active: boolean;
  pools: string[][];
}

export function defaultCombos(): Combo[] {
  return comboIds.map((id) => ({
    id, name: recipes[id].name, percent: 10, active: true,
    pools: recipes[id].pools.map((first) => {
      const [group, number] = first.split('-');
      return [0, 5, 10, 15].map((offset) => `${group}-${String(Number(number) + offset).padStart(2, '0')}`);
    }),
  }));
}

export interface AppliedCombo {
  id: ComboId;
  name: string;
  count: number;
  discount: number;
}

type PriceLine = { skuId: string; productId: string; price: number; quantity: number };

export function priceCombos(lines: PriceLine[], combos: Combo[]) {
  const cart = lines.map((line) => ({ ...line, remaining: line.quantity, discount: 0 }));
  const sorted = [...cart].sort((a, b) => a.price - b.price || a.skuId.localeCompare(b.skuId));
  const applied: AppliedCombo[] = [];
  for (const id of comboIds) {
    const combo = combos.find((entry) => entry.id === id && entry.active);
    if (!combo) continue;
    const pools = combo.pools.map((pool) => sorted.filter((line) => pool.includes(line.productId)));
    const summary: AppliedCombo = { id, name: combo.name, count: 0, discount: 0 };
    while (true) {
      const set = pools.map((pool) => pool.find((line) => line.remaining > 0));
      if (!set.every((line) => line !== undefined)) break;
      let partial = 0;
      let allocated = 0;
      for (const line of set) {
        line.remaining -= 1;
        partial += line.price;
        const netDiscount = Math.round(partial * combo.percent / 100);
        line.discount += netDiscount - allocated;
        allocated = netDiscount;
      }
      summary.count += 1;
      summary.discount += allocated;
    }
    if (summary.count) applied.push(summary);
  }
  return { cart, applied };
}

interface ComboItem {
  sku: Sku;
  product: Product;
  step: string;
}

type ComboMatch = { combo: Combo } & (
  | { kind: 'available'; items: ComboItem[]; total: number }
  | { kind: 'overBudget'; minimum: number }
  | { kind: 'unavailable'; steps: string[] }
);

export function comboTotal(subtotal: number, percent: number) {
  return subtotal - Math.round(subtotal * percent / 100);
}

export function suggestCombo(
  combos: Combo[], products: Product[], skus: Sku[], rankedIds: string[], anchor: Sku,
  cart: { skuId: string; quantity: number }[], skinType: SkinType, budget?: number,
): ComboMatch | undefined {
  const quantities = new Map(cart.map((line) => [line.skuId, line.quantity]));
  const canAdd = (sku: Sku) => sku.active && (quantities.get(sku.id) ?? 0) < Math.min(99, sku.stock);
  const productsById = new Map(products.map((product) => [product.id, product]));
  const anchorProduct = productsById.get(anchor.productId);
  if (!anchorProduct) return undefined;
  const ranks = new Map(rankedIds.map((id, rank) => [id, rank]));
  const cheapest = new Map<string, Sku>();
  // For a given product, a more expensive SKU has the same rank and cannot improve the result.
  for (const sku of skus) {
    const current = cheapest.get(sku.productId);
    if (canAdd(sku) && (!current || sku.price < current.price || (sku.price === current.price && sku.id < current.id))) {
      cheapest.set(sku.productId, sku);
    }
  }
  let unavailable: ComboMatch | undefined;
  for (const id of comboIds) {
    const combo = combos.find((entry) => entry.id === id && entry.active && entry.pools.some((pool) => pool.includes(anchor.productId)));
    if (!combo) continue;
    const steps = comboSteps(id);
    const pools = combo.pools.map((pool, index): ComboItem[] => {
      const step = steps[index];
      if (pool.includes(anchor.productId)) return canAdd(anchor) ? [{ sku: anchor, product: anchorProduct, step }] : [];
      return pool.flatMap((productId) => {
        const product = productsById.get(productId);
        const sku = cheapest.get(productId);
        return sku && product?.skinTypes?.includes(skinType) ? [{ sku, product, step }] : [];
      });
    });
    const missing = steps.filter((_, index) => pools[index].length === 0);
    if (missing.length) {
      unavailable ??= { kind: 'unavailable', combo, steps: missing };
      continue;
    }
    let best: { items: ComboItem[]; total: number; rank: number; key: string } | undefined;
    let minimum = Infinity;
    const [first, second, third] = pools;
    for (const a of first) for (const b of second) for (const c of third) {
      const total = comboTotal(a.sku.price + b.sku.price + c.sku.price, combo.percent);
      minimum = Math.min(minimum, total);
      if (budget !== undefined && total > budget) continue;
      const items = [a, b, c];
      const rank = items.reduce((sum, item) => sum + (ranks.get(item.product.id) ?? rankedIds.length), 0);
      const key = items.map((item) => item.sku.id).join('|');
      if (!best || rank < best.rank || (rank === best.rank && (total < best.total || (total === best.total && key < best.key)))) {
        best = { items, total, rank, key };
      }
    }
    if (best) return { kind: 'available', combo, items: best.items, total: best.total };
    return { kind: 'overBudget', combo, minimum };
  }
  return unavailable;
}
