import { runJob } from "../run-job.mjs";

// 9:00 AM Nepal time: creates due PMS tickets and sends their SMS.
export default () => runJob("/api/pms/auto-create-tickets");

export const config = { schedule: "15 3 * * *" };
