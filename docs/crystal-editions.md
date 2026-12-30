# Academic Hub editions

The Android editions use the same source and persistent signing configuration. The Gradle property `hubEdition` selects the application ID and assets.

| Edition | Application ID | Assets at installation |
|---|---|---|
| Android Master | `in.academichub.pilot` | Current full course content |
| Android Shareable | `in.academichub.shareable` | Preview chapters and chapter indexes |
| iOS Shareable | `in.academichub.shareable` | Preview chapters and chapter indexes |

## License management

1. Open **Access Management** from the Master drawer. Sign in to Harshit's verified Firebase account once. Its Firebase UID and verified email claim are required by the rules.
2. In Shareable, open **Full access**, create an account, confirm your email, and select **Request full access**. The request is keyed by the authenticated UID and carries the applicant's own name and verified address.
3. Approve or reject the request from the Master dashboard. An approval updates one of the 40 existing slots and the request in one atomic Firestore commit. Revocation releases the slot. Restoring access allocates an available slot.
4. The Shareable app checks pending requests on foreground return and periodically while waiting, with an increasing delay between checks. On approval it verifies the downloaded bytes, installs the offline archive, and displays the unlock animation.
5. Existing code-based licenses remain valid. Previously issued codes can still be redeemed. Master can release an unused legacy reservation from the dashboard.

A successful verification permits seven days of offline use. The apps check active access on foreground resume and every 15 minutes while in use. Revoked access takes effect when a check succeeds. Personal work remains stored locally. The downloaded archive is cached privately and verified before installation.

## Firebase Spark setup

Use the existing default Firestore database and Email/Password Authentication. Deploy only the rules and indexes from `access-backend` with an authorized Firebase project owner session:

```sh
cd access-backend
firebase deploy --only firestore --project academic-hub-3cb31
```

The existing protected archive can be reused for this access update. For future academic content releases, build or stage the Master edition and create the archive from its verified merged assets. Write the archive outside the app and repository staging trees:

```sh
python3 tools/pack-authorized-content.py <merged-Master-assets> <private-path>/academic-hub-content.zip
python3 tools/publish-protected-content.py academic-hub-3cb31 <private-path>/academic-hub-content.zip
python3 tools/publish-protected-content.py academic-hub-3cb31 <private-path>/academic-hub-content.zip --publish
```

The final command uses the active authorized Google Cloud CLI login. It writes private versioned Firestore documents, then updates their manifest. Retire superseded versions after the new one is verified to manage Firestore storage. Use a private environment for every copy of the archive. Firebase Cloud Functions, Cloud Storage and device notifications are unnecessary for this flow.

Supply `ACADEMIC_HUB_FIREBASE_PUBLIC_KEY` and `ACADEMIC_HUB_FIREBASE_PROJECT_ID` to the Android and iOS builds. Keep the Android keystore and its passwords in GitHub Actions secrets. Keep iOS signing credentials in the authorized macOS runner.

## Verification email

In Firebase Authentication → Templates → Email address verification, use **Team Academic Hub** as the sender display name and **Verify your Academic Hub account** as the subject. The built-in verification email body is managed by Firebase. For a project with Google Sign-In already enabled, check the configured OAuth public-facing name. An authenticated custom sending domain can improve delivery, but inbox placement is decided by the recipient's email provider. Google Sign-In also needs separately validated platform OAuth registrations before an in-app button can be enabled.

## Verification and signing

Run `sh tools/test-access-emulator.sh` to test the exact Firestore rules with isolated accounts. `.github/workflows/crystal-editions-qa.yml` also validates the two Android asset stages and browser routing. Use a real Firebase project to test a pilot license before distributing signed apps.

For Android, build both editions using `-PhubEdition=master` or `-PhubEdition=shareable`, the existing signing configuration and a version code higher than the user's installed version. Verify the certificate, package ID, version code and asset inventory of each APK. Save the Master APK before building Shareable because the output directories are shared.

The iOS simulator workflow builds and launches the preview without distribution signing. Use `sh ios-shareable/archive.sh` on a provisioned macOS runner with the appropriate Apple team, profile, signing key and export-options file to produce an installable build.

The Android signing job runs when authorized with `[sign-android]` on the release branch or the repository variable `ACADEMIC_HUB_SIGNED_RELEASE_READY=true`. Its Firebase client identifiers come from the project's generated Android config. A repository secret named `ACADEMIC_HUB_FIREBASE_PUBLIC_KEY` may override that config. The job verifies each APK against the installed Master signing certificate and checks the Shareable APK's bundled assets. Test a live license on the signed APKs before wider distribution.
