const BASE_URL = "http://localhost:8000";

export async function startResearch(query) {
  const res = await fetch(`${BASE_URL}/research/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  return res.json(); // { job_id }
}

export async function fetchReport(jobId) {
  const res = await fetch(`${BASE_URL}/research/${jobId}/report`);
  return res.json();
}
