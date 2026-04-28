export const currencyFormatter = (value: number, currency: string = "BDT") => {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
  }).format(value);

  if (currency === "BDT") {
    return `৳${formatted}`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "BDT",
    minimumFractionDigits: 0,
  }).format(value);
};
