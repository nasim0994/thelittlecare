import { TbWorldWww } from "react-icons/tb";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Link } from "react-router-dom";
import { MdOutlinePointOfSale } from "react-icons/md";

export default function AdminHeader() {
  const formattedDate = new Date().toLocaleString("en", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-sidebar text-sidebar-foreground px-3 py-2 border-b border-border flex justify-between items-center">
      <div className="flex items-center gap-2">
        <SidebarTrigger />

        <p className="hidden sm:block">{formattedDate}</p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/admin/pos"
          className="bg-secondary px-3 py-1.5 rounded text-secondary-foreground flex items-center gap-2 text-[13px]"
        >
          <MdOutlinePointOfSale className="text-base" /> POS
        </Link>
        <Link
          to="/"
          target="_blank"
          className="flex items-center gap-1 text-[15px] hover:text-blue-500 duration-300"
        >
          <TbWorldWww className="text-base" /> Visit Website
        </Link>
      </div>
    </header>
  );
}
