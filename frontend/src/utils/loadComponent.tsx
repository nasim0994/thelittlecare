import Spinner from "@/components/shared/Spinner";
import { Suspense } from "react";

const Load = (component: React.ReactNode) => {
  return <Suspense fallback={<Spinner />}>{component}</Suspense>;
};

export default Load;
