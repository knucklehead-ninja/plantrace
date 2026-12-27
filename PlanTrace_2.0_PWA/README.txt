PLANTRACE 2.0 — Mobile & Offline Edition

Deploy the contents of this folder to an SD Tech-approved HTTPS static host. index.html must be served at the app URL; keep sw.js, manifest.webmanifest and both icons alongside it. Do not upload client PDFs or .plantrace projects to the host.

Local desktop test: open a terminal in this folder and run python -m http.server 8000, then visit http://localhost:8000. Localhost on the same device supports service workers; a plain HTTP LAN address on your iPhone generally does not.

iPhone: visit the HTTPS URL in Safari while online. Wait for Offline app cached. Tap Share > Add to Home Screen > Open as Web App (if offered) > Add. Launch the icon online once and verify the offline status, then test in airplane mode.

Open file imports PDF or an existing .plantrace. Save on device stores one explicit recovery copy in IndexedDB, Open device copy restores it. Save project exports an editable backup and Export PDF creates a marked PDF. Device storage is browser/origin-specific and may be cleared by iOS; always export backups. No automatic device synchronization or uploads.

The original PlanTrace PDF engine and markup tools are retained. This build is not yet hosted and has not been tested on actual iOS hardware.
