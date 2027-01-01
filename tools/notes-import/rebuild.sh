#!/usr/bin/env bash
# Re-import Notes from source_txt and re-apply the documented, context-established restorations.
set -euo pipefail
cd "$(dirname "$0")"
python3 import_notes.py "$@"
node restore/AML2080-ch04.mjs
node restore/AML2080-ch14.mjs
node restore/apply.mjs
node restore/format.mjs
node restore/aml2050-final.mjs
(cd ../.. && node tools/notes-import/verify_notes.mjs --strict >/dev/null)
echo "rebuild complete"
