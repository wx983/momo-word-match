"""Render Sunny, an energetic cartoon voice built from Flite US-RMS.

Only needed to rebuild audio. Requires Python 3.10+, NumPy, SciPy, Linux with
Flite 2.2 (US-RMS, x86_64), libmp3lame.so.0 and libsndfile.so.1 with MP3 support.

python3 make-sunny.py               # all of lines.json
python3 make-sunny.py 12 20 900     # update only selected zero-based clips
python3 make-sunny.py --check       # decode and validate existing audio
python3 make-sunny.py --compare     # report F0 & RMS versus Pip
"""
from pathlib import Path
import argparse
import ctypes as C
import json
import os
import unicodedata
from multiprocessing import get_context

os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
import numpy as np
from scipy import signal

ROOT = Path(__file__).resolve().parent
SR = 16000
DEST = ROOT / "sunny"
BASE = C.CDLL("libflite.so.1")
VOICE = C.CDLL("libflite_cmu_us_rms.so.1")
LAME = C.CDLL("libmp3lame.so.0")
SND = C.CDLL("libsndfile.so.1")
P, T, I, F, SZ = C.c_void_p, C.c_char_p, C.c_int, C.c_float, C.c_size_t
LL = C.c_int64


def bind(func, result, *args):
    func.restype, func.argtypes = result, args
    return func


BASE.flite_init()
speaker = bind(VOICE.register_cmu_us_rms, P, T)(None)
synthesize = bind(BASE.flite_synth_text, P, T, P)
relation = bind(BASE.utt_relation, P, P, T)
head = bind(BASE.relation_head, P, P)
phone = bind(BASE.item_feat_string, T, P, T)
end = bind(BASE.item_feat_float, F, P, T)
following = bind(BASE.item_next, P, P)
wave = bind(BASE.utt_wave, P, P)
save_raw = bind(BASE.cst_wave_save_raw, I, P, T)
release = bind(BASE.delete_utterance, None, P)
set_float = bind(BASE.flite_feat_set_float, None, P, T, F)
# Flite cst_voice starts with its name and feature-map pointers.
features = C.cast(speaker, C.POINTER(P))[1]

# Write an Info tag to communicate exact MP3 delay and padding to players.
open_encoder = bind(LAME.lame_init, P)
set_param = {k: bind(getattr(LAME, 'lame_set_' + k), I, P, I) for k in
             ('in_samplerate', 'out_samplerate', 'num_channels', 'mode',
              'quality', 'brate', 'bWriteVbrTag')}
init_encoder = bind(LAME.lame_init_params, I, P)
encode = bind(LAME.lame_encode_buffer_ieee_float, I, P, P, P, I, P, I)
flush = bind(LAME.lame_encode_flush, I, P, P, I)
write_tag = bind(LAME.lame_get_lametag_frame, SZ, P, P, SZ)
close_encoder = bind(LAME.lame_close, I, P)


class SFInfo(C.Structure):
    _fields_ = [('frames', LL), ('samplerate', I), ('channels', I),
                ('format', I), ('sections', I), ('seekable', I)]


open_file = bind(SND.sf_open, P, T, I, C.POINTER(SFInfo))
read_pcm = bind(SND.sf_readf_float, LL, P, P, LL)
close_file = bind(SND.sf_close, I, P)


def mp3(pcm, bitrate):
    x = np.ascontiguousarray(pcm, dtype=np.float32)
    out = C.create_string_buffer(8192 + 2*len(x))
    enc = open_encoder()
    try:
        params = dict(in_samplerate=SR, out_samplerate=SR, num_channels=1,
                      mode=3, quality=2, brate=bitrate, bWriteVbrTag=1)
        for name, v in params.items():
            assert set_param[name](enc, v) == 0, name
        assert init_encoder(enc) == 0
        n = encode(enc, x.ctypes.data, x.ctypes.data, len(x), out, len(out))
        assert n >= 0
        extra = flush(enc, C.byref(out, n), len(out)-n)
        assert extra > 0
        tag = write_tag(enc, out, len(out))
        assert 0 < tag < n + extra, (tag, n, extra)
        return out.raw[:n+extra]
    finally:
        close_encoder(enc)


def decode(path):
    info = SFInfo()
    handle = open_file(os.fsencode(path), 0x10, C.byref(info))
    assert handle, path
    try:
        assert info.channels == 1 and info.samplerate == SR
        a = np.empty(info.frames, dtype=np.float32)
        assert read_pcm(handle, a.ctypes.data, len(a)) == len(a), path
        return a
    finally:
        close_file(handle)


# Explicit pronunciation checks include frequent food and classroom words.
EXPECTED = {
    "grapes": "g r ey p s", "cherries": "ch eh r iy z",
    "blueberries": "b l uw b eh r iy z", "chocolate": "ch ao k l ax t",
    "tomato": "t ax m ey t ow", "giraffe": "jh er ae f",
    "hot dog": "hh aa t d ao g", "ice cream": "ay s k r iy m",
    "scissors": "s ih z er z", "eraser": "ih r ey s er",
    "fire truck": "f ay er t r ah k", "crayon": "k r ey aa n",
    "ambulance": "ae m b y ax l ax n s", "palette": "p ae l ax t",
    "sheep": "sh iy p", "ship": "sh ih p",
    "hot air balloon": "hh aa t eh r b ax l uw n",
}

# Explicit pronunciation rules for less frequent compounds and names, plus
# the classroom -day pronunciation (rather than the unstressed -dee variant).
ADDENDA = b"""
pomegranate : p aa1 m ax0 g r ae1 n ax0 t
chameleon : k ax0 m iy1 l iy0 ax0 n
bow : b ow1
persimmon : p er0 s ih1 m ax0 n
zookeeper : z uw1 k iy0 p er0
spacewalk : s p ey1 s w ao1 k
anemone : ax0 n eh1 m ax0 n iy0
tricycle : t r ay1 s ih0 k ax0 l
doorknob : d ao1 r n aa1 b
dragonfly : d r ae1 g ax0 n f l ay1
shipwreck : sh ih1 p r eh1 k
timeout : t ay1 m aw1 t
monday : m ah1 n d ey1
tuesday : t uw1 z d ey1
wednesday : w eh1 n z d ey1
thursday : th er1 z d ey1
friday : f r ay1 d ey1
saturday : s ae1 t er0 d ey1
puffin : p ah1 f ih0 n
teammate : t iy1 m m ey1 t
singer : s ih1 ng er0
luggage : l ah1 g ih0 jh
minibus : m ih1 n iy0 b ah1 s
courier : k uh1 r iy0 er0
tissue : t ih1 sh uw0
"""
lex_fd = os.memfd_create("classroom-words")
try:
    os.write(lex_fd, ADDENDA)
    addenda = bind(BASE.flite_voice_add_lex_addenda, None, P, T)
    addenda(speaker, f"/proc/self/fd/{lex_fd}".encode())
finally:
    os.close(lex_fd)
EXPECTED.update({
    'read': 'r iy d', 'read a book': 'r iy d ax b uh k', 'wind': 'w ih n d',
    'pomegranate': 'p aa m ax g r ae n ax t', 'bow tie': 'b ow t ay',
    'sea anemone': 's iy ax n eh m ax n iy', 'zookeeper': 'z uw k iy p er',
    'spacewalk': 's p ey s w ao k', 'shipwreck': 'sh ih p r eh k',
    'dragonfly': 'd r ae g ax n f l ay', 'chameleon': 'k ax m iy l iy ax n',
    'doorknob': 'd ao r n aa b', 'Wednesday': 'w eh n z d ey',
    'timeout': 't ay m aw t', 'tricycle': 't r ay s ih k ax l',
    'persimmon': 'p er s ih m ax n', 'record': 'r eh k er d',
    'project': 'p r aa jh eh k t', 'dessert': 'd ih z er t',
    'desert': 'd eh z er t', 'minute': 'm ih n ax t',
})

# These tokens are the base form of the verb, not the past tense /red/.
LEXICON = {'read': 'reed', 'read a book': 'reed a book'}


def reading(text):
    txt = unicodedata.normalize('NFKD', text.replace('’', "'").replace('–', '-'))
    txt = ''.join(c for c in txt if not unicodedata.combining(c)).encode('ascii').decode()
    return LEXICON.get(txt, txt)



# US-RMS supplies per-frame SPAM F0, so int_f0_target_mean alone does not
# change its voice. Resynthesize from the track to preserve unvoiced phones,
# and control pitch, word stress and vocal-tract length independently.
class Track(C.Structure):
    _fields_=[('type',P),('frames',I),('channels',I),('times',C.POINTER(F)),
              ('data',C.POINTER(C.POINTER(F)))]
TP = C.POINTER(Track)
feat = bind(BASE.feat_val, P, P, T)
extract = bind(BASE.val_track, TP, P)
db = bind(BASE.val_cg_db, P, P)
mlpg = bind(BASE.mlpg, TP, TP, P)
mlsa = bind(BASE.mlsa_resynthesis, P, TP, TP, P, P, I)
freewave = bind(BASE.delete_wave, None, P)
freetrack = bind(BASE.delete_track, None, TP)
UPSAMPLE, DOWNSAMPLE = 16, 19


def animate(u, spoken, fd):
    uv = C.cast(u, C.POINTER(P))[0]
    pt = extract(feat(uv, b'param_track'))
    st = extract(feat(uv, b'str_track'))
    cg = db(feat(uv, b'cg_db'))
    ft = mlpg(pt, cg)
    try:
        track = ft.contents
        assert track.channels == 26 and 1 < track.frames < 4000
        original = np.array([track.data[i][0] for i in range(track.frames)])
        voiced = np.flatnonzero(original > 0)
        assert len(voiced) > 0, spoken
        # Retain US-RMS stress contours, center each item in the new speaker's
        # range and avoid the pronounced low-register fall at the end of words.
        source = original[voiced]
        x = (voiced - voiced[0]) / max(1, voiced[-1]-voiced[0])
        # A pitch accent, then a release. Keep an open, rising ending on
        # questions and retain phrase stress from the source.
        emphasis = 56*np.tanh((source-np.median(source))/24.)
        if len(spoken.split()) == 1:
            pitch = 251 + .62*emphasis + 36*np.sin(x*1.55*np.pi+0.08) + 13*x**5
        else:
            pitch = 249 + emphasis + 19*np.sin(x*2.5*np.pi-.3) - 22*x
            if spoken.endswith('?'):
                pitch += 64*x**3
            elif spoken.endswith('!'):
                pitch += 19 + 20*x**4
        pitch=np.clip(pitch,190,330)
        for i, f0 in zip(voiced, pitch):
            track.data[i][0] = float(f0)*UPSAMPLE/DOWNSAMPLE
        result = mlsa(ft, st, cg, None, 0)
        try:
            if not result or save_raw(result, f'/proc/self/fd/{fd}'.encode()) != 0:
                raise RuntimeError(spoken)
        finally:
            if result:
                freewave(result)
    finally:
        freetrack(ft)


highpass = signal.butter(2, 125, 'highpass', fs=SR, output='sos')
clarity = signal.butter(2, (1550, 4900), 'bandpass', fs=SR, output='sos')
edge = np.sin(np.linspace(0, np.pi/2, 235)) ** 2


def render(text):
    spoken = reading(text)
    n = len(spoken.split())
    stretch = 1.20 if n == 1 else 1.14
    if len(spoken) <= 3 or spoken in ('apple', 'banana') or spoken in ('water', 'chocolate', 'carrot', 'rabbit', 'book',
                                      'boat', 'high', 'sheep', 'read', 'wind'):
        stretch = 1.30
    # Keep feature names alive for the life of their map.
    set_float(features, b'duration_stretch', stretch)
    u = synthesize(spoken.encode('ascii'), speaker)
    if not u:
        raise ValueError(text)
    fd = os.memfd_create('voice-pcm')
    try:
        segments = []
        item = head(relation(u, b'Segment'))
        while item:
            segments.append((phone(item, b'name').decode(), end(item, b'end')))
            item = following(item)
        assert segments[0][0] == segments[-1][0] == 'pau', (text, segments)
        phonemes = ' '.join(p for p, t in segments if p != 'pau')
        assert phonemes and EXPECTED.get(text, phonemes) == phonemes, (text, phonemes)
        animate(u, spoken, fd)
        samples = np.frombuffer(os.read(fd, os.fstat(fd).st_size), '<i2') / 32768.
    finally:
        os.close(fd)
        release(u)
    first, last = round(segments[0][1]*SR), round(segments[-2][1]*SR)
    start = max(0, first - 830)
    stop = last + 1760
    x = samples[start:stop]
    x = np.pad(x, (0, max(0, stop-start-len(x))))
    x = signal.resample_poly(x, UPSAMPLE, DOWNSAMPLE)
    x = signal.sosfilt(highpass, x)
    x += 0.20 * signal.sosfiltfilt(clarity, x)
    # Normalize active speech, not leading or trailing silence. Soft knee to
    # prevent transient peaks from forcing an uncomfortably quiet spoken word.
    x *= min(0.177 / max(1e-5, x[700:-1400].std()), 1.48/max(abs(x)))
    x = .93 * np.tanh(x/.93)
    x[:len(edge)] *= edge
    x[-len(edge):] *= edge[::-1]
    # Leave extra space after very short words to avoid a clipped replay.
    if len(x) < 6000:
        x = np.pad(x, (0, 6000-len(x)))
    if text == 'tiger' and phonemes == 't ay g er':
        # The model's medial /g/ is too weak here. Use the same speaker's
        # word-initial /g/ release from "go", then crossfade back to /er/.
        donor, _ = render('go')
        if len(x) > 7032 and len(donor) > 2867:
            a, b = np.linspace(0, 1, 240), np.linspace(0, 1, 320)
            x = np.r_[x[:6020],
                      x[6020:6260]*(1-a) + donor[1457:1697]*a,
                      donor[1697:2547],
                      donor[2547:2867]*(1-b) + x[6712:7032]*b,
                      x[7032:]]
    return x, phonemes


def verify(y, word):
    assert .34 < len(y)/SR < 12, (word, 'duration', len(y)/SR)
    assert np.all(np.isfinite(y)) and np.max(abs(y)) < .995, (word, 'peak', max(abs(y)))
    level = 20 * np.log10(y.std())
    assert -25.5 < level < -11, (word, 'dBFS', level)
    assert np.max(abs(y[-80:])) < .025, (word, 'tail')
    return level


def make(params):
    i, word, bitrate, check = params
    target = DEST / f'{i}.mp3'
    ph = '-'
    if check:
        data = decode(target)
        rms = verify(data, word)
    else:
        x, ph = render(word)
        # Reserve headroom for MP3 reconstruction and retry isolated peaks.
        for gain in (1., .91, .82):
            target.write_bytes(mp3(x*gain, bitrate))
            data = decode(target)
            if max(abs(data)) < .995:
                break
        rms = verify(data, word)
        assert len(x) == len(data), (word, len(data), len(x))
        corr = np.corrcoef(x, data)[0, 1]
        assert corr > .915, (word, 'shape', corr)
    return (i, word, len(data)/SR, rms, target.stat().st_size, ph)


def f0(x):
    # Per-clip robust autocorrelation F0 estimate from voiced frames.
    frames = np.lib.stride_tricks.sliding_window_view(x, 720)[::160].copy()
    frames -= frames.mean(axis=1, keepdims=True)
    frames = frames[frames.std(axis=1)>.025]
    spec = np.fft.rfft(frames, n=1536)
    corr = np.fft.irfft(abs(spec)**2, n=1536)[:, :112] / np.arange(720,608,-1)
    peaks = corr[:, 46:110].argmax(axis=1)+46
    good = corr[np.arange(len(peaks)),peaks] > .55*corr[:,0]
    return float(np.median(SR/peaks[good])) if good.any() else float('nan')


def compare():
    for folder in ('pip', 'sunny'):
        samples = [decode(ROOT/folder/f'{i}.mp3') for i in range(100)]
        values = np.array([f0(a) for a in samples])
        levels = np.array([20*np.log10(a.std()) for a in samples])
        print('%s: mean F0 %.1f Hz (%d measured), RMS %.2f dBFS, duration %.3f s' %
              (folder, np.nanmean(values), np.isfinite(values).sum(), levels.mean(),
               np.mean([len(x) for x in samples])/SR))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('indices', nargs='*', type=int)
    parser.add_argument('--compare', action='store_true')
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--bitrate', type=int, default=48, choices=(40,48))
    parser.add_argument('--jobs', type=int, default=min(4, os.cpu_count() or 1))
    args = parser.parse_args()
    if args.compare:
        compare()
        return
    DEST.mkdir(exist_ok=True)
    words = json.loads((ROOT/'lines.json').read_text('utf-8'))
    if (ROOT/'petlines.json').is_file():
        words.extend(json.loads((ROOT/'petlines.json').read_text('utf-8')))
    indices = args.indices or list(range(len(words)))
    tasks = [(i,words[i],args.bitrate,args.check) for i in indices]
    total = 0
    with get_context('fork').Pool(args.jobs) as pool:
        for i, word, dur, rms, size, phones in pool.imap(make, tasks, chunksize=6):
            total += size
            print(f'{i:04} {word:<25} {dur:.3f} {rms:.1f} {size} {phones}')
    print(f'Verified {len(tasks)} clips, {total:,} bytes')
    if not args.indices:
        assert total < 13_000_000, 'Run with --bitrate 40 if the library has grown.'


if __name__ == '__main__':
    main()
