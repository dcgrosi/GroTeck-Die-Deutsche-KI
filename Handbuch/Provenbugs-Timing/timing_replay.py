"""Reproduce the 60-run sequence from issue #104 with real, deterministic Python subprocesses.

Run from the edited repo with its installed provenbugs, using the project's Process runner.
No model, Docker, external service, or live random sample. The assertion is exactly #104's.
Forced order in each subprocess gives the same workload to each policy.
"""
from collections import Counter
from dataclasses import replace
from statistics import median
from time import perf_counter
import json
import platform

from provenbugs.cli import _review_test
from provenbugs.sandbox import Process
from provenbugs.tasks import Change

GROUPS = "APP PAA APP AAA PAP PAA PAP PAA PPP PPP APP PAA PPA APA PAA APA APP AAP PPP AAP".split()
PROOF = "from a import tags\nassert tags('red blue') == ['red', 'blue']"
BASE = Change("timing", "", "a.py", "", "", {})


class Replay:
    def __init__(self, group):
        self.expected = iter(group)
        self.results = []
        self.runner = Process()

    def run(self, change, test):
        expected = next(self.expected)
        reverse = expected == "P"
        code = f"def tags(text):\n    return sorted(set(text.split()), reverse={reverse!r})\n"
        result = self.runner.run(replace(change, after=code, files={"a.py": code.encode()}), test)
        assert result.outcome == ("pass" if expected == "P" else "assert"), result
        self.results.append(result.outcome)
        return result


def compare(policy):
    start = perf_counter()
    calls = mixed = 0
    for group in GROUPS:
        replay = Replay(group)
        if policy == "new":
            actual = _review_test(BASE, PROOF, replay)
            assert (actual.outcome == "inconsistent") == (len(set(replay.results)) > 1)
        elif policy == "three":
            for _ in range(3):
                replay.run(BASE, PROOF)
        elif policy == "retry_failures":
            if replay.run(BASE, PROOF).failed:
                for _ in range(2):
                    replay.run(BASE, PROOF)
        else:
            replay.run(BASE, PROOF)
        calls += len(replay.results)
        mixed += len(set(replay.results)) > 1
    return {"policy": policy, "seconds": round(perf_counter() - start, 3),
            "calls": calls, "mixed": mixed}


if __name__ == "__main__":
    print(json.dumps({"python": platform.python_version(), "system": platform.platform()}), flush=True)
    for policy in ("one", "retry_failures", "three", "new"):
        print(json.dumps(compare(policy)), flush=True)
