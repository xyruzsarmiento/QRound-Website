async function refreshDownloads() {
  try {
    const response = await fetch("/api/downloads");
    if (!response.ok) return;
    const { count } = await response.json();
    if (!Number.isSafeInteger(count) || count < 0) return;
    document.getElementById("download-count").textContent =
      count.toLocaleString("en-US") + (count === 1 ? " download" : " downloads");
  } catch {
    // Keep the file size visible when the count is unavailable.
  }
}

refreshDownloads();
setInterval(() => {
  if (!document.hidden) refreshDownloads();
}, 120000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshDownloads();
});
