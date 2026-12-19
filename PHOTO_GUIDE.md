# Swapping in your own gallery photos 💌

The six files in `public/assets/personal/` are the **memory gallery** for “Our little memories”
(and the full-screen viewer that opens when a polaroid is tapped).

Right now they hold six original botanical keepsake cards (soft rose and peony artwork with
handwritten captions and a little “with love” sign-off). They look finished as they are — swap in
real photos of Ammu and your favourite people whenever you're ready to make the scrapbook personal.

## How to swap them (30 seconds per photo)

1. Pick a photo and crop it to a **portrait 4:5** shape (for example **960 × 1200 px**, the same
   size as the current cards). A square or landscape photo also works, but the frame crops to 4:5
   around the centre, so keep faces near the middle.
2. Save it as a **JPG** (quality 80–85 is plenty — aim for under ~300 KB so the page stays quick).
3. Overwrite the matching file in `public/assets/personal/`, keeping the exact name:

   | Slot | File to overwrite | What the card shows now |
   |---|---|---|
   | 01 | `memory-01.jpg` | pink botanical rose in a round frame, “a little moment” |
   | 02 | `memory-02.jpg` | peonies in an arch frame, “a happy memory” |
   | 03 | `memory-03.jpg` | line-art rose in a round-corner frame, “worth keeping” |
   | 04 | `memory-04.jpg` | white botanical print in an oval frame, “a sweet day” |
   | 05 | `memory-05.jpg` | peony bouquet in a round frame, “golden & lovely” |
   | 06 | `memory-06.jpg` | roses on a deep berry card, “one to treasure” |

4. Refresh the page — that's it for local preview. The polaroid, the mobile carousel and the
   full-screen viewer all read these same files.
5. To publish the update, run:

   ```bash
   npm run deploy
   ```

> Tip: if you prefer different file names or formats (PNG, WebP…), update the `src` paths in the
> `memories` list in `src/data/ammu-content.js` instead (`asset('/assets/personal/…')`).

## Don't forget the words ✍️

The captions, viewer notes, labels and alt text for the gallery live in **`src/data/ammu-content.js`**
in the `memories` list. Each entry looks like this:

```js
{
  id: 'memory-01',
  src: asset('/assets/personal/memory-01.jpg'),
  alt: 'Scrapbook card with a vintage pink rose illustration on a blush background',
  title: 'a little moment',   // handwritten caption on the polaroid
  note: 'Some moments are tiny, yet they stay with you like sunshine. This is one of those.',
  tag: 'memory no. 01',       // tiny uppercase label
  tape: 'floral',             // washi tape style: 'floral' or 'blush' (alternate them)
}
```

When you add real photos, update `alt` to describe each photo (and edit `title`, `note` and `tag`
so they match your memory). The heading, intro and swipe hint just above the gallery live in
`memoriesSection` in the same file.

## A few gentle suggestions

- Mix close-ups, celebrations and everyday moments — variety makes the scrapbook feel alive.
- Keep the `alt` text descriptive (“Ammu laughing under fairy lights on the terrace”) for friends
  using screen readers.
- A `title` in lowercase handwriting style reads best (“the trip we almost missed”, “chai at
  midnight”).
- Photos are only as private as the site you host them on — everything is bundled locally and no
  third-party server is contacted by the page, but the deployed site is public.

## Credits

The current gallery cards were generated for this project from public-domain / openly licensed
botanical art. See `ASSET_SOURCES.md` in the project root for full sources and licences.
