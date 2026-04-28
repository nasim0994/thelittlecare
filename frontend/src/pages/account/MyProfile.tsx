import usePageView from "@/hooks/usePageView";
import { useGetCustomerByIdQuery } from "@/redux/features/customer/customerApi";
import { useAppSelector } from "@/redux/hook/hooks";
import { BiMessageSquareEdit } from "react-icons/bi";
import { Link } from "react-router-dom";

export default function MyProfile() {
  usePageView("My Profile");
  window.scrollTo(0, 0);
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const customerId = loggedCustomer?._id;

  const { data, isLoading } = useGetCustomerByIdQuery(customerId);
  const customer = data?.data;

  const image =
    !customer?.image || customer?.image === "" || customer?.image === null
      ? "/images/demo_user.jpeg"
      : `${import.meta.env.VITE_BACKEND_URL}/${customer?.image}`;

  if (isLoading) return <p>Loading...</p>;

  return (
    <section>
      <div className="flex items-start justify-between">
        <div>
          <img
            src={image}
            alt="user_image"
            className="w-28 h-28 rounded-full border"
          />
        </div>

        <div>
          <Link
            to="/account/profile/edit"
            className="flex items-center gap-1 text-[15px] text-blue-500"
          >
            <BiMessageSquareEdit /> Change Profile Info
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <div>
          <label>Name</label>
          <input type="text" value={customer?.name} disabled />
        </div>

        <div>
          <label>Phone Number</label>
          <input type="text" value={customer?.phone} disabled />
        </div>

        <div>
          <label>Email</label>
          <input type="text" value={customer?.email} disabled />
        </div>

        <div>
          <label>Address</label>
          <textarea value={customer?.address}></textarea>
        </div>
      </div>
    </section>
  );
}
