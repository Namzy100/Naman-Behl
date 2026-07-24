import assert from "node:assert/strict";
import { renderRecentWork, replaceRecentWork } from "./update-recent-work.mjs";

const repositories = [
  {
    name: "older-project",
    html_url: "https://github.com/Namzy100/older-project",
    description: "Useful older work.",
    pushed_at: "2026-01-01T00:00:00Z",
    fork: false,
    archived: false,
  },
  {
    name: "new-project",
    html_url: "https://github.com/Namzy100/new-project",
    description: null,
    pushed_at: "2026-07-01T00:00:00Z",
    fork: false,
    archived: false,
  },
  {
    name: "Naman-Behl",
    html_url: "https://github.com/Namzy100/Naman-Behl",
    description: "Profile repository.",
    pushed_at: "2026-07-20T00:00:00Z",
    fork: false,
    archived: false,
  },
];

const rendered = renderRecentWork(repositories);
assert.match(rendered, /new-project/);
assert.ok(rendered.indexOf("new-project") < rendered.indexOf("older-project"));
assert.doesNotMatch(rendered, /Naman-Behl/);

const template =
  "Before\n<!-- RECENT-WORK:START -->\nOld\n<!-- RECENT-WORK:END -->\nAfter";
const updated = replaceRecentWork(template, rendered);
assert.match(updated, /^Before/);
assert.match(updated, /After$/);
assert.match(updated, /new-project/);

assert.throws(() => replaceRecentWork("No markers", rendered), /markers/);

console.log("Recent-work updater tests passed.");
