# Barcelona in Eleven Stops

An eleven-stop, 22 km route through Barcelona's landmark architecture, from the
Sagrada Família to Torre Glòries — which finishes 1.7 km from where it starts.
Every stop has an illustrated article and directions; all but one have a narrated
audio tour, and every leg between two stops has its own recording for the road, so
the commentary does not stop when you start moving.

**It works offline.** On first visit the page pulls all 76 assets — every
photograph and all 14m 44s of narration — onto the device and serves them from a
service worker cache, so the tour keeps working in a dead spot. Add it to your
home screen and it runs standalone.

## Credits

- Photographs: [Unsplash](https://unsplash.com) and Wikimedia Commons, credited
  individually on each image (public domain, CC0, CC BY and CC BY-SA).
- Narration: synthesised with MiniMax `speech-02-hd`
  (voice: *English expressive narrator*).
- Route distance and timing: Google Maps for the Casa Batlló → Torre Glòries
  legs; the opening leg from the Sagrada Família was measured against
  [OSRM](https://project-osrm.org) and added.
- Coordinates: Nominatim, bounded to the Barcelona viewbox — an unbounded query
  resolves several of these names to places outside the city.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole page — markup, styles and behaviour |
| `img/` | Card thumbnails and article photographs (WebP) |
| `audio/` | Narration at 32 kbps mono: `NN.mp3` for stop NN, `leg-NN.mp3` for the road out of it |
| `sw.js` | Service worker: cache-first, and answers byte-range requests so audio seeks offline |
| `assets.json` | The precache manifest the page walks through on first load |

## Stop order

The audio files are positional — `audio/01.mp3` is stop 01 — so inserting a stop
renumbers every file behind it, and every `mNN` / `pNN` / `tNN` id in
`index.html` with it. If you do that, bump `CACHE` in **both** `sw.js` and the
precache block at the foot of `index.html`, or installed devices keep serving
the old manifest under the old names.

**The numbering tolerates gaps.** Stop 10, Jon Cake, has no arrival narration, so
there is no `audio/10.mp3` and the sequence runs `09, 11`. That is deliberate, not
a missing file — `assets.json` is the authority on what should exist.

**A leg recording names its destination**, so inserting a stop invalidates the leg
that used to run past it. Adding Jon Cake between Port Olímpic and Torre Glòries
meant re-recording `leg-09`, which had ended by describing an arrival at Glòries.

**The Google Maps button is at its ceiling.** That URL API takes at most 9
waypoints between origin and destination, and the route now uses all 9. A twelfth
stop cannot go into that link without dropping another one.
