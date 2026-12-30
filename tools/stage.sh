#!/bin/sh
# Assemble browser-stage (same layout as CI / APK assets)
set -e
cd "$(dirname "$0")/.."
mkdir -p shared-vendor/katex shared-vendor/pdfjs shared-vendor/mammoth
cp node_modules/katex/dist/katex.min.js node_modules/katex/dist/katex.min.css shared-vendor/katex/
cp -r node_modules/katex/dist/fonts shared-vendor/katex/
cp node_modules/pdfjs-dist/legacy/build/pdf.mjs node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs shared-vendor/pdfjs/
cp node_modules/mammoth/mammoth.browser.min.js shared-vendor/mammoth/
# mathjs is shipped in the local assets so the calculator works without a connection.
mkdir -p shared-vendor/vendor/mathjs
cp node_modules/mathjs/lib/browser/math.js node_modules/mathjs/lib/browser/math.js.LICENSE.txt node_modules/mathjs/LICENSE node_modules/mathjs/NOTICE shared-vendor/vendor/mathjs/
rm -rf browser-stage; mkdir -p browser-stage/courses
cp -r android-pilot/app/src/main/assets/. browser-stage/
cp -r shared-vendor/. browser-stage/
cp -r courses/. browser-stage/courses/

node tools/artwork/monoliths.mjs browser-stage/monoliths
