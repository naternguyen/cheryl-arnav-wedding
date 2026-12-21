"""Render the invitation's background music (original piece, piano + strings, D major, ~2.5 min).

Usage:
    pip install tinysoundfont lameenc numpy      # (tinysoundfont: add --no-deps if pyaudio fails to build)
    curl -LO https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/main/GeneralUser-GS.sf2
    python tools/compose_music.py GeneralUser-GS.sf2 assets/audio/wedding-theme.mp3

The harmony is the classic "Canon" wedding progression (D-A-Bm-F#m-G-D-G-A); melody and arrangement are original.
GeneralUser GS (S. Christian Collins) may be used freely for music creation.
"""
import sys, random
import numpy as np
import tinysoundfont, lameenc

SF2, OUT = sys.argv[1], sys.argv[2]
SR, BPM = 44100, 66
BEAT = 60 / BPM
BAR = 4 * BEAT
random.seed(7)

# ---------------- harmony ----------------
CH = {  # root MIDI note (octave 2), minor?
    "D": (38, False), "A": (45, False), "Bm": (47, True), "F#m": (42, True), "G": (43, False),
}
PROG = ["D", "A", "Bm", "F#m", "G", "D", "G", "A"]

# ---------------- melodies: one list per bar of (midi | None, beats) ----------------
MEL_A = [[(78, 2), (76, 1), (74, 1)], [(73, 2), (76, 1), (69, 1)], [(74, 2), (78, 1), (71, 1)], [(73, 3), (69, 1)],
         [(71, 1), (74, 1), (79, 2)], [(78, 2), (81, 1), (78, 1)], [(76, 1), (74, 1), (71, 1), (74, 1)], [(73, 3), (None, 1)]]
MEL_A2 = [[(81, 1), (78, .5), (79, .5), (81, 1), (74, 1)], [(76, 1), (73, .5), (74, .5), (76, 2)],
          [(78, 1), (74, .5), (76, .5), (78, 1), (71, 1)], [(73, 1), (69, .5), (71, .5), (73, 2)],
          [(74, 1), (71, .5), (73, .5), (74, 1), (79, 1)], [(78, 1), (76, .5), (74, .5), (81, 2)],
          [(79, 1), (78, 1), (76, 1), (74, 1)], [(76, 2), (73, 1), (69, 1)]]
MEL_B = [[(86, 2), (85, 1), (81, 1)], [(85, 2), (83, 1), (81, 1)], [(83, 2), (81, 1), (78, 1)], [(81, 2), (78, 1), (76, 1)],
         [(74, 1), (79, 1), (83, 2)], [(81, 2), (78, 1), (81, 1)], [(83, 1), (81, 1), (79, 1), (76, 1)], [(76, 2), (73, 1), (76, 1)]]
MEL_END = MEL_A[:7] + [[(73, 2), (76, 2)]]

# sections: (chords, melody, melody velocity, arp velocity, strings level 0..1)
SECTIONS = [
    (["D", "A", "G", "A"], None, 0, 44, 0.0),             # intro: piano alone
    (PROG, MEL_A, 74, 46, 0.0),
    (PROG, MEL_A2, 80, 48, 0.45),
    (PROG, MEL_B, 88, 52, 0.85),
    (PROG, MEL_END, 70, 44, 0.5),
    (["G", "A", "D", "D"], [[(71, 2), (74, 2)], [(73, 2), (76, 2)], [(74, 4)], [(None, 4)]], 64, 40, 0.3),  # outro
]

events = []  # (time_s, kind, chan, note, vel)  kind: 1 = on, 0 = off, 2 = CC11 expression
def note(t, dur, chan, n, vel):
    vel = max(1, min(127, int(vel + random.uniform(-5, 5))))
    t += random.uniform(-0.006, 0.006) if chan == 0 else 0
    events.append((max(0.0, t), 1, chan, n, vel)); events.append((t + dur, 0, chan, n, 0))

t = 0.0
total_bars = sum(len(c) for c, *_ in SECTIONS)
bar_i = 0
for chords, mel, mvel, avel, strings in SECTIONS:
    for b, name in enumerate(chords):
        root, minor = CH[name]
        third, fifth = (3 if minor else 4), 7
        last = bar_i == total_bars - 1
        if last:   # final rolled D major chord
            for i, n in enumerate([root, root + 7, root + 12, root + 16, root + 19, root + 24]):
                note(t + i * 0.09, BAR * 1.6, 0, n, avel + 6)
        else:      # left hand: rising-falling arpeggio in eighths, held like a sustain pedal
            pat = [root, root + fifth, root + 12, root + 12 + third, root + 12 + fifth, root + 12 + third, root + 12, root + fifth]
            for i, n in enumerate(pat):
                accent = 6 if i in (0, 4) else 0
                note(t + i * BEAT / 2, BAR - i * BEAT / 2 + 0.25, 0, n, avel + accent)
        if strings > 0:  # sustained string pad + soft swell
            pad = [root + 12, root + 12 + fifth, root + 24, root + 24 + third]
            for n in pad:
                note(t, BAR + 0.05, 1, n, int(40 + 45 * strings))
            for k in range(8):
                events.append((t + k * BAR / 8, 2, 1, 11, int(70 + 50 * strings * np.sin(np.pi * (k + .5) / 8))))
        if mel:
            mt = t
            for n, beats in mel[b]:
                if n is not None:
                    shape = 6 * np.sin(np.pi * (mt - t) / BAR)        # phrase arch
                    note(mt, beats * BEAT * 0.98, 0, n, mvel + shape)
                mt += beats * BEAT
        t += BAR
        bar_i += 1
    # small breath at the end of each section
end_time = t + BAR * 1.2

# ---------------- render ----------------
synth = tinysoundfont.Synth(samplerate=SR)
sfid = synth.sfload(SF2)
synth.program_select(0, sfid, 0, 0)     # Acoustic Grand Piano
synth.program_select(1, sfid, 0, 49)    # Slow Strings
synth.control_change(1, 7, 100)
events.sort(key=lambda e: (e[0], e[1]))
out, now = [], 0
def render_until(sample):
    global now
    if sample > now:
        out.append(np.frombuffer(synth.generate(sample - now), dtype=np.float32).copy()); now = sample
for tm, kind, ch, n, v in events:
    render_until(int(tm * SR))
    if kind == 1: synth.noteon(ch, n, v)
    elif kind == 0: synth.noteoff(ch, n)
    else: synth.control_change(ch, n, v)
render_until(int(end_time * SR))
dry = np.concatenate(out).reshape(-1, 2)

# ---------------- hall reverb (synthetic impulse response) ----------------
def reverb(x, seconds=2.4, predelay=0.025, wet=0.28):
    n = int(seconds * SR); rng = np.random.default_rng(1)
    tt = np.arange(n) / SR
    ir = rng.standard_normal((n, 2)) * np.exp(-tt * 6.9 / seconds)[:, None]
    ir[:int(0.004 * SR)] = 0
    ir = np.vstack([np.zeros((int(predelay * SR), 2)), ir])
    # darker tail: simple one-pole lowpass on the IR
    for c in range(2):
        for i in range(1, len(ir)): ir[i, c] = 0.55 * ir[i, c] + 0.45 * ir[i - 1, c]
    ir /= np.sqrt((ir ** 2).sum(axis=0))
    L = len(x) + len(ir) - 1; F = 1 << (L - 1).bit_length()
    y = np.stack([np.fft.irfft(np.fft.rfft(x[:, c], F) * np.fft.rfft(ir[:, c], F), F)[:L] for c in range(2)], axis=1)
    xx = np.vstack([x, np.zeros((L - len(x), 2))])
    return (1 - wet) * xx + wet * y
mix = reverb(dry)
mix = mix[: int((end_time + 2.5) * SR)]
fade_in, fade_out = int(0.8 * SR), int(4.0 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None] ** 2
mix *= 0.89 / np.abs(mix).max()                     # peak at about -1 dBFS

pcm = (mix * 32767).astype(np.int16)
enc = lameenc.Encoder(); enc.set_bit_rate(128); enc.set_in_sample_rate(SR); enc.set_channels(2); enc.set_quality(2)
mp3 = enc.encode(pcm.tobytes()) + enc.flush()
open(OUT, "wb").write(mp3)
np.save(OUT + ".preview.npy", mix[::4].astype(np.float32)) if "--debug" in sys.argv else None
print(f"{OUT}: {len(mix) / SR:.1f} s, {len(mp3) / 1024:.0f} KB, {len([e for e in events if e[1] == 1])} notes")
