#!/usr/bin/env python3
"""Procedural renderer for the Learning Studio Notes background artwork.

Produces, fully offline and deterministically (seeded):
  * dense atmospheric gradient compositions for AML2050 / AML2060 / AML2070
  * eight artwork families each for AML2080, AMP2090 and ELL1000
  * eight dimensional worlds x six fracture geometries for PYL1002

All images are rendered on pure black so they merge seamlessly into the AMOLED
reading canvas.  Output: android-pilot/app/src/main/assets/notes-art/<COURSE>/*.webp
Usage: python3 tools/artwork/render_art.py [COURSE ...] [--size 1280]
Keep the shippable 1024 px gradients intact by choosing a separate --output.
For the optional UHD layer render AML2050 with --size 3840. Render AML2060 and
AML2070 with --size 3840 --fast-texture. --variant 1..6 selects one gradient.
"""
import sys, math, json, pathlib
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree, Delaunay
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'android-pilot/app/src/main/assets/notes-art'
N = 1280
VARIANT = None
FAST_TEXTURE = "--fast-texture" in sys.argv
for i, a in enumerate(sys.argv):
    if a == '--size':
        N = int(sys.argv[i + 1])
    if a == '--output':
        OUT = pathlib.Path(sys.argv[i + 1])
    if a == '--variant':
        VARIANT = int(sys.argv[i + 1])

# ---------------------------------------------------------------- utilities
def grid(n=None):
    n = n or N
    y, x = np.mgrid[0:n, 0:n].astype(np.float32)
    return x / n, y / n

def noise(rng, n, scale, octaves=5, persistence=0.5):
    out = np.zeros((n, n), np.float32); amp = 1.0; tot = 0
    for o in range(octaves):
        g = max(2, int(scale * 2 ** o))
        base = rng.random((g + 3, g + 3)).astype(np.float32)
        factor = (n + 3 * n / g) / (g + 3)
        if FAST_TEXTURE:
            # Resample only the random field used as procedural texture. The
            # geometry, shading and complete artwork are still computed at n.
            span = round((g + 3) * factor)
            z = np.asarray(Image.fromarray(base).resize((span, span), Image.Resampling.BICUBIC))[:n, :n]
        else:
            z = ndimage.zoom(base, factor, order=3)[:n, :n]
        out += amp * z; tot += amp; amp *= persistence
    out /= tot
    return (out - out.min()) / (np.ptp(out) + 1e-9)

def warp(rng, f, n, strength=0.08, scale=3):
    dx = (noise(rng, n, scale, 3) - 0.5) * strength * n
    dy = (noise(rng, n, scale, 3) - 0.5) * strength * n
    y, x = np.mgrid[0:n, 0:n].astype(np.float32)
    return ndimage.map_coordinates(f, [np.clip(y + dy, 0, n - 1), np.clip(x + dx, 0, n - 1)], order=1)

def ramp(v, stops):
    """Map v in [0,1] through colour stops [(pos,(r,g,b)),...]."""
    v = np.clip(v, 0, 1)
    pos = np.array([s[0] for s in stops], np.float32); cols = np.array([s[1] for s in stops], np.float32) / 255
    out = np.zeros(v.shape + (3,), np.float32)
    for c in range(3):
        out[..., c] = np.interp(v, pos, cols[:, c])
    return out

def voronoi(rng, n, count, jitter=1.0):
    pts = rng.random((count, 2)) * n
    tree = cKDTree(pts, boxsize=None)
    y, x = np.mgrid[0:n, 0:n]
    d, idx = tree.query(np.stack([x.ravel(), y.ravel()], 1), k=2)
    f1 = d[:, 0].reshape(n, n).astype(np.float32); f2 = d[:, 1].reshape(n, n).astype(np.float32)
    return f1, f2, idx[:, 0].reshape(n, n)

def bloom(img, radius=None, amount=0.9, threshold=0.55):
    radius = radius or N / 60
    lum = img.max(-1)
    bright = img * np.clip((lum - threshold) / (1 - threshold), 0, 1)[..., None]
    g = np.stack([ndimage.gaussian_filter(bright[..., c], radius) for c in range(3)], -1)
    g2 = np.stack([ndimage.gaussian_filter(bright[..., c], radius * 4) for c in range(3)], -1)
    return img + amount * g + amount * 0.6 * g2

def vignette(img, power=2.2, inner=0.55):
    x, y = grid(img.shape[0])
    r = np.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2) / 0.707
    return img * np.clip(1 - np.clip((r - inner) / (1 - inner), 0, 1) ** power, 0, 1)[..., None]

def edge_fade(img, margin=0.12):
    """Fade every edge to pure black so nothing ends in a rectangular boundary."""
    n = img.shape[0]; x, y = grid(n)
    m = np.minimum.reduce([x, 1 - x, y, 1 - y]) / margin
    return img * np.clip(m, 0, 1)[..., None] ** 1.6

def splat(acc, pts, val=1.0):
    n = acc.shape[0]
    p = np.round(pts).astype(int)
    ok = (p[:, 0] >= 0) & (p[:, 0] < n) & (p[:, 1] >= 0) & (p[:, 1] < n)
    np.add.at(acc, (p[ok, 1], p[ok, 0]), val if np.isscalar(val) else val[ok])

def polyline(pts, step=0.7):
    pts = np.asarray(pts, np.float32); out = []
    for a, b in zip(pts[:-1], pts[1:]):
        k = max(2, int(np.hypot(*(b - a)) / step))
        t = np.linspace(0, 1, k, endpoint=False)[:, None]
        out.append(a + (b - a) * t)
    return np.concatenate(out) if out else pts

def glow_lines(n, lines, widths=(1.0, 4.0, 14.0), weights=(1.0, 0.5, 0.25)):
    acc = np.zeros((n, n), np.float32)
    for l in lines:
        splat(acc, polyline(l))
    out = np.zeros_like(acc)
    for w, k in zip(widths, weights):
        out += k * ndimage.gaussian_filter(acc, w * n / 1280)
    return np.clip(out / (np.percentile(out[out > 0], 99.5) + 1e-9 if (out > 0).any() else 1), 0, 1.5)

def lightning(rng, a, b, depth=7, disp=0.25, branch=0.35, out=None):
    out = [] if out is None else out
    pts = [np.array(a, np.float32), np.array(b, np.float32)]
    d = disp * np.hypot(*(pts[1] - pts[0]))
    for _ in range(depth):
        new = [pts[0]]
        for p, q in zip(pts[:-1], pts[1:]):
            mid = (p + q) / 2; nrm = np.array([-(q - p)[1], (q - p)[0]]); nrm /= np.hypot(*nrm) + 1e-9
            mid = mid + nrm * rng.normal(0, d)
            new += [mid, q]
            if rng.random() < branch * 0.15 and depth > 2:
                dirv = (q - p) * rng.uniform(2, 5) + nrm * rng.normal(0, np.hypot(*(q - p)) * 3)
                lightning(rng, mid, mid + dirv, depth=3, disp=disp, branch=branch * 0.4, out=out)
        pts = new; d /= 2
    out.append(np.array(pts))
    return out

def shade_height(h, light=(-0.6, -0.7, 0.9), scale=8.0):
    gy, gx = np.gradient(h * scale)
    nrm = np.stack([-gx, -gy, np.ones_like(h)], -1); nrm /= np.linalg.norm(nrm, axis=-1, keepdims=True)
    L = np.array(light, np.float32); L /= np.linalg.norm(L)
    diff = np.clip((nrm * L).sum(-1), 0, 1)
    H = L + np.array([0, 0, 1.0]); H /= np.linalg.norm(H)
    spec = np.clip((nrm * H).sum(-1), 0, 1) ** 40
    return diff, spec, nrm

def frame(img):
    """Organic (non-rectangular) falloff into pure black: elliptical, noise-modulated."""
    n = img.shape[0]; x, y = grid(n)
    wob = noise(np.random.default_rng(n), n, 3, 2) - 0.5
    r = np.sqrt(((x - 0.5) / 0.52) ** 2 + ((y - 0.5) / 0.52) ** 2) + wob * 0.12
    m = np.clip((1.0 - r) / 0.42, 0, 1)
    return img * (m * m * (3 - 2 * m))[..., None]


def save(img, course, name, alpha=None):
    img = 1 - np.exp(-np.clip(img, 0, None) * 1.25)          # filmic tone map: keeps highlights from clipping
    img = np.clip(frame(img), 0, 1)
    arr = (img * 255 + 0.5).astype(np.uint8)
    d = OUT / course; d.mkdir(parents=True, exist_ok=True)
    if alpha is not None:
        a = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)
        Image.fromarray(np.dstack([arr, a]), 'RGBA').save(d / f'{name}.webp', 'WEBP', quality=84, method=4 if FAST_TEXTURE else 6)
    else:
        Image.fromarray(arr, 'RGB').save(d / f'{name}.webp', 'WEBP', quality=84, method=4 if FAST_TEXTURE else 6)
    print(course, name, (d / f'{name}.webp').stat().st_size // 1024, 'KB')

# ------------------------------------------------- gradient compositions
def gradient_set(course, c1, c2, geometry, count=6, seed=1):
    a = np.array([int(c1[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    b = np.array([int(c2[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    n = N if "--size" in sys.argv else 1024
    variants = range(count) if VARIANT is None else [VARIANT - 1]
    for k in variants:
        rng = np.random.default_rng(seed * 100 + k)
        x, y = grid(n); img = np.zeros((n, n, 3), np.float32)
        tex = noise(rng, n, 2.5, 4)
        if geometry == 'royal':          # layered elliptical silk veils, violet + plum
            for j in range(4):
                cx, cy = rng.uniform(0.25, 0.75), rng.uniform(0.25, 0.75); ang = rng.uniform(0, np.pi)
                ca, sa = np.cos(ang), np.sin(ang); u = (x - cx) * ca + (y - cy) * sa; v = -(x - cx) * sa + (y - cy) * ca
                rx, ry = rng.uniform(0.28, 0.5), rng.uniform(0.1, 0.22)
                d = np.sqrt((u / rx) ** 2 + (v / ry) ** 2)
                f = np.exp(-d ** 2 * 1.6) * (0.75 + 0.5 * tex)
                img += f[..., None] * (a if j % 2 == 0 else b) * rng.uniform(0.9, 1.2)
            silk = 0.5 + 0.5 * np.sin((x * np.cos(0.6) + y * np.sin(0.6)) * 18 + tex * 6)
            img *= (0.85 + 0.25 * silk)[..., None]
        elif geometry == 'crossflow':    # two broad intersecting diagonal sweeps
            for j, (col, ang) in enumerate([(a, rng.uniform(0.45, 0.8)), (b, -rng.uniform(0.45, 0.8))]):
                off = rng.uniform(-0.12, 0.12)
                dist = (x - 0.5) * np.sin(ang) - (y - 0.5) * np.cos(ang) + off
                along = (x - 0.5) * np.cos(ang) + (y - 0.5) * np.sin(ang)
                band = np.exp(-(dist / rng.uniform(0.16, 0.22)) ** 2) * np.exp(-(along / 0.55) ** 4)
                streak = 0.7 + 0.5 * noise(rng, n, 1.2, 3)
                img += (band * streak)[..., None] * col * 1.45
            img += 0.12 * (img.mean(-1, keepdims=True) ** 2) * np.array([0.8, 0.9, 1.0])   # metallic sheen at the crossing
        else:                            # liquid flow: sinuous organic ribbons
            t = np.linspace(0, 1, 9); px = rng.uniform(0.2, 0.8, 9); py = np.linspace(-0.05, 1.05, 9) + rng.normal(0, 0.05, 9)
            f = np.zeros((n, n), np.float32)
            for j in range(9):
                f += np.exp(-(((x - px[j]) / rng.uniform(0.18, 0.3)) ** 2 + ((y - py[j]) / rng.uniform(0.12, 0.2)) ** 2))
            f = warp(rng, f, n, 0.18, 2.2)
            ribbons = 0.82 + 0.18 * np.sin(f * 7 + tex * 3)
            mix = noise(rng, n, 1.5, 2)
            img = (np.clip(f, 0, 1.4) * ribbons)[..., None] * (a * mix[..., None] + b * (1 - mix[..., None])) * 1.5
        img = img * (0.85 + 0.3 * tex[..., None])
        img = edge_fade(vignette(img, 1.8, 0.35), 0.18)
        save(img, course, f'g{k + 1}')

# ------------------------------------------------- AML2080 · Solar AMOLED
SOLAR = [(0, (0, 0, 0)), (0.18, (60, 4, 2)), (0.38, (170, 22, 6)), (0.58, (240, 90, 12)), (0.78, (255, 180, 50)), (0.92, (255, 232, 150)), (1, (255, 255, 235))]

def granulation(rng, n, cells):
    f1, f2, idx = voronoi(rng, n, cells)
    lane = np.clip((f2 - f1) / (n / math.sqrt(cells) * 0.25), 0, 1)
    cellb = 1 - np.clip(f1 / (n / math.sqrt(cells) * 0.7), 0, 1)
    fine = noise(rng, n, 24, 3)
    return np.clip(0.55 * lane ** 0.6 + 0.35 * cellb + 0.25 * fine, 0, 1)

def solar_dominion(rng):
    n = N; x, y = grid(); cx, cy, R = 0.78, 0.62, 0.62
    r = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) / R
    disc = r < 1
    mu = np.sqrt(np.clip(1 - r ** 2, 0, 1))
    g = granulation(rng, n, 2600)
    big = noise(rng, n, 3, 4)
    spots = np.clip((noise(rng, n, 5, 3) - 0.78) * 6, 0, 1)
    lum = (0.35 + 0.65 * mu ** 0.6) * (0.55 + 0.45 * g) * (0.85 + 0.3 * big) * (1 - 0.8 * spots)
    v = np.where(disc, lum, 0)
    # limb prominences and flares
    ang = np.arctan2(y - cy, x - cx)
    flare = noise(rng, n, 7, 4)
    pr = np.clip(1 - (r - 1) / 0.25, 0, 1) * (r >= 1) * np.clip((flare - 0.45) * 2.5, 0, 1) * (0.6 + 0.4 * np.sin(ang * 23 + flare * 9))
    halo = np.exp(-np.clip(r - 1, 0, None) * 9) * (r >= 1) * 0.45
    img = ramp(np.clip(v * 0.82, 0, 1), SOLAR) + ramp(np.clip(pr * 0.85 + halo, 0, 1), SOLAR) * (r >= 1)[..., None]
    return edge_fade(bloom(img, amount=0.8), 0.1)

def black_sun(rng):
    n = N; x, y = grid(); cx, cy, R = 0.42, 0.5, 0.27
    r = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) / R; ang = np.arctan2(y - cy, x - cx)
    streak = np.zeros((n, n), np.float32)
    for f, w in [(14, 0.5), (37, 0.3), (91, 0.2)]:
        ph = rng.uniform(0, 6.28, 3)
        streak += w * (0.5 + 0.5 * np.sin(ang * f + ph[0] + 1.5 * np.sin(ang * 3 + ph[1])))
    turb = warp(rng, noise(rng, n, 6, 4), n, 0.05)
    corona = np.exp(-np.clip(r - 1, 0, None) * rng.uniform(1.6, 2.2)) * (0.45 + 0.55 * streak) * (0.6 + 0.6 * turb)
    ring = np.exp(-((r - 1) / 0.035) ** 2) * 1.2
    v = np.where(r < 0.985, 0, np.clip(corona + ring, 0, 1.2))
    img = ramp(np.clip(v, 0, 1), SOLAR)
    img = bloom(img, amount=1.0)
    img[r < 0.985] = 0
    return edge_fade(img, 0.12)

def plasma_arcs(rng):
    n = N; lines = []; base_y = 0.92 * n
    for k in range(70):
        x0 = rng.uniform(0.05, 0.6) * n; span = rng.uniform(0.15, 0.45) * n; h = span * rng.uniform(0.6, 1.4)
        t = np.linspace(0, np.pi, 120)
        xs = x0 + span * (1 - np.cos(t)) / 2 + rng.normal(0, 2, 120).cumsum() * 0.3
        ys = base_y - h * np.sin(t) ** rng.uniform(0.8, 1.4) + rng.normal(0, 2, 120).cumsum() * 0.3
        for s in range(4):
            lines.append(np.stack([xs + rng.normal(0, 4) + s * 2, ys + rng.normal(0, 4)], 1))
    v = glow_lines(n, lines, (0.8, 3, 12), (1, 0.6, 0.35))
    x, y = grid(); surf = np.clip((y - 0.9) / 0.1, 0, 1) * (0.6 + 0.4 * granulation(rng, n, 1500))
    turb = noise(rng, n, 5, 4)
    img = ramp(np.clip(v * 1.3 * (0.7 + 0.5 * turb) + surf * 0.85, 0, 1), SOLAR)
    return edge_fade(bloom(img, amount=0.9), 0.1)

def molten_obsidian(rng):
    n = N; f1, f2, idx = voronoi(rng, n, 140)
    crack = np.exp(-((f2 - f1) / (n * 0.006)) ** 2)
    crack = warp(rng, crack, n, 0.02, 6)
    rock = noise(rng, n, 10, 6, 0.6); h = rock + 0.3 * (f1 / f1.max())
    diff, spec, _ = shade_height(h, scale=30)
    base = np.stack([0.05 + 0.08 * diff, 0.045 + 0.06 * diff, 0.05 + 0.07 * diff], -1) + spec[..., None] * 0.25
    heat = np.clip(crack * 0.9 + ndimage.gaussian_filter(crack, n / 200) * 1.2, 0, 1)
    img = base * (1 - heat[..., None]) + ramp(heat * 0.82, SOLAR) * heat[..., None]
    return edge_fade(vignette(bloom(img, amount=0.7, threshold=0.4), 2, 0.45), 0.1)

def helios_field(rng):
    n = N; x, y = grid(); cx, cy = 0.5, 0.55
    lines = []
    for L in np.linspace(0.12, 0.9, 26):
        th = np.linspace(0.05, np.pi - 0.05, 300)
        r = L * np.sin(th) ** 2
        for side in (1, -1):
            xs = (cx + side * r * np.sin(th) * 0.9) * n; ys = (cy - r * np.cos(th) * 0.9) * n
            lines.append(np.stack([xs + rng.normal(0, 1.2, 300).cumsum() * 0.15, ys], 1))
    v = glow_lines(n, lines, (0.8, 3, 10), (0.9, 0.5, 0.3))
    r = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    core = np.exp(-(r / 0.07) ** 2) * 1.4 + np.exp(-(r / 0.2) ** 2) * 0.45
    g = granulation(rng, n, 900)
    img = ramp(np.clip(v * 0.9 + core * (0.8 + 0.2 * g), 0, 1), SOLAR)
    return edge_fade(bloom(img, amount=1.0), 0.1)

def stellar_inferno(rng):
    n = N; x, y = grid(); cx, cy = 0.35, 0.7
    r = np.sqrt((x - cx) ** 2 + (y - cy) ** 2); ang = np.arctan2(y - cy, x - cx)
    flame = warp(rng, noise(rng, n, 4, 6), n, 0.25, 2)
    burst = np.exp(-r * 3.2) * (0.5 + 0.5 * np.sin(ang * 19 + flame * 8)) * (0.4 + flame)
    acc = np.zeros((n, n), np.float32)
    k = 9000; th = rng.uniform(-np.pi, np.pi, k); rr = rng.exponential(0.18, k)
    splat(acc, np.stack([(cx + rr * np.cos(th)) * n, (cy + rr * np.sin(th)) * n], 1), rng.random(k) * 3)
    parts = ndimage.gaussian_filter(acc, 1.2) * 2 + ndimage.gaussian_filter(acc, 4) * 3
    img = ramp(np.clip(burst * 0.9 + parts * 0.6 + 0.8 * np.exp(-(r / 0.05) ** 2), 0, 1), SOLAR)
    return edge_fade(bloom(img, amount=0.9), 0.1)

def solar_granulation(rng):
    n = N; g = granulation(rng, n, 1100); g2 = granulation(rng, n, 5000)
    v = 0.25 + 0.75 * (0.65 * g + 0.35 * g2)
    v = v * (0.7 + 0.5 * noise(rng, n, 2, 3))
    x, y = grid(); fall = np.clip(1 - np.sqrt((x - 0.6) ** 2 + (y - 0.4) ** 2) / 0.75, 0, 1)
    img = ramp(np.clip(v * fall * 0.85, 0, 1), SOLAR)
    return edge_fade(bloom(img, amount=0.5), 0.14)

def thermal_cartography(rng):
    n = N; f = warp(rng, noise(rng, n, 2.5, 6), n, 0.12, 2)
    lev = f * 28; iso = np.exp(-((lev - np.round(lev)) / 0.06) ** 2)
    major = np.exp(-((lev / 4 - np.round(lev / 4)) / 0.03) ** 2)
    fill = ramp(f, SOLAR) * 0.28
    img = fill + ramp(np.clip(f + 0.15, 0, 1), SOLAR)[...] * (iso * 0.7 + major)[..., None]
    return edge_fade(vignette(bloom(img, amount=0.6), 2, 0.4), 0.1)

# ------------------------------------------------- AMP2090 · Mechanical Noir
def metal(v, tint=(0.78, 0.82, 0.88)):
    t = np.array(tint, np.float32)
    return np.clip(v[..., None] * t, 0, 1)

COPPER = (0.95, 0.58, 0.36); BRONZE = (0.8, 0.6, 0.35); STEEL = (0.78, 0.83, 0.9); TITAN = (0.68, 0.72, 0.78)

def turbine_core(rng):
    n = N; x, y = grid(); cx, cy = 0.62, 0.48
    dx, dy = x - cx, y - cy; r = np.sqrt(dx ** 2 + dy ** 2); a = np.arctan2(dy, dx)
    blades = 0.5 + 0.5 * np.sin((a + r * 4.5) * 31)
    bladeMask = (r > 0.12) & (r < 0.46) & (blades > 0.25)
    brushed = noise(rng, n, 60, 2)
    shade = 0.35 + 0.55 * np.cos(a * 31 + r * 140) ** 2 * (blades > 0.25) + 0.1 * brushed
    img = np.zeros((n, n, 3), np.float32)
    img += metal(shade * bladeMask, TITAN)
    for rr, w, tint in [(0.1, 0.03, COPPER), (0.48, 0.02, STEEL), (0.53, 0.012, BRONZE), (0.58, 0.006, STEEL), (0.06, 0.04, STEEL)]:
        ring = np.exp(-((r - rr) / w) ** 2)
        img += metal(ring * (0.5 + 0.5 * np.cos(a * 2 - 0.8)) * (0.8 + 0.2 * brushed), tint)
    bolts = (np.abs(r - 0.53) < 0.009) & (np.cos(a * 24) > 0.97)
    img[bolts] = [1.0, 0.85, 0.6]
    spec = np.exp(-((a + 2.2) % (2 * np.pi) / 0.25) ** 2) * (r < 0.6)
    img += spec[..., None] * 0.35
    img *= np.clip(1.25 - r * 1.6, 0, 1)[..., None]
    return edge_fade(bloom(img, amount=0.35, threshold=0.7), 0.1)

def vortex_dominion(rng):
    n = N; vort = [(rng.uniform(0.2, 0.8), rng.uniform(0.2, 0.8), rng.choice([-1, 1]) * rng.uniform(0.5, 1.5)) for _ in range(6)]
    def vel(px, py):
        u = np.full_like(px, 0.6); v = np.zeros_like(py)
        for cx, cy, g in vort:
            dx, dy = px - cx, py - cy; r2 = dx * dx + dy * dy + 0.002
            u += -g * dy / r2 * 0.02; v += g * dx / r2 * 0.02
        return u, v
    k = 5000; px = rng.random(k); py = rng.random(k)
    acc = np.zeros((n, n), np.float32); spd = np.zeros((n, n), np.float32)
    for s in range(180):
        u, v = vel(px, py); m = np.hypot(u, v) + 1e-6
        px += u / m * 0.0018; py += v / m * 0.0018
        splat(acc, np.stack([px * n, py * n], 1)); splat(spd, np.stack([px * n, py * n], 1), np.clip(m, 0, 4))
        out = (px < 0) | (px > 1) | (py < 0) | (py > 1); px[out] = rng.random(out.sum()) * 0.05; py[out] = rng.random(out.sum())
    line = ndimage.gaussian_filter(acc, 0.9); line /= np.percentile(line, 99.7) + 1e-9
    sp = ndimage.gaussian_filter(spd, 1.2) / (ndimage.gaussian_filter(acc, 1.2) + 1e-6); sp /= np.percentile(sp, 99) + 1e-9
    col = ramp(np.clip(sp, 0, 1), [(0, (20, 60, 140)), (0.4, (40, 170, 230)), (0.7, (180, 240, 255)), (1, (240, 160, 90))])
    img = col * np.clip(line, 0, 1.3)[..., None]
    return edge_fade(bloom(img, amount=0.6, threshold=0.5), 0.1)

def stress_matrix(rng):
    n = N; pts = rng.random((900, 2)); pts = np.vstack([pts, [[0, 0], [1, 0], [0, 1], [1, 1]]])
    tri = Delaunay(pts); x, y = grid()
    hole = np.sqrt((x - 0.55) ** 2 + (y - 0.5) ** 2)
    stress = np.clip(1.0 / (1 + (hole / 0.12) ** 2) + 0.25 * noise(rng, n, 2, 3) + 0.4 * (1 - hole), 0, 1.2) / 1.2
    stress = np.where(hole < 0.1, 0, stress)
    col = ramp(stress, [(0, (18, 40, 170)), (0.25, (20, 140, 230)), (0.45, (40, 220, 140)), (0.65, (240, 230, 40)), (0.85, (255, 120, 20)), (1, (230, 20, 30))])
    lines = [pts[s][[0, 1, 2, 0]] * n for s in tri.simplices]
    mesh = glow_lines(n, lines, (0.5, 1.5), (1, 0.3))
    img = col * 0.75 * (hole >= 0.1)[..., None] + mesh[..., None] * np.array([0.9, 0.95, 1.0]) * 0.55
    img *= np.clip(1.3 - np.abs(x - 0.55) * 1.6, 0, 1)[..., None]
    return edge_fade(img, 0.14)

def gear_mask(x, y, cx, cy, R, teeth, rot):
    dx, dy = x - cx, y - cy; r = np.sqrt(dx ** 2 + dy ** 2); a = np.arctan2(dy, dx) + rot
    tooth = np.clip(np.cos(a * teeth) * 3, -1, 1) * 0.5 + 0.5
    outer = R * (0.92 + 0.08 * tooth)
    return (r < outer) & (r > R * 0.25), r, a

def mechanical_anatomy(rng):
    n = N; x, y = grid(); img = np.zeros((n, n, 3), np.float32); brushed = noise(rng, n, 80, 2)
    specs = [(0.35, 0.4, 0.3, 28, STEEL), (0.72, 0.62, 0.2, 18, BRONZE), (0.62, 0.18, 0.13, 12, COPPER), (0.18, 0.82, 0.16, 14, TITAN), (0.88, 0.25, 0.1, 10, STEEL)]
    for cx, cy, R, t, tint in specs:
        m, r, a = gear_mask(x, y, cx, cy, R, t, rng.uniform(0, 1))
        ring = (0.45 + 0.55 * np.cos(a - 2.4) ** 2) * (0.85 + 0.15 * brushed) * (0.75 + 0.25 * np.cos(r / R * 18) ** 2)
        holes = np.zeros_like(m)
        for k in range(6):
            hx, hy = cx + 0.58 * R * np.cos(k * np.pi / 3), cy + 0.58 * R * np.sin(k * np.pi / 3)
            holes |= np.sqrt((x - hx) ** 2 + (y - hy) ** 2) < R * 0.13
        m = m & ~holes
        layer = metal(ring, tint) * m[..., None]
        img = np.where(m[..., None], layer, img * 0.85)
        hub = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) < R * 0.2
        img[hub] = metal(0.5 + 0.4 * np.cos(a[hub] - 2.4), STEEL)
    return edge_fade(vignette(bloom(img, amount=0.3, threshold=0.75), 2, 0.45), 0.1)

def liquid_sculpture(rng):
    n = N; x, y = grid(); h = np.zeros((n, n), np.float32)
    for k in range(60):
        cx, cy = rng.normal(0.5, 0.18), rng.normal(0.5, 0.16); s = rng.uniform(0.01, 0.07)
        h += np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s)) * rng.uniform(0.4, 1)
    crown = np.exp(-((np.sqrt((x - 0.5) ** 2 + ((y - 0.62) * 2.2) ** 2) - 0.28) / 0.03) ** 2)
    h += crown * 0.8
    m = h > 0.45; hh = ndimage.gaussian_filter(np.where(m, h, 0), 3)
    diff, spec, nrm = shade_height(hh, light=(-0.5, -0.8, 0.6), scale=60)
    fres = (1 - nrm[..., 2]) ** 2
    env = ramp(np.clip(0.5 + nrm[..., 0] * 0.5, 0, 1), [(0, (10, 30, 80)), (0.5, (40, 140, 220)), (1, (200, 240, 255))])
    img = (env * (0.35 + 0.5 * diff[..., None]) + spec[..., None] * 1.4 + fres[..., None] * np.array([0.5, 0.8, 1.0])) * m[..., None]
    drops = np.zeros((n, n), np.float32)
    for k in range(120):
        cx, cy, s = rng.uniform(0.1, 0.9), rng.uniform(0.05, 0.6), rng.uniform(0.002, 0.008)
        drops += np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s))
    img += np.clip(drops, 0, 1)[..., None] * np.array([0.6, 0.85, 1.0])
    return edge_fade(bloom(img, amount=0.5, threshold=0.7), 0.1)

def engineering_archives(rng):
    n = N; lines = []; t = np.linspace(0, 2 * np.pi, 240)
    for k in range(14):
        cx, cy, r = rng.uniform(0.15, 0.85) * n, rng.uniform(0.15, 0.85) * n, rng.uniform(0.03, 0.2) * n
        lines.append(np.stack([cx + r * np.cos(t), cy + r * np.sin(t)], 1))
        lines.append(np.array([[cx - r * 1.3, cy], [cx + r * 1.3, cy]])); lines.append(np.array([[cx, cy - r * 1.3], [cx, cy + r * 1.3]]))
    for k in range(18):
        x0, y0 = rng.uniform(0.05, 0.8) * n, rng.uniform(0.05, 0.9) * n; w, h = rng.uniform(0.05, 0.3) * n, rng.uniform(0.03, 0.15) * n
        lines.append(np.array([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0]]))
        for j in range(int(w / 9)):
            lines.append(np.array([[x0 + j * 9, y0 + h], [x0 + j * 9 + 7, y0 + h - 7]]))  # hatching
        lines.append(np.array([[x0, y0 - 14], [x0 + w, y0 - 14]]))                      # dimension line
    copper = glow_lines(n, lines[::2], (0.6, 2.5, 9), (1, 0.4, 0.2)); steel = glow_lines(n, lines[1::2], (0.6, 2.5, 9), (1, 0.4, 0.2))
    gridl = np.zeros((n, n), np.float32); gridl[::32, :] = 0.12; gridl[:, ::32] = 0.12
    img = copper[..., None] * np.array([0.95, 0.6, 0.38]) + steel[..., None] * np.array([0.7, 0.82, 0.95]) + gridl[..., None] * np.array([0.3, 0.45, 0.6])
    return edge_fade(vignette(img * 1.2, 2, 0.4), 0.1)

def material_genesis(rng):
    n = N; f1, f2, idx = voronoi(rng, n, 90)
    ang = rng.uniform(0, np.pi, 90)[idx]; tint = rng.integers(0, 3, 90)[idx]
    x, y = grid(); stri = 0.5 + 0.5 * np.sin((x * np.cos(ang) + y * np.sin(ang)) * 420 + noise(rng, n, 30, 2) * 5)
    gb = np.exp(-((f2 - f1) / 2.0) ** 2)
    base = 0.35 + 0.35 * stri + 0.3 * rng.random(90)[idx]
    cols = np.array([STEEL, COPPER, BRONZE], np.float32)[tint]
    img = base[..., None] * cols * (1 - gb[..., None]) + gb[..., None] * np.array([0.05, 0.05, 0.06])
    lat = np.zeros((n, n), np.float32)
    for k in range(400):
        cx, cy = rng.uniform(0, 1), rng.uniform(0, 1)
        lat += np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * 0.0025 ** 2)) * 0.0
    img *= np.clip(1.35 - np.sqrt((x - 0.45) ** 2 + (y - 0.5) ** 2) * 2, 0, 1)[..., None]
    return edge_fade(bloom(img, amount=0.25, threshold=0.75), 0.12)

def hydraulic_titan(rng):
    n = N; x, y = grid(); img = np.zeros((n, n, 3), np.float32); ang = -0.5
    u = (x - 0.5) * np.cos(ang) + (y - 0.5) * np.sin(ang); v = -(x - 0.5) * np.sin(ang) + (y - 0.5) * np.cos(ang)
    for k, (off, rad, tint, length) in enumerate([(-0.22, 0.09, STEEL, 0.9), (0.0, 0.13, TITAN, 1.0), (0.2, 0.06, COPPER, 0.8), (0.32, 0.035, STEEL, 0.9)]):
        d = (v - off) / rad; m = (np.abs(d) < 1) & (np.abs(u) < length / 2)
        sh = np.sqrt(np.clip(1 - d ** 2, 0, 1)); spec = np.exp(-((d + 0.45) / 0.12) ** 2)
        layer = metal(0.25 + 0.6 * sh + 0.25 * noise(rng, n, 50, 2) * sh, tint) + spec[..., None] * 0.6
        rings = (np.abs(((u + 0.5) * 9) % 1 - 0.5) < 0.03) & m
        layer[rings] *= 0.4
        img = np.where(m[..., None], layer, img)
    bolts = np.zeros((n, n), bool)
    for k in range(10):
        bx, by = 0.15 + k * 0.08, 0.86 - k * 0.04
        bolts |= np.sqrt((x - bx) ** 2 + (y - by) ** 2) < 0.012
    img[bolts] = [0.95, 0.8, 0.55]
    return edge_fade(vignette(bloom(img, amount=0.35, threshold=0.75), 2, 0.4), 0.1)

# ------------------------------------------------- ELL1000 · Electric Universe
CYAN = np.array([0.0, 0.85, 1.0]); BLUE = np.array([0.15, 0.35, 1.0]); VIOLET = np.array([0.6, 0.3, 1.0]); GOLD = np.array([1.0, 0.82, 0.4]); COP = np.array([0.95, 0.55, 0.3])

def tesla_dominion(rng):
    n = N; x, y = grid(); img = np.zeros((n, n, 3), np.float32)
    for k in range(26):  # copper coil windings (stacked ellipses)
        cy = 0.95 - k * 0.022; r = np.sqrt(((x - 0.3) / 0.13) ** 2 + ((y - cy) / 0.018) ** 2)
        ring = np.exp(-((r - 1) / 0.12) ** 2) * (y > cy)
        img += (ring * (0.6 + 0.4 * np.cos((x - 0.3) * 20)))[..., None] * COP
    top = np.sqrt(((x - 0.3) / 0.16) ** 2 + ((y - 0.36) / 0.08) ** 2) < 1
    img[top] = metal(0.5 + 0.4 * (1 - y[top] * 2), STEEL)
    lines = []
    for k in range(9):
        lines += lightning(rng, (0.3 * n, 0.34 * n), (rng.uniform(0.45, 1.0) * n, rng.uniform(0.0, 0.7) * n), depth=8, disp=0.18, branch=0.9)
    v = glow_lines(n, lines, (0.7, 3, 14), (1.2, 0.6, 0.35))
    img += v[..., None] * (0.7 * CYAN + 0.3 * VIOLET) * 1.4 + (v ** 3)[..., None]
    return edge_fade(bloom(img, amount=0.6), 0.1)

def circuit_metropolis(rng):
    n = N; acc = np.zeros((n, n), np.float32); gold = np.zeros((n, n), np.float32); g = 16
    for k in range(700):
        px, py = rng.integers(0, n // g) * g, rng.integers(0, n // g) * g; pts = [(px, py)]
        for s in range(rng.integers(3, 12)):
            if rng.random() < 0.5: px += rng.choice([-1, 1]) * g * rng.integers(1, 6)
            else: py += rng.choice([-1, 1]) * g * rng.integers(1, 6)
            pts.append((px, py))
        splat(acc if rng.random() < 0.75 else gold, polyline(pts, 0.8))
    x, y = grid(); die = (np.abs(x - 0.55) < 0.17) & (np.abs(y - 0.5) < 0.17)
    tr = ndimage.gaussian_filter(acc, 0.7); trg = ndimage.gaussian_filter(gold, 0.8)
    img = tr[..., None] * CYAN * 1.4 + trg[..., None] * GOLD * 1.4
    img += ndimage.gaussian_filter(acc, 6 * n / 1280)[..., None] * BLUE * 1.2
    pads = (np.abs(((x * n) % g) - g / 2) < 3) & (np.abs(((y * n) % g) - g / 2) < 3) & (rng.random((n, n)) < 0.02)
    img[pads] = GOLD
    dieTex = 0.15 + 0.1 * noise(rng, n, 40, 2)
    img[die] = (dieTex[die][:, None] * np.array([0.5, 0.6, 0.8])) + img[die] * 0.3
    edge = die ^ ndimage.binary_erosion(die, iterations=3); img[edge] = GOLD
    return edge_fade(vignette(bloom(img, amount=0.7), 2, 0.45), 0.1)

def em_nexus(rng):
    n = N; charges = [(rng.uniform(0.25, 0.75), rng.uniform(0.25, 0.75), q) for q in (1, -1, 1, -1)]
    lines = []
    for cx, cy, q in charges:
        if q < 0: continue
        for a in np.linspace(0, 2 * np.pi, 28, endpoint=False):
            px, py = cx + 0.01 * np.cos(a), cy + 0.01 * np.sin(a); pts = []
            for s in range(700):
                ex = ey = 0
                for qx, qy, qq in charges:
                    dx, dy = px - qx, py - qy; r3 = (dx * dx + dy * dy) ** 1.5 + 1e-6; ex += qq * dx / r3; ey += qq * dy / r3
                m = math.hypot(ex, ey) + 1e-9; px += ex / m * 0.003; py += ey / m * 0.003; pts.append((px * n, py * n))
                if not (-0.1 < px < 1.1 and -0.1 < py < 1.1) or min((px - qx) ** 2 + (py - qy) ** 2 for qx, qy, qq in charges if qq < 0) < 1e-4: break
            lines.append(np.array(pts))
    v = glow_lines(n, lines, (0.7, 2.5, 10), (1, 0.5, 0.3))
    x, y = grid(); circ = np.zeros((n, n), np.float32)
    for cx, cy, q in charges:
        r = np.sqrt((x - cx) ** 2 + (y - cy) ** 2); circ += np.exp(-(r / 0.02) ** 2) * 1.5 + 0.25 * np.exp(-((np.sin(r * 90)) ** 2) / 0.01) * np.exp(-r * 6)
    img = v[..., None] * (0.6 * CYAN + 0.4 * VIOLET) * 1.3 + circ[..., None] * (0.5 * VIOLET + 0.5 * GOLD)
    return edge_fade(bloom(img, amount=0.7), 0.1)

def thunder_veins(rng):
    n = N; lines = []
    for k in range(4):
        lines += lightning(rng, (rng.uniform(0.2, 0.8) * n, -0.05 * n), (rng.uniform(0.1, 0.9) * n, 1.05 * n), depth=9, disp=0.12, branch=1.3)
    v = glow_lines(n, lines, (0.6, 3, 18), (1.4, 0.7, 0.4))
    x, y = grid(); cloud = noise(rng, n, 4, 5) * np.clip(1 - y * 2.2, 0, 1) * 0.35
    img = v[..., None] * (0.55 * CYAN + 0.45 * VIOLET) * 1.5 + (v ** 4)[..., None] + cloud[..., None] * np.array([0.25, 0.2, 0.5])
    return edge_fade(bloom(img, amount=0.8), 0.1)

def induction_core(rng):
    n = N; x, y = grid(); cx, cy = 0.58, 0.52
    dx, dy = x - cx, y - cy; r = np.sqrt(dx ** 2 + dy ** 2); a = np.arctan2(dy, dx)
    stator = (r > 0.3) & (r < 0.5); slots = (r > 0.3) & (r < 0.39) & (np.cos(a * 36) > 0.35)
    lam = 0.45 + 0.25 * (np.sin(r * 900) > 0) + 0.15 * noise(rng, n, 60, 2)
    img = metal(lam * stator * ~slots, STEEL)
    wind = slots & (np.cos(a * 36) > 0.5)
    img[wind] = (COP * (0.6 + 0.4 * np.cos(a[wind] * 36 * 3)[:, None]))
    rotor = r < 0.27; bars = rotor & (r > 0.2) & (np.cos(a * 28) > 0.6)
    img[rotor] = metal(0.35 + 0.3 * np.cos(a[rotor] - 2) ** 2, TITAN)
    img[bars] = COP * 0.9
    shaft = r < 0.06; img[shaft] = metal(0.6 + 0.3 * np.cos(a[shaft] - 2.2), STEEL)
    field = np.exp(-((r - 0.285) / 0.008) ** 2) * (0.5 + 0.5 * np.cos(a * 2))
    img += field[..., None] * CYAN * 1.5
    return edge_fade(vignette(bloom(img, amount=0.4, threshold=0.7), 2, 0.5), 0.1)

def signal_universe(rng):
    n = N; lines = []; cols = []
    xs = np.linspace(-0.05, 1.05, 900)
    for k in range(40):
        f = rng.uniform(2, 30); am = rng.uniform(0.01, 0.12); y0 = rng.uniform(0.15, 0.85); mod = rng.uniform(0.5, 4)
        ys = y0 + am * np.sin(2 * np.pi * f * xs + rng.uniform(0, 6)) * (0.6 + 0.4 * np.sin(2 * np.pi * mod * xs))
        lines.append(np.stack([xs * n, ys * n], 1))
    layers = [glow_lines(n, lines[i::4], (0.7, 2.5, 10), (1, 0.5, 0.3)) for i in range(4)]
    img = layers[0][..., None] * CYAN + layers[1][..., None] * BLUE * 1.3 + layers[2][..., None] * VIOLET + layers[3][..., None] * GOLD
    return edge_fade(bloom(img * 1.3, amount=0.6), 0.12)

def plasma_nexus(rng):
    n = N; cx, cy = 0.45 * n, 0.55 * n; lines = []
    for k in range(34):
        a = rng.uniform(0, 2 * np.pi); L = rng.uniform(0.3, 0.55) * n
        lines += lightning(rng, (cx, cy), (cx + L * np.cos(a), cy + L * np.sin(a)), depth=7, disp=0.16, branch=0.5)
    v = glow_lines(n, lines, (0.7, 3, 12), (1, 0.55, 0.35))
    x, y = grid(); r = np.sqrt((x - 0.45) ** 2 + (y - 0.55) ** 2)
    core = np.exp(-(r / 0.04) ** 2) * 1.5 + np.exp(-(r / 0.12) ** 2) * 0.5
    globe = np.exp(-((r - 0.56) / 0.006) ** 2) * 0.5
    img = v[..., None] * (0.5 * VIOLET + 0.5 * CYAN) * 1.4 + core[..., None] * np.array([0.9, 0.8, 1.0]) + globe[..., None] * np.array([0.5, 0.6, 1.0])
    return edge_fade(bloom(img, amount=0.8), 0.1)

def circuit_archives(rng):
    n = N; lines = []; g = n / 24
    def resistor(x0, y0, L, vert=False):
        pts = [(0, 0), (L * 0.25, 0)] + [(L * 0.25 + L * 0.5 * (i + 0.5) / 6, (-1) ** i * g * 0.25) for i in range(6)] + [(L * 0.75, 0), (L, 0)]
        return np.array([(x0 + (q if not vert else p), y0 + (p if not vert else q)) for p, q in pts]) if False else np.array([(x0 + (p if not vert else q), y0 + (q if not vert else p)) for p, q in pts])
    for k in range(40):
        x0, y0 = rng.integers(1, 20) * g, rng.integers(1, 22) * g; kind = rng.integers(0, 4)
        if kind == 0: lines.append(resistor(x0, y0, 3 * g, rng.random() < 0.5))
        elif kind == 1: lines += [np.array([[x0, y0], [x0 + g, y0]]), np.array([[x0 + g, y0 - g * 0.4], [x0 + g, y0 + g * 0.4]]), np.array([[x0 + g * 1.3, y0 - g * 0.4], [x0 + g * 1.3, y0 + g * 0.4]]), np.array([[x0 + g * 1.3, y0], [x0 + g * 2.3, y0]])]
        elif kind == 2: lines.append(np.array([[x0, y0 - g], [x0 + 1.6 * g, y0], [x0, y0 + g], [x0, y0 - g]]))
        else:
            t = np.linspace(0, 2 * np.pi, 60); lines.append(np.stack([x0 + g * 0.5 * np.cos(t), y0 + g * 0.5 * np.sin(t)], 1))
        lines.append(np.array([[x0, y0], [x0, y0 + rng.integers(-4, 5) * g], [x0 + rng.integers(-4, 5) * g, y0 + rng.integers(-4, 5) * g]]))
    v1 = glow_lines(n, lines[::2], (0.6, 2.2, 9), (1, 0.45, 0.2)); v2 = glow_lines(n, lines[1::2], (0.6, 2.2, 9), (1, 0.45, 0.2))
    gr = np.zeros((n, n), np.float32); step = int(g / 2); gr[::step, :] = 0.08; gr[:, ::step] = 0.08
    img = v1[..., None] * CYAN + v2[..., None] * GOLD * 0.9 + gr[..., None] * BLUE
    return edge_fade(vignette(bloom(img * 1.3, amount=0.5), 2, 0.4), 0.1)

# ------------------------------------------------- PYL1002 · Reality Shattered
def world_cosmic(rng, n):
    neb = warp(rng, noise(rng, n, 3, 7), n, 0.2, 2); neb2 = warp(rng, noise(rng, n, 5, 6), n, 0.15, 3)
    img = ramp(neb, [(0, (0, 0, 0)), (0.4, (20, 8, 60)), (0.6, (120, 30, 140)), (0.75, (230, 90, 120)), (0.9, (255, 200, 150)), (1, (255, 255, 255))]) * 0.9
    img += ramp(neb2, [(0, (0, 0, 0)), (0.6, (0, 30, 70)), (0.85, (40, 160, 220)), (1, (200, 250, 255))]) * 0.6
    stars = (rng.random((n, n)) > 0.9985).astype(np.float32) * rng.random((n, n))
    img += ndimage.gaussian_filter(stars, 0.8)[..., None] * 6 + ndimage.gaussian_filter(stars, 3)[..., None] * 8 * np.array([0.6, 0.7, 1.0])
    x, y = grid(n); r = np.sqrt((x - 0.62) ** 2 + ((y - 0.4) * 1.8) ** 2); a = np.arctan2(y - 0.4, x - 0.62)
    gal = np.exp(-r * 9) * (0.5 + 0.5 * np.cos(2 * a - np.log(r + 1e-3) * 6)) * 1.6
    img += gal[..., None] * np.array([1.0, 0.85, 0.7])
    return img

def world_prismatic(rng, n):
    f1, f2, idx = voronoi(rng, n, 160); x, y = grid(n)
    hue = (rng.random(160)[idx] + (x + y) * 0.6 + f1 / n * 3) % 1
    facet = 0.4 + 0.6 * (1 - f1 / (f1.max() + 1e-9)) ** 0.5
    edge = np.exp(-((f2 - f1) / 2.5) ** 2)
    rgb = np.stack([0.5 + 0.5 * np.cos(2 * np.pi * (hue + k / 3)) for k in range(3)], -1)
    img = rgb * facet[..., None] * 0.9 + edge[..., None] * 1.2
    spec = np.clip(noise(rng, n, 8, 2) - 0.7, 0, 1) * 4
    return img + spec[..., None]

def world_ocean(rng, n):
    x, y = grid(n); h = np.zeros((n, n), np.float32)
    for k in range(40):
        ang = rng.normal(0.2, 0.4); f = rng.uniform(6, 60); h += np.sin((x * np.cos(ang) + y * np.sin(ang)) * f + rng.uniform(0, 6)) / f ** 0.9
    h += noise(rng, n, 12, 4) * 0.3
    diff, spec, nrm = shade_height(h, light=(0.3, -0.9, 0.5), scale=25)
    deep = ramp(np.clip(y * 0.8 + 0.2 * diff, 0, 1), [(0, (2, 20, 40)), (0.5, (8, 70, 120)), (1, (40, 170, 200))])
    foam = np.clip((h - np.percentile(h, 93)) * 6, 0, 1)
    return deep * (0.4 + 0.8 * diff[..., None]) + spec[..., None] * 1.3 + foam[..., None] * 0.9

def world_blackhole(rng, n):
    x, y = grid(n); cx, cy = 0.5, 0.5; dx, dy = x - cx, (y - cy); r = np.sqrt(dx ** 2 + dy ** 2); a = np.arctan2(dy, dx)
    disk_r = np.sqrt(dx ** 2 + (dy / 0.22) ** 2)
    turb = noise(rng, n, 10, 4)
    disk = np.exp(-((disk_r - 0.3) / 0.12) ** 2) * (0.6 + 0.6 * np.sin(np.arctan2(dy / 0.22, dx) * 8 + disk_r * 40 + turb * 6) * 0.5 + 0.4 * turb)
    disk *= (1.0 + 0.8 * np.cos(a))  # doppler beaming
    lens = np.exp(-((r - 0.16) / 0.03) ** 2) * (0.8 + 0.4 * turb)
    ring = np.exp(-((r - 0.115) / 0.006) ** 2) * 2
    v = disk + lens + ring
    img = ramp(np.clip(v * 0.8, 0, 1), [(0, (0, 0, 0)), (0.3, (120, 40, 10)), (0.6, (255, 140, 40)), (0.85, (255, 225, 170)), (1, (255, 255, 255))])
    img += world_cosmic(rng, n) * 0.25
    img[r < 0.105] = 0
    return img

def world_fractal(rng, n):
    x, y = grid(n); c = complex(rng.uniform(-0.8, -0.7), rng.uniform(0.1, 0.2))
    zr = (x - 0.5) * 2.6; zi = (y - 0.5) * 2.6; z = zr + 1j * zi; it = np.zeros((n, n), np.float32); alive = np.ones((n, n), bool)
    for k in range(120):
        z[alive] = z[alive] ** 2 + c; esc = alive & (np.abs(z) > 4); it[esc] = k + 1 - np.log2(np.log2(np.abs(z[esc]) + 1e-9) + 1e-9); alive &= ~esc
    v = (it / 40) % 1
    img = ramp(v, [(0, (10, 5, 0)), (0.3, (120, 70, 10)), (0.6, (255, 200, 80)), (0.8, (255, 245, 200)), (1, (40, 20, 0))]) * (it > 0)[..., None]
    return img * 1.05

def world_aurora(rng, n):
    x, y = grid(n); img = np.zeros((n, n, 3), np.float32)
    for k, col in enumerate([(0.2, 1.0, 0.5), (0.1, 0.9, 1.0), (0.6, 0.3, 1.0)]):
        base = 0.35 + 0.12 * k + 0.08 * np.sin(x * rng.uniform(4, 9) + rng.uniform(0, 6)) + 0.05 * (noise(rng, n, 2, 3) - 0.5)
        curtain = np.exp(-np.clip(y - base, 0, None) * 6) * np.exp(-np.clip(base - y, 0, None) * 60)
        rays = 0.5 + 0.5 * np.sin(x * 220 + noise(rng, n, 6, 2) * 20) ** 2
        img += (curtain * rays)[..., None] * np.array(col) * 1.2
    stars = (rng.random((n, n)) > 0.999).astype(np.float32)
    return img + ndimage.gaussian_filter(stars, 0.8)[..., None] * 3

def world_quantum(rng, n):
    lines = []
    for k in range(60):
        t = np.linspace(0, 1, 300); a = rng.uniform(0, 2 * np.pi); w = rng.uniform(2, 9)
        xs = 0.5 + (t - 0.5) * np.cos(a) * 1.4 + 0.05 * np.sin(t * w * 6 + k); ys = 0.5 + (t - 0.5) * np.sin(a) * 1.4 + 0.05 * np.cos(t * w * 5)
        lines.append(np.stack([xs * n, ys * n], 1))
    layers = [glow_lines(n, lines[i::3], (0.7, 3, 12), (1, 0.5, 0.3)) for i in range(3)]
    img = layers[0][..., None] * np.array([1.0, 0.3, 0.8]) + layers[1][..., None] * np.array([0.2, 0.9, 1.0]) + layers[2][..., None] * np.array([1.0, 0.85, 0.3])
    acc = np.zeros((n, n), np.float32); splat(acc, rng.random((6000, 2)) * n, rng.random(6000))
    return img * 1.2 + ndimage.gaussian_filter(acc, 1.2)[..., None] * 3

def world_mirror(rng, n):
    x, y = grid(n); img = np.zeros((n, n, 3), np.float32); cx, cy = 0.55, 0.45
    for k in range(26):
        s = 0.95 * 0.86 ** k
        d = np.maximum(np.abs(x - cx) / s, np.abs(y - cy) / (s * 0.75))
        frame = np.exp(-((d - 1) / (0.012 / s ** 0.2)) ** 2)
        col = np.array([0.55 + 0.45 * np.cos(k * 0.5), 0.6 + 0.3 * np.cos(k * 0.5 + 2), 0.9])
        img += frame[..., None] * col * (0.9 ** k) * 1.4
    ax = np.abs(np.abs(x - cx) - np.abs(y - cy) / 0.75) < 0.004
    img[ax] += 0.4
    glass = noise(rng, n, 6, 2)
    return img * (0.8 + 0.4 * glass[..., None])

WORLDS = [('cosmic-rupture', world_cosmic), ('prismatic-shatter', world_prismatic), ('oceanic-rift', world_ocean), ('gravity-breach', world_blackhole),
          ('fractal-abyss', world_fractal), ('aurora-tear', world_aurora), ('quantum-fracture', world_quantum), ('infinite-mirror', world_mirror)]

def poly_mask(n, polys):
    from PIL import ImageDraw
    im = Image.new('L', (n, n), 0); d = ImageDraw.Draw(im)
    for p in polys:
        d.polygon([tuple(q) for q in p], fill=255)
    return np.asarray(im, np.float32) / 255

def jag(rng, pts, amp, k=6):
    out = []
    for a, b in zip(pts, pts[1:] + pts[:1]):
        a = np.array(a, np.float32); b = np.array(b, np.float32)
        for t in np.linspace(0, 1, k, endpoint=False):
            p = a + (b - a) * t; nrm = np.array([-(b - a)[1], (b - a)[0]]); nrm /= np.hypot(*nrm) + 1e-9
            out.append(p + nrm * rng.normal(0, amp))
    return out

def fracture_mask(rng, n, kind):
    x, y = grid(n); cracks = []
    if kind == 'jagged-diagonal':
        top = [(rng.uniform(0.1, 0.4) * n, 0), (n, rng.uniform(0.5, 0.9) * n)]; w = n * 0.16
        pts = [(top[0][0] - w * 0.2, -10), (n + 10, top[1][1] - w), (n + 10, top[1][1] + w * 0.6), (top[0][0] - w * 1.4, -10)]
        m = poly_mask(n, [jag(rng, pts, n * 0.02, 14)])
    elif kind == 'impact':
        c = np.array([0.5, 0.5]) * n; pts = []
        for a in np.linspace(0, 2 * np.pi, 16, endpoint=False):
            r = n * rng.uniform(0.18, 0.34); pts.append(c + r * np.array([np.cos(a), np.sin(a)]))
        m = poly_mask(n, [jag(rng, [tuple(p) for p in pts], n * 0.012, 3)])
        for a in np.linspace(0, 2 * np.pi, 14, endpoint=False):
            cracks += lightning(rng, c + n * 0.3 * np.array([np.cos(a), np.sin(a)]), c + n * 0.62 * np.array([np.cos(a), np.sin(a)]), depth=5, disp=0.08, branch=0.6)
        for rr in (0.4, 0.5):
            t = np.linspace(0, 2 * np.pi, 80); cracks.append(np.stack([c[0] + rr * n * np.cos(t) + rng.normal(0, 3, 80), c[1] + rr * n * np.sin(t) + rng.normal(0, 3, 80)], 1))
    elif kind == 'organic':
        f = warp(rng, np.exp(-(((x - 0.5) / 0.32) ** 2 + ((y - 0.5) / 0.22) ** 2)), n, 0.25, 2.5)
        m = (f > 0.42).astype(np.float32)
    elif kind == 'branching':
        acc = []
        for k in range(3):
            acc += lightning(rng, (rng.uniform(0, 0.3) * n, rng.uniform(0.2, 0.8) * n), (rng.uniform(0.7, 1) * n, rng.uniform(0.2, 0.8) * n), depth=7, disp=0.12, branch=1.2)
        line = np.zeros((n, n), np.float32)
        for l in acc: splat(line, polyline(l))
        m = (ndimage.gaussian_filter(line, n * 0.012) > 0.004).astype(np.float32)
        m = np.maximum(m, (ndimage.gaussian_filter(line, n * 0.03) > 0.0035).astype(np.float32) * (noise(rng, n, 6, 2) > 0.5))
    elif kind == 'edge-collapse':
        pts = [(-10, rng.uniform(0.05, 0.25) * n)]
        for t in np.linspace(0.1, 0.9, 9): pts.append((rng.uniform(0.25, 0.6) * n, t * n))
        pts += [(-10, rng.uniform(0.8, 0.95) * n)]
        m = poly_mask(n, [jag(rng, pts, n * 0.015, 5)])
    else:  # floating fragments: shattered surface with gaps
        m = np.ones((n, n), np.float32); f1, f2, idx = voronoi(rng, n, 22)
        gap = (f2 - f1) < n * 0.018
        keep = rng.random(22)[idx] < 0.45
        m = np.where(gap | ~keep, 1.0, 0.0).astype(np.float32)
        c = np.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2); m *= (c < 0.42 + 0.06 * noise(rng, n, 3, 2))
    return np.clip(m, 0, 1), cracks

def fracture(rng, world_fn, kind):
    n = N; w = world_fn(rng, n); m, cracks = fracture_mask(rng, n, kind)
    m = ndimage.gaussian_filter(m, 0.8)
    # physical thickness: an obsidian rim band just outside the opening
    dist_out = ndimage.distance_transform_edt(m < 0.5); dist_in = ndimage.distance_transform_edt(m >= 0.5)
    thick = n * 0.012
    rim = np.exp(-(dist_out / thick) ** 2) * (m < 0.5)
    gy, gx = np.gradient(ndimage.gaussian_filter(m, 3))
    facing = np.clip((-gx * 0.6 - gy * 0.8) * 60, -1, 1)                # rim lit from the opening
    chips = noise(rng, n, 40, 2)
    world_glow = np.stack([ndimage.gaussian_filter(w[..., c] * m, n * 0.03) for c in range(3)], -1)
    obs = 0.05 + 0.12 * chips
    rim_col = obs[..., None] * np.array([0.6, 0.62, 0.7]) + world_glow * 2.2 * (0.6 + 0.4 * facing[..., None]) + np.clip(facing, 0, 1)[..., None] ** 3 * 0.5
    inner_shadow = 1 - 0.85 * np.exp(-(dist_in / (n * 0.03)) ** 2)        # depth: the world recedes behind the surface
    depth_layer = w * inner_shadow[..., None] * m[..., None]
    spill = np.stack([ndimage.gaussian_filter(w[..., c] * m, n * 0.06) for c in range(3)], -1) * (1 - m[..., None]) * 0.9
    img = depth_layer + rim[..., None] * rim_col + spill
    # secondary cracks, lit by escaping light
    if cracks:
        cl = glow_lines(n, cracks, (0.5, 1.8, 7), (1, 0.45, 0.25))
        img += cl[..., None] * (world_glow * 6 + 0.15)
    sec = []
    edge_pts = np.argwhere((dist_out > 0) & (dist_out < 2))
    for k in range(min(40, len(edge_pts) // 50 + 1)):
        py, px = edge_pts[rng.integers(len(edge_pts))]
        a = rng.uniform(0, 2 * np.pi); L = rng.uniform(0.03, 0.12) * n
        sec += lightning(rng, (px, py), (px + L * np.cos(a), py + L * np.sin(a)), depth=4, disp=0.15, branch=0.3)
    if sec:
        sl = glow_lines(n, sec, (0.5, 1.5), (1, 0.3)); img += sl[..., None] * (world_glow * 3 + 0.08)
    # floating debris shards with reflective gradients
    for k in range(rng.integers(10, 22)):
        cx, cy = rng.uniform(0.05, 0.95) * n, rng.uniform(0.05, 0.95) * n; s = rng.uniform(0.008, 0.035) * n; a0 = rng.uniform(0, 6.28)
        pts = [(cx + s * rng.uniform(0.5, 1.3) * np.cos(a0 + j * 2.1 + rng.normal(0, 0.3)), cy + s * rng.uniform(0.5, 1.3) * np.sin(a0 + j * 2.1 + rng.normal(0, 0.3))) for j in range(3)]
        sm = poly_mask(n, [pts]) > 0.5
        if not sm.any(): continue
        yy, xx = np.nonzero(sm); grad = ((xx - xx.min()) / (np.ptp(xx) + 1) + (yy - yy.min()) / (np.ptp(yy) + 1)) / 2
        glowc = world_glow[int(cy) % n, int(cx) % n] * 4 + 0.1
        img[sm] = (0.06 + 0.5 * grad[:, None] ** 3) * np.array([0.8, 0.85, 1.0]) + glowc * grad[:, None]
    img = bloom(img, amount=0.5, threshold=0.6)
    return edge_fade(img, 0.08)

FAMILIES = {
    'AML2080': [('solar-dominion', solar_dominion), ('black-sun', black_sun), ('plasma-arcs', plasma_arcs), ('molten-obsidian', molten_obsidian),
                ('helios-field', helios_field), ('stellar-inferno', stellar_inferno), ('solar-granulation', solar_granulation), ('thermal-cartography', thermal_cartography)],
    'AMP2090': [('turbine-core', turbine_core), ('vortex-dominion', vortex_dominion), ('stress-matrix', stress_matrix), ('mechanical-anatomy', mechanical_anatomy),
                ('liquid-sculpture', liquid_sculpture), ('engineering-archives', engineering_archives), ('material-genesis', material_genesis), ('hydraulic-titan', hydraulic_titan)],
    'ELL1000': [('tesla-dominion', tesla_dominion), ('circuit-metropolis', circuit_metropolis), ('electromagnetic-nexus', em_nexus), ('thunder-veins', thunder_veins),
                ('induction-core', induction_core), ('signal-universe', signal_universe), ('plasma-nexus', plasma_nexus), ('circuit-archives', circuit_archives)],
}
FRACTURES = ['jagged-diagonal', 'impact', 'organic', 'branching', 'edge-collapse', 'floating-fragments']

def main(codes):
    manifest = {}
    if 'AML2050' in codes: gradient_set('AML2050', '#502080', '#502038', 'royal', seed=5)
    if 'AML2060' in codes: gradient_set('AML2060', '#435A6C', '#1F465F', 'crossflow', seed=6)
    if 'AML2070' in codes: gradient_set('AML2070', '#075D59', '#193F80', 'liquid', seed=7)
    for code, fams in FAMILIES.items():
        if code in codes:
            for k, (name, fn) in enumerate(fams):
                save(fn(np.random.default_rng(1000 + k * 17 + len(code))), code, name)
    if 'PYL1002' in codes:
        combos = []
        for k, (wname, wfn) in enumerate(WORLDS):          # every world twice; every geometry at least twice
            for j in range(2):
                g = FRACTURES[(k * 2 + j) % len(FRACTURES)]
                combos.append((wname, g))
                save(fracture(np.random.default_rng(3000 + k * 31 + j), wfn, g), 'PYL1002', f'{wname}--{g}')

if __name__ == '__main__':
    codes = [a for a in sys.argv[1:] if a.isupper() and len(a) == 7] or ['AML2050', 'AML2060', 'AML2070', 'AML2080', 'AMP2090', 'ELL1000', 'PYL1002']
    main(codes)
