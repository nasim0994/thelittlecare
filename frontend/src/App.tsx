import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { useEffect } from "react";
import { useGetSEOQuery } from "./redux/features/seo/seoApi";
import { useGetFaviconQuery } from "./redux/features/favicon/faviconApi";

export default function App() {
  const { data } = useGetSEOQuery({});
  const seo = data?.data;

  const { data: faviconData } = useGetFaviconQuery({});
  const icon = faviconData?.data?.favicon;

  useEffect(() => {
    document.title = seo?.title || "Your Page Title";

    if (icon) {
      const link =
        (document.querySelector("link[rel='icon']") as HTMLLinkElement) ||
        document.createElement("link");
      link.rel = "icon";
      link.href = `${import.meta.env.VITE_BACKEND_URL}/${icon}`;
      document.head.appendChild(link);
    }

    const setMeta = (name: string, content: string) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta("description", seo?.description);
    setMeta("keywords", seo?.keywords);
    setMeta("author", seo?.author);
    setMeta("designer", seo?.designer);
    setMeta("subject", seo?.subject);
    setMeta("copyright", seo?.copyright);
    setMeta("url", seo?.url);

    // og tags
    setMeta("og:title", seo?.ogTitle || seo?.title);
    setMeta("og:description", seo?.ogDescription || seo?.description);
    setMeta("og:url", window.location.href);
    setMeta(
      "og:image",
      seo?.ogImageUrl || import.meta.env.VITE_BACKEND_URL + icon
    );

    if (seo?.facebook_domain_verification) {
      setMeta(
        "facebook-domain-verification",
        seo?.facebook_domain_verification
      );
    }

    if (seo?.google_site_verification) {
      setMeta("google-site-verification", seo?.google_site_verification);
    }

    // gtm
    const script = document.createElement("script");
    script.innerHTML = `
      (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
        var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != "dataLayer" ? "&l=" + l : "";
        j.async = true;
        j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, "script", "dataLayer", "${seo?.google_tag_manager}");
    `;
    // Append the script to the head
    if (seo?.google_tag_manager) document.head.appendChild(script);

    // input number type mouse wheel off
    const preventScroll = (e: WheelEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" &&
        (target as HTMLInputElement).type === "number"
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("wheel", preventScroll, { passive: false });

    return () => {
      document.removeEventListener("wheel", preventScroll);
    };
  }, [seo, icon]);

  return (
    <>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${seo?.google_tag_manager}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>

      <RouterProvider router={router} />
    </>
  );
}
