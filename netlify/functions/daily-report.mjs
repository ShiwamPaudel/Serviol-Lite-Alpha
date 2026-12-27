import { runJob } from "../run-job.mjs";

// 7:00 PM Nepal time: emails the daily report.
export default () => runJob("/api/reports/daily-email");

export const config = { schedule: "15 13 * * *" };
