PlanTrace 2.4.3 • Surface PDF compatibility
This build adds a fallback for browsers missing Float16Array, Uint8Array.toHex and Math.sumPrecise. No change to project storage or encryption.
For a local test, extract all files into a new folder and open index.html. Keep your previous version. Open the PDF using Open file.
For installed apps, save an encrypted backup first. Update the app files at the same approved HTTPS location and reopen online. Check that the title reads 2.4.3. Never include project files in the deployment.

PlanTrace 2.4.2 • Phone controls
Back up your project with Save / share before updating. Replace the five app files together at the same private HTTPS address. Close and reopen PlanTrace and check the version. Keep existing website data.
Tap Trunk or Branch beside Legend to begin a cable. You can also tap Trace branch route in the legend. Finish or cancel before switching. After finishing, tap either shortcut for another cable. The category field above Legend key still supports custom styles.

PlanTrace 2.4.2
Private development build • Windows and Surface

Start locally

1. Extract the whole ZIP to its own folder. Leave any earlier copy in place.
2. Open index.html in Edge or Chrome. Choose New plan, then Create plan.
   This test does not need a web host or a GitHub update.
3. Click the zoom percentage, type 1136, then press Enter. Use the wheel to
   scroll up and down. Hold Shift to scroll across. Fit returns to the full
   page. Press Escape to cancel an edit to the zoom field.
4. Place an Endpoint and a Rack / IDF. Try Tiny (2) and check that the
   outline follows the selected marker. Use the page-wide size button
   to resize both kinds of markers. Undo reverses the last change.
5. Use Save / share, choose a test passphrase and select Download to keep
   an encrypted copy. Reopen it with Open file before relying on it.
   Each browser and site can have a different device recovery slot.
   Keep your original files and use a sample for this test.

If the browser limits local files

To try the installable app on one Windows PC with Python, open Terminal
in the extracted app folder and run the following command.

    py -m http.server 8765 --bind 127.0.0.1

Open http://127.0.0.1:8765/ in your browser. This address is local to that
computer. Keep only app files in the served folder. Leave the terminal open
until the app shows Offline ready. Close it with Ctrl+C and try reloading
the same address. The local server and the direct file use different
storage. Use Open file to move an encrypted project between them.
No publishing or changes to an existing deployment are needed.

Changes in 2.4.2

- Type a zoom level from 25% through 2800% of the fitted page. Scrollbars
  no longer change the reference size for the zoom percentage.
- Selection outlines follow the chosen endpoint or rack size.
- An unfinished cable route now keeps you on its sheet until you finish
  or cancel it. Opening a different file first prompts you about discarding
  edits when the route is the only change.
- In the installed app, bookmarked home links with query parameters use the
  same offline copy. The status checks the current build and the presence
  of its four cached files. It does not check project backups.

Test coverage

Automated tests covered zoom entry, simulated wheel and scrollbar events,
canvas rendering and outline size, undo and redo, restoring an encrypted
sample with a connected route, and simulated service worker cache handling.
Live browser and physical device tests are still outstanding. Check PDF
export, scrolling, local storage and offline reopening with a sample before
using this copy on a job.

Project files

Keep project files in storage approved by the document owner. A PDF export
may be unencrypted. The app does not change the visibility of any website
or repository. Never put customer plans in a public folder.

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
  original files. deletion is not a forensic secure wipe.
- Close plan reloads the workspace, removing the open document from the visible
  editor. It is not an operating system lock or guaranteed memory erasure.
- Export PDF still creates an ordinary marked PDF, which may be unencrypted.
  The export dialog lets you choose whether to include object labels. It does not redact contents or guarantee flattening
  or removal of embedded metadata. Keep the original and exported files in
  approved secure locations. Check device backup/sync settings.
- Size limits: 64 MiB original PDF. 160 MiB encoded project. Large files can still
  exhaust mobile memory because rendering/encryption occur on the device.

NEW IN 2.4 — SCROLLING AND ICON SIZE
- Wheel scrolls vertically. Shift + wheel scrolls horizontally. Trackpads
  support both axes. Ctrl + wheel zooms. Pan remains available.
- Select a rack or endpoint and choose Icon size. Try Tiny (2) at 1136%.
  Apply size to both types on page changes every rack and endpoint on the
  current sheet. Undo reverses the batch. Label size stays independent.
- New symbols start at 3. Existing projects keep their original sizes.
  Use 2.4 or later across devices to preserve independent sizes when saving.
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
  Branches retain their own colors, styles and labels. they are not flattened
  into the trunk. Connections follow changes to the parent route.
- Drag a linked endpoint clear of the parent to detach, or turn Junction snap
  off in the route inspector to place an end freely. Moving an entire connected
  route detaches its own end connections, while its dependent branches follow.
  Deleting a parent leaves its branches at their last positions, disconnected.
  Undo/redo restores these relationships. Simply crossing two cables creates no
  connection. Freehand marks and PDF background lines are not snap targets.
- Open previous encrypted projects as usual. Existing unlinked cable routes
  are unchanged until you connect them. New projects preserve junction links
  in encrypted backups. Keep versioned backups. use 2.3 or later on every device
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

