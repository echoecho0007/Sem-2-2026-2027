# Academic Hub editions

The Android project uses the same source and persistent release-signing configuration for both editions. The Gradle property `hubEdition` selects the asset stage and application ID.

| Edition | Application ID | Assets |
|---|---|---|
| Android Master | `in.academichub.pilot` | Full existing Academic Hub course tree |
| Android Shareable | `in.academichub.shareable` | Generated preview files and chapter indexes |
| iOS Shareable | `in.academichub.shareable` | Generated preview files and chapter indexes |

The preview stage is an allowlist. Run `node tools/stage-shareable.mjs <new-directory>` after installing the dependency versions in the CI workflow. Run `node tests/shareable-assets.test.mjs <directory>` to verify the restricted payload. The Android processor stages each edition into its own generated asset tree.

## Online access setup

1. Enable Firebase Authentication email/password sign-in, and configure the verification email template and authorized domains. Create and verify Harshit's account through the Firebase console. Use its Auth UID for `ACADEMIC_HUB_MASTER_UID` on the server. The display name Harshit is never used to authorize requests. Do not create other administrators.
2. Configure Firestore and a private Cloud Storage bucket. Deploy the rules, composite index, and Functions in `access-backend` to the intended project. Use the runtime service account for Firestore and Messaging. Grant it only the necessary object-read and signed-URL permissions for the content bucket.
3. Package the verified Master web asset tree as a private ZIP with `index.html`, `pilot.mjs` and supporting directories at the archive root. Upload the ZIP privately and set `ACADEMIC_HUB_CONTENT_BUCKET`, `ACADEMIC_HUB_CONTENT_OBJECT` and `ACADEMIC_HUB_CONTENT_SHA256` in the Functions environment. Never include this archive in a Shareable artifact or public release asset.
4. Set the public Firebase web API key and access Function HTTPS URL as `ACADEMIC_HUB_FIREBASE_PUBLIC_KEY` and `ACADEMIC_HUB_ACCESS_API` in the Android build environment. The Firebase API key identifies the public project; the server enforces authentication and authorization. Keep signing material and service credentials in the respective secret stores.
5. Verify the real access flow on separate accounts and both application IDs before release. The server accepts decisions only from the configured UID with a recently authenticated, verified session. Firebase direct Firestore and Storage operations are denied to clients.

The Android app keeps its account refresh token encrypted with Android Keystore. The downloaded course archive is checked against the approved digest and installed into app-private storage. The Android client checks status on foreground activation and every 15 minutes while active. Offline content remains available for up to seven days from the last successful verification. Revocation blocks the next successful online verification and does not remove personal handwriting, attendance or documents. Local offline protection does not promise resistance to extraction from a device the user controls.

Clients register device tokens only after the user enables access notifications. Configure the public Firebase project ID and sender ID, the per-edition Firebase Android app IDs, and the iOS Firebase app ID. For iOS, register the bundle with the Apple team, enable Push Notifications, provide an `aps-environment` entitlement for signing, and configure the APNs credential in the Firebase console. Android Master notification actions open a live request and require an authenticated confirmation. No device token can authorize that decision.

## iPhone and iPad

Generate the Xcode project with XcodeGen after staging the preview into `ios-shareable/PreviewAssets`. The compile-only workflow uses an unsigned simulator build to validate the native shell. The shell includes account authentication, device-local Keychain storage, HTTP entitlement checks, digest-checked offline assets, native file export, orientation requests, and a haptic bridge. Verify these on a signed iOS installation with the configured Apple and Firebase services.

An installable iOS build needs a registered bundle ID, a valid Apple signing identity, a matching provisioning profile and a supported distribution route such as TestFlight or managed/ad hoc distribution for eligible devices. Store credentials in the signing runner. Do not distribute simulator or unsigned artifacts as an IPA.

## Validation

Run the Android compile-only checks in `.github/workflows/crystal-editions-qa.yml` and the iOS simulator checks in `.github/workflows/crystal-ios-qa.yml`. Run the existing signed-release QA before shipping either edition. A Samsung device is required to confirm the physical S Pen button and profile high-refresh scrolling.

Use `sh ios-shareable/archive.sh` on the provisioned macOS runner. The script requires a matching export options plist and APNs entitlement file from the Apple signing setup. The simulator workflow performs neither archive signing nor export.

The Firebase acceptance test uses the production HTTP handler with isolated demo Auth and Firestore emulators. It never connects to production. Start it with `sh tools/test-access-emulator.sh`.

Create the private authorized ZIP with `python3 tools/pack-authorized-content.py <merged-Master-assets> <fresh-output.zip>` and configure the printed digest on the server. The script accepts the merged assets from the verified Master build only. The Shareable APK and IPA must use the generated preview stage and never ingest this ZIP at build time.

For Android signing, use the same version code greater than the installed Master code for both builds, and keep the persistent signing environment enabled. Run the validated `assembleDebug` target once per edition using `-PhubEdition=master` or `-PhubEdition=shareable`. The output directories are shared, so save and verify the Master APK before building Shareable. The existing persistent-key guard rejects an unsigned or randomly signed release. Verify both certificates, package IDs, version codes and content inventories before release.
