import { USD_MXN_RATE } from "../config/pricing";

export function formatPrice(price, currency) {
  const sourcePrice = Number(price);
  const value = currency === "USD" ? sourcePrice / USD_MXN_RATE : sourcePrice;
  const hasCents = Math.round(value * 100) % 100 !== 0;
  const digits = currency === "USD" || hasCents ? 2 : 0;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "es-MX", { style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}
