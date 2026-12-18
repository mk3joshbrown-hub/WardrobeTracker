# Wardrobe Tracker PWA (v1.9.10)

Wardrobe Tracker uses the same phone installation and offline approach as ScorePulse. It runs in a standalone window and keeps wardrobe data in browser storage, with no account or sync.

## Deploy and install

1. Publish `index.html`, `wardrobe_tracker.html`, `manifest.json`, `service-worker.js`, `icon-192.png`, `icon-512.png`, and `icon-maskable-512.png` together on an HTTPS static host. For GitHub Pages, publish them from the `main` branch at `/ (root)`. The paths also work under a project subfolder. **Do not upload `wardrobe.json`**; keep it as a private backup.
2. Open the published folder URL while online. On Android Chrome, use the browser menu and choose **Install app** (or **Add to Home screen > Install**). On iPhone, open the URL in Safari and use **Share > Add to Home Screen**; enable **Open as Web App** if offered.
3. Open the app from its home-screen icon. After the first online load has cached the app, it can also launch and be used offline. To pick up an update, reopen the app while online; there is no need to uninstall or clear its data.

## Move your wardrobe to your phone

Use **Settings > Data & Backups > Export Backup** to download a dated JSON file. Transfer it privately to your phone, then choose **Restore Backup** in the installed app. Restoring replaces the wardrobe on that device. Older `wardrobe.json` backups still work. Only restore files you trust.

The header reminder opens **Data & Backups** and shows the age of the last backup export: green under 7 days, amber from 7 through exactly 14 days (or if no export is recorded), and red after 14 days. The date marks when the download was requested, not proof it was saved. Restores keep the date recorded in the backup; restoring an older file without that date or loading sample data returns the reminder to **Never backed up**.

## Colours

Garments, event letters, and category groups offer 40 named preset colours plus a custom colour box for any colour. Choosing a garment preset also fills in **Colour Name** when it's blank or still a preset name.

## Event letters

Tap **Edit** beside an event letter to load it into the form, change its letter, label or colour, then tap **Update** (or **Cancel**). Changing the letter also updates garment event sequences, wear logs and day plans that use it. Event letters are a single A–Z character.

## Stable list while editing

Logging a wear, editing, or deleting an item no longer re-sorts the Garments list under your finger, so the next **Edit** tap opens the item you expect. A "List order kept" bar shows **Re-sort now** when the sort order is out of date; changing a filter, the search, the sort, or switching tabs also re-sorts. New items appear at the top until you re-sort. The edit sheet title shows the item's name. Items with duplicate IDs (possible with older bulk imports) are repaired automatically when the app loads or a backup is restored.

## Touch-friendly controls

Buttons, inputs, filter pills and colour swatches are sized for fingers (about 40–44px tall). On narrow phones the Edit / Log / +Wear buttons on a garment card wrap onto their own line instead of shrinking.

## Planner: Plan Day sheet

Tapping a day opens a sheet where **Planned Garments** are grouped into collapsible category sections, each showing how many items are picked. Rows match the Garments list (icon, colour dot, name, colour and type). Use **+ Expand** / **− Collapse**, or the search box to filter by name, colour or type. Picked items appear as chips at the top; tap a chip to remove it. When reopening a planned day, only the sections containing picked items are expanded. Clear / Cancel / Save Plan stay pinned at the bottom of the sheet. On the Planner itself, each planned item uses the same row (icon, colour dot, name, colour, type) with a **Log** button, or a green ✓ once worn.

Tapping a day in the current or next week shows the rotation list for that date. Each garment card has a **+ Plan** button to add it to that day's plan in one tap; it changes to **✓ Planned** (tap again to remove). The banner shows how many items are planned. Items already planned for a different day (today or later) are left out of the list so it only suggests garments that are still free; the banner shows how many were hidden.

Opening the original HTML file directly still works, but browsers do not install PWAs from `file:` URLs and the hosted app cannot read data saved there. Use an HTTP localhost server for desktop testing or an HTTPS URL for phone installation.

## Stats: Wears by Event

The Stats tab opens with **Wears by Event**. Tap an event letter to list every garment worn for that event, using the same row as the Planner (icon, colour dot, name, colour, type). Each row shows its rank, the number of wears for that event and the last date worn ("No date" for wears that come only from the starting event sequence). Use **Order** to switch between Most worn, Recently worn and Longest ago.
