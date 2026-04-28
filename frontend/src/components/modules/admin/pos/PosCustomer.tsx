import { MdArrowDropDown } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import type { ICustomer } from "@/interface/customerInterface";
import { useGetAllCustomerQuery } from "@/redux/features/customer/customerApi";

interface PosCustomerProps {
  customerName: string;
  setCustomerName: (name: string) => void;
  setCustomerPhone: (phone: string) => void;
  setCustomerEmail: (email: string) => void;
  setAddress: (address: string) => void;
  selectedCustomer: ICustomer | null;
  setSelectedCustomer: (customer: ICustomer | null) => void;
  note?: string;
  setNote?: (note: string) => void;
}

export default function PosCustomer({
  customerName,
  setCustomerName,
  setCustomerPhone,
  setCustomerEmail,
  setAddress,
  selectedCustomer,
  setSelectedCustomer,
  setNote,
}: PosCustomerProps) {
  const [open, setOpen] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerOpen, setCustomerOpen] = useState<boolean>(false);

  const { data: customer, isFetching } = useGetAllCustomerQuery({
    isActive: true,
    search: customerSearch,
    limit: 10,
  });
  const customers = customer?.data || [];

  const handleCustomerInfoSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const name = (target.elements.namedItem("name") as HTMLInputElement)?.value;
    const phone = (target.elements.namedItem("phone") as HTMLInputElement)
      ?.value;
    const email = (target.elements.namedItem("email") as HTMLInputElement)
      ?.value;
    const address = (
      target.elements.namedItem("address") as HTMLTextAreaElement
    )?.value;
    const note =
      (target.elements.namedItem("note") as HTMLTextAreaElement)?.value || "";

    setCustomerName(name);
    setCustomerPhone(phone);
    setCustomerEmail(email);
    setAddress(address);
    if (setNote) setNote(note);
    setCustomerOpen(false);
    setSelectedCustomer(null);
    target.reset();
  };

  return (
    <div>
      <div className="flex gap-1 items-center">
        <div className="w-full">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between border-border font-light"
              >
                {customerName
                  ? customerName
                  : selectedCustomer?._id
                  ? customers?.find(
                      (customer: ICustomer) =>
                        customer?._id == selectedCustomer?._id
                    )?.name
                  : "Select customer..."}
                <MdArrowDropDown className="opacity-70" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0 border-none">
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
                            setSelectedCustomer(null);
                            setOpen(false);
                            setCustomerSearch("");
                          }}
                          className="text-sm px-2 py-[5px] text-neutral hover:bg-gray-100 duration-200 w-full rounded flex items-center justify-between"
                        >
                          All{" "}
                          <Check
                            width={15}
                            className={cn(
                              "ml-auto text-neutral-content",
                              selectedCustomer?._id === customer?._id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                        </button>
                      </li>
                      {customers?.map((customer: ICustomer) => (
                        <li key={customer?._id}>
                          <button
                            onClick={() => {
                              setSelectedCustomer(customer);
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
                                selectedCustomer?._id === customer?._id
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

        <Dialog open={customerOpen} onOpenChange={setCustomerOpen}>
          <DialogTrigger>
            <button className="bg-primary text-primary-foreground px-2 py-2 rounded text-sm">
              New
            </button>
          </DialogTrigger>
          <DialogContent className="border-border">
            <DialogHeader>
              <DialogTitle>Customer Info</DialogTitle>
              <DialogDescription className="mt-4">
                <form
                  onSubmit={handleCustomerInfoSubmit}
                  className="flex flex-col gap-3"
                >
                  <div>
                    <label>Name *</label>
                    <input type="text" required name="name" />
                  </div>
                  <div>
                    <label>Phone *</label>
                    <input type="text" required name="phone" />
                  </div>
                  <div>
                    <label>Email</label>
                    <input type="text" name="email" />
                  </div>
                  <div>
                    <label>Address *</label>
                    <textarea name="address" required></textarea>
                  </div>
                  <div>
                    <label>Note</label>
                    <textarea name="note"></textarea>
                  </div>

                  <div>
                    <button type="submit" className="primary_btn">
                      Submit
                    </button>
                  </div>
                </form>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
