import { lazy, Suspense, useRef } from "react";
const JoditEditor = lazy(() => import("jodit-react"));

interface DetailsProps {
  details: string;
  setDetails: (details: string) => void;
}

export default function Details({ details, setDetails }: DetailsProps) {
  const editor = useRef(null);

  return (
    <div className="add_product_details mt-4">
      <label className="text-sm">Description</label>

      <div className="mt-2 h400">
        <Suspense fallback={<div>Loading Editor...</div>}>
          <JoditEditor
            ref={editor}
            value={details}
            tabIndex={1}
            onChange={(newContent) => setDetails(newContent)}
          />
        </Suspense>
      </div>
    </div>
  );
}
