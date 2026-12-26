"""Prepare and publish only the figures of explicitly selected Papers posts."""
import argparse
import concurrent.futures
from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import time
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

import yaml
from encode_figure import optimize, sha

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "_data/paper_media.json"
DRIVE = Path.home() / "Library/Mobile Documents/com~apple~CloudDocs"
ARCHIVE = DRIVE / "changhyunchoi-paper-media"
CACHE = ARCHIVE / "cache"
WRANGLER = DRIVE / "changhyun-choi-98.github.io/_comments/node_modules/.bin/wrangler"
HOST = "https://choi-paper-figures-{}.changhyun-choi-98.workers.dev"
KEY = re.compile(r"[a-f0-9]{64}\.(?:png|jpe?g|webp)")


def figures(posts):
    paths = set()
    for post in posts:
        text = Path(post).read_text()
        meta = yaml.safe_load(text.split("\n---", 1)[0])
        if meta.get("layout") != "paper-brief" or meta.get("published") is False:
            raise ValueError(f"Not a publishable Papers post: {post}")
        for fig in meta.get("figures", []):
            path = fig["image"]
            if not re.fullmatch(r"/paper/p/[\w.-]+/images/[\w.-]+\.(?:png|jpe?g|webp)", path):
                raise ValueError(path)
            folder = meta["permalink"]
            if meta["paper_id"].startswith("arxiv:"):
                folder = "/paper/p/" + meta["paper_id"].split(":")[1] + "/"
            if not path.startswith(folder + "images/"):
                raise ValueError(f"Figure outside post: {path}")
            paths.add(path)
    return paths


def prepare(media, paths):
    month = datetime.now(ZoneInfo("Asia/Seoul")).strftime("%Y%m")
    originals = ARCHIVE / "originals"
    for directory in (originals, CACHE):
        directory.mkdir(exist_ok=True, parents=True)
    for path in sorted(paths):
        src = ROOT / path[1:]
        prior = media.get(path)
        if prior and (not src.exists() or sha(src) == prior["source"]):
            continue
        if prior:
            raise ValueError(f"Use a new filename for a replacement figure: {path}")
        if not src.is_file() or src.is_symlink() or src.resolve() != src:
            raise ValueError(f"Expected local original file: {path}")
        entry, reason = optimize(src, CACHE)
        if (CACHE / entry["file"]).stat().st_size > 25 * 1024**2:
            raise ValueError(f"Figure exceeds Cloudflare file size: {path}")
        original = originals / (entry["source"] + src.suffix)
        if not original.exists():
            shutil.copyfile(src, original)
        if sha(original) != entry["source"]:
            raise ValueError(f"Original mismatch: {path}")
        key = entry["file"]
        media[path] = {"source": entry["source"], "url": HOST.format(month) + "/" + key}
        print(path, reason, src.stat().st_size, "->", (CACHE / key).stat().st_size, key)
    # Write only after every selected original has been preserved.
    tmp = MANIFEST.with_suffix(".tmp")
    tmp.write_text(json.dumps(media, indent=2, sort_keys=True) + "\n")
    tmp.replace(MANIFEST)


def fetch(url, expected=None):
    for attempt in range(4):
        try:
            req = Request(url, headers={"User-Agent": "Choi-Papers/1.0 (+https://changhyunchoi.com/paper/)"})
            with urlopen(req, timeout=35) as r:
                data = r.read()
                if r.url != url or r.status != 200:
                    raise ValueError(f"Unexpected response: {url}")
                if expected:
                    mime = "image/" + expected.split(".")[1].replace("jpg", "jpeg")
                    if r.headers.get_content_type() != mime or hashlib.sha256(data).hexdigest() != expected[:64]:
                        raise ValueError(f"Image MIME or SHA-256 mismatch: {url}")
                return data
        except (OSError, ValueError):
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)


def verify(urls):
    def check(url):
        return len(fetch(url, url.rsplit("/", 1)[1]))
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        print("Verified", len(urls), "unique images,", sum(pool.map(check, sorted(urls))), "bytes")


def publish(month, keys, existing):
    """Workers replaces its asset set. Carry forward every published key in this month."""
    host = HOST.format(month)
    name = host.split("//")[1].split(".")[0]
    with tempfile.TemporaryDirectory() as tmp:
        stage = Path(tmp) / "assets"
        stage.mkdir()
        env = dict(os.environ, WRANGLER_SEND_METRICS="false", NO_COLOR="1")
        cmd = [str(WRANGLER), "deployments", "list", "--name", name]
        result = subprocess.run(cmd, cwd=tmp, env=env, capture_output=True, text=True)
        if result.returncode == 0:
            remote = fetch(host + "/inventory.txt?v=" + str(time.time_ns())).decode().splitlines()
            if not remote or not all(KEY.fullmatch(k) for k in remote):
                raise ValueError("Unexpected remote inventory")
            keys.update(remote)
        elif "code: 10007" not in result.stdout + result.stderr or existing:
            raise RuntimeError(f"Check Wrangler access and current deployment of {name}")
        if len(keys) + 1 > 20000:
            raise ValueError("Cloudflare static file count exceeded")
        for key in sorted(keys):
            cached = CACHE / key
            if not cached.exists():
                cached.write_bytes(fetch(host + "/" + key, key))
            if cached.is_symlink() or sha(cached) != key[:64] or cached.stat().st_size > 25 * 1024**2:
                raise ValueError(f"Invalid or oversized asset: {key}")
            shutil.copyfile(cached, stage / key)
        inventory = "\n".join(sorted(keys)) + "\n"
        (stage / "inventory.txt").write_text(inventory)
        config = {"name": name, "compatibility_date": "2026-12-01", "workers_dev": True,
                  "preview_urls": False, "assets": {"directory": "./assets"}}
        (Path(tmp) / "wrangler.json").write_text(json.dumps(config))
        print(name, len(keys), "files plus inventory", flush=True)
        subprocess.run([str(WRANGLER), "deploy", "--config", "wrangler.json"], cwd=tmp, env=env, check=True)
        for _ in range(12):
            if fetch(host + "/inventory.txt?v=" + str(time.time_ns())).decode() == inventory:
                return
            time.sleep(5)
        raise RuntimeError(f"Check inventory propagation: {name}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["prepare", "publish", "verify"])
    parser.add_argument("posts", nargs="*")
    parser.add_argument("--all", action="store_true", help="verify the complete manifest")
    args = parser.parse_args()
    if (args.all and (args.action != "verify" or args.posts)) or not (args.all or args.posts):
        parser.error("supply post paths, or use verify --all")
    media = json.loads(MANIFEST.read_text())
    paths = set(media) if args.all else figures(args.posts)
    if args.action == "prepare":
        prepare(media, paths)
        return
    urls = {media[p]["url"] for p in paths}
    groups = {}
    for url in urls:
        month = re.search(r"figures-(\d{6})\.", url)[1]
        host, key = url.rsplit("/", 1)
        if host != HOST.format(month) or not KEY.fullmatch(key):
            raise ValueError(url)
        groups.setdefault(month, set()).add(key)
    if args.action == "publish":
        old = json.loads(subprocess.check_output(["git", "show", "origin/main:_data/paper_media.json"], cwd=ROOT))
        known = {r["url"] for r in old.values()}
        for month, keys in groups.items():
            prefix = HOST.format(month) + "/"
            previous = {u[len(prefix):] for u in known if u.startswith(prefix)}
            if keys - previous:
                publish(month, keys | previous, bool(previous))
    verify(urls)


if __name__ == "__main__":
    main()
