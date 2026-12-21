/* eslint-disable no-console */
/**
 * ==========================================================================
 * HAPPEN — Grant admin rights with a Firebase custom claim
 * ==========================================================================
 *
 * Custom claims are the trusted, production-grade way to authorize admins:
 * they are signed by Firebase, cannot be set by any frontend code, and are
 * validated by Firestore security rules (`request.auth.token.admin == true`).
 *
 * SETUP
 * -----
 * 1. In Firebase Console → Project Settings → Service accounts,
 *    generate a new private key and save it as
 *    `scripts/serviceAccount.json` (KEEP IT OUT OF GIT).
 *
 * 2. Install the Admin SDK once:
 *      npm install firebase-admin --save-dev
 *
 * 3. Run:
 *      node scripts/set-admin-claim.mjs admin@example.com
 *
 *    Or by user UID:
 *      node scripts/set-admin-claim.mjs --uid <UID>
 *
 * 4. The user must log out and log in again (or wait for the token to
 *    refresh) so the new claim is picked up.
 *
 * REMOVE ADMIN RIGHTS
 * -------------------
 *      node scripts/set-admin-claim.mjs admin@example.com --revoke
 * ==========================================================================
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const args = process.argv.slice(2);
const revoke = args.includes("--revoke");
const uidFlagIndex = args.indexOf("--uid");

let serviceAccount;

try {
  const here = dirname(fileURLToPath(import.meta.url));
  serviceAccount = JSON.parse(
    readFileSync(join(here, "serviceAccount.json"), "utf8")
  );
} catch {
  console.error(
    "✗ Could not read scripts/serviceAccount.json\n" +
      "  Download it from Firebase Console → Project Settings → Service accounts."
  );
  process.exit(1);
}

const identifier = uidFlagIndex >= 0 ? null : args.find((a) => !a.startsWith("--"));

if (!identifier && uidFlagIndex < 0) {
  console.error("Usage: node scripts/set-admin-claim.mjs <email> [--uid <UID>] [--revoke]");
  process.exit(1);
}

const run = async () => {
  const { initializeApp, cert } = await import("firebase-admin/app");
  const { getAuth } = await import("firebase-admin/auth");

  const app = initializeApp({ credential: cert(serviceAccount) });
  const auth = getAuth(app);

  const user = uidFlagIndex >= 0
    ? await auth.getUser(args[uidFlagIndex + 1])
    : await auth.getUserByEmail(identifier);

  if (revoke) {
    await auth.setCustomUserClaims(user.uid, { admin: false });
    console.log(`✓ Removed admin claim from ${user.email} (${user.uid})`);
  } else {
    await auth.setCustomUserClaims(user.uid, { admin: true });
    console.log(`✓ Granted admin claim to ${user.email} (${user.uid})`);
    console.log("  The user must log out and log in again to receive it.");
  }

  await app.delete();
};

run().catch((error) => {
  console.error("✗ Failed:", error.message);
  process.exit(1);
});
