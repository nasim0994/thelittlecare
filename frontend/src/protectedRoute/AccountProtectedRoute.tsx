import { customerLogout } from "@/redux/features/customer/customerSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { verifyToken } from "@/utils/verifyToken";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

type TProtectedRoute = {
  children: ReactNode;
};

export default function AccountProtectedRoute({ children }: TProtectedRoute) {
  const { token } = useAppSelector((state) => state.customer);
  const location = useLocation();
  const dispatch = useAppDispatch();

  let customer;
  if (token) customer = verifyToken(token);

  if (!token || !customer) {
    dispatch(customerLogout());
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
