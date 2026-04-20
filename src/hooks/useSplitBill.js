import { useMemo } from 'react';

/**
 * useSplitBill — heavy split calculation, memoized by items + fee + taxRate
 *
 * Returns per-person breakdown:
 *   { uid, name, subtotal, deliveryShare, taxShare, total }[]
 *
 * Also returns grandTotal, grandSubtotal for the summary table.
 */
export function useSplitBill(items, deliveryFee = 0, taxRate = 0) {
  return useMemo(() => {
    if (!items?.length) return { rows: [], grandSubtotal: 0, grandTotal: 0 };

    // 1. Group items by user, accumulate subtotal
    const byUser = items.reduce((acc, item) => {
      const key = item.addedBy;
      if (!acc[key]) {
        acc[key] = { uid: key, name: item.addedByName, subtotal: 0, itemCount: 0 };
      }
      acc[key].subtotal   += item.price * item.quantity;
      acc[key].itemCount  += item.quantity;
      return acc;
    }, {});

    // 2. Grand subtotal (sum of all items)
    const grandSubtotal = Object.values(byUser).reduce((s, u) => s + u.subtotal, 0);
    if (grandSubtotal === 0) return { rows: [], grandSubtotal: 0, grandTotal: 0 };

    // 3. Per-person split
    const rows = Object.values(byUser).map((u) => {
      const share        = u.subtotal / grandSubtotal;          // proportional weight
      const deliveryShare = share * deliveryFee;
      const taxShare      = u.subtotal * taxRate;
      const total         = u.subtotal + deliveryShare + taxShare;
      return { ...u, share, deliveryShare, taxShare, total };
    });

    // 4. Grand total
    const grandTotal = grandSubtotal + deliveryFee + grandSubtotal * taxRate;

    return { rows, grandSubtotal, grandTotal };
  }, [items, deliveryFee, taxRate]);
}
