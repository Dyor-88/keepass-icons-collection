# KeePass Icons Collection

An icon collection for KeePass and other password managers. It covers popular
services, apps, platforms, and devices across many topics, plus a small set of
generic icons for servers, networks, licenses, and other common entries.

The repository contains **one flat folder per PNG size**:

| Folder | Intended use |
| --- | --- |
| [`16x16`](16x16/) | Compact desktop lists |
| [`32x32`](32x32/) | Desktop and high-density displays |
| [`64x64`](64x64/) | Larger mobile displays |
| [`128x128`](128x128/) | High-density mobile displays |

Every available icon appears directly in each size folder, without category or
per-icon subfolders. The same filename identifies an icon across all four
sizes. Generic symbols use the `generic-` prefix.

## Use in KeePass

1. Select **Code → Download ZIP** and extract the archive.
2. Open one of the four size folders and pick a PNG, such as
   `32x32/ubiquiti.png` or `32x32/generic-server.png`.
3. In KeePass 2, edit an entry, click its icon, and choose **Add** to import
   the PNG. Assign the icon to the entry or to a reusable entry template.

The [catalog](catalog.json) lists the title, filename, original source, source
package version, and any individual license data supplied by the source.

## Sources and updates

- Brand icons come from [Simple Icons](https://simpleicons.org/). This project
  includes every icon in the pinned package version, rather than a fixed
  selection of IT products.
- Generic symbols come from [Lucide](https://lucide.dev/) and are distributed
  under its ISC license. Their mappings are in [`generic.json`](generic.json).
- The [generator](build.mjs) creates transparent PNGs in all four sizes.
- A [weekly GitHub Action](.github/workflows/update-icons.yml) checks the
  latest source packages, regenerates the PNGs, and commits any changes.

To reproduce the checked-in icons locally, run `npm ci && npm run build` with
Node.js 24. The exact upstream versions are recorded in `package-lock.json`
and `catalog.json`.

## Rights

The generator and the generic icon selection are covered by the
[ISC license](LICENSE). Lucide's icons are ISC licensed. Brand logos remain
subject to their respective owners' rights and usage guidelines. The Simple
Icons project license does not grant trademark rights for every included
brand; check the individual source and license information for your use case.
This project is not affiliated with the brands represented here.

No assets from `Rhodney/keepass-icons` are included.
