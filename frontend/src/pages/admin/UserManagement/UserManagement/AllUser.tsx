import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import type { IUser } from "@/interface/userInterface";
import {
  useDeleteUserMutation,
  useGetAllUserQuery,
} from "@/redux/features/user/userApi";
import { Link } from "react-router-dom";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { useState } from "react";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import { useAppSelector } from "@/redux/hook/hooks";

export default function AllUser() {
  const { loggedUser } = useAppSelector((state) => state.auth);
  const [limit, setLimit] = useState<undefined | string>("50");
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useGetAllUserQuery({
    isDeleted: false,
    limit,
    page: currentPage,
  });
  const users: IUser[] = data?.data;

  const [deleteUser] = useDeleteUserMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (isConfirm) {
      const res = (await deleteUser({
        id,
        data: { user: loggedUser?._id },
      })) as TResponse;

      if (res?.data?.success) {
        toast.success(res?.data?.message || "User deleted successfully!");
      } else {
        toast.error(res?.error?.data?.message || "Failed to delete user!");
        console.log(res);
      }
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All User</h2>
        <div>
          <Link to="/admin/user-management/user/add" className="primary_btn">
            Add User
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow text-neutral">
        <table>
          <thead>
            <tr className="border-border">
              <th>SL</th>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, i: number) => (
              <tr key={user?._id}>
                <td>{i + 1}</td>
                <td>{user?._id}</td>
                <td>{user?.name}</td>
                <td>{user?.email}</td>
                <td>{user?.designation}</td>
                <td>{user?.role}</td>
                <td>
                  {user?.role !== "superAdmin" && (
                    <div className="flex items-center gap-2 text-base">
                      <Link
                        to={`/admin/user-management/user/edit/${user?._id}`}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(user?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
