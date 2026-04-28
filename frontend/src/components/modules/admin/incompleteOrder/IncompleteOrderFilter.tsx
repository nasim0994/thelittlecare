import DateRangeFilter from "@/components/shared/DateRangeFilter/DateRangeFilter";

type IProps = {
  search: string;
  setSearch: (value: string) => void;
  state: any[];
  setState: React.Dispatch<React.SetStateAction<any[]>>;
};

export default function IncompleteOrderFilter({
  search,
  setSearch,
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
          placeholder="Search by customer info..."
        />
      </div>

      <DateRangeFilter state={state} setState={setState} />
    </div>
  );
}
