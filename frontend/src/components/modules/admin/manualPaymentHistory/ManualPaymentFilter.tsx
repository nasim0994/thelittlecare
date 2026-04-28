import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DateRangeFilter from "@/components/shared/DateRangeFilter/DateRangeFilter";

type IProps = {
  search: string;
  setSearch: (value: string) => void;
  selectedStatus: string | undefined;
  setSelectedStatus: (value: string | undefined) => void;
  state: any[];
  setState: React.Dispatch<React.SetStateAction<any[]>>;
};

export default function ManualPaymentFilter({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  state,
  setState,
}: IProps) {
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

              <SelectItem value="pending">
                <span className="capitalize text-sm text-yellow-500">
                  pending
                </span>
              </SelectItem>
              <SelectItem value="approved">
                <span className="capitalize text-sm text-blue-500">
                  Approved
                </span>
              </SelectItem>
              <SelectItem value="rejected">
                <span className="capitalize text-sm text-green-500">
                  Rejected
                </span>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
