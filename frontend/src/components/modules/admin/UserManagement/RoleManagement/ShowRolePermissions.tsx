import { AiOutlineCloseCircle } from "react-icons/ai";
import { useEffect, useState } from "react";
import type { IShowRolePermissionsProps } from "@/interface/roleInterface";
import { Checkbox } from "@/components/ui/checkbox";

export default function ShowRolePermissions({
  role,
  showPermission,
  setShowPermission,
}: IShowRolePermissionsProps) {
  const [allChecked, setAllChecked] = useState<boolean>(false);

  useEffect(() => {
    setAllChecked(role?.permissions?.every((route) => route?.all) || false);
  }, [role]);

  useEffect(() => {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest(".show_permission") &&
        !target.closest(".permission_btn")
      ) {
        setShowPermission(false);
      }
    });
  }, [showPermission, setShowPermission]);

  return (
    <div
      className={`show_permission transition-transform duration-300 ${
        showPermission ? "translate-x-0 shadow-lg" : "translate-x-[105%]"
      } fixed right-0 top-0 z-50 h-screen w-full overflow-y-auto bg-base-100 p-4 sm:w-[500px] md:w-[700px]`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-neutral">Role Permissions</h2>
        <button onClick={() => setShowPermission(false)}>
          <AiOutlineCloseCircle className="text-xl text-neutral-content" />
        </button>
      </div>

      <div className="form_group">
        <h2 className="mb-2 text-sm font-medium text-neutral/80">Role Name</h2>
        <input
          type="text"
          defaultValue={role?.name}
          disabled
          className="text-sm"
        />
      </div>

      <div className="mt-4">
        <h2 className="text-sm font-medium text-neutral/80">Permissions</h2>

        <div className="mr-2 overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>
                  <Checkbox checked={allChecked} disabled />
                </th>
                <th>Route</th>
                <th>Create</th>
                <th>Update</th>
                <th>Delete</th>
                <th>Read</th>
              </tr>
            </thead>
            <tbody>
              {role?.permissions?.map((permission, index: number) => (
                <tr key={index}>
                  <td>
                    <Checkbox
                      checked={
                        permission.create &&
                        permission.update &&
                        permission.delete &&
                        permission.read
                      }
                      disabled
                    />
                  </td>
                  <td>{permission?.route}</td>
                  <td>
                    <Checkbox checked={permission?.create} disabled />
                  </td>
                  <td>
                    <Checkbox checked={permission?.update} disabled />
                  </td>
                  <td>
                    <Checkbox checked={permission?.delete} disabled />
                  </td>
                  <td>
                    <Checkbox checked={permission?.read} disabled />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
