#!/bin/sh
# Assemble browser-stage (same layout as CI / APK assets)
set -e
cd "$(dirname "$0")/.."
mkdir -p shared-vendor/katex shared-vendor/pdfjs shared-vendor/mammoth
cp node_modules/katex/dist/katex.min.js node_modules/katex/dist/katex.min.css shared-vendor/katex/
cp -r node_modules/katex/dist/fonts shared-vendor/katex/
cp node_modules/pdfjs-dist/legacy/build/pdf.mjs node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs shared-vendor/pdfjs/
cp node_modules/mammoth/mammoth.browser.min.js shared-vendor/mammoth/
rm -rf browser-stage; mkdir -p browser-stage/courses
cp -r android-pilot/app/src/main/assets/. browser-stage/
cp -r shared-vendor/. browser-stage/
cp -r courses/. browser-stage/courses/
