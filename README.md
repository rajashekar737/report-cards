# CampusHub AI – Parent Report Card Preview

Static, responsive parent-facing report card prototype.

## Features

- Five selectable report cards: FA-1, FA-2, Mid-Term, Annual and Final Year
- Keyboard-accessible report selector with arrow-key, Home and End navigation
- URL-based report selection using hashes, for example `#report=annual`
- Subject-wise marks, weighted points, grades and configured report totals
- Source note for the Hindi Mid-Term `MED` exception and source-issued Final mark
- Browser print support for the selected report, including a landscape Final Year layout
- Responsive mobile and desktop layouts, with a compact mobile Final Year view
- Runtime and automated validation of report totals, percentage rounding and the Hindi source exception
- Calculated assessment-grade statuses using the documented portal grade scale
- Basic security headers configured in `vercel.json`

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension.

To run the built-in data checks (Node.js 18+):

```sh
npm test
```

## Deploy

Push the project folder contents to GitHub and import the repository in Vercel.
Use **Other** as the framework preset. If these files are at the repository root,
keep the Vercel Root Directory as `./`.

## PDF downloads

The application intentionally does not offer report PDF downloads because matching
PDFs for all five report views have not been supplied. The existing
`public/parent-report-card.pdf` remains a legacy sample asset and is not linked by
the interface. Use the Print button to print the currently selected report.

## Data note

Hindi Mid-Term is retained as `MED` exactly as supplied. Hindi's `80/100` Final
mark is source-issued and is preserved; the visible weighted components cannot be
fully reconciled while the Mid-Term component remains `MED`.

## Portal assessment grade scale

Individual assessment statuses are calculated from recorded marks using this portal
policy: A+ (90–100%), A (80–89.9%), B+ (70–79.9%), B (60–69.9%), C (50–59.9%),
and D (below 50%). Mid-Term remains incomplete while Hindi is recorded as `MED`.

## Important

This is a static UI prototype with sample student data. It is not connected to
CampusHub production APIs or live student records. Do not use it to make official
academic decisions.
