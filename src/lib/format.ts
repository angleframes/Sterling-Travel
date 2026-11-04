/** All prices are Indian Rupees, in Indian digit grouping: ₹1,25,000. */
export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
