import { AiOutlineStar } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { AiOutlineHeart } from "react-icons/ai";
import { BsTruck } from "react-icons/bs";
import { NavLink } from "react-router-dom";
import { BiLogOutCircle } from "react-icons/bi";
import { useAppDispatch } from "@/redux/hook/hooks";
import { customerLogout } from "@/redux/features/customer/customerSlice";

export default function AccountSidebar() {
  const dispatch = useAppDispatch();

  return (
    <div>
      <ul className="flex flex-col gap-1">
        <li>
          <NavLink to="/account/orders">
            <i>
              <BsTruck />
            </i>
            My Orders
          </NavLink>
        </li>

        <li>
          <NavLink to="/account/wishlist">
            <i>
              <AiOutlineHeart />
            </i>
            My Wishlist
          </NavLink>
        </li>

        <li>
          <NavLink to="/account/reviews">
            <i>
              <AiOutlineStar />
            </i>
            My Reviews
          </NavLink>
        </li>

        <li>
          <NavLink to="/account/profile">
            <i>
              <CgProfile />
            </i>
            My Profile
          </NavLink>
        </li>

        <li>
          <NavLink to="/account/setting">
            <i>
              <IoSettingsOutline />
            </i>
            Setting
          </NavLink>
        </li>

        <hr />

        <li>
          <button
            onClick={() => dispatch(customerLogout())}
            className="w-full flex items-center gap-2 px-3 py-2 rounded hover:text-red-500 hover:bg-red-100 duration-300"
          >
            <i className="w-[30px] h-[30px] border rounded-lg bg-base-100 flex justify-center items-center">
              <BiLogOutCircle />
            </i>
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
