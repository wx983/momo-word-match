"""Audit both offline voice packs without rebuilding or changing any files.

    python3 voice-audit.py
    python3 voice-audit.py --previous ../v2/bright

Requires NumPy and libsndfile with MP3 decoding. No TTS engine is needed.
Checks index coverage, MP3 framing and the decoded signal. This is not a
speech-recognition test and cannot verify all pronunciations by ear.
"""
import argparse
import ctypes as C
from ctypes.util import find_library
import hashlib
import json
import os
from pathlib import Path
import sys

import numpy as np

ROOT = Path(__file__).resolve().parent
RATE = 16000
COUNT = 1812
# Distinct headwords with identical US pronunciations. The deterministic
# diphone synthesizer can generate byte-identical speech for such a pair.
HOMOPHONES = {frozenset(pair.split()) for pair in (
    "plane plain", "flower flour", "bored board", "route root", "fare fair"
)}


class Info(C.Structure):
    _fields_ = [('frames', C.c_int64), ('rate', C.c_int), ('channels', C.c_int),
                ('format', C.c_int), ('sections', C.c_int), ('seekable', C.c_int)]


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def decoder():
    lib = C.CDLL(find_library('sndfile') or 'libsndfile.so.1')
    lib.sf_open.argtypes = (C.c_char_p, C.c_int, C.POINTER(Info))
    lib.sf_open.restype = C.c_void_p
    lib.sf_close.argtypes = (C.c_void_p,)
    lib.sf_readf_float.argtypes = (C.c_void_p, C.c_void_p, C.c_int64)
    lib.sf_readf_float.restype = C.c_int64

    def decode(path):
        meta = Info()
        h = lib.sf_open(os.fsencode(path), 0x10, C.byref(meta))
        require(h, 'cannot open MP3')
        try:
            require(meta.rate == RATE and meta.channels == 1, 'expected mono 16 kHz')
            require((meta.format & 0xffff) == 0x82, 'expected MPEG Layer III')
            require(.34 * RATE < meta.frames < 12 * RATE, 'invalid duration')
            x = np.empty(meta.frames, dtype=np.float32)
            got = lib.sf_readf_float(h, x.ctypes.data, meta.frames)
            require(got == meta.frames, 'incomplete decode')
            return x
        finally:
            lib.sf_close(h)
    return decode


def read_labels():
    def load(name):
        return json.loads((ROOT / name).read_text(encoding='utf8'))
    words = load('lines.json')
    pet = load('petlines.json')
    require(isinstance(words, list) and len(words) == 1800, 'expected 1800 lesson entries')
    require(isinstance(pet, list) and len(pet) == 12, 'expected 12 Momo entries')
    labels = words + pet
    require(all(isinstance(t, str) and t.strip() for t in labels), 'empty text')
    require(len(set(labels)) == COUNT, 'repeated text')
    if (ROOT / 'data.json').is_file():
        require([pair[0] for pair in load('data.json')['words']] == words,
                'lesson labels and game data are out of sync')
    return labels


def check_indices(folder):
    require(folder.is_dir(), f'missing directory {folder}')
    expected = {f'{i}.mp3' for i in range(COUNT)}
    actual = {f.name for f in folder.iterdir() if f.is_file() and f.suffix.lower() == '.mp3'}
    require(expected == actual, f'{folder}: missing {sorted(expected-actual)[:5]}, '
                                f'unexpected {sorted(actual-expected)[:5]}')


def measure(path, raw, decode):
    # Our LAME writer emits a mono MPEG-2 Info frame, with the stream's full
    # byte count at offset 25. Reject a truncated last frame or trailing junk.
    require(raw[13:17] == b'Info' and int.from_bytes(raw[25:29], 'big') == len(raw),
            'invalid Info frame or truncated stream')
    x = decode(path)
    amp = np.abs(x)
    peak = float(amp.max())
    require(np.isfinite(x).all() and .08 < peak < .995, 'silent or clipped')
    level = float(20 * np.log10(np.sqrt(np.mean(x*x))))
    require(-23 < level < -12, f'RMS {level:.1f} dBFS outside expected range')
    require(np.count_nonzero(amp > .05) >= .04 * RATE, 'too little active speech')
    # At either file boundary a strong transient may indicate a cut phoneme.
    start = float(amp[:80].max())
    end = float(amp[-80:].max())
    require(start < .025 and end < .025, f'edge peak {start:.4f}/{end:.4f}')
    return len(x)/RATE, level, peak, start, end


def audit(previous):
    labels = read_labels()
    decode = decoder()
    if previous:
        check_indices(previous)
    seen = {}
    for name in ('pip', 'sunny'):
        folder = ROOT / name
        check_indices(folder)
        rows, matches = [], []
        for i, label in enumerate(labels):
            path = folder / f'{i}.mp3'
            try:
                raw = path.read_bytes()
                rows.append(measure(path, raw, decode))
                if previous:
                    require(raw != (previous / path.name).read_bytes(), 'same as previous voice')
                digest = hashlib.sha256(raw).digest()
                if digest in seen:
                    other, word = seen[digest]
                    require(other == name and frozenset((word, label)) in HOMOPHONES,
                            f'duplicate of {other} {word!r}')
                    matches.append(word + '/' + label)
                seen[digest] = name, label
            except (OSError, ValueError) as err:
                raise ValueError(f'{name}/{path.name} {label!r}: {err}') from err
        seconds, rms, peak, head, tail = np.asarray(rows).T
        print(f'{name}: {len(rows)} decoded, {seconds.min():.3f}–{seconds.max():.3f} s, '
              f'mean RMS {rms.mean():.2f} dBFS, peak {peak.max():.4f}, '
              f'max boundary peaks {head.max():.4f}/{tail.max():.4f}')
        if matches:
            print('  Matching homophones within this pack:', ', '.join(matches))
    print(f'PASS: {COUNT} labels, {2*COUNT} MP3 files, no cross-voice duplicates.')
    if previous:
        print(f'Both voices differ from {previous} at every matching index.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--previous', type=Path, help='folder of previous numbered MP3s')
    try:
        audit(parser.parse_args().previous)
    except (OSError, ValueError, KeyError, TypeError, IndexError) as exc:
        sys.exit(f'FAIL: {exc}')
