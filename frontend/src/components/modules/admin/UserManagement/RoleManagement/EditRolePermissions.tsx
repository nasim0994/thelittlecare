import { AiOutlineCloseCircle } from "react-icons/ai";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useUpdateRoleMutation } from "@/redux/features/role/roleApi";
import type {
  IEditRolePermissionsProps,
  IPermission,
} from "@/interface/roleInterface";
import { Checkbox } from "@/components/ui/checkbox";
import { useGetAllPermissionRoutesQuery } from "@/redux/features/role/permissionRouteApi";
import type { TResponse } from "@/interface/globalInterface";

export default function EditRolePermissions({
  role,
  editPermissionOpen,
  setEditPermissionOpen,
}: IEditRolePermissionsProps) {
  const [allChecked, setAllChecked] = useState<boolean>(false);
  const [checkedStates, setCheckedStates] = useState<IPermission[]>([]);
  const [roleName, setRoleName] = useState<string>("");
  const id = role?._id;

  const { data: permission } = useGetAllPermissionRoutesQuery(null);
  const permissionRoutes: string[] = permission?.data;

  useEffect(() => {
    if (role) {
      setRoleName(role?.name);
    }

    if (role?.permissions?.length) {
      setCheckedStates(role?.permissions);
    }

    // if check all route all true then set allChecked to true
    setAllChecked(role?.permissions?.every((route) => route?.all) || false);
  }, [role]);

  useEffect(() => {
    if (!permissionRoutes?.length) return;

    const permissionsMap = role?.permissions?.reduce((acc, p) => {
      acc.set(p.route, p);
      return acc;
    }, new Map());

    const defaultPermission = {
      all: false,
      create: false,
      update: false,
      delete: false,
      read: false,
    };

    setCheckedStates(
      permissionRoutes?.map((route) => {
        const permission = permissionsMap?.get(route) || defaultPermission;
        return {
          route,
          ...permission,
        };
      })
    );
  }, [permissionRoutes, role]);

  const [updateRole, { isLoading: uIsLoading }] = useUpdateRoleMutation();

  useEffect(() => {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest(".edit_permission") &&
        !target.closest(".edit_permission_btn") &&
        !target.closest(".edit_submit_btn")
      ) {
        setEditPermissionOpen(false);
      }
    });
  }, [editPermissionOpen, setEditPermissionOpen]);

  const handleMainAllChange = () => {
    setAllChecked(!allChecked);
    setCheckedStates((prevState) =>
      prevState?.map((state) => ({
        route: state?.route,
        all: !allChecked,
        create: !allChecked,
        update: !allChecked,
        delete: !allChecked,
        read: !allChecked,
      }))
    );
  };

  const handleAllChange = (index: number) => {
    setCheckedStates((prevState) => {
      const updatedStates = prevState?.map((state, i) =>
        i === index
          ? {
              ...state,
              all: !state.all,
              create: !state.all,
              update: !state.all,
              delete: !state.all,
              read: !state.all,
            }
          : state
      );

      setAllChecked(updatedStates.every((state) => state.all));
      return updatedStates;
    });
  };

  const handleIndividualChange = (index: number, field: keyof IPermission) => {
    setCheckedStates((prevState) => {
      const updatedStates = prevState.map((state, i) => {
        if (i === index) {
          const updatedState = {
            ...state,
            [field]: !state[field],
          };

          updatedState.all =
            updatedState.create &&
            updatedState.update &&
            updatedState.delete &&
            updatedState.read;

          return updatedState;
        }
        return state;
      });

      // চেক করা সব ফিল্ডের উপর ভিত্তি করে প্রধান `all` চেকবক্স আপডেট করা
      setAllChecked(updatedStates.every((state) => state.all));
      return updatedStates;
    });
  };

  const handleUpdateRole = async () => {
    if (!roleName) return toast.error("Role name is required");

    const data = {
      name: roleName,
      permissions: checkedStates,
    };

    const res = (await updateRole({ id, data })) as TResponse;
    if (res?.data?.success) {
      toast.success("Role update successfully");
      setEditPermissionOpen(false);
    }

    if (res?.error) {
      toast.error(res?.error?.data?.message || "Failed to update role");
      console.log(res);
    }
  };

  return (
    <div>
      <div className="relative">
        <div
          className={`edit_permission transition-transform duration-300 ${
            editPermissionOpen
              ? "translate-x-0 shadow-lg"
              : "translate-x-[105%]"
          } fixed right-0 top-0 z-50 h-screen w-full overflow-y-auto bg-base-100 p-4 sm:w-[500px] md:w-[700px]`}
        >
          <div className="flex justify-end">
            <button onClick={() => setEditPermissionOpen(false)}>
              <AiOutlineCloseCircle className="text-xl text-neutral-content" />
            </button>
          </div>

          <div className="form_group">
            <h2 className="mb-2 text-sm font-medium text-neutral/80">
              Role Name
            </h2>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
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
                      <Checkbox
                        checked={allChecked}
                        onCheckedChange={handleMainAllChange}
                      />
                    </th>
                    <th>Route</th>
                    <th>Create</th>
                    <th>Update</th>
                    <th>Delete</th>
                    <th>Read</th>
                  </tr>
                </thead>
                <tbody>
                  {permissionRoutes?.map((route, index: number) => (
                    <tr key={index}>
                      <td>
                        <Checkbox
                          id={`all-${index}`}
                          className="all"
                          checked={checkedStates[index]?.all}
                          onCheckedChange={() => handleAllChange(index)}
                        />
                      </td>
                      <td>{route}</td>
                      {["create", "update", "delete", "read"]?.map((action) => (
                        <td key={action}>
                          <Checkbox
                            id={`${action}-${index}`}
                            className={action}
                            checked={
                              !!checkedStates[index]?.[
                                action as keyof IPermission
                              ]
                            }
                            onCheckedChange={() =>
                              handleIndividualChange(
                                index,
                                action as keyof IPermission
                              )
                            }
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {editPermissionOpen && (
          <button
            onClick={handleUpdateRole}
            disabled={uIsLoading}
            className="edit_submit_btn primary_btn fixed bottom-5 right-5 z-50"
          >
            {uIsLoading ? "Loading..." : "Save"}
          </button>
        )}
      </div>
    </div>
  );
}
