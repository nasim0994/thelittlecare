import AdminHeader from "@/components/modules/admin/header/AdminHeader";
import { AppSidebar } from "@/components/modules/admin/sidebar/AppSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AdminHeader />
        <main className="p-3">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
