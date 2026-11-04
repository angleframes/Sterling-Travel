import { site } from "@/config/site";

export const money = (n: number) => `${site.currency} ${n.toLocaleString("en-US")}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
