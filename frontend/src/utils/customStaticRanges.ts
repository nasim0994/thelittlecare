import { defaultStaticRanges } from "react-date-range";

type IRangeParam = {
  startDate: Date;
  endDate: Date;
};

const thisYearRange = {
  label: "This Year",
  range: () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    return { startDate: start, endDate: end };
  },
  isSelected: (rangeParam: IRangeParam) => {
    const { startDate: s, endDate: e } = thisYearRange.range();

    const rStart = new Date(rangeParam.startDate);
    const rEnd = new Date(rangeParam.endDate);
    rStart.setHours(0, 0, 0, 0);
    rEnd.setHours(0, 0, 0, 0);

    return rStart.getTime() === s.getTime() && rEnd.getTime() === e.getTime();
  },
};

const lastYearRange = {
  label: "Last Year",
  range: () => {
    const start = new Date(new Date().getFullYear() - 1, 0, 1);
    const end = new Date(new Date().getFullYear() - 1, 11, 31);
    return { startDate: start, endDate: end };
  },
  isSelected: (rangeParam: IRangeParam) => {
    const { startDate: s, endDate: e } = lastYearRange.range();
    return (
      rangeParam.startDate.getTime() === s.getTime() &&
      rangeParam.endDate.getTime() === e.getTime()
    );
  },
};

export const maximumRange = {
  label: "Maximum",
  range: () => {
    const start = new Date(2017, 0, 1);
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    return { startDate: start, endDate: end };
  },
  isSelected: (rangeParam: IRangeParam) => {
    const { startDate: s, endDate: e } = maximumRange.range();

    const rStart = new Date(rangeParam.startDate);
    const rEnd = new Date(rangeParam.endDate);
    rStart.setHours(0, 0, 0, 0);
    rEnd.setHours(0, 0, 0, 0);

    return rStart.getTime() === s.getTime() && rEnd.getTime() === e.getTime();
  },
};

const baseStaticRanges = [
  ...defaultStaticRanges,
  thisYearRange,
  lastYearRange,
  maximumRange,
];

const customRangePreset = {
  label: "Custom",
  range: (state: IRangeParam[]) => {
    return {
      startDate: state[0].startDate,
      endDate: state[0].endDate,
    };
  },
  isSelected: (rangeParam: IRangeParam) => {
    const matchedOther = baseStaticRanges.find(
      (sr) => typeof sr.isSelected === "function" && sr.isSelected(rangeParam)
    );
    return !matchedOther;
  },
};

export const customStaticRanges = [...baseStaticRanges, customRangePreset];
