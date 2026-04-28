import { MdKeyboardArrowRight } from "react-icons/md";
import { CgMenuCheese } from "react-icons/cg";
import { Link, NavLink } from "react-router-dom";
import { useGetAllCategoryWithChildQuery } from "@/redux/features/category/categoryApi";
import type { ICategoryWithChild } from "@/interface/categoryInterface";

export default function MenuHeader() {
  const { data } = useGetAllCategoryWithChildQuery({});
  const categories = data?.data;

  return (
    <section className="shadow hidden md:block">
      <div className="container">
        <div className="flex items-center justify-between gap-4">
          <div className="group">
            <button className="py-2 flex items-center gap-2 text-primary font-medium relative">
              <CgMenuCheese className="text-2xl" />
              <p>Shop By Category</p>

              <div className="z-40 absolute top-full left-0 w-[240px] bg-base-100 shadow group-hover:block hidden">
                <ul className="text-neutral font-normal category">
                  {categories?.map((category: ICategoryWithChild) => {
                    if (category?.children && category?.children?.length > 0) {
                      return (
                        <li key={category?._id} className="w-full relative">
                          <Link
                            to={`/products?category=${category?.slug}`}
                            className="flex gap-2 items-center justify-between py-1 px-2 hover:text-primary duration-300"
                          >
                            <img
                              src={
                                import.meta.env.VITE_BACKEND_URL +
                                category?.icon
                              }
                              alt={category?.name}
                              className="w-5 h-5 object-cover"
                            />
                            <p>{category?.name}</p>
                            <MdKeyboardArrowRight className="text-lg" />
                          </Link>

                          <ul className="category_dropdown">
                            {category?.children?.map((subCategory) => {
                              if (
                                subCategory?.children &&
                                subCategory?.children?.length > 0
                              ) {
                                return (
                                  <li
                                    key={subCategory?.name}
                                    className="w-full relative"
                                  >
                                    <Link
                                      to={`/products?category=${category?.slug}&subCategory=${subCategory?.slug}`}
                                      className="flex items-center justify-between py-1 px-2 hover:text-primary duration-300"
                                    >
                                      <p>{subCategory?.name}</p>
                                      <MdKeyboardArrowRight className="text-lg" />
                                    </Link>

                                    <ul className="sub_category_dropdown">
                                      {subCategory?.children?.map(
                                        (childCategory) => (
                                          <li
                                            key={childCategory?.name}
                                            className="w-full relative"
                                          >
                                            <Link
                                              to={`/products?category=${category?.slug}&subCategory=${subCategory?.slug}&subSubCategory=${childCategory?.slug}`}
                                              className="flex py-1 px-2 hover:text-primary duration-300"
                                            >
                                              <p>{childCategory?.name}</p>
                                            </Link>
                                          </li>
                                        )
                                      )}
                                    </ul>
                                  </li>
                                );
                              } else {
                                return (
                                  <li
                                    key={subCategory?.name}
                                    className="w-full relative"
                                  >
                                    <Link
                                      to={`/products?category=${category?.slug}&subCategory=${subCategory?.slug}`}
                                      className="flex py-1 px-2 hover:text-primary duration-300"
                                    >
                                      <p>{subCategory?.name}</p>
                                    </Link>
                                  </li>
                                );
                              }
                            })}
                          </ul>
                        </li>
                      );
                    } else {
                      return (
                        <li key={category?._id}>
                          <Link
                            to={`/products?category=${category?.slug}`}
                            className="flex gap-2 py-1 px-2 hover:text-primary duration-300"
                          >
                            <img
                              src={
                                import.meta.env.VITE_BACKEND_URL +
                                category?.icon
                              }
                              alt={category?.name}
                              className="w-5 h-5 object-cover"
                            />
                            <p>{category?.name}</p>
                          </Link>
                        </li>
                      );
                    }
                  })}
                </ul>
              </div>
            </button>
          </div>

          <nav className="flex items-center gap-5 font-medium text-[15px] text-neutral/90">
            <NavLink to="/" className="hover:text-primary duration-300">
              Home
            </NavLink>
            <NavLink to="/products" className="hover:text-primary duration-300">
              Shop
            </NavLink>
            <NavLink to="/about-us" className="hover:text-primary duration-300">
              About Us
            </NavLink>
            <NavLink
              to="/contact-us"
              className="hover:text-primary duration-300"
            >
              Contact Us
            </NavLink>
          </nav>
        </div>
      </div>
    </section>
  );
}
