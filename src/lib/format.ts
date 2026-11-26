const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-IN");

export function inr(value: number): string {
  return inrFormatter.format(Math.round(value));
}

export function num(value: number): string {
  return numberFormatter.format(Math.round(value));
}

export function decimal(value: number, places = 1): string {
  return value.toFixed(places);
}

export function percent(value: number, places = 1): string {
  return `${value.toFixed(places)}%`;
}
