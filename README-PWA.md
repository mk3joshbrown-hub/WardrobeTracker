# Wardrobe Tracker PWA (v1.11.7)

Wardrobe Tracker uses the same phone installation and offline approach as ScorePulse. It runs in a standalone window and keeps wardrobe data in browser storage, with no account or sync.

## Deploy and install

1. Publish `index.html`, `wardrobe_tracker.html`, `manifest.json`, `service-worker.js`, `icon-192.png`, `icon-512.png`, and `icon-maskable-512.png` together on an HTTPS static host. For GitHub Pages, publish them from the `main` branch at `/ (root)`. The paths also work under a project subfolder. **Do not upload `wardrobe.json`**; keep it as a private backup.
2. Open the published folder URL while online. On Android Chrome, use the browser menu and choose **Install app** (or **Add to Home screen > Install**). On iPhone, open the URL in Safari and use **Share > Add to Home Screen**; enable **Open as Web App** if offered.
3. Open the app from its home-screen icon. After the first online load has cached the app, it can also launch and be used offline. To pick up an update, reopen the app while online; there is no need to uninstall or clear its data.

## Move your wardrobe to your phone

Use **Settings > Data & Backups > Export Backup** to download a dated JSON file. Transfer it privately to your phone, then choose **Restore Backup** in the installed app. Restoring replaces the wardrobe on that device. Older `wardrobe.json` backups still work. Only restore files you trust.

The header reminder opens **Data & Backups** and shows the age of the last backup export: green under 7 days, amber from 7 through exactly 14 days (or if no export is recorded), and red after 14 days. When a backup is due, use the adjacent **Export now** button for a one-tap download. Settings > **Data & Backups** shows the last backup date and age, plus a highlighted reminder with its own **Export now** button while a backup is due. The date marks when the download was requested, not proof it was saved. Restores keep the date recorded in the backup; restoring an older file without that date or loading sample data returns the reminder to **Never backed up**.

## Colours

Open **Preset Colours** to see the 40 named swatches for garments, event letters, or category groups. Tap it again to hide the swatches and save space. The custom colour box stays visible either way. Choosing a garment preset also fills in **Colour Name** when it's blank or still a preset name.

## SVG Library

Open **Settings > SVG Library > Manage icons** to browse the 348 built-in previews. Open a group such as **Boxers & trunks**, **Briefs**, or **Bras & bralettes** to see two icons per row. Groups are based on words in the icon name; names without a clear match go under **Other**. Search by name to open the matching groups. Different drawings with the same name are marked **(Alternate)**. Choose **+ Add icon**, give it a name, and paste a complete `<svg>...</svg>` made of static shapes and paths. Tap any preview to edit its markup, rename it in the **Icon name** field, or delete it.

Renames and edits keep existing assignments. Deleting an assigned icon resets individual garments to their type's icon and makes any type using the deleted icon show its initials. Library changes are included in exported wardrobe backups; older backups without library changes use the built-in icons.

Pick a library icon as a garment type's default or choose **Library** when editing an individual garment to override it. Both choosers use the same expandable groups and two-column layout, with the current icon's group open by default. With tint enabled, line-only icons (including the Logo icons) use the garment colour, and filled icons keep contrasting borders. Black uses white strokes for visibility, adding a white outline to fill-only icons. Choose **Original SVG** to keep an icon's original colours.

## Event letters

Tap **Edit** beside an event letter to load it into the form, change its letter, label or colour, then tap **Update** (or **Cancel**). Changing the letter also updates garment event sequences, wear logs and day plans that use it. Event letters are a single A–Z character.

On **Garments** and in the selected-day **Planner** rotation list, enter one or more name, colour or type terms in the text search (for example, `navy trunk`), then independently choose **Has all** and enter `KWF` or `K, W, F` in the event-letter filter to find items with all three letters in any order. You can also tap event-letter chips to build the event filter. Choose **Missing any** to find items missing at least one of those letters, or **Missing all** to find items with none of them. These modes check the starting sequence and logged wears, not planned events. Active filters appear as removable chips; on Garments these include group, category and wear-log filters too.

On **Garments**, **Text** search matches event sequences in order. `K^2`, `K²`, and `KK` all find two consecutive Ks in the starting sequence and logged wears.

## Stable list while editing

Logging a wear, editing, or deleting an item no longer re-sorts the Garments list under your finger, so the next **Edit** tap opens the item you expect. A "List order kept" bar shows **Re-sort now** when the sort order is out of date; changing a filter, the search, the sort, or switching tabs also re-sorts. New items appear at the top until you re-sort. The edit sheet title shows the item's name. Items with duplicate IDs (possible with older bulk imports) are repaired automatically when the app loads or a backup is restored.

## Touch-friendly controls

Buttons, inputs, filter pills and colour swatches are sized for fingers (about 40–44px tall). On narrow phones the Edit / Log / +Wear buttons on a garment card wrap onto their own line instead of shrinking.

## Planner: Plan Day sheet

The first time you open **Planner** after loading the app, it selects and scrolls to the highlighted **Today** card and shows today's rotation suggestions. Use the **Today** button above the calendar to jump back after browsing other dates. **Earlier** and **Later** move the three-week window by one week so you can browse farther into your wear history or future plans.

Tap the person-icon button beside a planned or worn item, or on a rotation suggestion, to open the **Garments** tab and jump to that item's full card. The app expands the item's category and clears filters only if they would hide it.

Tapping a day opens a sheet where **Planned Garments** are grouped into collapsible category sections, each showing how many items are picked. Items in each category use the same event-aware rotation order as the Planner suggestions: fewest wears for the selected event tags first, then longest unworn; with no tags, longest unworn comes first. A **Top picks** section highlights the first three matching suggestions. These suggestions do not restrict the checklist: every matching garment remains available in its category, and selecting it in either location updates both. Use **+ Expand** / **− Collapse**, or the search box to filter by name, colour or type. Picked items appear as chips at the top; tap a chip to remove it. When reopening a planned day, only the sections containing picked items are expanded. Clear / Cancel / Save Plan stay pinned at the bottom of the sheet. On the Planner itself, each planned item uses the same row (icon, colour dot, name, colour, type) with a **Log** button, or a green ✓ once worn.

Tapping a day in the current or next week shows the rotation list for that date. Each garment card has a **+ Plan** button to add it to that day's plan in one tap; it changes to **✓ Planned** (tap again to remove). The banner shows how many items are planned. Items already planned for a different day (today or later) are left out of the list so it only suggests garments that are still free; the banner shows how many were hidden. In the Plan Day sheet, selecting an item that is planned for another upcoming day or was worn in the prior 7 days shows a warning and asks for confirmation; you can choose to keep it planned anyway.

Tap **Swap** beside a planned garment to see same-category alternatives, ranked for that day's event tags. Choosing a replacement preserves the other planned garments, event tags and note. If the replacement is already planned elsewhere or was worn recently, confirm before swapping it in.

Use the search box below the selected date's banner to filter rotation suggestions by garment name, colour, or type (including its abbreviation); event chips can build event-letter searches. Matching garments keep their rotation order, and items planned for other days stay hidden. Each suggestion explains its ranking with counts for the selected day's event letters and the last worn date, or the longest-unworn date when no event is selected.

Opening the original HTML file directly still works, but browsers do not install PWAs from `file:` URLs and the hosted app cannot read data saved there. Use an HTTP localhost server for desktop testing or an HTTPS URL for phone installation.

## Stats: Wears by Event

The Stats tab opens with **Wears by Event**. Tap event letters to select or deselect them in any order. The list shows each garment worn for at least one selected event once, with its total, event badges and latest matching wear date ("No date" for starting-sequence-only wears). A wear tagged with two selected events counts once toward the total, but appears in both event badges. Use **Order** to switch between Most worn, Recently worn, Longest ago and **Not yet worn**. Not yet worn lists garments with no wears for any selected event in the chosen period, oldest last-worn (any event) first, showing "Never" if the item has no dated wears. The **Period** selector at the top of Stats applies to every card (event list, event breakdown bars, **Garment Wear Counts**, group balance and category averages): All time, Last 30 days or This year. **Garment Wear Counts** ranks every garment by wears in the period (Most or Least worn) with per-event letter badges, so you can compare items side by side. Date-limited views count dated wear logs only; All time also includes starting event sequences. Versatility remains an all-time summary.

All Stats sections are collapsible. Only **Wears by Event** starts open, and the shared **Period** selector stays visible. **Event Type Breakdown** shows each event's share of wears. **Garments by Event** has separate bars for the share of the entire wardrobe with each event. For example, `10/20 garments (50%)` fills half the bar. Each garment with a matching event in the selected period counts once toward that event's share, even if it has several matching wears.

Set **Minimum instances per event** in **Garments by Event** to count only garments that reach that number within the selected period. It defaults to `1`; set it to `2` to see the share of garments with at least two occurrences of each event. Occurrences do not have to be consecutive or in any particular order.

Expand **View [event] garments** under a bar and choose **Meets minimum** or **Below minimum**. Each row shows the garment icon and its event count for the selected period. Use the person icon to open the full garment card, or choose **Plan**, pick a date, and save the Plan Day sheet with the garment already selected.

**Logged Wear Coverage** shows the percentage of garments with at least one dated wear in the selected period, overall and by category. Expand a category's unworn count to see the individual garments. Both tagged and untagged wears count; starting event sequences and planned events do not, even in All time.

**Wear Frequency** shows each garment's median gap in days between consecutive logged wear dates in the selected period, shortest gap first. Multiple entries on the same date count as one wear day. A garment needs at least two distinct wear dates in the period to show a gap.

## Event letters on wear logs

Every wear can record its event letter, so the W/K/G/D counts on garment cards (and Stats) go up when you log it. Tapping **Log** on a planned item opens the Log Garment Wear sheet with the garment, date and that day's event letters already ticked; pick or change the letter, then save. A wear can still be saved without a letter (for example a quick **+Wear**); it is logged by date only and doesn't add to the letter counts. In a garment's **Log** history, each entry shows its letters as buttons: tap a letter to add or remove it. Entries with no event are highlighted with "No event" so you can add one later, and the per-event totals are shown at the top.

On **Garments**, choose **Wear log: No logged wears** to show only items with an empty wear history. Starting event letters and planned events do not count as logged wears. Logging a wear, even without an event letter, removes the item from this view.

Garment cards and wear history show logged event letters after the starting sequence (for example, logging **F** changes `KG2` to `KG2F`). Wears without letters leave the sequence unchanged, and editing or deleting a log updates its letters in the sequence. Use **Edit** on the garment to change only the starting sequence.
