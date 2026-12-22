// Run with: npm run deploy:prod
//
// Releases production by calling the Vercel Deploy Hook for `main`. Merges to
// main don't deploy on their own (git.deploymentEnabled in vercel.json), so
// this is the release step.
//
// The hook URL is a secret: anyone with it can deploy the site. Keep it in
// .env.local (git-ignored) as VERCEL_DEPLOY_HOOK_URL, or export it in your
// shell. Create it in Vercel: Project → Settings → Git → Deploy Hooks.

import { existsSync } from "node:fs";

if (!process.env.VERCEL_DEPLOY_HOOK_URL && existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

const url = process.env.VERCEL_DEPLOY_HOOK_URL;

if (!url) {
  console.error(
    "VERCEL_DEPLOY_HOOK_URL is not set. Add it to .env.local or export it in your shell.\n" +
      "Create the hook in Vercel: Project → Settings → Git → Deploy Hooks (branch: main)."
  );
  process.exit(1);
}

if (!url.startsWith("https://api.vercel.com/")) {
  console.error("VERCEL_DEPLOY_HOOK_URL doesn't look like a Vercel Deploy Hook (https://api.vercel.com/...).");
  process.exit(1);
}

const response = await fetch(url, { method: "POST" });

if (!response.ok) {
  console.error(`Deploy hook request failed: ${response.status} ${response.statusText}`);
  process.exit(1);
}

const { job } = await response.json().catch(() => ({}));
console.log(`Production deployment queued (job ${job?.id ?? "unknown"}, state ${job?.state ?? "unknown"}).`);
console.log("Follow it in the Vercel dashboard under Deployments.");
