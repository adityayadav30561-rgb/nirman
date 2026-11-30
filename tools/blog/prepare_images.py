"""Turn the user's generated images into blog/assets/BNN-k.* (blog/IMAGE-PROMPTS.md).

Banners (B..-1): centre-cropped to 16:9 and saved 1600x900 JPG (Sanity crops
the 1200x630 share picture). Photos: JPG q84. Diagrams: labels drawn into the
empty boxes the prompts asked for (image tools misspell words), saved PNG.

Usage: python3 tools/blog/prepare_images.py <folder with BNN-k.png> [IDs...]
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONTS = os.path.join(ROOT, "nirman-site", "public", "fonts")
INK, BLUE, ORANGE, WHITE = (27, 36, 48), (2, 93, 222), (194, 77, 24), (255, 255, 255)


def font(size, weight="SemiBold"):
    return ImageFont.truetype(os.path.join(FONTS, f"Poppins-{weight}.ttf"), size)


def fit(d, text, w, h, size, weight="SemiBold", min_size=14):
    """Largest font (<= size) for which text fits w x h in one or two lines."""
    while size >= min_size:
        f = font(size, weight)
        if d.textlength(text, font=f) <= w:
            return f, [text]
        words = text.split()
        for i in range(len(words) - 1, 0, -1):
            a, b = " ".join(words[:i]), " ".join(words[i:])
            if d.textlength(a, font=f) <= w and d.textlength(b, font=f) <= w and size * 2.5 <= h:
                return f, [a, b]
        size -= 1
    raise ValueError(f"cannot fit {text!r} in {w}x{h}")


def text(im, box, s, color=INK, size=34, weight="SemiBold", fill=None, align="center", pad=10):
    """Draw s centred (or left-aligned) in box (x0, y0, x1, y1); optional fill wipes the box first."""
    d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = box
    if fill:
        d.rounded_rectangle(box, radius=min(14, (y1 - y0) // 2), fill=fill)
    f, lines = fit(d, s, x1 - x0 - 2 * pad, y1 - y0 - 4, size, weight)
    lh = f.size * 1.22
    y = (y0 + y1) / 2 - lh * len(lines) / 2
    for ln in lines:
        w = d.textlength(ln, font=f)
        x = (x0 + x1 - w) / 2 if align == "center" else x0 + pad
        d.text((x, y + (lh - f.size) / 2 - f.size * 0.12), ln, font=f, fill=color)
        y += lh


def inset(b, n):
    return (b[0] + n, b[1] + n, b[0] + b[2] - n, b[1] + b[3] - n)


def shrink_icon(im, box, scale=0.62, top=0.10):
    """Inside a box with one centred icon: shrink the icon and move it up, freeing the lower part for a label."""
    x0, y0, x1, y1 = box
    region = im.crop(box)
    bg = region.getpixel((4, 4))
    g = region.convert("L").point(lambda v: 255 if v < 235 else 0)
    bb = g.getbbox()
    icon = region.crop(bb)
    icon = icon.resize((int(icon.width * scale), int(icon.height * scale)), Image.LANCZOS)
    ImageDraw.Draw(im).rectangle(box, fill=bg)
    im.paste(icon, (x0 + (x1 - x0 - icon.width) // 2, y0 + int((y1 - y0) * top)))
    return y0 + int((y1 - y0) * top) + icon.height


def legend(im, items, h=150):
    """Add a strip under the picture with numbered labels (for numbered markers)."""
    out = Image.new("RGB", (im.width, im.height + h), (245, 247, 249))
    out.paste(im, (0, 0))
    d = ImageDraw.Draw(out)
    cols = 2
    cw = (im.width - 120) // cols
    for i, s in enumerate(items):
        cx = 60 + (i % cols) * cw
        cy = im.height + 20 + (i // cols) * 60
        d.ellipse((cx, cy, cx + 44, cy + 44), fill=(242, 107, 43))
        f = font(24)
        n = str(i + 1)
        d.text((cx + 22 - d.textlength(n, font=f) / 2, cy + 6), n, font=f, fill=WHITE)
        text(out, (cx + 54, cy - 4, cx + cw - 10, cy + 48), s, size=28, align="left", pad=4)
    return out


# ---------- per-diagram labels (positions measured on the user's images, 2026-11-30) ----------
def B01_2(im):
    for b, s in [((76, 263, 351, 101), "What you do"), ((1115, 415, 345, 99), "Where you work"),
                 ((76, 550, 351, 97), "Registered and insured"), ((1115, 695, 345, 100), "One tap to call")]:
        text(im, inset(b, 8), s, size=36)
    return im


def B01_3(im):
    for b, s in zip([(53, 698, 270, 87), (390, 697, 270, 88), (716, 699, 268, 86), (1030, 699, 269, 86), (1354, 699, 268, 86)],
                    ["Phone search", "Business Profile", "Service page", "Call or form", "Booked job"]):
        text(im, inset(b, 8), s, size=32)
    return im


def B03_2(im):
    text(im, (925, 105, 1105, 205), "Home page", color=INK, size=38, align="left", pad=0)
    for (x0, x1), s in zip([(40, 298), (320, 570), (593, 830), (853, 1097), (1120, 1362), (1385, 1630)],
                           ["Treatments", "Team", "Fees", "New patients", "Emergencies", "Contact and map"]):
        text(im, (x0 + 10, 530, x1 - 10, 612), s, size=32)
    text(im, (900, 762, 1085, 885), "Book, call or ask", color=WHITE, size=34, align="left", pad=4)
    return im


def B03_3(im):
    for b, s in zip([(30, 696, 333, 87), (417, 697, 325, 87), (796, 698, 322, 85), (1177, 697, 328, 87)],
                    ["Short web form", "Sent securely", "Same-day reply", "Booked in"]):
        text(im, inset(b, 8), s, size=34)
    return im


def B04_2(im):
    return legend(im, ["SRA digital badge", "SRA number and \"regulated by the SRA\"",
                       "Complaints procedure", "Price and service information"])


def B04_3(im):
    for b, s in zip([(49, 726, 353, 83), (465, 725, 346, 84), (867, 725, 352, 84), (1272, 725, 350, 84)],
                    ["Google search", "Practice area page", "Enquiry form", "Reply from the firm"]):
        text(im, inset(b, 8), s, size=34)
    return im


def B04_4(im):
    text(im, (120, 105, 1250, 195), "Law firm website checklist", color=WHITE, size=52, align="left")
    items = ["SRA number and live badge in the footer", "\"Authorised and regulated by the SRA\"",
             "Complaints page with Legal Ombudsman details", "Price pages for every Rule 1 service",
             "One page per practice area", "Fee earner profiles with role and photo",
             "Phone and enquiry button on every page", "A form that says when you will reply",
             "Genuine reviews, linked to their source", "Google Business Profile for each office",
             "Cookie consent and a clear privacy notice", "Fast on mobile, WCAG 2.2 AA accessible"]
    ys = [311, 426, 541, 649, 754, 860]
    for i, s in enumerate(items):
        x0, x1 = (262, 726) if i < 6 else (929, 1394)
        y = ys[i % 6]
        text(im, (x0, y - 34, x1, y + 34), s, size=27, weight="Medium", fill=WHITE, align="left", pad=8)
    return im


def B05_3(im):
    for cx, s in [(190, "Homeowner"), (510, "Local search"), (778, "Branch profile"), (1130, "Area page"), (1510, "Valuation request")]:
        text(im, (cx - 160, 115, cx + 160, 170), s, size=32)
    for cx, s in [(260, "Buyer or tenant"), (925, "Portal listing"), (1485, "Viewing or move")]:
        text(im, (cx - 180, 572, cx + 180, 614), s, color=(84, 98, 118), size=30)
    return im


def B06_2(im):
    tops = [(63, 312), (343, 596), (627, 877), (906, 1157), (1186, 1431)]
    for (x0, x1), s in zip(tops, ["Services", "Specialisms", "People", "How we charge", "Contact"]):
        bottom = shrink_icon(im, (x0 + 10, 380, x1 - 10, 508), scale=0.55, top=0.06)
        text(im, (x0 + 10, bottom + 2, x1 - 10, 508), s, size=28)
    for x0, x1, labels in [(362, 575, ["Landlords", "Contractors", "CIS clients"]), (647, 860, ["Partners", "Accountants", "Bookkeepers"])]:
        for (y0, y1), s in zip([(575, 668), (706, 800), (839, 934)], labels):
            region = (x0 + 8, y0 + 6, x1 - 8, y1 - 6)
            shrink_icon(im, region, scale=0.55, top=0.08)
            ImageDraw.Draw(im).rectangle((x0 + 8, y0 + 50, x1 - 8, y1 - 6), fill=WHITE)
            text(im, (x0 + 8, y0 + 50, x1 - 8, y1 - 6), s, size=22, weight="Medium")
    bottom = shrink_icon(im, (1180, 782, 1420, 900), scale=0.55, top=0.06)
    text(im, (1180, bottom + 2, 1420, 900), "Legal information", size=26)
    text(im, (828, 120, 1058, 220), "Home page", color=WHITE, size=36, align="left", pad=4)
    return im


def B08_3(im):
    text(im, (90, 85, 780, 150), "Drip pricing", color=ORANGE, size=44)
    text(im, (890, 85, 1580, 150), "One total price", color=BLUE, size=44)
    for box, s, c in [((296, 409, 584, 452), "£950 a week", INK), ((234, 579, 479, 622), "Cleaning fee £90", INK),
                      ((208, 758, 557, 801), "£1,040 at checkout", INK)]:
        text(im, box, s, color=c, size=28, fill=WHITE)
    for box, s in [((1026, 463, 1337, 515), "£1,040 for the week"), ((1026, 714, 1337, 766), "£1,040 at checkout")]:
        text(im, box, s, color=WHITE, size=30, fill=BLUE)
    return im


def B09_2(im):
    for cx, s in [(213, "1. Treatment"), (628, "2. Person"), (1045, "3. Date and time"), (1461, "4. Confirm and deposit")]:
        text(im, (cx - 200, 90, cx + 200, 160), s, size=38)
    return im


def B09_4(im):
    for b, s in zip([(85, 198, 354, 83), (1102, 284, 349, 86), (85, 430, 354, 84), (1099, 503, 351, 86), (85, 647, 354, 86), (1102, 767, 349, 83)],
                    ["Photo of the result", "Short description", "Duration and price", "Book button", "Aftercare", "Questions"]):
        text(im, inset(b, 8), s, size=34)
    return im


def B10_2(im):
    d = ImageDraw.Draw(im)
    text(im, (205, 103, 740, 145), "Hosted platform", color=BLUE, size=36)
    text(im, (205, 143, 740, 178), "Blue: the platform looks after it", color=INK, size=22, weight="Regular")
    text(im, (938, 103, 1473, 145), "Custom build", color=ORANGE, size=36)
    text(im, (938, 143, 1473, 178), "Orange: you or your developer", color=INK, size=22, weight="Regular")
    names = ["Design", "Checkout", "Payments", "Security", "Hosting", "Updates"]
    for i, (y, s) in enumerate(zip([272, 381, 490, 596, 703, 810], names)):
        text(im, (320, y - 30, 760, y + 30), s if i else "Design (your theme)", color=BLUE if i == 0 else WHITE, size=34, align="left")
        text(im, (1055, y - 30, 1490, y + 30), s, color=ORANGE, size=34, align="left")
    return im


def B10_3(im):
    for box, s in [((97, 310, 258, 357), "Photos"), ((97, 838, 258, 885), "Reviews"), ((1285, 236, 1495, 284), "Price"),
                   ((1285, 437, 1495, 485), "Buy button"), ((1285, 530, 1495, 578), "Delivery"), ((1285, 662, 1495, 710), "Description")]:
        text(im, inset((box[0], box[1], box[2] - box[0], box[3] - box[1]), 5), s, size=26)
    return im


def B09_1(im):
    # a garbled shop sign across the street (prompt: no readable text)
    box = (755, 190, 900, 262)
    im.paste(im.crop(box).filter(ImageFilter.GaussianBlur(9)), box[:2])
    return im


def B06_3(im):
    for b, s in zip([(63, 625, 254, 63), (390, 625, 251, 63), (714, 625, 251, 63), (1039, 625, 251, 63), (1363, 625, 251, 63)],
                    ["Google search", "Specialism page", "Enquiry form", "Fast reply", "Booked call"]):
        text(im, inset(b, 8), s, size=30)
    return im


def B07_2(im):
    text(im, (70, 95, 640, 150), "Through a delivery app", size=30, align="left")
    text(im, (500, 640, 1120, 695), "On your own website", size=30, color=BLUE)
    text(im, (1130, 100, 1450, 150), "Commission", size=28, color=ORANGE, align="left")
    return im


LABELS = {k.replace("_", "-"): v for k, v in globals().items() if k[:1] == "B" and k[1:3].isdigit()}
PHOTOS = {"B08-4", "B09-3"}  # body photos (3:2)


def prepare(src, out_dir):
    img_id = os.path.splitext(os.path.basename(src))[0]
    im = Image.open(src).convert("RGB")
    if img_id in LABELS:
        im = LABELS[img_id](im)
    if img_id.endswith("-1"):
        w, h = im.size
        if w / h > 16 / 9:
            nw = round(h * 16 / 9); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
        else:
            nh = round(w * 9 / 16); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
        im = im.resize((1600, 900), Image.LANCZOS)
        path = os.path.join(out_dir, f"{img_id}.jpg"); im.save(path, quality=84, optimize=True, progressive=True)
    elif img_id in PHOTOS:
        path = os.path.join(out_dir, f"{img_id}.jpg"); im.save(path, quality=84, optimize=True, progressive=True)
    else:
        path = os.path.join(out_dir, f"{img_id}.png")
        im.quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(path, optimize=True)
    return path


if __name__ == "__main__":
    src_dir = sys.argv[1]
    out = os.path.join(ROOT, "blog", "assets"); os.makedirs(out, exist_ok=True)
    ids = sys.argv[2:] or sorted(os.path.splitext(f)[0] for f in os.listdir(src_dir) if f.lower().endswith(".png"))
    for i in ids:
        p = prepare(os.path.join(src_dir, f"{i}.png"), out)
        print(i, "->", os.path.relpath(p, ROOT), os.path.getsize(p) // 1024, "KB")
