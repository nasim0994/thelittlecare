import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { RxHamburgerMenu } from "react-icons/rx";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllCategoryWithChildQuery } from "@/redux/features/category/categoryApi";
import type { ICategoryWithChild } from "@/interface/categoryInterface";
// import { useGetAllPagesQuery } from "@/redux/features/pages/pagesApi";
// import type { IPages } from "@/interface/pageInterface";

type HeaderSidebarProps = {
  logo: { logo: string } | undefined;
};

export default function HeaderSidebar({ logo }: { logo: HeaderSidebarProps }) {
  const [active, setActive] = useState("category");
  const [isOpen, setIsOpen] = useState(false);

  const { data } = useGetAllCategoryWithChildQuery({});
  const categories = data?.data || [];

  // const { data: customPage } = useGetAllPagesQuery({});
  // const pages = customPage?.data;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button className="pt-1.5">
          <RxHamburgerMenu className="text-[28px] text-neutral-content/90" />
        </button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>
            <img
              src={import.meta.env.VITE_BACKEND_URL + logo?.logo}
              alt="Logo"
              className="w-32 max-h-14 -mt-2"
            />
          </SheetTitle>
        </SheetHeader>
        <div className="grid grid-cols-1 border-y text-[15px]">
          {/* <button
            onClick={() => setActive("general")}
            className={`flex items-center justify-center py-2 ${
              active === "general" && "bg-primary/5"
            }`}
          >
            General
          </button> */}
          <button
            onClick={() => setActive("category")}
            className={`flex items-center justify-center py-2 ${
              active === "category" && "bg-primary/5"
            }`}
          >
            Categories
          </button>
        </div>

        {/* {active === "general" && (
          <div className="p-2">
            <ul className="flex flex-col gap-2 text-neutral">
              <li>
                <NavLink to="/" onClick={() => setIsOpen(false)}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" onClick={() => setIsOpen(false)}>
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink to="/about-us" onClick={() => setIsOpen(false)}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact-us" onClick={() => setIsOpen(false)}>
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/faq" onClick={() => setIsOpen(false)}>
                  FAQ
                </NavLink>
              </li>
              <li>
                <NavLink to="/blogs" onClick={() => setIsOpen(false)}>
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/track-order" onClick={() => setIsOpen(false)}>
                  Track Order
                </NavLink>
              </li>
              {pages?.map((page: IPages) => (
                <li key={page?._id}>
                  <Link
                    to={`${page?.slug}`}
                    className="hover:text-gray-100 duration-200"
                  >
                    {page?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )} */}

        {active === "category" && (
          <div className="p-2">
            <ul className="flex flex-col gap-2 text-neutral">
              {categories?.map((category: ICategoryWithChild) => (
                <CategoryItem
                  key={category._id}
                  category={category}
                  slugPath={[category?.slug]}
                />
              ))}
            </ul>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function CategoryItem({
  category,
  slugPath,
}: {
  category: any;
  slugPath: string[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = category?.children && category?.children?.length > 0;
  const toggle = () => setIsOpen((prev) => !prev);

  let query = "";
  if (slugPath.length >= 1) query += `category=${slugPath[0]}`;
  if (slugPath.length >= 2) query += `&subcategory=${slugPath[1]}`;
  if (slugPath.length >= 3) query += `&subSubCategory=${slugPath[2]}`;
  const url = `/products?${query}`;

  return (
    <li>
      <div className="flex items-center justify-between">
        <Link to={url} onClick={() => setIsOpen(false)}>
          {category?.name}
        </Link>

        {hasChildren && (
          <button onClick={toggle} className="text-sm p-1">
            {isOpen ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </button>
        )}
      </div>

      {hasChildren && (
        <ul
          className={`flex flex-col gap-2 pl-4 overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 mt-2" : "max-h-0"
          }`}
        >
          {category?.children?.map((sub: any) => (
            <CategoryItem
              key={sub?._id}
              category={sub}
              slugPath={[...slugPath, sub?.slug]}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
