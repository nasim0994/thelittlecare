import { AiOutlineCloseCircle } from "react-icons/ai";
import { useEffect, useState } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";
import toast from "react-hot-toast";
import { useGetAllPermissionRoutesQuery } from "@/redux/features/role/permissionRouteApi";
import { useAddRoleMutation } from "@/redux/features/role/roleApi";
import { Checkbox } from "@/components/ui/checkbox";
import type { TResponse } from "@/interface/globalInterface";
import type { IPermission } from "@/interface/roleInterface";

export default function AddRolePermissions() {
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [allChecked, setAllChecked] = useState<boolean>(false);
  const [checkedStates, setCheckedStates] = useState<IPermission[]>([]);
  const [roleName, setRoleName] = useState<string>("");

  const { data: permission, isLoading } = useGetAllPermissionRoutesQuery(null);
  const permissionRoutes: string[] = permission?.data;

  const [addRole, { isLoading: addIsLoading }] = useAddRoleMutation();

  useEffect(() => {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest(".add_permission") &&
        !target.closest(".primary_btn")
      ) {
        setIsOpened(false);
      }
    });
  }, [isOpened]);

  useEffect(() => {
    if (permissionRoutes?.length) {
      setCheckedStates(
        permissionRoutes?.map((route) => ({
          route: route,
          all: false,
          create: false,
          update: false,
          delete: false,
          read: false,
        }))
      );
    }
  }, [permissionRoutes]);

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

  const handleAddRole = async () => {
    if (!roleName) return toast.error("Role name is required");

    const data = {
      name: roleName,
      permissions: checkedStates,
    };

    const res = (await addRole(data)) as TResponse;

    if (res?.data?.success) {
      toast.success("Role added successfully");
      setIsOpened(false);
      setRoleName("");
      setCheckedStates([]);
    }
    if (res?.error) {
      toast.error(res?.error?.data?.message || "Failed to add role");
      console.log(res);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <button onClick={() => setIsOpened(true)} className="primary_btn">
        <AiOutlinePlusCircle />
        Add Role
      </button>

      <div className="relative">
        <div
          className={`add_permission transition-transform duration-300 ${
            isOpened ? "translate-x-0 shadow-lg" : "translate-x-[105%]"
          } fixed right-0 top-0 z-50 h-screen w-full overflow-y-auto bg-base-100 p-4 sm:w-[500px] md:w-[700px]`}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-neutral">Add Role</h2>
            <button onClick={() => setIsOpened(false)}>
              <AiOutlineCloseCircle className="text-xl text-neutral-content" />
            </button>
          </div>

          <div className="form_group">
            <h2 className="mb-2 text-sm font-medium text-neutral/80">
              Role Name
            </h2>
            <input
              type="text"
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
                        id={`all`}
                        className="all"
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
        {isOpened && (
          <button
            onClick={handleAddRole}
            disabled={addIsLoading}
            className="primary_btn fixed bottom-5 right-5 z-50"
          >
            {addIsLoading ? "Loading..." : "Save"}
          </button>
        )}
      </div>
    </div>
  );
}
