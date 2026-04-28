import { useState } from "react";
import {
  useDeleteRoleMutation,
  useGetAllRoleQuery,
} from "@/redux/features/role/roleApi";
import type { IRole } from "@/interface/roleInterface";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import AddRolePermissions from "@/components/modules/admin/UserManagement/RoleManagement/AddRolePermissions";
import ShowRolePermissions from "@/components/modules/admin/UserManagement/RoleManagement/ShowRolePermissions";
import EditRolePermissions from "@/components/modules/admin/UserManagement/RoleManagement/EditRolePermissions";

export default function AllRole() {
  const [showPermission, setShowPermission] = useState<boolean>(false);
  const [editPermissionOpen, setEditPermissionOpen] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState<IRole | object>({});

  const { data, isLoading } = useGetAllRoleQuery(null);
  const roles = data?.data;

  const [deleteRole] = useDeleteRoleMutation();
  const handleDeleteRole = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this role?"
    );

    if (isConfirm) {
      const res = (await deleteRole(id)) as TResponse;
      if (res?.data?.success) {
        toast.success("Role delete successfully");
      }
      if (res?.error) {
        toast.error(res?.error?.data?.message || "Failed to add role");
        console.log(res);
      }
    }
  };

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium">All Role</h2>

        <AddRolePermissions />
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded shadow">
        <table>
          <thead>
            <tr className="border-border">
              <th>SL</th>
              <th>Name</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {roles?.map((role: IRole, i: number) => (
              <tr key={role?._id}>
                <td>{i + 1}</td>
                <td>{role?.name}</td>
                <td>
                  <div className="flex items-center justify-end gap-2 text-xs">
                    <div>
                      <button
                        onClick={() => {
                          setSelectedRole(role);
                          setShowPermission(true);
                        }}
                        className="permission_btn rounded border border-blue-600 px-2 py-1 text-blue-600 duration-300 hover:bg-blue-100"
                      >
                        Permissions
                      </button>
                      <ShowRolePermissions
                        role={selectedRole as IRole}
                        showPermission={showPermission}
                        setShowPermission={setShowPermission}
                      />
                    </div>

                    <div>
                      <button
                        onClick={() => {
                          setSelectedRole(role);
                          setEditPermissionOpen(true);
                        }}
                        className="edit_permission_btn rounded border border-green-600 px-2 py-1 text-green-600 duration-300 hover:bg-green-100"
                      >
                        Edit Role
                      </button>
                      <EditRolePermissions
                        role={selectedRole as IRole}
                        editPermissionOpen={editPermissionOpen}
                        setEditPermissionOpen={setEditPermissionOpen}
                      />
                    </div>
                    <button
                      onClick={() => handleDeleteRole(role?._id)}
                      className="rounded border border-red-600 px-2 py-1 text-red-600 duration-300 hover:bg-red-100"
                    >
                      Delete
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
