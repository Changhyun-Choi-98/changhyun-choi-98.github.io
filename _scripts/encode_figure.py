"""Encode with libwebp. Only accept a smaller file with identical decoded pixels."""
import hashlib
import subprocess
import tempfile
from pathlib import Path

from PIL import Image


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def optimize(source, cache):
    original = sha(source)
    chosen, reason = source, "original"
    if source.suffix.lower() == ".png":
        chosen, reason = encode_png(source, cache)
    digest = sha(chosen)
    key = digest + chosen.suffix.lower()
    target = cache / key
    if not target.exists():
        target.write_bytes(chosen.read_bytes())
    if sha(target) != digest:
        raise ValueError(f"Corrupt cache file {target}")
    return {"source": original, "file": key}, reason


def encode_png(source, cache):
    with source.open("rb") as stream:
        header = stream.read(26)
    if header[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"Expected PNG: {source}")
    width, height = (int.from_bytes(header[i:i+4], "big") for i in (16, 20))
    if max(width, height) > 16383 or header[24] > 8 or width * height > Image.MAX_IMAGE_PIXELS:
        return source, "format limits"
    with Image.open(source) as before, tempfile.TemporaryDirectory(dir=cache) as tmp:
        if before.is_animated:
            return source, "animated"
        if "gamma" in before.info and "srgb" not in before.info and "icc_profile" not in before.info:
            return source, "PNG gamma"
        out = Path(tmp) / "test.webp"
        subprocess.run(["cwebp", "-quiet", "-lossless", "-exact", "-m", "4",
                        "-metadata", "icc,exif", str(source), "-o", str(out)], check=True)
        with Image.open(out) as after:
            if (before.size != after.size or before.info.get("icc_profile") != after.info.get("icc_profile")
                    or before.getexif().get(274, 1) != after.getexif().get(274, 1)
                    or before.convert("RGBA").tobytes() != after.convert("RGBA").tobytes()):
                return source, "pixel or profile mismatch"
        if out.stat().st_size >= source.stat().st_size:
            return source, "PNG smaller or equal"
        result = cache / (sha(out) + ".webp")
        out.replace(result)
        return result, "lossless WebP"
