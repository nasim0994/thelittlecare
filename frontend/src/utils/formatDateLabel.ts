import moment from "moment";
import { customStaticRanges } from "./customStaticRanges";

export interface StaticRange {
  label: string;
  isSelected?: (range: { startDate: Date; endDate: Date }) => boolean;
}

export const formatDateLabel = (
  state: { startDate: Date; endDate: Date }[]
): string => {
  if (!state || state.length === 0 || !state[0]) return "";

  const { startDate, endDate } = state[0];

  const matched = customStaticRanges.find(
    (sr) =>
      typeof sr.isSelected === "function" &&
      sr.isSelected({ startDate, endDate })
  );

  const formattedStart = moment(startDate).format("MMM DD, YYYY");
  const formattedEnd = moment(endDate).format("MMM DD, YYYY");

  if (matched) {
    return formattedStart === formattedEnd
      ? `${matched.label}: ${formattedStart}`
      : `${matched.label}: ${formattedStart} - ${formattedEnd}`;
  }

  return `${formattedStart} - ${formattedEnd}`;
};
