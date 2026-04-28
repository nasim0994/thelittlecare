import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Pagination from "@/components/pagination/Pagination";
import React from "react";
import { useSearchParams } from "react-router-dom";

export default function PaginationWrap({
  setLimit,
  meta,
  currentPage,
  setCurrentPage,
  limit,
}: {
  setLimit: (value: undefined | string) => void;
  meta: {
    page: number;
    pages: number;
  };
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  limit?: number | string;
}) {
  const [, setSearchParams] = useSearchParams();
  const handleLimitChange = (value: string) => {
    setLimit(value);
    setCurrentPage(1);

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev.toString());
      params.set("limit", value);
      params.set("page", "1");
      return params;
    });
  };

  return (
    <div className="mt-4 sm:flex gap-3 justify-between items-center text-sm">
      <div className="flex items-center gap-1">
        <p className="text-neutral-content">Rows per page</p>
        <Select onValueChange={handleLimitChange} value={String(limit)}>
          <SelectTrigger className="min-w-16 w-max text-[13px]">
            <SelectValue placeholder={String(limit)} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
              <SelectItem value="200">200</SelectItem>
              <SelectItem value="all">All</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-neutral-content whitespace-nowrap">
          Page {meta?.page} of {meta?.pages}
        </p>
        <Pagination
          pages={meta?.pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}
