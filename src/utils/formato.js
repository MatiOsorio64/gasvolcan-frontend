// 15990 -> "$15.990"
export const formatearPrecio = (n) =>
  '$' + String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
