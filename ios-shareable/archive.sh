#!/bin/sh
set -eu
: "${APPLE_TEAM_ID:?Set the authorized Apple Developer team ID.}"
: "${APPLE_EXPORT_OPTIONS:?Provide the provisioned export options plist path.}"
: "${ACADEMIC_HUB_FIREBASE_PUBLIC_KEY:?Configure Firebase Authentication.}"
: "${ACADEMIC_HUB_FIREBASE_PROJECT_ID:?Configure the Firebase project.}"

case "$APPLE_EXPORT_OPTIONS" in /*) ;; *) echo "Use an absolute export options path." >&2; exit 1;; esac
cd "$(dirname "$0")/.."
test ! -e ios-shareable/PreviewAssets
node tools/stage-shareable.mjs ios-shareable/PreviewAssets
node tests/shareable-assets.test.mjs ios-shareable/PreviewAssets
cd ios-shareable
xcodegen generate
xcodebuild -project AcademicHubShareable.xcodeproj -scheme AcademicHub -configuration Release -destination 'generic/platform=iOS' \
  -archivePath "$PWD/DerivedData/AcademicHub-Shareable.xcarchive" \
  DEVELOPMENT_TEAM="$APPLE_TEAM_ID" \
  ACADEMIC_HUB_FIREBASE_PUBLIC_KEY="$ACADEMIC_HUB_FIREBASE_PUBLIC_KEY" \
  ACADEMIC_HUB_FIREBASE_PROJECT_ID="$ACADEMIC_HUB_FIREBASE_PROJECT_ID" archive
xcodebuild -exportArchive -archivePath "$PWD/DerivedData/AcademicHub-Shareable.xcarchive" \
  -exportPath "$PWD/DerivedData/export" -exportOptionsPlist "$APPLE_EXPORT_OPTIONS"
