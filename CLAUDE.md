# Memory

This repo holds short videos Claude makes for the user, rendered in code and delivered as MP4. Project source lives in `projects/`.

## Preferences
- **Ask questions before writing** or building anything new, and confirm the plan first.
- **Fight videos should look like a real anime-movie fight, not a 2D game.**
  - Film it: close-ups, slow motion, shaky cam, dramatic angles.
  - The city should have depth and get wrecked.
- **No game UI**: no health bars, no timer, no ROUND / FIGHT! / K.O., no stats cards, no winner screen.
- **Keep**: subtitles, plus move names on screen when a character shouts one.
- No narrator. The characters talk through the fight and say their move names out loud.
- **Length**: the next fight video should be 3+ minutes.
- **Quality**: the last video felt "a bit low" in quality. Next time:
  - draw more detailed characters;
  - render at 1440p or higher;
  - export at a high bitrate.
  - Files over 100 MB can't be pushed to GitHub, so send those with the file tool instead.
- Use original drawings and original music only: no copied anime art or soundtracks.

## Projects
| Name | Status |
|---|---|
| **Would Laura Survive in AOT** | Done: 40 s video in the repo root |
| **Naruto vs DIO** | v1 done (game style, 1:53). **Next: anime-movie remake.** The user said "keep it for next time", so ask before starting. See `memory/projects/naruto-vs-dio.md`. |

## Tools
| Tool | Note |
|---|---|
| ElevenLabs | Had 0 credits (Dec 2026), so voices were made with free Piper TTS |
| Rendering | Canvas 2D in headless Chromium (Playwright), then ffmpeg. See `projects/naruto-vs-dio/README.md` |
