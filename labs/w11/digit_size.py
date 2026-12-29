# w11/digit_size.py
"""How many pixels are left for one digit of the drawn bill, when the photo gets smaller? No model.
Run: uv run python w11/digit_size.py        (needs w11/bill.png: uv run python w11/make_bill.py)
"""
from PIL import Image, ImageDraw

BILL_WIDTH, FONT_SIZE = 900, 40      # the same as in w11/make_bill.py


def digit_box(digit):
    """Width and height of one digit on the full bill, in pixels."""
    draw = ImageDraw.Draw(Image.new("L", (100, 100)))
    left, top, right, bottom = draw.textbbox((10, 10), digit, font_size=FONT_SIZE)
    return right - left, bottom - top


def height_at(width, digit="0"):
    """The height of the digit when the full bill is this many pixels wide."""
    return digit_box(digit)[1] * width / BILL_WIDTH


def small(digit, factor):
    """The digit after the bill is made `factor` times smaller, as rows of darkness from 0 to 9."""
    size = 9 * 8                     # can be divided by 6 and by 9
    img = Image.new("L", (size, size), 255)
    ImageDraw.Draw(img).text((18, 18), digit, fill=0, font_size=FONT_SIZE)
    img = img.resize((size // factor, size // factor), Image.BICUBIC)
    rows = [[(255 - img.getpixel((x, y))) * 9 // 255 for x in range(img.width)] for y in range(img.height)]
    return [r for r in rows if max(r) > 0]


if __name__ == "__main__":
    print("one digit on the full bill:", digit_box("0"), digit_box("9"))
    for width in (900, 300, 150, 100):
        print(f"bill {width} pixels wide: divided by {BILL_WIDTH / width:.0f}, a digit is {height_at(width):.1f} pixels high")
    for factor in (6, 9):
        for digit in "09":
            print(f"\nthe digit {digit}, {factor} times smaller:")
            for row in small(digit, factor):
                print("  " + " ".join(str(v) if v else "." for v in row))
