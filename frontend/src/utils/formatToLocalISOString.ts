const now = new Date();
export const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
export const lastDayOfMonth = new Date(
  now.getFullYear(),
  now.getMonth() + 1,
  0
);

export const formatToLocalISOString = (date: Date) => {
  const tzOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - tzOffset).toISOString();
};
