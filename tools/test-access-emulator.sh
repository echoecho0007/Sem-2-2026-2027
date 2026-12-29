#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp access-backend/firebase.json access-backend/firestore.indexes.json access-backend/licenses.emulator.test.mjs "$stage/"
sed 's/G9UsmCTEbFVqlKMAtaqURRdwVBC3/emulated-harshit/g' access-backend/firestore.rules > "$stage/firestore.rules"
cd "$stage"
npx --yes --package firebase-tools@14.27.0 -- firebase emulators:exec --non-interactive \
  --project demo-academic-hub --only auth,firestore "node licenses.emulator.test.mjs"
