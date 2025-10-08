const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "https://c-vanalyzerbackend.vercel.app/";

/**
 * Upload a CV file to the backend analyze/upload endpoint.
 * Returns the parsed JSON response.
 */
export async function uploadCV(file: File) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/analyze/upload`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Upload failed: ${res.status}`);
  }
  return res.json();
}

/**
 * Fetch analysis result by id.
 */
export async function getResult(id: string) {
  const res = await fetch(`${API_BASE}/analyze/results/${encodeURIComponent(id)}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Get result failed: ${res.status}`);
  }
  return res.json();
}
