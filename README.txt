PLANTRACE 2.4 DRAFT & SECURE — Deployment and handling guide
===================================================

IMPORTANT: Do not use confidential client data until your employer or the
document owner approves the hosting and storage workflow, and you have tested
this update on your actual devices. This is a local-file application, not a
private file server or an authenticated multi-user portal.

INSTALL / UPDATE
1. Export or otherwise back up existing projects before replacing the app.
   Legacy .plantrace files and pre-encryption device copies are unencrypted. Handle them as
   confidential and keep them in authorized storage; do not put them on GitHub.
2. In the repository root, replace index.html, sw.js, manifest.webmanifest
   and README.txt. Keep the two icons, or replace them with the identical
   included icons. Only these app files belong in the public repository.
3. Wait for the HTTPS deployment. Open the app in Safari while online.
   Close and reopen any old installed icon (twice if needed for the service
   worker update). Ensure the title says PlanTrace 2.4 and status says
   Offline ready • encrypted saves. Avoid clearing site data until you have
   recovered/backed up any legacy device copy.
4. Test opening a non-sensitive PDF, placing a mark, saving an encrypted backup
   and device copy, reopening each with the passphrase, and exporting a PDF.
   Then turn airplane mode on and test reopening both encrypted copies.
   Test both iPhone and Surface. Confirm the backup downloads to an approved
   location. Do not proceed with client plans unless these tests pass.

SECURE FILE WORKFLOW
- Open file reads the selected file on the device. There is no document upload
  endpoint, built-in remote storage, automatic sync, telemetry or remote PDF processing in this app.
- Save / share exports a generic .plantrace-secure file. Both original PDF
  bytes and editable marks, labels, and original filename are encrypted.
- Save encrypted stores a single passphrase-protected recovery copy in IndexedDB.
  Open device copy prompts for its passphrase. The recovery slot is not a backup.
- Use a unique passphrase of at least 12 characters (several random words are
  better) and retain it in an approved password manager. No password recovery.
- Existing plaintext .plantrace backups remain readable after confirmation.
  Open a legacy device copy, confirm it is your project, save an encrypted backup,
  test reopening, then use Save encrypted to replace the old recovery copy.
  Erase device copy removes the current recovery record, not any downloaded or
  original files; deletion is not a forensic secure wipe.
- Close plan reloads the workspace, removing the open document from the visible
  editor. It is not an operating system lock or guaranteed memory erasure.
- Export PDF still creates an ordinary marked PDF, which may be unencrypted.
  It asks for confirmation. It does not redact contents or guarantee flattening
  or removal of embedded metadata. Keep the original and exported files in
  approved secure locations. Check device backup/sync settings.
- Size limits: 64 MiB original PDF; 160 MiB encoded project. Large files can still
  exhaust mobile memory because rendering/encryption occur on the device.

NEW IN 2.4 — SCROLLING AND ICON SIZE
- Wheel scrolls vertically. Shift + wheel scrolls horizontally. Trackpads
  support both axes. Ctrl + wheel zooms. Pan remains available.
- Select a rack or endpoint and choose Icon size. Try Tiny (2) at 1136%.
  Apply size to both types on page changes every rack and endpoint on the
  current sheet. Undo reverses the batch. Label size stays independent.
- New symbols start at 3. Existing projects keep their original sizes.
  Use 2.4 across devices to preserve independent sizes when saving.
- Simulated wheel, scrollbar guard, sizing and project data tests passed.
  Verify scrolling and PDF output on your device before field use.

NEW IN 2.3 — OBJECT LABELS AND CABLE JUNCTIONS
- Object labels are hidden on the editor by default. In Select mode, hover
  over the actual symbol, shape outline or cable line to see a small tooltip.
  Move away to hide it. On touchscreens tap the object, then tap elsewhere
  to dismiss it. Standalone text, wall dimensions and legends stay visible.
- Labels: hover / tap (in the inspector) toggles between default behavior and
  displaying all object labels. Hidden labels never block selection of geometry.
- Export PDF offers Clean PDF (no object labels) or Include labels (original
  on-sheet labels). Both preserve standalone text, dimensions and legends.
  Ordinary exports may be unencrypted, just as before.
- Use Cable route for a new branch. Pick the Branch route category, click near
  the trunk (a green/white ring shows the snap), then click bends and endpoint.
  Finish route or Enter commits the cable. You may also draw toward a trunk and
  snap the last point to it. Only the first and last route points can connect.
- For existing Cable route objects, select the route, then drag its first or
  last handle onto the trunk. A small junction dot marks the saved connection.
  Branches retain their own colors, styles and labels; they are not flattened
  into the trunk. Connections follow changes to the parent route.
- Drag a linked endpoint clear of the parent to detach, or turn Junction snap
  off in the route inspector to place an end freely. Moving an entire connected
  route detaches its own end connections, while its dependent branches follow.
  Deleting a parent leaves its branches at their last positions, disconnected.
  Undo/redo restores these relationships. Simply crossing two cables creates no
  connection. Freehand marks and PDF background lines are not snap targets.
- Open previous encrypted projects as usual. Existing unlinked cable routes
  are unchanged until you connect them. New projects preserve junction links
  in encrypted backups. Keep versioned backups; use 2.3 or later on every device
  because older versions do not understand junction relationships.

MEASURED DRAFTING
- Select New plan. Enter a project name and drawing area dimensions in decimal
  feet (12 feet 6 inches = 12.5 feet). Choose Blank grid or an optional rectangular
  perimeter, and a light (default) or dark canvas.
- Add room creates four independent walls using width, depth and starting X/Y
  coordinates measured from the upper-left grid origin. Grid spacing is one foot.
- Choose Wall and drag between two grid points, snapping to 3-inch increments.
  Exact wall creates a wall from precise X/Y coordinates, including angled walls.
- Select a wall: drag a handle to resize, drag the wall to move, choose Exact wall
  to enter exact endpoints, or Delete wall to remove it. Undo restores edits.
  Wall length is displayed in feet/inches, rounded to the nearest 1/8 inch.
- Use the existing cable and markup tools on the draft, then Save / share.
  The encrypted editable project preserves both the grid and every editable wall.
- Measured drafting is available for new grid plans (1–200 ft per drawing
  dimension). Imported PDFs can still be marked up but are not calibrated
  for measured wall editing. This is not a professional CAD or code-checking tool.

CROSS-DEVICE WORKFLOW (MANUAL FILE HANDOFF)
1. Use the same updated HTTPS application on each device. Install the PWA using
   Safari's Add to Home Screen on iPhone, or Chrome/Edge's install option where
   available on Windows. A shortcut in the browser also works.
2. Obtain an approved restricted-access OneDrive or SharePoint folder. Do not
   place confidential plans or project files in a public GitHub repository.
3. Open or create a project. Choose Save / share, enter and confirm a strong
   passphrase as prompted, then Download or Share / Save to Files (if supported).
4. On Windows, move the downloaded .plantrace-secure file to the synchronized
   approved folder. On iPhone, save or move it using the Files app or approved
   OneDrive/SharePoint app. File picker availability varies by MDM/browser.
5. Let the cloud provider finish syncing the encrypted file. On the other device
   use Open file, pick the shared encrypted file and enter the same passphrase.
6. Save a new encrypted version when finished; keep one editor at a time and
   clearly identify the latest version. No live co-editing, automatic sync,
   account login, Graph integration, remote access control or conflict merging
   is implemented in PlanTrace itself. Cloud permissions are managed separately.
7. Before opening confidential plans, test this full workflow with a synthetic
   sample, confirm folder permissions and employer approval, and verify a
   round-trip between devices.

SECURITY DESIGN AND LIMITATIONS
- Web Crypto AES-256-GCM authenticated encryption, fresh random 16-byte salt and
  12-byte IV per save, PBKDF2-HMAC-SHA-256 at 600,000 iterations and 128-bit tag.
  The file contains scheme metadata, salt, IV and ciphertext, not the passphrase.
  No secret key or plaintext recovery data is persisted by the new save paths.
- The hosted app bundles PDF rendering assets; CSP hashes the executable inline
  module and restricts page connections to blob/data, scripts to the approved
  module and blob/WASM execution, and disallows form submission and objects.
  Service worker caches only named app assets. Documents aren't cached by it.
- This does not protect against an unlocked device/session, malicious browser
  extensions, vulnerabilities, compromised hosting/repo or malicious future
  updates, device backups, shared origin scripts, or exported plaintext files.
  Enable device encryption and screen lock, MFA on GitHub, and limit repository
  write access. Use a dedicated employer-approved HTTPS origin and access
  controls for confidential work; GitHub Pages is publicly accessible.
- No server login is implemented. Adding client-side login alone would not make
  a public static site private. No security audit or compliance certification.
- Validation: syntax and CSP hash checked; actual encryption code exercised in
  Node Web Crypto for round-trip, distinct salts/IVs, wrong passphrase, tampering,
  altered parameters and failure outside safe context. Measured geometry, generated light/dark PDF grids, fractional dimensions, room
  bounds, and encrypted wall round-trip also passed local tests. Browser runtime
  testing was blocked by unavailable Chromium executable. The 2.3 junction graph, simulated pointer interactions, label rendering decisions, undo/redo, invalid link rejection and encrypted junction round-trip passed local Node tests using mocked browser primitives. Actual device behavior
  (including iOS sharing, offline rendering, PDF export and downloads) remains
  to be tested with a non-confidential sample.

References: MDN AES-GCM parameters; OWASP Password Storage Cheat Sheet;
GitHub Docs Creating a GitHub Pages site.
