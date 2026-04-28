interface PriceDiscountProps {
  price: number;
  setPrice: (value: number) => void;
  discount: number;
  setDiscount: (value: number) => void;
  stock: number;
  setStock: (value: number) => void;
  isVariant: boolean;
  purchasePrice: number;
  setPurchasePrice: (value: number) => void;
  wholesalePrice: number;
  setWholesalePrice: (value: number) => void;
  discountType?: 'flat' | 'percentage';
  setDiscountType?: React.Dispatch<React.SetStateAction<'flat' | 'percentage'>>;
}

export default function PriceDiscount({
  price,
  setPrice,
  discount,
  setDiscount,
  stock,
  setStock,
  isVariant,
  purchasePrice,
  setPurchasePrice,
  wholesalePrice,
  setWholesalePrice,
  discountType,
  setDiscountType,
}: PriceDiscountProps) {
  return (
    <div className="mt-4 rounded border border-border p-4">
      <p>Price & Discount </p>

      <div className="mt-4 grid gap-4 grid-cols-2 md:grid-cols-4">
        <div>
          <label className="text-sm">Price *</label>
          <input
            type="number"
            onChange={(e) => setPrice(Number(e.target.value))}
            required
            disabled={isVariant}
            value={price}
          />
        </div>

        <div>
          <label className="text-sm">Purchase Price</label>
          <input
            type="number"
            onChange={(e) => setPurchasePrice(Number(e.target.value))}
            disabled={isVariant}
            value={purchasePrice}
          />
        </div>

        <div>
          <label className="text-sm">Wholesale Price</label>
          <input
            type="number"
            onChange={(e) => setWholesalePrice(Number(e.target.value))}
            disabled={isVariant}
            value={wholesalePrice}
          />
        </div>

        <div>
          <label className="text-sm">Stock *</label>
          <input
            type="number"
            onChange={(e) => setStock(Number(e.target.value))}
            required
            value={stock}
            disabled={isVariant}
          />
        </div>

        <div>
          <label className="text-sm">Discount</label>
          <input
            type="number"
            onChange={(e) => setDiscount(Number(e.target.value))}
            value={discount}
          />
        </div>

        <div>
          <label className="text-sm">Discount Type</label>
          <select
            value={discountType}
            onChange={(e) =>
              setDiscountType && setDiscountType(e.target.value as 'flat' | 'percentage')
            }
            className="w-full rounded border border-border px-3 py-2"
          >
            <option value="flat">Flat</option>
            <option value="percentage">Percentage</option>
          </select>
        </div>
      </div>
    </div>
  );
}
