import { userLogout } from "@/redux/features/user/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook/hooks";
import { verifyToken } from "@/utils/verifyToken";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

type TProtectedRoute = {
  children: ReactNode;
};

export default function AdminProtectedRoute({ children }: TProtectedRoute) {
  const { token } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useAppDispatch();

  let user;
  if (token) user = verifyToken(token);

  if (!token || !user) {
    dispatch(userLogout());
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
}
