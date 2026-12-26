# Navigation and attendance correction

Baseline: 7c7c767ab4f33be119943ae7d2d5b3f1c9f1ec32 (Android CI 51808581029).
The isolated baseline profile (run 51958903493) used Playwright Chromium at
393×852, 4× CPU throttling, 14 course opens and 14 backs. These are browser
measurements, not Android WebView frame timings. First frame means two RAFs
after destination attachment; the elapsed time includes Playwright scheduling.

Root causes: each navigation recreated the screen, refreshed controls and
navigation context, and paid native visible-root View Transition capture.
The shared hero used a longer duration than ordinary pages. Returning Home
unnecessarily rebuilt its cards, images and attendance summaries. There was
no generation guard against overlapping transition callbacks. Attendance
marking invoked the same full render; the recreated course-chip callback
called scrollIntoView, moving the vertical page. On small viewports, the
counted-attendance summary also changes layout as its numbers change.

Small-screen cache: at most four detached Home, Course Home, or Notes-index
DOM trees; storage signature invalidates stale attendance, bookmark and
progress data. Live chapter, simulation and PDF resources are not cached.
Navigation generation/callback guards prevent stale async work committing
after a subsequent navigation. Reading scroll writes are debounced and
flushed with their original course key. Control observation is incremental.

Ordinary attendance updates retain the row and scroll container, update
the row state and summary, and preserve the visible date's pixel offset.
The advanced center updates session badges, calendar dots, and active
history results without globally rebuilding on ordinary marks. Structural
changes use synchronous anchor restoration. Persistent storage formats,
course files, artwork, application ID and signing configuration are unchanged.

Regression scripts: tests/navigation-profile.mjs and
tests/navigation-attendance.test.mjs. The former emits measurements, not
a claim of device FPS. Run the existing Android integration workflow for
all original content, rendering, browser, offline and signing checks.
