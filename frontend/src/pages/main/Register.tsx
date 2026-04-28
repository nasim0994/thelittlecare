import RegisterForm from "@/components/modules/auth/RegisterForm";
import usePageView from "@/hooks/usePageView";
import { useGetFaviconQuery } from "@/redux/features/favicon/faviconApi";

export default function Register() {
  usePageView("Register");
  window.scroll(0, 0);
  const { data } = useGetFaviconQuery({});
  const icon = data?.data?.favicon;

  return (
    <section className="flex min-h-[80vh] items-center justify-center py-5">
      <div className="w-[90%] rounded-lg border-2 border-gray-100 p-6 sm:w-[500px] bg-base-100">
        <div className="mb-6 flex items-center justify-center gap-4 border-b pb-4">
          <img
            src={`${import.meta.env.VITE_BACKEND_URL}/${icon}`}
            alt="icon"
            className="w-10"
          />
          <div>
            <h1 className="text-2xl font-semibold text-neutral">Sign Up</h1>
            <p className="text-sm text-neutral-content">
              Enter your Name, Phone Number & Password to sign up.
            </p>
          </div>
        </div>

        <RegisterForm />
      </div>
    </section>
  );
}
