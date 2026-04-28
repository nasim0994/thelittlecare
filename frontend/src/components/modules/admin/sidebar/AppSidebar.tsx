import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./NavMain";
import { NavUser } from "./NavUser";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/redux/hook/hooks";
import type { TUser } from "@/redux/features/user/authSlice";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { useGetFaviconQuery } from "@/redux/features/favicon/faviconApi";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { adminSidebarMenu } from "@/constants/adminSidebarMenu";

export function AppSidebar({ ...props }) {
  const { loggedUser } = useAppSelector((state) => state.auth);

  const { data: logoData } = useGetLogosQuery({});
  const logo = logoData?.data?.logoLight;

  const { data: faviconData } = useGetFaviconQuery({});
  const favicon = faviconData?.data?.favicon;

  return (
    <Sidebar collapsible="icon" {...props} className="border-none">
      <SidebarHeader>
        <Link to="/admin/dashboard">
          <SidebarMenuButton
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground gap-1 items-center hover:bg-transparent"
          >
            <Avatar className="h-7 w-7 rounded-lg">
              <AvatarImage
                src={`${import.meta.env.VITE_BACKEND_URL}/${favicon}`}
                alt="favicon"
                className="w-full"
              />
            </Avatar>
            <img
              src={`${import.meta.env.VITE_BACKEND_URL}/${logo}`}
              alt="logo"
              className="w-[55%]"
            />
          </SidebarMenuButton>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={adminSidebarMenu.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={loggedUser as TUser} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
