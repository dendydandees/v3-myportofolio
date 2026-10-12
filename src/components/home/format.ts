import type { Work, YearMonth } from "../../data/site";

const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const month = (ym: YearMonth) => monthYear.format(new Date(ym));

/** "Oct 2024 to now", "Jul 2024 to Oct 2024". */
export const formatSpan = ({ start, end }: Pick<Work, "start" | "end">) =>
  `${month(start)} to ${end === "present" ? "now" : month(end)}`;
