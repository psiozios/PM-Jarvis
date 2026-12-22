#!/usr/bin/env python3
"""
Fewest rank moves that put each board list in score order.

Usage:
  python3 rank_moves.py <board.json>

Input: one entry per open sprint plus the backlog, items in current rank order.
  {"<list name>": [{"key": "KEY-1", "type": "story", "score": 42}, ...], ...}
`score` is the tracker's own computed value, or null when unscored.

Target order inside each list:
  1. parents (epic) in one block on top, keeping their current order
  2. stories, then bugs, then tasks, then any other type
  3. within a type: score high to low, unscored last, ties keep current order
Lists are handled one at a time, so no move ever changes an item's sprint.
Set PARENTS and TYPE_ORDER below to your tracker's own type names.

Prints one line per move, to be applied in the order printed, then a summary
line to quote verbatim:
  <list> | <KEY> before <KEY>
  <list> | <KEY> after <KEY>
  rank-moves: 2 moves, 3 lists, 41 items
Exits 0 when nothing has to move, 1 when moves remain, 2 on bad input.
"""
import json
import math
import sys
from bisect import bisect_left

PARENTS = {"epic"}
TYPE_ORDER = ["story", "bug", "task"]


def target_order(items):
    """Keys in the order they should sit. sorted() is stable, so ties hold."""
    def rank(item):
        kind = item["type"].strip().lower()
        if kind in PARENTS:
            return (0, 0, 0)
        group = TYPE_ORDER.index(kind) if kind in TYPE_ORDER else len(TYPE_ORDER)
        score = item["score"]
        return (1 + group, score is None, 0 if score is None else -score)
    return [item["key"] for item in sorted(items, key=rank)]


def keep_in_place(current, target):
    """The largest set of keys already in the right relative order."""
    position = {key: i for i, key in enumerate(target)}
    tails, tail_keys, previous = [], [], {}
    for key in current:
        slot = bisect_left(tails, position[key])
        previous[key] = tail_keys[slot - 1] if slot else None
        tails[slot:slot + 1] = [position[key]]
        tail_keys[slot:slot + 1] = [key]
    kept, key = set(), tail_keys[-1] if tail_keys else None
    while key is not None:
        kept.add(key)
        key = previous[key]
    return kept


def moves(items):
    """[(key, "before" | "after", anchor key)], in the order to apply them."""
    current = [item["key"] for item in items]
    target = target_order(items)
    kept = keep_in_place(current, target)
    out = []
    for i, key in enumerate(target):
        if key not in kept:
            out.append((key, "after", target[i - 1]) if i else (key, "before", current[0]))
    return out


def check(board):
    """Raise ValueError on anything that would produce a wrong move."""
    if not isinstance(board, dict):
        raise ValueError("top level must be an object of lists")
    seen = {}
    for name, items in board.items():
        if not isinstance(items, list):
            raise ValueError(f"{name}: must be a list of items")
        for item in items:
            if not isinstance(item, dict) or not {"key", "type", "score"} <= set(item):
                raise ValueError(f"{name}: every item needs key, type, and score (null if unscored)")
            key, score = item["key"], item["score"]
            if not isinstance(key, str) or not isinstance(item["type"], str):
                raise ValueError(f"{name}: key and type must be text")
            if score is not None and (
                isinstance(score, bool) or not isinstance(score, (int, float)) or not math.isfinite(score)
            ):
                raise ValueError(f"{key}: score must be a number or null")
            if key in seen:
                raise ValueError(f"{key}: listed twice ({seen[key]} and {name})")
            seen[key] = name


def main(argv):
    if len(argv) != 1:
        print("usage: rank_moves.py <board.json>", file=sys.stderr)
        return 2
    try:
        with open(argv[0], encoding="utf-8") as handle:
            board = json.load(handle)
        check(board)
    except (OSError, ValueError) as exc:
        print(f"rank-moves: {exc}", file=sys.stderr)
        return 2
    total = 0
    for name, items in board.items():
        for key, side, anchor in moves(items):
            print(f"{name} | {key} {side} {anchor}")
            total += 1
    print(f"rank-moves: {total} moves, {len(board)} lists, {sum(map(len, board.values()))} items")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
