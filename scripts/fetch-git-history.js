/* eslint @typescript-eslint/no-var-requires: "off", @typescript-eslint/no-require-imports: "off" */

// Fetches the full git history before a Vercel build.
//
// Vercel clones the last 10 commits only. Git then reports the oldest commit
// in that clone as the last change to almost every post, so the <lastmod>
// dates in sitemap.xml would be wrong.
//
// The `prevercel-build` script runs this. It does nothing outside Vercel or
// when the history is complete. If the fetch fails, the build continues, and
// docusaurus.config.js omits <lastmod> from the sitemap.

const { execFileSync } = require("node:child_process");

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8", timeout: 120000 });
}

const {
  VERCEL,
  VERCEL_GIT_REPO_OWNER: owner = "tigrisdata",
  VERCEL_GIT_REPO_SLUG: repo = "tigris-blog",
  VERCEL_GIT_COMMIT_SHA: sha = "HEAD",
} = process.env;

if (VERCEL !== "1") process.exit(0);

try {
  if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
    // Vercel can remove the `origin` remote, so give the URL of the public
    // repository. The dates need only the commits and the file lists, so skip
    // the file contents: old images make them several hundred megabytes.
    git(
      "fetch",
      "--unshallow",
      "--filter=blob:none",
      `https://github.com/${owner}/${repo}`,
      sha
    );
    console.log("fetch-git-history: fetched the full git history");
  }
} catch (error) {
  console.warn(`fetch-git-history: warning: ${error.message}`);
}
