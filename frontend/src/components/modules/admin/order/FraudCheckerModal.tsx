import type { TResponse } from "@/interface/globalInterface";
import type { ICourierData } from "@/interface/orderInterface";
import { useCourierCheckMutation } from "@/redux/features/fraudCheck/fraudCheckApi";
import { useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineEye } from "react-icons/ai";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

export default function FraudCheckerModal({ phone }: { phone: string }) {
    const [result, setResult] = useState<null | ICourierData>(null);
    const [error, setError] = useState<string | null>(null);
    const [courierCheck, { isLoading }] = useCourierCheckMutation();

    const handleCheck = async () => {
        setResult(null);
        setError(null);

        const res = (await courierCheck({ phone })) as TResponse;

        if (res?.data?.success) {
            setResult(res?.data?.data?.courierData);
        } else {
            const errorMsg = Array.isArray(res?.error?.data?.error) && res?.error?.data?.error.length > 0
                ? `${res?.error?.data?.error[0]?.path || ""} ${res?.error?.data?.error[0]?.message || ""}`.trim()
                : res?.error?.data?.message || "Something went wrong!";

            toast.error(errorMsg);
            setError(errorMsg);
            console.log(res);

        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button
                    onClick={handleCheck}
                    className="hover:text-primary duration-200"
                    title="Check Fraud History"
                >
                    <AiOutlineEye />
                </button>
            </DialogTrigger>

            {/* Step 2: Modal Content */}
            <DialogContent className="max-w-3xl border-border bg-base-100">
                <DialogHeader>
                    <DialogTitle className="text-center font-semibold text-lg">
                        Courier History for: {phone}
                    </DialogTitle>
                </DialogHeader>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center p-10">
                        <Loader2 className="h-10 w-10 animate-spin text-primary" />
                        <p className="mt-2 text-neutral">Fetching courier data...</p>
                    </div>
                ) : result ? (
                    <div className="mt-4 border border-border rounded-lg overflow-hidden">
                        <div className="relative overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-4 py-2">Courier</th>
                                        <th className="px-4 py-2">Total</th>
                                        <th className="px-4 py-2">Success</th>
                                        <th className="px-4 py-2">Cancel</th>
                                        <th className="px-4 py-2">Ratio</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {[
                                        { key: 'pathao', data: result.pathao },
                                        { key: 'redx', data: result.redx },
                                        { key: 'steadfast', data: result.steadfast },
                                        { key: 'parceldex', data: result.parceldex },
                                        { key: 'paperfly', data: result.paperfly },
                                    ].map((item) => item.data && (
                                        <tr key={item.key}>
                                            <td className="px-4 py-2">
                                                <img src={item.data.logo} alt={item.key} className="w-20 object-contain h-8" />
                                            </td>
                                            <td className="px-4 py-2 font-medium">{item.data.total_parcel}</td>
                                            <td className="px-4 py-2 text-green-600">{item.data.success_parcel}</td>
                                            <td className="px-4 py-2 text-red-500">{item.data.cancelled_parcel}</td>
                                            <td className="px-4 py-2 font-bold">{item.data.success_ratio}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-muted/30 font-bold border-t">
                                    <tr>
                                        <td className="px-4 py-2">Total Summary</td>
                                        <td className="px-4 py-2">{result?.summary?.total_parcel}</td>
                                        <td className="px-4 py-2 text-green-600">{result?.summary?.success_parcel}</td>
                                        <td className="px-4 py-2 text-red-600">{result?.summary?.cancelled_parcel}</td>
                                        <td className="px-4 py-2 text-primary">{result?.summary?.success_ratio}%</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="p-10 text-center text-neutral">
                        {error || "No history found for this number."}
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}