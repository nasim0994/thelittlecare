import type { IPaymentMethod } from "@/interface/accounts/paymentMethodInterface";
import { useGetAllPaymentMethodQuery } from "@/redux/features/accounts/paymentMethodApi";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function BankBalance() {
  const { data } = useGetAllPaymentMethodQuery({});
  const methods = data?.data || [];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-neutral">Bank Balances</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {methods?.map((method: IPaymentMethod) => (
          <div
            key={method?._id}
            className="space-y-2 border rounded-lg p-4 shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-neutral">
                {method?.name}
              </h2>
              <span
                className={`px-3 py-1 text-xs rounded-full ${
                  method?.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                } font-medium`}
              >
                {method?.isActive ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-neutral">Type:</span>
              <span className="text-neutral-content capitalize">
                {method?.type}
              </span>
            </div>

            {method?.accNumber && (
              <div className="flex justify-between text-sm">
                <span className="text-neutral">Account No:</span>
                <span className="text-neutral-content">
                  {method?.accNumber}
                </span>
              </div>
            )}

            {method?.accHolderName && (
              <div className="flex justify-between text-sm">
                <span className="text-neutral">Account Holder:</span>
                <span className="text-neutral-content">
                  {method?.accHolderName}
                </span>
              </div>
            )}

            <div className="flex justify-between mt-3 border-t pt-3">
              <span className="text-neutral">Balance:</span>
              <span className="font-bold text-lg text-green-600">
                {currencyFormatter(method?.balance)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
