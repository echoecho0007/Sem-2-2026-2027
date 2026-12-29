#!/bin/sh
set -eu
: "${APPLE_TEAM_ID:?Set the authorized Apple Developer team ID.}"
: "${APPLE_EXPORT_OPTIONS:?Provide the provisioned export options plist path.}"
: "${ACADEMIC_HUB_FIREBASE_PUBLIC_KEY:?Configure Firebase Authentication.}"
: "${ACADEMIC_HUB_ACCESS_API:?Configure the deployed HTTPS access Function.}"
: "${ACADEMIC_HUB_FIREBASE_PROJECT_ID:?Configure the Firebase project.}"
: "${ACADEMIC_HUB_FIREBASE_IOS_ID:?Configure the iOS Firebase app ID.}"
: "${ACADEMIC_HUB_FIREBASE_SENDER_ID:?Configure the messaging sender.}"
: "${APPLE_PUSH_ENTITLEMENTS:?Provide an entitlement plist matching the Apple signing profile.}"

case "$APPLE_EXPORT_OPTIONS:$APPLE_PUSH_ENTITLEMENTS" in /*:/*) ;; *) echo 'Use absolute plist paths.' >&2; exit 1;; esac
cd "$(dirname "$0")/.."
test ! -e ios-shareable/PreviewAssets
node tools/stage-shareable.mjs ios-shareable/PreviewAssets
node tests/shareable-assets.test.mjs ios-shareable/PreviewAssets
cd ios-shareable
xcodegen generate
xcodebuild -project AcademicHubShareable.xcodeproj -scheme AcademicHub -configuration Release -destination 'generic/platform=iOS' \
  -archivePath "$PWD/DerivedData/AcademicHub-Shareable.xcarchive" \
  DEVELOPMENT_TEAM="$APPLE_TEAM_ID" CODE_SIGN_ENTITLEMENTS="$APPLE_PUSH_ENTITLEMENTS" \
  ACADEMIC_HUB_FIREBASE_PUBLIC_KEY="$ACADEMIC_HUB_FIREBASE_PUBLIC_KEY" \
  ACADEMIC_HUB_FIREBASE_PROJECT_ID="$ACADEMIC_HUB_FIREBASE_PROJECT_ID" \
  ACADEMIC_HUB_FIREBASE_IOS_ID="$ACADEMIC_HUB_FIREBASE_IOS_ID" \
  ACADEMIC_HUB_FIREBASE_SENDER_ID="$ACADEMIC_HUB_FIREBASE_SENDER_ID" \
  ACADEMIC_HUB_ACCESS_API="$ACADEMIC_HUB_ACCESS_API" archive
xcodebuild -exportArchive -archivePath "$PWD/DerivedData/AcademicHub-Shareable.xcarchive" \
  -exportPath "$PWD/DerivedData/export" -exportOptionsPlist "$APPLE_EXPORT_OPTIONS"
