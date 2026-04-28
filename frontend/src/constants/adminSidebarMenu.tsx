import { VscAccount } from "react-icons/vsc";
import { FiMonitor } from "react-icons/fi";
import { BsCart } from "react-icons/bs";
import { BiCartDownload } from "react-icons/bi";
import { MdOutlinePayments } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { TbReportAnalytics } from "react-icons/tb";
import { BiStore } from "react-icons/bi";
import { GiVerticalBanner } from "react-icons/gi";
import { MdOutlinePointOfSale } from "react-icons/md";
import { TbBrandAirtable } from "react-icons/tb";
import { IoIosFlash } from "react-icons/io";
import { AiOutlineLineChart } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { AiOutlinePieChart } from "react-icons/ai";
import { HiOutlineBanknotes } from "react-icons/hi2";

export const adminSidebarMenu = {
  navMain: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: <AiOutlinePieChart className="text-xl" />,
    },
    {
      title: "Contact",
      icon: <FaUsers className="text-lg" />,
      items: [
        {
          title: "Customer",
          url: "/admin/contact/customer/all",
        },
        {
          title: "Supplier",
          url: "/admin/contact/supplier/all",
        },
      ],
    },
    {
      title: "Product",
      icon: <TbBrandAirtable className="text-lg" />,
      items: [
        {
          title: "Category",
          url: "/admin/product/category/all",
        },
        {
          title: "Sub Category",
          url: "/admin/product/sub-category/all",
        },
        {
          title: "Sub Sub Category",
          url: "/admin/product/sub-sub-category/all",
        },
        {
          title: "Brand",
          url: "/admin/product/brand/all",
        },
        {
          title: "Color",
          url: "/admin/product/color/all",
        },
        {
          title: "Product",
          url: "/admin/product/all",
        },
      ],
    },
    {
      title: "Purchase",
      icon: <BiCartDownload className="text-xl" />,
      items: [
        {
          title: "All Purchase",
          url: "/admin/purchase/all",
        },
        {
          title: "Add Purchase",
          url: "/admin/purchase/add",
        },
      ],
    },
    {
      title: "POS",
      icon: <MdOutlinePointOfSale className="text-lg" />,
      url: "/admin/pos",
    },
    {
      title: "Order",
      icon: <BsCart className="text-lg" />,
      items: [
        {
          title: "All Orders",
          url: "/admin/order/all",
        },
        {
          title: "Incomplete Orders",
          url: "/admin/order/incomplete/all",
        },
        {
          title: "Fraud Checker",
          url: "/admin/fraud-checker",
        },
      ],
    },
    {
      title: "Promo",
      icon: <IoIosFlash className="text-xl" />,
      items: [
        {
          title: "Flash Sale",
          url: "/admin/promo/flash-sale/all",
        },
        {
          title: "Coupon",
          url: "/admin/promo/coupon/all",
        },
      ],
    },
    {
      title: "Accounts",
      icon: <HiOutlineBanknotes className="text-lg" />,
      items: [
        {
          title: "Payment Method",
          children: [
            {
              title: "All Payment Methods",
              url: "/admin/accounts/payment-method/all",
            },
            {
              title: "Fund Transfer",
              url: "/admin/accounts/fund-transfer/all",
            },
            {
              title: "All Fund",
              url: "/admin/accounts/fund/all",
            },
          ],
        },
        {
          title: "Transaction",
          children: [
            {
              title: "All Transaction",
              url: "/admin/accounts/transaction/all",
            },
            // {
            //   title: "Supplier Transaction",
            //   url: "/admin/accounts/supplier-transaction/all",
            // },
            // {
            //   title: "POS Transaction",
            //   url: "/admin/accounts/pos-transaction/all",
            // },
          ],
        },
        {
          title: "Expense",
          children: [
            {
              title: "Expense Category",
              url: "/admin/accounts/expense/category/all",
            },
            {
              title: "All Expense",
              url: "/admin/accounts/expense/all",
            },
            {
              title: "Add Expense",
              url: "/admin/accounts/expense/add",
            },
          ],
        },
        {
          title: "Asset",
          children: [
            {
              title: "Asset Category",
              url: "/admin/accounts/asset/category/all",
            },
            {
              title: "All Asset",
              url: "/admin/accounts/asset/all",
            },
            {
              title: "Add Asset",
              url: "/admin/accounts/asset/add",
            },
          ],
        },
        {
          title: "Income",
          url: "/admin/accounts/income/all",
        },
        {
          title: "Investment",
          url: "/admin/accounts/investment/all",
        },
        {
          title: "Bank Balance",
          url: "/admin/accounts/bank-balance",
        },
      ],
    },
    {
      title: "Report",
      icon: <TbReportAnalytics className="text-xl" />,
      items: [
        {
          title: "Stock Report",
          url: "/admin/report/stock",
        },
        {
          title: "Sales Report",
          url: "/admin/report/sales",
        },
        {
          title: "Purchase Report",
          url: "/admin/report/purchase",
        },
      ],
    },
    {
      title: "E-commerce Setting",
      icon: <BiStore className="text-lg" />,
      items: [
        {
          title: "Shipping Configuration",
          url: "/admin/e-commerce/shipping/all",
        },
        {
          title: "Company Information",
          url: "/admin/e-commerce/company",
        },
      ],
    },
    {
      title: "Banner Setting",
      icon: <GiVerticalBanner className="text-lg" />,
      items: [
        {
          title: "Main Banner",
          url: "/admin/banner/main/all",
        },
        {
          title: "Campaign Banner",
          url: "/admin/banner/campaign/all",
        },
        {
          title: "Shop Banner",
          url: "/admin/banner/shop",
        },
      ],
    },
    {
      title: "Frontend Setting",
      icon: <FiMonitor className="text-lg" />,
      items: [
        {
          title: "Logo",
          url: "/admin/frontend/logo",
        },
        {
          title: "Favicon",
          url: "/admin/frontend/favicon",
        },
        {
          title: "About Us",
          url: "/admin/frontend/about-us",
        },
        {
          title: "Contact Us",
          url: "/admin/frontend/contact-us",
        },
        {
          title: "FAQ",
          url: "/admin/frontend/faq/all",
        },
        {
          title: "Custom Pages",
          url: "/admin/frontend/custom-pages/all",
        },
        {
          title: "Features",
          url: "/admin/frontend/feature/all",
        },
        {
          title: "Headline",
          url: "/admin/frontend/headline/all",
        },
        {
          title: "Blogs",
          url: "/admin/frontend/blog/all",
        },
      ],
    },
    {
      title: "Payment",
      icon: <MdOutlinePayments className="text-[19px]" />,
      items: [
        {
          title: "Payment Gateway",
          url: "/admin/payment/payment-gateway",
        },
        {
          title: "Manual Payment Method",
          url: "/admin/payment/manual-payment-method/all",
        },
        {
          title: "Manual Payment History",
          url: "/admin/payment/manual-payment-history/all",
        },
      ],
    },
    {
      title: "User & Roles",
      icon: <MdOutlineVerifiedUser className="text-[19px]" />,
      items: [
        {
          title: "Role Management",
          url: "/admin/user-management/role/all",
        },
        {
          title: "User Management",
          url: "/admin/user-management/user/all",
        },
      ],
    },
    {
      title: "My Profile",
      icon: <VscAccount className="text-lg" />,
      items: [
        {
          title: "My Profile",
          url: "/admin/my-profile",
        },
        {
          title: "Change Password",
          url: "/admin/profile/change-password",
        },
      ],
    },
    {
      title: "Setting",
      icon: <IoSettingsOutline className="text-[19px]" />,
      items: [
        {
          title: "SMTP Configuration",
          url: "/admin/setting/smtp",
        },
        {
          title: "SMS Configuration",
          url: "/admin/setting/sms",
        },
        {
          title: "Courier Configuration",
          url: "/admin/setting/courier",
        },
        {
          title: "Fraud Check Config",
          url: "/admin/setting/fraud-check",
        },
        {
          title: "Popup Notice",
          url: "/admin/setting/popup-notice",
        },
      ],
    },
    {
      title: "SEO",
      icon: <AiOutlineLineChart className="text-[19px]" />,
      url: "/admin/seo",
    },
  ],
};
