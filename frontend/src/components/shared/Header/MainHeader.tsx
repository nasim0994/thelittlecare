import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { Link, useNavigate } from "react-router-dom";
import IHeart from "../icons/IHeart";
import IUser from "../icons/IUser";
import ISearch from "../icons/ISearch";
import HeaderSidebar from "./HeaderSidebar";
import HeaderCart from "./HeaderCart";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { useEffect, useState } from "react";
import { FiMonitor } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";
import { IoBagCheckOutline } from "react-icons/io5";
import { BiLogOutCircle } from "react-icons/bi";
import { customerLogout } from "@/redux/features/customer/customerSlice";

export default function MainHeader() {
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const { data, isLoading } = useGetLogosQuery({});
  const logo = data?.data;

  const image =
    !loggedCustomer?.image ||
    loggedCustomer?.image === "" ||
    loggedCustomer?.image === null
      ? "/images/demo_user.jpeg"
      : `${import.meta.env.VITE_BACKEND_URL}/${loggedCustomer?.image}`;

  useEffect(() => {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      if (
        !target.closest(".profileDropdownBtn") &&
        !target.closest(".user_info")
      ) {
        setProfileDropdown(false);
      }
    });
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const input = form.elements.namedItem("search") as HTMLInputElement;

    if (input?.value) {
      navigate(`/products?search=${input.value}`);
    } else {
      navigate(`/products`);
    }

    setMobileSearchOpen(false);
  };

  return (
    <section className="py-2 border-b sticky top-0 z-40 bg-[#ffffffcc] backdrop-blur-[10px]">
      <div className="container">
        <div className="flex justify-between items-center gap-4">
          {/* logo */}
          <div className="md:w-1/4 flex">
            <Link to="/">
              <img
                src={
                  isLoading
                    ? "/images/logo.jpg"
                    : import.meta.env.VITE_BACKEND_URL + logo?.logo
                }
                alt="Logo"
                className="w-36 sm:w-44 max-h-14"
              />
            </Link>
          </div>

          {/* search */}
          <form
            onSubmit={handleSearch}
            className="hidden md:block md:w-2/4 relative"
          >
            <input
              type="text"
              className="w-full placeholder:text-sm"
              placeholder="I'm Shopping for ..."
              style={{
                borderColor: "var(--primary)",
                padding: "7px 8px",
              }}
              name="search"
            />
            <button className="absolute right-1 bg-primary rounded px-2 h-[80%] top-1/2 -translate-y-1/2">
              <ISearch width={20} height={20} color="#fff" />
            </button>
          </form>

          {/* button */}
          <div className="md:w-1/4 flex items-center justify-end gap-3 sm:gap-5">
            <button
              onClick={() => setMobileSearchOpen(true)}
              className="pt-[2px] md:hidden"
            >
              <ISearch width={29} height={29} />
            </button>
            <Link to="/wishlist" className="mt-px hidden sm:block">
              <IHeart width={26} height={26} />
            </Link>
            <HeaderCart />
            {loggedCustomer ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdown(!profileDropdown)}
                  className="profileDropdownBtn"
                >
                  <img
                    src={image}
                    alt="customer"
                    className="h-[29px] w-[29px] rounded-full"
                  />
                </button>
                {profileDropdown && (
                  <ul className="absolute right-0 top-[130%] z-50 w-max min-w-[220px] overflow-hidden rounded bg-base-100 text-neutral shadow-lg">
                    <li className="user_info border-b px-2 py-1">
                      <div className="flex items-center gap-2">
                        <img
                          src={image}
                          alt="customer"
                          className="h-9 w-9 rounded-full border"
                        />
                        <div>
                          <h1 className="text-[17px]">
                            {loggedCustomer?.name}
                          </h1>
                          <p className="text-sm text-neutral-content">
                            {loggedCustomer?.phone}
                          </p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <Link
                        to="/account/profile"
                        className="flex w-full items-center gap-2 px-3 py-1.5 duration-200 hover:bg-gray-200"
                      >
                        <FiMonitor className="text-lg" />
                        View Profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/wishlist"
                        className="flex w-full items-center gap-2 px-3 py-1.5 duration-200 hover:bg-gray-200"
                      >
                        <AiOutlineHeart className="text-xl" />
                        My Wishlist
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/account/orders"
                        className="flex w-full items-center gap-2 px-3 py-1.5 duration-200 hover:bg-gray-200"
                      >
                        <IoBagCheckOutline className="text-xl" />
                        My Order List
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => dispatch(customerLogout())}
                        className="flex w-full items-center gap-2 border-t px-3 py-1.5 text-red-500 duration-200 hover:bg-gray-200"
                      >
                        <BiLogOutCircle className="text-base" />
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2">
                <IUser width={28} height={28} />
                <p className="text-primary text-[13px] leading-tight font-medium hidden sm:block">
                  Login <br /> Register
                </p>
              </Link>
            )}

            <div className="md:hidden">
              <HeaderSidebar logo={logo} />
            </div>
          </div>

          {/* mobile search modal */}
          {mobileSearchOpen && (
            <>
              <button
                onClick={() => setMobileSearchOpen(false)}
                className="fixed top-0 left-0 w-full h-screen bg-black/50 z-10"
              ></button>
              <div className="fixed inset-0 z-50 flex justify-center items-start pt-14 mx-2">
                <div className="bg-white w-full max-w-md rounded shadow-lg p-4 relative">
                  {/* <form onSubmit={handleSearch} className="flex flex-col gap-2">
                    <input
                      type="text"
                      name="search"
                      placeholder="Search for products..."
                      autoFocus
                      style={{
                        padding: "10px 10px",
                      }}
                    />
                    <button
                      type="submit"
                      className="mt-3 w-full flex justify-center bg-primary text-white py-2 rounded"
                    >
                      Search
                    </button>
                  </form> */}
                  <form onSubmit={handleSearch} className="w-full relative">
                    <input
                      type="text"
                      className="w-full placeholder:text-sm"
                      placeholder="I'm Shopping for ..."
                      style={{
                        borderColor: "var(--primary)",
                        padding: "7px 8px",
                      }}
                      name="search"
                    />
                    <button className="absolute right-1 bg-primary rounded px-2 h-[80%] top-1/2 -translate-y-1/2">
                      <ISearch width={20} height={20} color="#fff" />
                    </button>
                  </form>

                  <div className="mt-4">
                    {/* tips */}
                    <h3 className="font-medium">Tips:</h3>
                    <p className="text-sm text-neutral/80">
                      Try: "T-Shirt", "Organic Food"
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
