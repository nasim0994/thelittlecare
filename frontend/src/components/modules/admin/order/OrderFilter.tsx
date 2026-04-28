import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ICustomer } from "@/interface/customerInterface";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useGetAllCustomerQuery } from "@/redux/features/customer/customerApi";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import DateRangeFilter from "@/components/shared/DateRangeFilter/DateRangeFilter";
import { orderStatus } from "@/constants/orderStatus";

type IProps = {
  search: string;
  setSearch: (value: string) => void;
  selectedCustomer: string | undefined;
  setSelectedCustomer: (value: string | undefined) => void;
  selectedStatus: string | undefined;
  setSelectedStatus: (value: string | undefined) => void;
  state: any[];
  setState: React.Dispatch<React.SetStateAction<any[]>>;
};

export default function OrderFilter({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  selectedCustomer,
  setSelectedCustomer,
  state,
  setState,
}: IProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [customerSearch, setCustomerSearch] = useState("");

  const { data, isFetching } = useGetAllCustomerQuery({
    search: customerSearch,
    limit: 10,
  });
  const customers = data?.data;

  return (
    <div className="flex flex-wrap gap-2">
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by invoice..."
        />
      </div>

      <DateRangeFilter state={state} setState={setState} />

      <div>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-44 justify-between border-border font-light"
            >
              {selectedCustomer
                ? customers?.find(
                    (customer: ICustomer) => customer?._id == selectedCustomer
                  )?.name
                : "Select customer..."}
              <MdArrowDropDown className="opacity-70" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-44 p-0 border-none">
            <div className="relative">
              <input
                type="text"
                className="border-border placeholder:text-sm"
                placeholder="Search Lead..."
                onChange={(e) => setCustomerSearch(e.target.value)}
                value={customerSearch}
                style={{
                  paddingLeft: "28px",
                }}
              />
              <Search
                className="text-neutral-content absolute top-2 left-2"
                width={15}
              />
            </div>

            <div className="p-1">
              <ul>
                {isFetching ? (
                  <p className="text-neutral-content text-sm p-2">
                    Searching...
                  </p>
                ) : (
                  <>
                    <li>
                      <button
                        onClick={() => {
                          setSelectedCustomer("");
                          setOpen(false);
                          setCustomerSearch("");
                        }}
                        className="text-sm px-2 py-[5px] text-neutral hover:bg-gray-100 duration-200 w-full rounded flex items-center justify-between"
                      >
                        All{" "}
                        {!selectedCustomer && (
                          <Check
                            width={15}
                            className={cn("ml-auto text-neutral-content")}
                          />
                        )}
                      </button>
                    </li>
                    {customers?.map((customer: ICustomer) => (
                      <li key={customer?._id}>
                        <button
                          onClick={() => {
                            setSelectedCustomer(customer?._id);
                            setOpen(false);
                            setCustomerSearch("");
                          }}
                          className="text-sm px-2 py-[5px] text-neutral hover:bg-gray-100 duration-200 w-full rounded flex items-center justify-between"
                        >
                          {customer?.name}
                          <Check
                            width={15}
                            className={cn(
                              "ml-auto text-neutral-content",
                              selectedCustomer === customer?._id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                        </button>
                      </li>
                    ))}
                  </>
                )}
              </ul>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div>
        <Select
          value={selectedStatus}
          onValueChange={(value) => setSelectedStatus(value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All</SelectItem>

              {orderStatus?.map((item) => (
                <SelectItem value={item?.value} key={item?.value}>
                  <span className="capitalize text-sm">{item?.text}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
