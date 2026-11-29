import type { TResponse } from "@/interface/globalInterface";
import type { ICourierData } from "@/interface/orderInterface";
import { useCourierCheckMutation } from "@/redux/features/fraudCheck/fraudCheckApi";
import { useState } from "react";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";

export default function FraudChecker() {
  const [searchParams] = useSearchParams();
  const phone = searchParams.get("phone");
  const [selectedPhone, setSelectedPhone] = useState(phone || "");
  const [result, setResult] = useState<null | ICourierData>(null);

  const [courierCheck, { isLoading }] = useCourierCheckMutation();
  const handleCheck = async () => {
    const res = (await courierCheck({ phone: selectedPhone })) as TResponse;

    if (res?.data?.success) {
      setResult(res?.data?.data?.data);
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${
              res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Something went wrong!",
      );
      console.log(res);
    }
  };

  return (
    <div>
      <form className="md:w-1/2 mx-auto flex gap-2">
        <input
          type="text"
          defaultValue={phone || ""}
          onChange={(e) => setSelectedPhone(e.target.value)}
        />
        <button
          type="button"
          className="primary_btn whitespace-nowrap"
          onClick={handleCheck}
          disabled={isLoading}
        >
          {isLoading ? "Checking..." : "Check Fraud"}
        </button>
      </form>

      {result && (
        <div className="mt-4">
          <h3 className="text-center font-semibold text-lg">
            Details for {phone}
          </h3>

          <div className="mt-2 border border-border rounded-lg">
            <div className="relative overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    <th>Courier</th>
                    <th>Total</th>
                    <th>Success</th>
                    <th>Cancel</th>
                    <th>Ratio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <img
                        src={result?.pathao?.logo}
                        alt="pathao"
                        className="w-24"
                      />
                    </td>
                    <td>{result?.pathao?.total_parcel}</td>
                    <td>{result?.pathao?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.pathao?.cancelled_parcel}
                    </td>
                    <td>{result?.pathao?.success_ratio}%</td>
                  </tr>
                  <tr>
                    <td>
                      <img
                        src={result?.redx?.logo}
                        alt="redx"
                        className="w-24"
                      />
                    </td>
                    <td>{result?.redx?.total_parcel}</td>
                    <td>{result?.redx?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.redx?.cancelled_parcel}
                    </td>
                    <td>{result?.redx?.success_ratio}%</td>
                  </tr>
                  <tr>
                    <td>
                      <img
                        src={result?.steadfast?.logo}
                        alt="steadfast"
                        className="w-28"
                      />
                    </td>
                    <td>{result?.steadfast?.total_parcel}</td>
                    <td>{result?.steadfast?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.steadfast?.cancelled_parcel}
                    </td>
                    <td>{result?.steadfast?.success_ratio}%</td>
                  </tr>
                  <tr>
                    <td>
                      <img
                        src={result?.parceldex?.logo}
                        alt="parceldex"
                        className="w-24"
                      />
                    </td>
                    <td>{result?.parceldex?.total_parcel}</td>
                    <td>{result?.parceldex?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.parceldex?.cancelled_parcel}
                    </td>
                    <td>{result?.parceldex?.success_ratio}%</td>
                  </tr>
                  <tr>
                    <td>
                      <img
                        src={result?.paperfly?.logo}
                        alt="paperfly"
                        className="w-28"
                      />
                    </td>
                    <td>{result?.paperfly?.total_parcel}</td>
                    <td>{result?.paperfly?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.paperfly?.cancelled_parcel}
                    </td>
                    <td>{result?.paperfly?.success_ratio}%</td>
                  </tr>
                  <tr>
                    <td>
                      <img
                        src={result?.carrybee?.logo}
                        alt="carrybee"
                        className="w-28"
                      />
                    </td>
                    <td>{result?.carrybee?.total_parcel}</td>
                    <td>{result?.carrybee?.success_parcel}</td>
                    <td className="text-red-500">
                      {result?.carrybee?.cancelled_parcel}
                    </td>
                    <td>{result?.carrybee?.success_ratio}%</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <th>Total</th>
                    <th>{result?.summary?.total_parcel}</th>
                    <th>{result?.summary?.success_parcel}</th>
                    <th
                      style={{
                        color: "red",
                      }}
                    >
                      {result?.summary?.cancelled_parcel}
                    </th>
                    <th>{result?.summary?.success_ratio}%</th>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
