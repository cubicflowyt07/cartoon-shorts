#!/usr/bin/env python3
"""Reads render.json and writes the chunk matrix for GitHub Actions (or prints it locally).
render.json: {"slug": "my-short", "title": "My Short", "total_frames": 1830, "chunks": 20}"""
import json, os, re
r = json.load(open("render.json"))
slug = r["slug"]
assert re.fullmatch(r"[a-z0-9][a-z0-9-]{0,60}", slug), "slug must be lowercase letters, digits, dashes"
total, chunks = int(r["total_frames"]), int(r.get("chunks", 20))
size = -(-total // chunks)
ms = [{"idx": i, "a": i * size, "b": min(total, (i + 1) * size) - 1} for i in range(chunks) if i * size < total]
title = re.sub(r"[^A-Za-z0-9 ._-]", "", r.get("title", slug)) or slug
out = os.environ.get("GITHUB_OUTPUT")
lines = ["matrix=" + json.dumps({"include": ms}), "slug=" + slug, "title=" + title]
if out:
    open(out, "a").write("\n".join(lines) + "\n")
print("\n".join(lines))
