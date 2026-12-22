#!/usr/bin/env python3
"""Tests for rank_moves.py. Run: python3 test_rank_moves.py"""
import contextlib
import io
import itertools
import json
import os
import random
import tempfile
import unittest

import rank_moves


def item(key, kind="story", score=None):
    return {"key": key, "type": kind, "score": score}


def apply(items, steps):
    """Replay the moves the way a tracker would."""
    order = [i["key"] for i in items]
    for key, side, anchor in steps:
        order.remove(key)
        order.insert(order.index(anchor) + (side == "after"), key)
    return order


def fewest_by_search(start, goal):
    """Breadth-first search over every possible single-item move."""
    start, goal, depth = tuple(start), tuple(goal), 0
    seen, frontier = {start}, {start}
    while goal not in frontier:
        depth += 1
        reached = set()
        for order in frontier:
            for i in range(len(order)):
                rest = order[:i] + order[i + 1:]
                for j in range(len(order)):
                    reached.add(rest[:j] + (order[i],) + rest[j:])
        frontier = reached - seen
        seen |= frontier
    return depth


def run(board, raw=None):
    with tempfile.TemporaryDirectory() as folder:
        path = os.path.join(folder, "board.json")
        with open(path, "w", encoding="utf-8") as handle:
            handle.write(json.dumps(board) if raw is None else raw)
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(io.StringIO()):
            code = rank_moves.main([path])
        return code, out.getvalue().splitlines()


class Order(unittest.TestCase):
    def test_types_scores_unscored_and_parents(self):
        items = [
            item("T1", "Task", 99), item("S0", "Story"), item("B1", "Bug", 5), item("E2", "Epic", 1),
            item("S1", "Story", 10), item("X1", "Spike", 100), item("S2", "Story", 30),
            item("B0", "Bug"), item("E1", "Epic", 50),
        ]
        self.assertEqual(
            rank_moves.target_order(items),
            ["E2", "E1", "S2", "S1", "S0", "B1", "B0", "T1", "X1"],
        )

    def test_ties_hold(self):
        items = [item("A", score=5), item("B", score=5), item("C"), item("D")]
        self.assertEqual(rank_moves.moves(items), [])

    def test_zero_is_scored(self):
        self.assertEqual(rank_moves.target_order([item("A"), item("B", score=0)]), ["B", "A"])


class Moves(unittest.TestCase):
    def test_every_small_order_is_reached_in_the_fewest_moves(self):
        for size in range(1, 6):
            for scores in itertools.permutations(range(size)):
                items = [item(f"K{s}", score=s) for s in scores]
                steps = rank_moves.moves(items)
                goal = rank_moves.target_order(items)
                self.assertEqual(apply(items, steps), goal)
                self.assertEqual(len(steps), fewest_by_search([i["key"] for i in items], goal))

    def test_second_pull_returns_zero_on_mixed_boards(self):
        rng = random.Random(7)
        for _ in range(300):
            items = [
                item(f"K{n}", rng.choice(["Epic", "Story", "Bug", "Task", "Spike"]),
                     rng.choice([None, 0, 1, 2, 3, 4.5]))
                for n in range(rng.randint(0, 25))
            ]
            by_key = {i["key"]: i for i in items}
            after = [by_key[k] for k in apply(items, rank_moves.moves(items))]
            self.assertEqual(rank_moves.moves(after), [])


class CommandLine(unittest.TestCase):
    def test_moves_stay_inside_their_list(self):
        code, lines = run({
            "A": [item("A1", score=1), item("A2", score=2)],
            "B": [item("B1", score=1), item("B2", score=9)],
        })
        self.assertEqual(code, 1)
        self.assertEqual(lines[-1], "rank-moves: 2 moves, 2 lists, 4 items")
        for line in lines[:-1]:
            name, move = line.split(" | ")
            key, _, anchor = move.split()
            self.assertEqual({key[0], anchor[0]}, {name})

    def test_zero_moves_exits_zero(self):
        self.assertEqual(run({"Backlog": []}), (0, ["rank-moves: 0 moves, 1 lists, 0 items"]))

    def test_bad_input_exits_two(self):
        bad = [
            [], {"Backlog": {}}, {"Backlog": [{"key": "A", "type": "Story"}]},
            {"Backlog": [item("A", score="8")]}, {"Backlog": [item("A", score=True)]},
            {"Sprint A": [item("A")], "Backlog": [item("A")]},
        ]
        for board in bad:
            self.assertEqual(run(board), (2, []))
        self.assertEqual(run(None, raw="not json"), (2, []))
        self.assertEqual(run(None, raw='{"Backlog": [{"key": "A", "type": "Story", "score": NaN}]}'), (2, []))


if __name__ == "__main__":
    unittest.main()
