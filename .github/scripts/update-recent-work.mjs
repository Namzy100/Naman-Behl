const startMarker = "<!-- RECENT-WORK:START -->";
const endMarker = "<!-- RECENT-WORK:END -->";

export function renderRecentWork(repositories) {
  const recent = repositories
    .filter((repo) => !repo.fork && !repo.archived && repo.name !== "Naman-Behl")
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 5);

  if (recent.length === 0) {
    return "No recent public repository activity yet.";
  }

  return recent
    .map((repo) => {
      const description = repo.description?.trim() || "A project currently in motion.";
      const date = new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(repo.pushed_at));

      return `- **[${repo.name}](${repo.html_url})** — ${description} _(${date})_`;
    })
    .join("\n");
}

export function replaceRecentWork(readme, rendered) {
  const start = readme.indexOf(startMarker);
  const end = readme.indexOf(endMarker);

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("README recent-work markers are missing or malformed.");
  }

  const before = readme.slice(0, start + startMarker.length);
  const after = readme.slice(end);
  return `${before}\n${rendered}\n${after}`;
}
