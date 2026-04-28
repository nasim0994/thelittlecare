import usePageView from "@/hooks/usePageView";

export default function MyReview() {
  usePageView("My Review");
  window.scrollTo(0, 0);
  return <section>MyReview</section>;
}
