# Naruto vs DIO (source)

Source for `Naruto vs DIO.mp4` (1:53, 1080p30). Everything is made in code:
- original cartoon drawings on a Canvas 2D page
- original music and sound effects synthesized in Python
- character voices from Piper TTS

## Rebuild

Needs Node with Playwright + Chromium, Python 3 with NumPy, and ffmpeg.

1. `python3 build_timeline.py`: computes scene and cue timing from the voice lines and writes `timeline.json` and `timeline.js`.
2. `python3 mix.py`: mixes score, SFX and voices into `soundtrack.wav` (-14 LUFS) and prints a voice-clarity check.
3. `./render_all.sh`: renders 3 chunks in parallel into `video_noaudio.mp4`.
4. Mux:
   ```
   ffmpeg -i video_noaudio.mp4 -i soundtrack.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -tune animation -c:a aac -b:a 192k -movflags +faststart out.mp4
   ```

Other tools:
- `node preview.js 32.4 52.7` renders single frames to `prev/f_T.jpg`.
- `python3 sheet.py prev/s.jpg 32.4 52.7` makes a 2x2 contact sheet.
- `node lab_shot.js` renders the character test sheets from `lab.html`.

## Files

| File | What |
|---|---|
| `lines.json` | voice lines: id, speaker, TTS text, subtitle text, speed |
| `vo/` | generated voice lines (Piper LibriTTS-high voices: Naruto 860, DIO 436, Kurama 132) |
| `gen_vo.py` | regenerates `vo/`; set `PIPER_MODEL` to the model path. Takes come out slightly different each run. |
| `build_timeline.py` | scene plan, cue times, sync events, lip-sync envelopes |
| `util.js` | drawing helpers |
| `chars.js` | characters and props |
| `world.js` | rooftop world, camera, time-stop effect |
| `scenes.js` | the 16 scenes plus HUD, callouts and subtitles |
| `mix.py` | music, SFX, voice processing, ducking, limiter |
| `render.js`, `render_all.sh` | parallel frame rendering to H.264 |
| `fonts/` | Anton, Bangers, Luckiest Guy, Dela Gothic One (SIL Open Font License) |
