import Footer from "@/components/shared/Footer/Footer";
import Header from "@/components/shared/Header/Header";
import { useGetNoticeQuery } from "@/redux/features/notice/noticeApi";
import { Link, Outlet } from "react-router";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useEffect, useState } from "react";

export default function MainLayout() {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const { data } = useGetNoticeQuery({ isActive: true });
  const notice = data?.data;

  useEffect(() => {
    if (notice) setNoticeOpen(true);
  }, [notice]);

  return (
    <>
      <Header />
      <main className="min-h-[90vh] bg-base-100">
        <Outlet />
      </main>
      <Footer />

      <Dialog open={noticeOpen} onOpenChange={setNoticeOpen}>
        <DialogContent>
          <Link to={notice?.link} onClick={() => setNoticeOpen(false)}>
            <img
              src={import.meta.env.VITE_BACKEND_URL + notice?.image}
              alt="notice_image"
              className="w-max mx-auto max-h-[70vh]"
            />
          </Link>
        </DialogContent>
      </Dialog>
    </>
  );
}
