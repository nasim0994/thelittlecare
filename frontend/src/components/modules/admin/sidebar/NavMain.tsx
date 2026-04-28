import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppSelector } from "@/redux/hook/hooks";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url?: string;
    icon?: ReactNode;
    isActive?: boolean;
    items?: {
      title: string;
      url?: string;
      children?: {
        title: string;
        url?: string;
      }[];
    }[];
  }[];
}) {
  const { loggedUser } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const currentPath = location.pathname;

  const filteredItems = items.filter((item) => {
    if (
      item.title === "Bin" &&
      loggedUser?.role !== "superAdmin" &&
      loggedUser?.role != "Admin"
    ) {
      return false;
    }

    const lowerRole = loggedUser?.role.toLowerCase();
    if (
      ["Payment", "Expense", "Setting", "Business", "User & Roles"].includes(
        item.title
      ) &&
      lowerRole === "marketing"
    ) {
      return false;
    }

    return true;
  });

  // Helper function to check if any sub/sub-child matches current path
  const isItemOrChildrenActive = (item: any): boolean => {
    if (item?.url && currentPath.startsWith(item.url)) return true;
    if (item?.items) {
      for (const sub of item.items) {
        if (sub.url && currentPath.startsWith(sub.url)) return true;
        if (sub.children) {
          for (const child of sub.children) {
            if (child.url && currentPath.startsWith(child.url)) return true;
          }
        }
      }
    }
    return false;
  };

  return (
    <SidebarGroup>
      <SidebarMenu>
        {filteredItems?.map((item) => {
          const isMenuActive = isItemOrChildrenActive(item);

          return (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={isMenuActive}
              className="group/collapsible"
            >
              {(item?.items ?? []).length > 0 ? (
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      tooltip={item.title}
                      className={
                        item.url && currentPath.startsWith(item.url)
                          ? "bg-muted font-medium text-primary"
                          : ""
                      }
                    >
                      <span className="icon">{item.icon}</span>
                      <span className="text-[15px]">{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => {
                        const isSubItemActive =
                          subItem.url && currentPath.startsWith(subItem.url);
                        const isChildActive = (subItem.children ?? []).some(
                          (child) =>
                            child.url && currentPath.startsWith(child.url)
                        );

                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            {"children" in subItem ? (
                              <Collapsible
                                asChild
                                defaultOpen={isChildActive}
                                className="group/collapsible"
                              >
                                <SidebarMenuItem>
                                  <CollapsibleTrigger asChild>
                                    <SidebarMenuSubButton
                                      className={
                                        isSubItemActive || isChildActive
                                          ? "bg-muted font-medium text-primary"
                                          : ""
                                      }
                                    >
                                      <span>{subItem.title}</span>
                                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/nested:rotate-90" />
                                    </SidebarMenuSubButton>
                                  </CollapsibleTrigger>
                                  <CollapsibleContent className="-ml-3">
                                    <SidebarMenuSub>
                                      {subItem?.children?.map((child) => {
                                        const isChildItemActive =
                                          child.url &&
                                          currentPath.startsWith(child.url);

                                        return (
                                          <SidebarMenuSubItem key={child.title}>
                                            <SidebarMenuSubButton
                                              asChild
                                              className={
                                                isChildItemActive
                                                  ? "bg-muted font-medium text-primary"
                                                  : ""
                                              }
                                            >
                                              <Link to={child.url || "#"}>
                                                <span>{child.title}</span>
                                              </Link>
                                            </SidebarMenuSubButton>
                                          </SidebarMenuSubItem>
                                        );
                                      })}
                                    </SidebarMenuSub>
                                  </CollapsibleContent>
                                </SidebarMenuItem>
                              </Collapsible>
                            ) : (
                              <SidebarMenuSubButton
                                asChild
                                className={
                                  isSubItemActive
                                    ? "bg-muted font-medium text-primary"
                                    : ""
                                }
                              >
                                <Link to={subItem.url || "#"}>
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            )}
                          </SidebarMenuSubItem>
                        );
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              ) : (
                <SidebarMenuItem>
                  <Link to={item.url || "#"}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      className={
                        item.url && currentPath.startsWith(item.url)
                          ? "bg-muted font-medium text-primary"
                          : ""
                      }
                    >
                      <span className="icon">{item.icon}</span>
                      <span className="text-[15px]">{item.title}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              )}
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
