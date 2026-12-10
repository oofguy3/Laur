import warnings; warnings.filterwarnings('ignore')
import json, subprocess, wave, numpy as np
from piper import PiperVoice, SynthesisConfig
import os
P = os.path.dirname(os.path.abspath(__file__))
# Piper voice model (en-us-libritts-high.onnx + .json from the piper-voices release); set PIPER_MODEL to its path
v = PiperVoice.load(os.environ.get('PIPER_MODEL', 'en-us-libritts-high.onnx'))
SR = v.config.sample_rate
SPK = {'naruto': 860, 'dio': 436, 'kurama': 132}
for lid, who, tts, disp, ls in json.load(open(f'{P}/lines.json')):
    shout = tts.endswith('!')
    cfg = SynthesisConfig(speaker_id=SPK[who], length_scale=ls, noise_scale=.85 if shout else .75, noise_w_scale=.9)
    x = np.concatenate([c.audio_float_array for c in v.synthesize(tts, cfg)])
    raw = f'{P}/vo/{lid}.raw.wav'
    w = wave.open(raw, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    if who == 'naruto':   # a touch lower + gritty
        af = 'rubberband=pitch=0.95,highpass=f=110,acompressor=threshold=-20dB:ratio=3:attack=4:release=60,equalizer=f=2800:t=q:w=1:g=3'
    else:                  # deeper, theatrical
        af = 'rubberband=pitch=0.93,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1:g=2'
    af += ',silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', '44100', f'{P}/vo/{lid}.wav'], check=True)
    ww = wave.open(f'{P}/vo/{lid}.wav'); print(f'{lid:4s} {who:7s} {ww.getnframes() / ww.getframerate():5.2f}s  {disp}')
