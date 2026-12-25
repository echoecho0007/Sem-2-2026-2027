#!/usr/bin/env bash
# Runs the same validation steps as .github/workflows/android-pilot.yml (minus Gradle). Requires shared-vendor/ prepared.
set -u; cd "$(dirname "$0")/.."; fail=0
run(){ if "$@" > /tmp/val-step.log 2>&1; then echo "PASS $*"; else echo "FAIL $*"; tail -15 /tmp/val-step.log; fail=1; fi; }
for f in android-pilot/app/src/main/assets/*.mjs; do node --check "$f" || fail=1; done
run node courses/AML2050/test.mjs
run node tests/signing-config.test.mjs
run node tests/import-guard.test.mjs
run node tests/modules.test.mjs
run node android-pilot/app/src/main/assets/runtime.test.mjs
run node tests/notes-tools.test.mjs
run node tools/notes-import/verify_notes.mjs --strict
run node tools/math-audit/validate-math.mjs --strict --json /tmp/math-audit-report.json
run node courses/AML2060/analysis.test.mjs
run node tests/aml2060.test.mjs
run node courses/AML2060/tutoring/course.test.mjs --math
run node courses/AML2070/test.mjs
run node courses/AML2080/test.mjs
run node courses/ELL1000/test.mjs
run node courses/PYL1002/validate.mjs
run node courses/PYL1002/validate-math.cjs
rm -rf browser-stage; mkdir -p browser-stage/courses; cp -r android-pilot/app/src/main/assets/. browser-stage/; cp -r shared-vendor/. browser-stage/; cp -r courses/. browser-stage/courses/
for t in tests/runtime-browser.test.mjs tests/master-ui.test.mjs tests/pdf-library-theme.test.mjs tests/figures.test.mjs tests/regression-directive.test.mjs tests/release-courses-browser.test.mjs tests/offline-sweep.mjs; do [ -f $t ] && run node $t; done
run node courses/ELL1000/studio/test-renderer.mjs browser-stage
ACADEMIC_HUB_ASSETS=browser-stage run node courses/PYL1002/validate-browser.mjs
exit $fail
