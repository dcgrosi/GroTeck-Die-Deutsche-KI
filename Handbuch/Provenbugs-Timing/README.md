# Provenbugs #104: kontrollierte Laufzeit-Gegenprobe / controlled timing replay

Dennis Christian Großer (GroTeck), mit KI-Unterstützung durch Navi / with AI assistance by Navi. 01.01.2027.

## Deutsch

Reproduzierbarer Zusatznachweis zu [PR #126](https://github.com/Reeju2019/provenbugs/pull/126). Referenzbasis `3ef40050efe9e6cb32f7dec2b21bb4546675d363`, geprüfter PR-Head `38fc97e64b463efe09dd92d6d2dd3b4e49fa6f1f`. Die 20 festen, nicht überlappenden Dreiergruppen stammen genau aus [Dennis' öffentlichem Messkommentar zu #104](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8204507184), nicht aus der [anschließenden Bitte um Laufzeitvergleich](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8227139928). Die frühere 60er-Stichprobe wurde auf `96321d8206e4b3b1eb56d0f00cd7af7fec3fcb80` gewonnen. Der Laufzeitnachweis hier ist eine spätere kontrollierte Wiederholung dieser Folge, keine neue Zufallsstichprobe.

Die Original-Assertion `assert tags('red blue') == ['red', 'blue']` wird für jede Probe mit dem tatsächlichen lokalen `sandbox.Process` ausgeführt. Eine explizit festgelegte Sortierreihenfolge erzwingt die jeweilige PASS-/ASSERT-Position. Die Vergleiche laufen auf derselben geprüften Codefassung; die geänderte Review-Regel wird direkt über `_review_test` aufgerufen, die drei Vergleichsregeln werden im Skript nachgebildet. Kein Modell, Docker oder externer Dienst; keine Änderung am Benchmark-Scoring. Der lokale Process-Runner ist **keine Sicherheits-Sandbox** für fremden Code. Nur mit diesem bekannten Testcode ausführen.

## English

Supplementary reproducibility evidence for [PR #126](https://github.com/Reeju2019/provenbugs/pull/126). The upstream base was `3ef40050efe9e6cb32f7dec2b21bb4546675d363`; the tested PR head is `38fc97e64b463efe09dd92d6d2dd3b4e49fa6f1f`. The 20 fixed, consecutive, non-overlapping triples are exactly the sequence published in [Dennis's measurement comment on #104](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8204507184), not the [later maintainer request for timings](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8227139928). That earlier 60-run sample was obtained at `96321d8206e4b3b1eb56d0f00cd7af7fec3fcb80`. The timing run here is a later controlled replay of its outcomes, not a new random sample.

Each original assertion `assert tags('red blue') == ['red', 'blue']` runs in a real local `sandbox.Process` subprocess. A fixed sort order forces each requested PASS or ASSERT outcome. All policies run with the same tested code; the new review policy calls `_review_test` directly, while the three comparison policies are implemented in the script. No model, Docker or external service is used; benchmark scoring is unchanged. The local Process runner is **not a security sandbox** for untrusted code. Run only this known test source.

## Wiederholen / Re-run

Store `timing_replay.py` and `timing.jsonl` together in an empty working directory. From that directory, on Linux or macOS with Python 3.12.16 (the project supports Python >=3.11):

```sh
git clone https://github.com/dcgrosi/provenbugs.git provenbugs
git -C provenbugs checkout --detach 38fc97e64b463efe09dd92d6d2dd3b4e49fa6f1f
python3 -m venv .venv
.venv/bin/python -m pip install pytest==9.2.0
.venv/bin/python -m pip install --no-deps -e ./provenbugs
.venv/bin/python timing_replay.py > timing-repeat.jsonl
```

The first setup requires public GitHub and package access; the subsequent timing script runs locally without a service. `timing-repeat.jsonl` is a new run; do not overwrite the historical `timing.jsonl`.

## Vergangener Messlauf / historical measurement

Unchanged output `timing.jsonl`, measured 01.01.2027, Python 3.12.16, pytest 9.2.0, Linux x86_64. The sample contains 32 P and 28 A across 20 triples.

| Policy | Process calls | Mixed triples detected | Wall time (s) |
| --- | ---: | ---: | ---: |
| Once | 20 | 0 | 31.877 |
| Only retry initial failure | 38 | 8 | 71.551 |
| Always three | 60 | 16 | 135.052 |
| Early stop | 47 | 16 | 69.522 |

Die Aufrufzahlen und erkannten gemischten Gruppen sind für diese feste Sequenz reproduzierbar. Die tatsächliche Wandzeit stammt aus einem früheren einzelnen Messlauf unter wechselnder paralleler Last. Sie darf weder als allgemeiner Zeitvorteil noch als Modell-, Server- oder Docker-Benchmark interpretiert werden. Drei gleiche Beobachtungen beweisen keine Stabilität.

The call counts and mixed groups detected are reproducible for this fixed sequence. The wall times are from one past run under varying concurrent local load. They do not establish a general speed advantage or model, server or Docker benchmark. Three identical observations do not establish stability.

## File integrity (SHA-256)

- `timing_replay.py`: `0135b3b4252a43e260410d2ced5631b05f09e9ee0140b79577170a07bcb52f9b`
- `timing.jsonl`: `fd6c2746fef96babee8090176ca5c77b1fbd66ea5995c05925f7717acacae1cb`

Both files are byte-for-byte copies of the original timing evidence; neither the script nor the observed times was altered. Upstream code is [MIT-licensed](https://github.com/Reeju2019/provenbugs/blob/3ef40050efe9e6cb32f7dec2b21bb4546675d363/LICENSE).
