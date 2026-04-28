import { useGetSEOQuery } from "@/redux/features/seo/seoApi";
import { useEffect } from "react";

export default function useTitle(title: string): void {
  const { data } = useGetSEOQuery({});
  const defaultTitle = data?.data?.title;

  useEffect(() => {
    if (defaultTitle) {
      document.title = title + " - " + defaultTitle;
    } else {
      document.title = title;
    }
  }, [title, defaultTitle]);
}
