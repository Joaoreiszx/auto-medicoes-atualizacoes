// Redireciona para o instalador .exe da versão mais recente publicada no GitHub Releases.
const REPO = "Joaoreiszx/auto-medicoes-atualizacoes";
const FALLBACK = `https://github.com/${REPO}/releases/latest`;

module.exports = async (req, res) => {
  let url = FALLBACK;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "medfolha-site" },
    });
    if (r.ok) {
      const rel = await r.json();
      const exe = (rel.assets || []).find((a) => /\.exe$/i.test(a.name));
      if (exe) url = exe.browser_download_url;
    }
  } catch {}
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
  res.statusCode = 302;
  res.setHeader("Location", url);
  res.end();
};
