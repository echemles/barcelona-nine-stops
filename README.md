# Barcelona in Nine Stops

A nine-stop, 18 km route through Barcelona's landmark architecture, from the
Illa de la Discòrdia to Torre Glòries. Every stop has an illustrated article,
directions, and a narrated audio tour.

**It works offline.** On first visit the page pulls all 53 assets — every
photograph and all 9m 37s of narration — onto the device and serves them from a
service worker cache, so the tour keeps working in a dead spot. Add it to your
home screen and it runs standalone.

## Credits

- Photographs: [Unsplash](https://unsplash.com) and Wikimedia Commons, credited
  individually on each image (public domain, CC0, CC BY and CC BY-SA).
- Narration: synthesised with MiniMax `speech-02-hd`
  (voice: *English expressive narrator*).
- Route distance and timing: Google Maps, for this exact order of stops.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole page — markup, styles and behaviour |
| `img/` | Card thumbnails and article photographs (WebP) |
| `audio/` | Narration, one MP3 per stop (32 kbps mono) |
| `sw.js` | Service worker: cache-first, and answers byte-range requests so audio seeks offline |
| `assets.json` | The precache manifest the page walks through on first load |
