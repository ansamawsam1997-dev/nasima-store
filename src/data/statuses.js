export const ORDER_STATUSES = [
  { key: 'pending',          label: 'قيد الانتظار',   icon: '⏳' },
  { key: 'confirmed',        label: 'تم التأكيد',     icon: '✅' },
  { key: 'preparing',        label: 'قيد التجهيز',    icon: '📦' },
  { key: 'ready',            label: 'جاهز للاستلام',  icon: '🟢' },
  { key: 'out_for_delivery', label: 'خرج للتوصيل',    icon: '🚚' },
  { key: 'delivered',        label: 'تم التوصيل',     icon: '🎉' },
  { key: 'cancelled',        label: 'ملغي',           icon: '❌' },
]

export const statusLabel = (key) =>
  ORDER_STATUSES.find((s) => s.key === key)?.label || key
