import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteFAQMutation,
  useGetAllFAQQuery,
} from "@/redux/features/faq/faqApi";
import type { IFaq } from "@/interface/faqInterface";

export default function AllFaq() {
  const { data } = useGetAllFAQQuery({});
  const faqs = data?.data || [];

  const [deleteFAQ] = useDeleteFAQMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this FAQ?"
    );
    if (isConfirm) {
      const res = (await deleteFAQ(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "FAQ deleted successfully!");
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${
                res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All FAQs</h2>
        <div>
          <Link to="/admin/frontend/faq/add" className="primary_btn">
            Add Faq
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Question</th>
                <th>Answer</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {faqs?.map((faq: IFaq, i: number) => (
                <tr key={faq?._id}>
                  <td>{i + 1}</td>
                  <td>{faq?.question}</td>
                  <td>{faq?.ans}</td>

                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/frontend/faq/edit/${faq?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(faq?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
