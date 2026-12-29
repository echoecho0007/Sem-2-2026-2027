#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/functions"
cp access-backend/firestore.indexes.json access-backend/firestore.rules access-backend/storage.rules "$stage/"
cp access-backend/functions/emulator.test.mjs access-backend/functions/index.mjs access-backend/functions/package.json \
 access-backend/functions/package-lock.json access-backend/functions/policy.mjs "$stage/functions/"
cat > "$stage/firebase.json" <<'JSON'
{
  "functions": {"source":"functions"},
  "firestore": {"rules":"firestore.rules","indexes":"firestore.indexes.json"},
  "storage": {"rules":"storage.rules"},
  "emulators": {"auth":{"port":9099},"firestore":{"port":8080},"functions":{"port":5001},"ui":{"enabled":false}}
}
JSON
cat > "$stage/functions/.env.local" <<'ENV'
ACADEMIC_HUB_MASTER_UID=emulated-harshit
ACADEMIC_HUB_CONTENT_BUCKET=demo-academic-hub.appspot.com
ACADEMIC_HUB_CONTENT_OBJECT=unused.zip
ACADEMIC_HUB_CONTENT_SHA256=unused
ENV
cd "$stage"
npm --prefix functions ci --ignore-scripts
ACADEMIC_HUB_MASTER_UID=emulated-harshit GCLOUD_PROJECT=demo-academic-hub npx --yes --package firebase-tools@14.27.0 -- \
  firebase emulators:exec --non-interactive --project demo-academic-hub --only auth,firestore \
  "node functions/emulator.test.mjs"
