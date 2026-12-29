"""The round bottle of the base packshot (a Jo Malone "Blossom" cologne), measured off that
photo: a straight cylinder, thick clear base, ball cap seated flat on the top. Units cm, y up.

The photo gives proportions only. The scale (57 mm across) is our estimate for 100 ml, and so
are the wall, the neck and everything hidden under the cap. Segments are those of
lib/glass/engine.ts: type 0 outer glass, 1 inner glass, 3 liquid surface.
"""
import math

PX = 5.7 / 841          # cm per pixel of the photo, at 1932 px square
H = 5.74                # body height, fitted to the outline
R = 5.7 / 2
WALL = 0.25             # estimate
FLOOR = 0.77            # top of the clear base
ROOF = H - 0.34         # inside of the top
FILL = H - 0.51         # liquid level
BORE = 0.4
NECK = 0.55
CAP_R = 262 * PX
CAP_Y = 7.42            # centre of the ball

FRAME_HALF_H = 966 * PX  # the photo's own framing: square, this half height
FRAME_Y = (1713 - 966) * PX - 0.018
# The camera: 300 mm on a 35 mm camera, level near the top of the body, for the reference's
# compressed look. Re-fitted to the outline only (the rim and base edges against the white), which
# needs a top that rises 0.9 mm to the middle. The outline alone does not decide the lens.
import json, os
_try = json.loads(os.environ.get('CAM', '{}'))  # CAM='{"mm": 100, "y": 5}' tries another camera
CAMERA_Z = _try.get('mm', 300) * 2 * FRAME_HALF_H / 24
CAMERA_Y = _try.get('y', 4.93)
FILL, FLOOR = _try.get('fill', FILL), _try.get('floor', FLOOR)
H, FOOT, TOP = _try.get('H', 5.773), _try.get('foot', 0.2), _try.get('top', 0.32)
DOME = _try.get('dome', 0.092)  # how much the top rises from its rim to the middle


def roof_y(r):
    """Height of the outside of the top at a radius."""
    return H + DOME * max(0.0, 1 - (r / (R - TOP)) ** 2)


def line(t, r0, y0, r1, y1):
    return [dict(type=t, r0=r0, y0=y0, r1=r1, y1=y1)]


def arc(t, cr, cy, q, a0, a1, n=10):
    p = [(cr + q * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
          cy + q * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
    return [s for a, b in zip(p, p[1:]) for s in line(t, *a, *b)]


def segments():
    ri = R - WALL
    top, foot, roof, floor = TOP, FOOT, 0.15, 0.2  # corner radii
    s = (line(0, 0, 0.03, R - foot - 0.3, 0.03) + line(0, R - foot - 0.3, 0.03, R - foot, 0)
         + arc(0, R - foot, foot, foot, -90, 0) + line(0, R, foot, R, H - top)
         + arc(0, R - top, H - top, top, 0, 90))
    rs = [R - top - (R - top - NECK) * i / 24 for i in range(25)]
    s += [seg for a, b in zip(rs, rs[1:]) for seg in line(0, a, roof_y(a), b, roof_y(b))]
    s += (line(0, NECK, roof_y(NECK), NECK, H + 0.7) + line(0, NECK, H + 0.7, BORE, H + 0.7)
         + line(1, BORE, H + 0.7, BORE, ROOF) + line(1, BORE, ROOF, ri - roof, ROOF)
         + arc(1, ri - roof, ROOF - roof, roof, 90, 0) + line(1, ri, ROOF - roof, ri, FLOOR + floor)
         + arc(1, ri - floor, FLOOR + floor, floor, 0, -90) + line(1, ri - floor, FLOOR, 0, FLOOR)
         + line(3, 0, FILL, ri, FILL))
    return s


def dip_tube():
    """Centre line of the bent tube, from inside the cap to just above the floor."""
    a, b, c = (0.0, H + 0.6), (0.0, 3.0), (0.95, FLOOR + 0.2)
    return [tuple((1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k] for k in (0, 1))
            for t in (i / 60 for i in range(61))]


def cap_profile():
    """A ball cut flat where it meets the glass, bored out for the neck."""
    cut = math.asin((H - CAP_Y) / CAP_R)
    ball = [(CAP_R * math.cos(a), CAP_Y + CAP_R * math.sin(a))
            for a in (cut + (math.pi / 2 - cut) * i / 64 for i in range(65))]
    rim = [(0.6 + (CAP_R * math.cos(cut) - 0.6) * i / 12) for i in range(12)]
    return ([(0, H + 0.95), (0.6, H + 0.95)] + [(r, roof_y(r) + 0.002) for r in rim]
            + [(r, max(y, roof_y(r) + 0.002)) for r, y in ball])
