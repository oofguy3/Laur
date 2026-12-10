# Naruto vs DIO

**Also called:** the fight video, Naruto vs Dio
**Status:** v1 delivered Dec 2026 (`Naruto vs DIO.mp4`, 1:53, 1080p30). The user deferred the remake: "keep it for next time".
**Source:** `projects/naruto-vs-dio/`
**Note:** Naruto and DIO are other creators' characters, so drawing them was a mistake. A remake has to use original characters. The camera, sound and quality plans below still apply.

## v1 (what exists)
Sage Naruto fights The World DIO on a night rooftop, and Naruto wins on powers. The fight runs:
1. Intro cards and stats (43–43).
2. Round 1: punches, then Rasengan clashes with The World.
3. Space Ripper Stingy Eyes.
4. Shadow Clones vs the MUDA rush.
5. U-ZU-MA-KI Naruto Barrage; DIO regenerates.
6. Time stop 1: the knives hit a substitution log.
7. Time stop 2: "ROAD ROLLER DA!" crushes a shadow clone.
8. Sage Mode, then Kurama, then Nine-Tails Chakra Mode.
9. Time stop 3: The World can't break the cloak.
10. Rasen-Shuriken and sunrise, K.O., winner screen.

It has 37 voice cues, shouted move names, subtitles, move-name callouts and a fighting-game HUD.

## User feedback on v1
- "It's fine this time", but it looks like a 2D game fight. The user wants a real fight, like an anime movie.
- "The quality was a bit low."

## Plan for next time (the user's answers)
- **Look:** anime movie: cinematic camera, depth, destruction, no game elements.
- **Keep:** subtitles and move names on screen.
- **Remove:** health bars, timer, ROUND/FIGHT/K.O., intro and stats cards, winner screen.
- **Length:** 3+ minutes.
- **Not decided:** same fight beats or new choreography, now with original characters. Ask first.
- **Quality:**
  - characters with real anatomy and shading instead of stick-puppet limbs;
  - render at 1440p or higher;
  - export at a higher bitrate.
  - v1 was squeezed to 44 MB to fit GitHub's limit.

## Reusable from v1
- Voice lines in `vo/` (Piper LibriTTS-high: Naruto 860, DIO 436, Kurama 132). A longer cut needs new lines.
- The `mix.py` synth engine:
  - drums, brass, pads;
  - time-stop sound, punches, poofs, clangs;
  - voice ducking and a -14 LUFS limiter.
- The time-stop grade in `world.js` (grey world plus inverted expanding sphere).
