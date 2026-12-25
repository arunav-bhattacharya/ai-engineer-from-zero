"""The home page picture in two layers: everything without the green block, and the green block alone (landing.py moves it).

  ~/voice-samples/.venv/bin/python redo/pipeline/herocut.py      redo/site/hero/source.png -> web/hero/scene.webp, block.webp

source.png is a picture on white, mask.png says which parts are solid. The rest becomes clear. The soft shadows stay as
clear black, smooth, and the weakest 2% go, so no grey patch is left on a light or a dark page.
Needs numpy, scipy, ffmpeg and cwebp."""
import pathlib, subprocess, tempfile, numpy as np
from scipy import ndimage as nd
R = pathlib.Path(__file__).resolve().parents[2]; W, H = 1920, 1440
X0, Y0, CW, CH = 307, 48, 1344, 1376                                       # the part that the page shows
def pic(name, pix, n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(R / "redo/site/hero" / name), "-f", "rawvideo", "-pix_fmt", pix, "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape((H, W, 3) if n == 3 else (H, W)).astype(np.float32) / 255


im, solid = pic("source.png", "rgb24", 3), pic("mask.png", "gray", 1) > .93
lo, hi = im.min(-1), im.max(-1)
solid = nd.binary_opening(solid, iterations=2)
line = nd.binary_dilation(solid, iterations=4) & ((hi - lo > .09) | (lo < .35))      # the thin outline that the mask misses
wire = nd.binary_opening((hi - lo > .12) & (lo < .62), np.ones((3, 3)))              # the lines between the objects
solid |= line; solid = (nd.gaussian_filter(solid.astype(np.float32), 1.6) > .5) | wire; back = ~solid
# shadows: how dark the white is there, smooth, as clear black
s = np.where(back, np.clip(1 - lo, 0, 1), 0); w = nd.gaussian_filter(back.astype(np.float32), 4); s = nd.gaussian_filter(s, 4) / np.maximum(w, .05)
s = np.clip((s - .022) / .978, 0, 1) * back
# the edge: a pixel there is outline colour over the white (or the shadow) behind it, and k says how much outline. The picture is smooth there, the mask is not
core = nd.binary_erosion(solid, iterations=4) | wire; band = nd.binary_dilation(solid, iterations=3) & ~core
bg = 1 - nd.gaussian_filter(nd.grey_dilation(s, (9, 9)), 2)[..., None]; dark = nd.minimum_filter(im, (7, 7, 1)); d = bg - dark
k = np.clip(((bg - im) * d).sum(-1) / np.maximum((d ** 2).sum(-1), 1e-3), 0, 1) * band
full = nd.binary_closing(core | (k > .8), iterations=4); full |= core                 # between the outline and the core all is solid
out = nd.binary_dilation(~nd.binary_dilation(solid, iterations=3), iterations=9, mask=(hi - lo < .08) & ((lo > .80) | (lo > .50) & (nd.maximum_filter(hi - lo, 15) > .19)) | ~full)      # a white corner or a bit of shadow next to the outside is not solid
full &= ~out; full = nd.binary_opening(full, iterations=2) | wire; lb, _ = nd.label(full); full &= np.bincount(lb.ravel())[lb] > 400         # no loose bits of a shadow
rim = band & ~full & nd.binary_dilation(full, iterations=2); k = np.where(rim, np.where(k < .12, 0, k), 0)
s = np.where(~full & solid, np.maximum(s, 1 - bg[..., 0]) * (nd.grey_dilation(s, (9, 9)) > .03), s)
a = np.where(full, 1, k + (1 - k) * np.where(full, 0, s)).astype(np.float32)          # outline over shadow
rgb = np.where(full[..., None], im, np.where(rim[..., None], dark * (k / np.maximum(a, 1e-3))[..., None], 0)); back = ~full & ~rim
# the green block: the green pixels that hang together with its top
r, g, b = im[..., 0], im[..., 1], im[..., 2]
green = (g > b + .035) & (g > r - .01) & ~back; green[:235 - 40] = False; lb, _ = nd.label(green); blk = lb == lb[250, 945]
blk = nd.binary_fill_holes(nd.binary_closing(blk, iterations=3)); soft = nd.gaussian_filter(nd.binary_dilation(blk).astype(np.float32), .7)
ab = np.minimum(a, np.where(nd.binary_dilation(blk, iterations=2), np.maximum(soft, 0), 0)); ab[blk] = a[blk]
rest = full & ~nd.binary_dilation(blk, iterations=4); lb, _ = nd.label(rest); big = np.bincount(lb.ravel()) > 4000; big[0] = False; rest = big[lb]
as_ = np.where(nd.binary_dilation(blk, iterations=16) & ~nd.binary_dilation(rest, iterations=6), 0, a)       # its edge and its shadow in the air go with it
under = nd.binary_dilation(blk, iterations=4) & nd.binary_dilation(rest, iterations=14)                       # under its lower corner the server goes on a little, so no gap shows
_, (iy, ix) = nd.distance_transform_edt(~rest, return_indices=True); scene = np.where(under[..., None], im[iy, ix], rgb); as_ = np.where(under & nd.binary_erosion(blk), 1, as_)


def save(col, al, name, box):
    x, y, w, h = box; px = (np.dstack([col, al])[y:y + h, x:x + w].clip(0, 1) * 255 + .5).astype(np.uint8)
    with tempfile.NamedTemporaryFile(suffix=".png") as p:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-i", "-", p.name], input=px.tobytes(), check=True)
        subprocess.run(["cwebp", "-quiet", "-q", "90", "-alpha_q", "100", "-m", "6", "-sharp_yuv", p.name, "-o", str(R / "web/hero" / name)], check=True)


ys, xs = np.where(ab > .02); bx = (int(xs.min()) - 2, int(ys.min()) - 2, int(np.ptp(xs)) + 5, int(np.ptp(ys)) + 5)
save(scene, as_, "scene.webp", (X0, Y0, CW, CH)); save(rgb, ab, "block.webp", bx);
print("block in the picture, in %%: left %.3f top %.3f width %.3f" % ((bx[0] - X0) / CW * 100, (bx[1] - Y0) / CH * 100, bx[2] / CW * 100), bx)
