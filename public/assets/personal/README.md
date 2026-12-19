# Your photos go here 💌

The six files in this folder are the **memory gallery** for “Our little memories” (and the
full-screen viewer that opens when a polaroid is tapped).

Right now they are designed **placeholders** — soft botanical artworks labelled
“Your photo here / replace memory-0X.jpg”. Swap them for real photos of Ammu and your favourite
people to make the scrapbook truly personal.

## How to replace them (30 seconds per photo)

1. Pick a photo and crop it to a **portrait 4:5** shape (for example **960 × 1200 px** — the same
   size as the placeholders). A square or landscape photo also works, but the frame crops to 4:5
   around the centre, so keep faces near the middle.
2. Save it as a **JPG** (quality 80–85 is plenty — aim for under ~300 KB so the page stays quick).
3. Overwrite the matching file in this folder, keeping the exact name:

   | Slot | File to overwrite | Placeholder artwork shows |
   |---|---|---|
   | 01 | `memory-01.jpg` | pink botanical rose in a round frame |
   | 02 | `memory-02.jpg` | peonies in an arch frame |
   | 03 | `memory-03.jpg` | line-art rose in a round-corner frame |
   | 04 | `memory-04.jpg` | white botanical print in an oval frame |
   | 05 | `memory-05.jpg` | peony bouquet in a round frame |
   | 06 | `memory-06.jpg` | roses on a deep berry card |

4. Refresh the page — that's it. The polaroid, the mobile carousel and the full-screen viewer all
   read these same files.

> Tip: if you prefer different file names or formats (PNG, WebP…), update the `src` paths in the
> `memories` list in `src/data/ammu-content.js` instead.

## Don't forget the words ✍️

The placeholder captions (“a little memory”, “replace memory-01.jpg with a favourite photo…”)
live in **`src/data/ammu-content.js`** in the `memories` list. Each entry looks like this:

```js
{
  id: 'memory-01',
  src: '/assets/personal/memory-01.jpg',
  alt: 'A short description of the photo for screen readers',
  title: 'a little memory',     // handwritten caption on the polaroid
  note: 'Replace memory-01.jpg with a favourite photo and write your own little note here.',
  tag: 'memory no. 01',         // tiny uppercase label
  tape: 'floral',               // washi tape style: 'floral' or 'blush' (alternate them)
}
```

Edit `title`, `note`, `tag` and `alt` for each of the six entries, then save. The heading, intro
and swipe hint just above the gallery live in `memoriesSection` in the same file.

## A few gentle suggestions

- Mix close-ups, travel snaps, celebrations and everyday moments — variety makes the scrapbook
  feel alive.
- Keep the `alt` text descriptive (“Ammu laughing under fairy lights on the terrace”) for friends
  using screen readers.
- A `title` in lowercase handwriting style reads best (“the trip we almost missed”, “chai at
  midnight”).
- Photos are only as private as the site you host them on — everything is bundled locally and no
  third-party server is contacted by the page.

## Credits

The placeholder artworks were generated for this project from public-domain / openly licensed
botanical art. See `ASSET_SOURCES.md` in the project root for full sources and licences.
