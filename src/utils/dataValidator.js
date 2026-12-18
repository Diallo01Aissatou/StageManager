export const dateValidator = (startDate, endDate) => {
 
  if (!startDate || !endDate) return true;

  return new Date(endDate) > new Date(startDate);
};