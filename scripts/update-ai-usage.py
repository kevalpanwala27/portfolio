#!/usr/bin/env python3
"""Refresh the AI-usage figure on the site from Claude Code's own usage record on this Mac.

    python3 scripts/update-ai-usage.py

Reads ~/.claude/stats-cache.json (totals only, no conversation text) and rewrites
site/src/content/aiUsage.ts. Commit and push afterwards to put the new figure live.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = os.path.expanduser("~/.claude/stats-cache.json")
TARGET = os.path.join(HERE, "..", "site", "src", "content", "aiUsage.ts")
KEYS = ("inputTokens", "outputTokens", "cacheReadInputTokens", "cacheCreationInputTokens")

with open(SOURCE) as f:
    stats = json.load(f)

tokens = sum(int(model.get(key, 0) or 0) for model in stats["modelUsage"].values() for key in KEYS)
since = stats["firstSessionDate"][:10]
as_of = stats["lastComputedDate"][:10]
if tokens <= 0:
    sys.exit("No token totals found in " + SOURCE)

body = f"""// Written by scripts/update-ai-usage.py from Claude Code's usage record. Do not edit by hand.
// "tokens" counts everything the models processed, cached context included. Claude Code only.

export const aiUsage = {{
  tokens: {tokens},
  since: "{since}",
  asOf: "{as_of}",
}};
"""
with open(TARGET, "w") as f:
    f.write(body)
print(f"{tokens:,} tokens, {since} to {as_of} -> {os.path.normpath(TARGET)}")
