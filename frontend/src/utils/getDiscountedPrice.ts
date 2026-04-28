export const getDiscountedPrice = (
  price: number,
  discount?: number,
  discountType?: "percentage" | "flat",
) => {
  if (!discount || discount <= 0) return Math.round(price);

  let finalPrice = price;

  if (discountType === "percentage") {
    finalPrice = price - (price * discount) / 100;
  }

  if (discountType === "flat") {
    finalPrice = price - discount;
  }

  return Math.max(Math.round(finalPrice), 0);
};
