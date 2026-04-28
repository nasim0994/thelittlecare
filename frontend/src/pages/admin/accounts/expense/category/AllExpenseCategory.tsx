import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteExpenseCategoryMutation,
  useGetAllExpenseCategoryQuery,
} from "@/redux/features/accounts/expense/expenseCategoryApi";
import type { IExpenseCategory } from "@/interface/accounts/expenseInterface";

export default function AllExpenseCategory() {
  const { data } = useGetAllExpenseCategoryQuery({});
  const services = data?.data || [];

  const [deleteExpenseCategory] = useDeleteExpenseCategoryMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Expense Category?"
    );
    if (isConfirm) {
      const res = (await deleteExpenseCategory(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "ExpenseCategory deleted successfully!"
        );
      } else {
        toast.error(
          res?.error?.data?.message || "Failed to delete ExpenseCategory!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Expense Category</h2>
        <div>
          <Link
            to="/admin/accounts/expense/category/add"
            className="primary_btn"
          >
            Add Expense Category
          </Link>
        </div>
      </div>

      <div className="mt-1 relative overflow-x-auto border rounded-lg text-neutral">
        <table>
          <thead>
            <tr>
              <th>SL</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {services?.map((service: IExpenseCategory, i: number) => (
              <tr key={service?._id}>
                <td>{i + 1}</td>
                <td>{service?.name}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/admin/accounts/expense/category/edit/${service?._id}`}
                    >
                      <AiOutlineEdit />
                    </Link>
                    <button onClick={() => handleDelete(service?._id)}>
                      <AiOutlineDelete />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
