import { customStaticRanges } from "@/utils/customStaticRanges";
import { formatDateLabel } from "@/utils/formatDateLabel";
import { useEffect, useRef, useState } from "react";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { BsCalendarDate } from "react-icons/bs";

export default function DateRangeFilter({
  state,
  setState,
}: {
  state: any[];
  setState: React.Dispatch<React.SetStateAction<any[]>>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [openDate, setOpenDate] = useState(false);

  const handleClickOutside = (e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      setOpenDate(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={ref}>
      <button
        onClick={() => setOpenDate(!openDate)}
        className="border border-border rounded cursor-pointer dateFilterBtn w-full p-2 text-sm hover:bg-gray-100 duration-200 flex items-center gap-2"
      >
        <BsCalendarDate className="-mt-px text-[15px]" />{" "}
        {formatDateLabel(state)}
      </button>
      {openDate && (
        <div className="absolute z-50">
          <DateRangePicker
            onChange={(item) => {
              const { startDate, endDate } = item.selection;
              setState([
                {
                  startDate: startDate ?? new Date(),
                  endDate: endDate ?? new Date(),
                  key: "selection",
                },
              ]);
              setOpenDate(false);
            }}
            moveRangeOnFirstSelection={false}
            months={2}
            ranges={state}
            staticRanges={customStaticRanges as any[]}
            direction={window.innerWidth < 640 ? "vertical" : "horizontal"}
          />
        </div>
      )}
    </div>
  );
}
