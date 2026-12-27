/** Calls one of the app's scheduled-job routes with the shared CRON_SECRET. */
export async function runJob(path) {
  const response = await fetch(new URL(path, process.env.URL), {
    headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` },
  });
  if (!response.ok) throw new Error(`${path} failed: ${response.status} ${await response.text()}`);
}
