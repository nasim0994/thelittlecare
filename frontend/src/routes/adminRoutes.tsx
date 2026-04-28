import { lazy } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import AdminProtectedRoute from "@/protectedRoute/AdminProtectedRoute";
import { Navigate } from "react-router-dom";
import Load from "@/utils/loadComponent";
import BulkOrderPrint from "@/pages/admin/order/BulkOrderPrint";

// Lazy Imports
const Dashboard = lazy(() => import("@/pages/admin/dashboard/Dashboard"));

// Supplier
const AllSupplier = lazy(
  () => import("@/pages/admin/contact/supplier/AllSupplier")
);
const AddSupplier = lazy(
  () => import("@/pages/admin/contact/supplier/AddSupplier")
);
const EditSupplier = lazy(
  () => import("@/pages/admin/contact/supplier/EditSupplier")
);

// Customer
const AllCustomer = lazy(
  () => import("@/pages/admin/contact/customer/AllCustomer")
);
const AddCustomer = lazy(
  () => import("@/pages/admin/contact/customer/AddCustomer")
);
const EditCustomer = lazy(
  () => import("@/pages/admin/contact/customer/EditCustomer")
);

// Category
const AllCategory = lazy(
  () => import("@/pages/admin/product/category/AllCategory")
);
const AddCategory = lazy(
  () => import("@/pages/admin/product/category/AddCategory")
);
const EditCategory = lazy(
  () => import("@/pages/admin/product/category/EditCategory")
);

// Sub Category
const AllSubCategory = lazy(
  () => import("@/pages/admin/product/subCategory/AllSubCategory")
);
const AddSubCategory = lazy(
  () => import("@/pages/admin/product/subCategory/AddSubCategory")
);
const EditSubCategory = lazy(
  () => import("@/pages/admin/product/subCategory/EditSubCategory")
);

// Sub Sub Category
const AllSubSubCategory = lazy(
  () => import("@/pages/admin/product/subSubCategory/AllSubSubCategory")
);
const AddSubSubCategory = lazy(
  () => import("@/pages/admin/product/subSubCategory/AddSubSubCategory")
);
const EditSubSubCategory = lazy(
  () => import("@/pages/admin/product/subSubCategory/EditSubSubCategory")
);

// Color
const AllColor = lazy(() => import("@/pages/admin/product/color/AllColor"));
const AddColor = lazy(() => import("@/pages/admin/product/color/AddColor"));
const EditColor = lazy(() => import("@/pages/admin/product/color/EditColor"));

// Brand
const AllBrand = lazy(() => import("@/pages/admin/product/brand/AllBrand"));
const AddBrand = lazy(() => import("@/pages/admin/product/brand/AddBrand"));
const EditBrand = lazy(() => import("@/pages/admin/product/brand/EditBrand"));

// Product
const AllProduct = lazy(
  () => import("@/pages/admin/product/product/AllProduct")
);
const AddProduct = lazy(
  () => import("@/pages/admin/product/product/AddProduct")
);
const EditProduct = lazy(
  () => import("@/pages/admin/product/product/EditProduct")
);

// Purchase
const AllPurchase = lazy(() => import("@/pages/admin/Purchase/AllPurchase"));
const AddPurchase = lazy(() => import("@/pages/admin/Purchase/AddPurchase"));
const EditPurchase = lazy(() => import("@/pages/admin/Purchase/EditPurchase"));

// POS
const POS = lazy(() => import("@/pages/admin/pos/POS"));

// Order
const AllOrder = lazy(() => import("@/pages/admin/order/AllOrder"));
const OrderDetails = lazy(() => import("@/pages/admin/order/OrderDetails"));
const EditOrder = lazy(() => import("@/pages/admin/order/EditOrder"));
const OrderInvoice = lazy(() => import("@/pages/admin/order/OrderInvoice"));
const FraudChecker = lazy(() => import("@/pages/admin/order/FraudChecker"));
const AllIncompleteOrder = lazy(
  () => import("@/pages/admin/incompleteOrder/AllIncompleteOrder")
);

// Accounts
const AllPaymentMethod = lazy(
  () => import("@/pages/admin/accounts/paymentMethod/AllPaymentMethod")
);
const AllTransaction = lazy(
  () => import("@/pages/admin/accounts/transaction/AllTransaction")
);
const AllFundTransfer = lazy(
  () => import("@/pages/admin/accounts/fundTransfer/AllFundTransfer")
);

const AllFund = lazy(() => import("@/pages/admin/accounts/fund/AllFund"));
const AddFund = lazy(() => import("@/pages/admin/accounts/fund/AddFund"));
const EditFund = lazy(() => import("@/pages/admin/accounts/fund/EditFund"));

const AllAssetCategory = lazy(
  () => import("@/pages/admin/accounts/asset/category/AllAssetCategory")
);
const AddAssetCategory = lazy(
  () => import("@/pages/admin/accounts/asset/category/AddAssetCategory")
);
const EditAssetCategory = lazy(
  () => import("@/pages/admin/accounts/asset/category/EditAssetCategory")
);

const AllAsset = lazy(
  () => import("@/pages/admin/accounts/asset/assets/AllAsset")
);
const AddAsset = lazy(
  () => import("@/pages/admin/accounts/asset/assets/AddAsset")
);
const EditAsset = lazy(
  () => import("@/pages/admin/accounts/asset/assets/EditAsset")
);

const AllExpenseCategory = lazy(
  () => import("@/pages/admin/accounts/expense/category/AllExpenseCategory")
);
const AddExpenseCategory = lazy(
  () => import("@/pages/admin/accounts/expense/category/AddExpenseCategory")
);
const EditExpenseCategory = lazy(
  () => import("@/pages/admin/accounts/expense/category/EditExpenseCategory")
);

const AllExpense = lazy(
  () => import("@/pages/admin/accounts/expense/expense/AllExpense")
);
const AddExpense = lazy(
  () => import("@/pages/admin/accounts/expense/expense/AddExpense")
);
const EditExpense = lazy(
  () => import("@/pages/admin/accounts/expense/expense/EditExpense")
);
const ViewExpense = lazy(
  () => import("@/pages/admin/accounts/expense/expense/ViewExpense")
);

const AllInvestment = lazy(
  () => import("@/pages/admin/accounts/investment/AllInvestment")
);
const AddInvestment = lazy(
  () => import("@/pages/admin/accounts/investment/AddInvestment")
);
const EditInvestment = lazy(
  () => import("@/pages/admin/accounts/investment/EditInvestment")
);

const AllIncome = lazy(() => import("@/pages/admin/accounts/income/AllIncome"));
const AddIncome = lazy(() => import("@/pages/admin/accounts/income/AddIncome"));
const EditIncome = lazy(
  () => import("@/pages/admin/accounts/income/EditIncome")
);

const BankBalance = lazy(() => import("@/pages/admin/accounts/BankBalance"));

// Promo
const AllCoupon = lazy(() => import("@/pages/admin/promo/coupon/AllCoupon"));
const AddCoupon = lazy(() => import("@/pages/admin/promo/coupon/AddCoupon"));
const EditCoupon = lazy(() => import("@/pages/admin/promo/coupon/EditCoupon"));

const AllFlashSale = lazy(
  () => import("@/pages/admin/promo/flashSale/AllFlashSale")
);
const AddFlashSale = lazy(
  () => import("@/pages/admin/promo/flashSale/AddFlashSale")
);
const EditFlashSale = lazy(
  () => import("@/pages/admin/promo/flashSale/EditFlashSale")
);

// Reports
const StockReport = lazy(() => import("@/pages/admin/report/StockReport"));
const SalesReport = lazy(() => import("@/pages/admin/report/SalesReport"));
const PurchaseReport = lazy(
  () => import("@/pages/admin/report/PurchaseReport")
);

// Shipping Config
const AllShippingConfig = lazy(
  () =>
    import("@/pages/admin/eCommerceSetting/shippingConfig/AllShippingConfig")
);
const AddShippingConfig = lazy(
  () =>
    import("@/pages/admin/eCommerceSetting/shippingConfig/AddShippingConfig")
);
const EditShippingConfig = lazy(
  () =>
    import("@/pages/admin/eCommerceSetting/shippingConfig/EditShippingConfig")
);

const CompanyInfo = lazy(
  () => import("@/pages/admin/eCommerceSetting/companyInfo/CompanyInfo")
);

// Banner
const AllMainBanner = lazy(
  () => import("@/pages/admin/banner/mainBanner/AllMainBanner")
);
const AddMainBanner = lazy(
  () => import("@/pages/admin/banner/mainBanner/AddMainBanner")
);
const EditMainBanner = lazy(
  () => import("@/pages/admin/banner/mainBanner/EditMainBanner")
);

const AllCampaignBanner = lazy(
  () => import("@/pages/admin/banner/campaignBanner/AllCampaignBanner")
);
const AddCampaignBanner = lazy(
  () => import("@/pages/admin/banner/campaignBanner/AddCampaignBanner")
);
const EditCampaignBanner = lazy(
  () => import("@/pages/admin/banner/campaignBanner/EditCampaignBanner")
);

const ShopBanner = lazy(
  () => import("@/pages/admin/banner/shopBanner/ShopBanner")
);

// Frontend Settings
const Logo = lazy(() => import("@/pages/admin/frontend/logo/Logo"));
const Favicon = lazy(() => import("@/pages/admin/frontend/favicon/Favicon"));
const About = lazy(() => import("@/pages/admin/frontend/about/About"));
const Contact = lazy(() => import("@/pages/admin/frontend/contact/Contact"));

const AllPages = lazy(() => import("@/pages/admin/frontend/pages/AllPages"));
const AddPages = lazy(() => import("@/pages/admin/frontend/pages/AddPage"));
const EditPages = lazy(() => import("@/pages/admin/frontend/pages/EditPage"));

const AllFaq = lazy(() => import("@/pages/admin/frontend/faq/AllFaq"));
const AddFaq = lazy(() => import("@/pages/admin/frontend/faq/AddFaq"));
const EditFaq = lazy(() => import("@/pages/admin/frontend/faq/EditFaq"));

const AllFeature = lazy(
  () => import("@/pages/admin/frontend/feature/AllFeature")
);
const AddFeature = lazy(
  () => import("@/pages/admin/frontend/feature/AddFeature")
);
const EditFeature = lazy(
  () => import("@/pages/admin/frontend/feature/EditFeature")
);

const AllHeadline = lazy(
  () => import("@/pages/admin/frontend/headline/AllHeadline")
);
const AddHeadline = lazy(
  () => import("@/pages/admin/frontend/headline/AddHeadline")
);
const EditHeadline = lazy(
  () => import("@/pages/admin/frontend/headline/EditHeadline")
);

const AllBlog = lazy(() => import("@/pages/admin/frontend/blog/AllBlog"));
const AddBlog = lazy(() => import("@/pages/admin/frontend/blog/AddBlog"));
const EditBlog = lazy(() => import("@/pages/admin/frontend/blog/EditBlog"));

// Payment
const AllManualPayment = lazy(
  () => import("@/pages/admin/payment/manualPayment/AllManualPayment")
);
const AddManualPayment = lazy(
  () => import("@/pages/admin/payment/manualPayment/AddManualPayment")
);
const EditManualPayment = lazy(
  () => import("@/pages/admin/payment/manualPayment/EditManualPayment")
);

const AllManualPaymentHistory = lazy(
  () =>
    import("@/pages/admin/payment/manualPaymentHistory/AllManualPaymentHistory")
);

const PaymentGateway = lazy(
  () => import("@/pages/admin/payment/paymentGateway/PaymentGateway")
);

// Setting
const SMSConfig = lazy(
  () => import("@/pages/admin/setting/smsConfig/SMSConfig")
);
const SmtpConfig = lazy(
  () => import("@/pages/admin/setting/smtpConfig/SmtpConfig")
);
const CourierConfig = lazy(
  () => import("@/pages/admin/setting/courierConfig/CourierConfig")
);
const FraudCheckConfig = lazy(
  () => import("@/pages/admin/setting/fraudCheck/FraudCheckConfig")
);
const Notice = lazy(() => import("@/pages/admin/setting/notice/Notice"));

// User & Role
const AllRole = lazy(
  () => import("@/pages/admin/UserManagement/RoleManagement/AllRole")
);
const AllUser = lazy(
  () => import("@/pages/admin/UserManagement/UserManagement/AllUser")
);
const AddUser = lazy(
  () => import("@/pages/admin/UserManagement/UserManagement/AddUser")
);
const EditUser = lazy(
  () => import("@/pages/admin/UserManagement/UserManagement/EditUser")
);

// Profile
const MyProfile = lazy(() => import("@/pages/admin/Profile/MyProfile"));
const ChangePassword = lazy(
  () => import("@/pages/admin/Profile/ChangePassword")
);

// SEO
const SEO = lazy(() => import("@/pages/admin/seo/Seo"));

export const adminRoutes = {
  path: "/admin",
  element: (
    <AdminProtectedRoute>
      <AdminLayout />
    </AdminProtectedRoute>
  ),
  children: [
    {
      index: true,
      element: <Navigate to="dashboard" replace />,
    },
    {
      path: "dashboard",
      element: Load(<Dashboard />),
    },
    // supplier
    {
      path: "contact/supplier/all",
      element: Load(<AllSupplier />),
    },
    {
      path: "contact/supplier/add",
      element: Load(<AddSupplier />),
    },
    {
      path: "contact/supplier/edit/:id",
      element: Load(<EditSupplier />),
    },
    // customer
    {
      path: "contact/customer/all",
      element: Load(<AllCustomer />),
    },
    {
      path: "contact/customer/add",
      element: Load(<AddCustomer />),
    },
    {
      path: "contact/customer/edit/:id",
      element: Load(<EditCustomer />),
    },

    // category
    {
      path: "product/category/all",
      element: Load(<AllCategory />),
    },
    {
      path: "product/category/add",
      element: Load(<AddCategory />),
    },
    {
      path: "product/category/edit/:id",
      element: Load(<EditCategory />),
    },
    // sub category
    {
      path: "product/sub-category/all",
      element: Load(<AllSubCategory />),
    },
    {
      path: "product/sub-category/add",
      element: Load(<AddSubCategory />),
    },
    {
      path: "product/sub-category/edit/:id",
      element: Load(<EditSubCategory />),
    },
    // sub sub category
    {
      path: "product/sub-sub-category/all",
      element: Load(<AllSubSubCategory />),
    },
    {
      path: "product/sub-sub-category/add",
      element: Load(<AddSubSubCategory />),
    },
    {
      path: "product/sub-sub-category/edit/:id",
      element: Load(<EditSubSubCategory />),
    },
    // color
    {
      path: "product/color/all",
      element: Load(<AllColor />),
    },
    {
      path: "product/color/add",
      element: Load(<AddColor />),
    },
    {
      path: "product/color/edit/:id",
      element: Load(<EditColor />),
    },
    // brand
    {
      path: "product/brand/all",
      element: Load(<AllBrand />),
    },
    {
      path: "product/brand/add",
      element: Load(<AddBrand />),
    },
    {
      path: "product/brand/edit/:id",
      element: Load(<EditBrand />),
    },
    // product
    {
      path: "product/all",
      element: Load(<AllProduct />),
    },
    {
      path: "product/add",
      element: Load(<AddProduct />),
    },
    {
      path: "product/edit/:id",
      element: Load(<EditProduct />),
    },

    // purchase
    {
      path: "purchase/all",
      element: Load(<AllPurchase />),
    },
    {
      path: "purchase/add",
      element: Load(<AddPurchase />),
    },
    {
      path: "purchase/edit/:id",
      element: Load(<EditPurchase />),
    },
    // POS
    {
      path: "pos",
      element: Load(<POS />),
    },
    // Order
    {
      path: "order/all",
      element: Load(<AllOrder />),
    },
    {
      path: "order/view/:id",
      element: Load(<OrderDetails />),
    },
    {
      path: "order/edit/:id",
      element: Load(<EditOrder />),
    },
    {
      path: "order/invoice/:id",
      element: Load(<OrderInvoice />),
    },
    {
      path: "order/bulk-print",
      element: Load(<BulkOrderPrint />),
    },
    {
      path: "fraud-checker",
      element: Load(<FraudChecker />),
    },
    // Incomplete Order
    {
      path: "order/incomplete/all",
      element: Load(<AllIncompleteOrder />),
    },

    // accounts
    {
      path: "accounts",
      children: [
        {
          path: "payment-method/all",
          element: Load(<AllPaymentMethod />),
        },
        {
          path: "transaction/all",
          element: Load(<AllTransaction />),
        },
        {
          path: "fund-transfer/all",
          element: Load(<AllFundTransfer />),
        },
        // fund
        {
          path: "fund/all",
          element: Load(<AllFund />),
        },
        {
          path: "fund/add",
          element: Load(<AddFund />),
        },
        {
          path: "fund/edit/:id",
          element: Load(<EditFund />),
        },
        // asset category
        {
          path: "asset/category/all",
          element: Load(<AllAssetCategory />),
        },
        {
          path: "asset/category/add",
          element: Load(<AddAssetCategory />),
        },
        {
          path: "asset/category/edit/:id",
          element: Load(<EditAssetCategory />),
        },
        // asset
        {
          path: "asset/all",
          element: Load(<AllAsset />),
        },
        {
          path: "asset/add",
          element: Load(<AddAsset />),
        },
        {
          path: "asset/edit/:id",
          element: Load(<EditAsset />),
        },
        // expense category
        {
          path: "expense/category/all",
          element: Load(<AllExpenseCategory />),
        },
        {
          path: "expense/category/add",
          element: Load(<AddExpenseCategory />),
        },
        {
          path: "expense/category/edit/:id",
          element: Load(<EditExpenseCategory />),
        },
        // expense
        {
          path: "expense/all",
          element: Load(<AllExpense />),
        },
        {
          path: "expense/add",
          element: Load(<AddExpense />),
        },
        {
          path: "expense/edit/:id",
          element: Load(<EditExpense />),
        },
        {
          path: "expense/view/:id",
          element: Load(<ViewExpense />),
        },
        // investment
        {
          path: "investment/all",
          element: Load(<AllInvestment />),
        },
        {
          path: "investment/add",
          element: Load(<AddInvestment />),
        },
        {
          path: "investment/edit/:id",
          element: Load(<EditInvestment />),
        },
        // income
        {
          path: "income/all",
          element: Load(<AllIncome />),
        },
        {
          path: "income/add",
          element: Load(<AddIncome />),
        },
        {
          path: "income/edit/:id",
          element: Load(<EditIncome />),
        },

        //Bank balance
        {
          path: "bank-balance",
          element: Load(<BankBalance />),
        },
      ],
    },

    // coupon
    {
      path: "promo/coupon/all",
      element: Load(<AllCoupon />),
    },
    {
      path: "promo/coupon/add",
      element: Load(<AddCoupon />),
    },
    {
      path: "promo/coupon/edit/:id",
      element: Load(<EditCoupon />),
    },
    // flash sale
    {
      path: "promo/flash-sale/all",
      element: Load(<AllFlashSale />),
    },
    {
      path: "promo/flash-sale/add",
      element: Load(<AddFlashSale />),
    },
    {
      path: "promo/flash-sale/edit/:id",
      element: Load(<EditFlashSale />),
    },

    // report
    {
      path: "report/stock",
      element: Load(<StockReport />),
    },
    {
      path: "report/sales",
      element: Load(<SalesReport />),
    },
    {
      path: "report/purchase",
      element: Load(<PurchaseReport />),
    },

    // shipping config
    {
      path: "e-commerce/shipping/all",
      element: Load(<AllShippingConfig />),
    },
    {
      path: "e-commerce/shipping/add",
      element: Load(<AddShippingConfig />),
    },
    {
      path: "e-commerce/shipping/edit/:id",
      element: Load(<EditShippingConfig />),
    },
    // company info
    {
      path: "e-commerce/company",
      element: Load(<CompanyInfo />),
    },

    // banner
    {
      path: "banner/main/all",
      element: Load(<AllMainBanner />),
    },
    {
      path: "banner/main/add",
      element: Load(<AddMainBanner />),
    },
    {
      path: "banner/main/edit/:id",
      element: Load(<EditMainBanner />),
    },
    // campaign banner
    {
      path: "banner/campaign/all",
      element: Load(<AllCampaignBanner />),
    },
    {
      path: "banner/campaign/add",
      element: Load(<AddCampaignBanner />),
    },
    {
      path: "banner/campaign/edit/:id",
      element: Load(<EditCampaignBanner />),
    },

    // shop banner
    {
      path: "banner/shop",
      element: Load(<ShopBanner />),
    },

    // frontend setting
    {
      path: "frontend/logo",
      element: Load(<Logo />),
    },
    {
      path: "frontend/favicon",
      element: Load(<Favicon />),
    },
    {
      path: "frontend/about-us",
      element: Load(<About />),
    },
    {
      path: "frontend/contact-us",
      element: Load(<Contact />),
    },
    // custom page
    {
      path: "frontend/custom-pages/all",
      element: Load(<AllPages />),
    },
    {
      path: "frontend/custom-pages/add",
      element: Load(<AddPages />),
    },
    {
      path: "frontend/custom-pages/edit/:id",
      element: Load(<EditPages />),
    },
    // faq
    {
      path: "frontend/faq/all",
      element: Load(<AllFaq />),
    },
    {
      path: "frontend/faq/add",
      element: Load(<AddFaq />),
    },
    {
      path: "frontend/faq/edit/:id",
      element: Load(<EditFaq />),
    },
    // feature
    {
      path: "frontend/feature/all",
      element: Load(<AllFeature />),
    },
    {
      path: "frontend/feature/add",
      element: Load(<AddFeature />),
    },
    {
      path: "frontend/feature/edit/:id",
      element: Load(<EditFeature />),
    },
    // headline
    {
      path: "frontend/headline/all",
      element: Load(<AllHeadline />),
    },
    {
      path: "frontend/headline/add",
      element: Load(<AddHeadline />),
    },
    {
      path: "frontend/headline/edit/:id",
      element: Load(<EditHeadline />),
    },
    // blog
    {
      path: "frontend/blog/all",
      element: Load(<AllBlog />),
    },
    {
      path: "frontend/blog/add",
      element: Load(<AddBlog />),
    },
    {
      path: "frontend/blog/edit/:id",
      element: Load(<EditBlog />),
    },

    // manual payment method
    {
      path: "payment/manual-payment-method/all",
      element: Load(<AllManualPayment />),
    },
    {
      path: "payment/manual-payment-method/add",
      element: Load(<AddManualPayment />),
    },
    {
      path: "payment/manual-payment-method/edit/:id",
      element: Load(<EditManualPayment />),
    },
    // manual payment history
    {
      path: "payment/manual-payment-history/all",
      element: Load(<AllManualPaymentHistory />),
    },
    //  payment gateway
    {
      path: "payment/payment-gateway",
      element: Load(<PaymentGateway />),
    },

    //  setting
    {
      path: "setting/sms",
      element: Load(<SMSConfig />),
    },
    {
      path: "setting/smtp",
      element: Load(<SmtpConfig />),
    },
    {
      path: "setting/courier",
      element: Load(<CourierConfig />),
    },
    {
      path: "setting/fraud-check",
      element: Load(<FraudCheckConfig />),
    },
    {
      path: "setting/popup-notice",
      element: Load(<Notice />),
    },

    // user & role management
    {
      path: "user-management/role/all",
      element: Load(<AllRole />),
    },
    {
      path: "user-management/user/all",
      element: Load(<AllUser />),
    },
    {
      path: "user-management/user/add",
      element: Load(<AddUser />),
    },
    {
      path: "user-management/user/edit/:id",
      element: Load(<EditUser />),
    },

    // profile
    {
      path: "my-profile",
      element: Load(<MyProfile />),
    },
    {
      path: "profile/change-password",
      element: Load(<ChangePassword />),
    },

    // seo setting
    {
      path: "seo",
      element: Load(<SEO />),
    },
  ],
};
