module.exports = async function downloads(req, res) {
  try {
    const response = await fetch(
      "https://api.github.com/repos/xyruzsarmiento/QRound-Website/releases/tags/android",
      { headers: { "User-Agent": "QRound-Website" }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const release = await response.json();
    const count = release.assets.find(
      (asset) => asset.name === "QRound.apk" && asset.state === "uploaded",
    )?.download_count;
    if (!Number.isSafeInteger(count) || count < 0) throw new Error("Missing APK count");

    res.setHeader("Cache-Control", "public, max-age=30, s-maxage=120, stale-while-revalidate=600");
    res.status(200).json({ count });
  } catch (error) {
    console.error("Download count unavailable", error.message);
    res.status(503).json({ count: null });
  }
};
