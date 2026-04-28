import AccountSidebar from "@/components/modules/account/AccountSidebar";
import Footer from "@/components/shared/Footer/Footer";
import Header from "@/components/shared/Header/Header";
import { useAppSelector } from "@/redux/hook/hooks";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import "@/assets/css/account.css";

export default function AccountLayout() {
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const [sidebar, setSidebar] = useState(false);

  useEffect(() => {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (
        (!target.closest(".account_sidebar") &&
          !target.closest(".account_Sidebar_btn")) ||
        target.closest(".account_sidebar ul li a")
      ) {
        setSidebar(false);
      }
    });
  }, []);

  return (
    <>
      <Header />
      <section className="container min-h-[60vh] py-5">
        <div>
          <h2 className="text-3xl font-semibold text-neutral">My Account</h2>
          <p className="text-neutral-content text-[15px]">
            {loggedCustomer?.name}, {loggedCustomer?.phone}
          </p>
        </div>

        <div className="mt-4 items-start gap-5 lg:flex">
          <aside
            className={`account_sidebar ${sidebar && "account_sidebar_show"}`}
          >
            <AccountSidebar />
          </aside>

          <main className="account_content">
            <Outlet />
          </main>
        </div>
      </section>
      <Footer />
    </>
  );
}
