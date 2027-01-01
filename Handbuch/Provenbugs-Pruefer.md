# Handbuch · Prüfwerkzeug mit Rückweg / Build a review check with a return path

Dennis Christian Großer · GroTeck – Die Deutsche KI · [ORCID 0009-0001-0727-9505](https://orcid.org/0009-0001-0727-9505) · 31.12.2026.
Konkreter Anwendungsfall / concrete case: [provenbugs #104](https://github.com/Reeju2019/provenbugs/issues/104), [Rückmeldung des Entwicklers / maintainer's reply](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8227139928).

Die Anleitung zeigt einen kleinen, nachbaubaren Prüfbaustein, kein fertiges Fremdprojekt und keine neue KI. Du kannst den Ablauf unabhängig nachbauen und auf eigene Aufgaben anwenden. Das Originalprojekt provenbugs ist [MIT-lizenziert](https://github.com/Reeju2019/provenbugs/blob/main/LICENSE); seine Rechte und Urheberhinweise bleiben erhalten. Für andere Programme deren Lizenz prüfen. Die übrigen Dateien der Deutschen KI erhalten dadurch keine neue Lizenz. Kein Zugang zu Dennis' privaten Daten erforderlich.

## Deutsch – sieben Zettel statt einer großen Installation

### Z1. Bedarf und Original
Gesucht: eine sporadisch fehlschlagende Prüfung darf nicht als sicherer Fehler oder als unauffällig verschwinden. Gegeben: identischer Test auf identischem Code, vorhandenes Sandbox-Ergebnis. Originalquellen: [review und _look](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/cli.py), [Result](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/sandbox.py), [Ausgabe](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/output.py). Commit/Blob vor Änderung festhalten. Nur review ändern, Benchmark/gespeicherte Resultate behalten.

### Z2. Kleinstes Prüfmodul
Ersten und zweiten Lauf unabhängig ausführen, auch wenn der erste besteht. Bei verschiedenen Resultaten stoppen und beide Ergebnisse mit tatsächlicher Anzahl als inkonsistent melden; andernfalls dritten Lauf. Timeout sofort melden, keine weiteren Wiederholungen; ungültige Tests oder Sandbox-Grenzen separat, nicht als Fehlerbeweis zählen. Dieselbe Eingabe/Quellfassung und denselben Test verwenden; Prozesse getrennt halten. Ein Modul muss einen konkreten Eingang, Verarbeitung, Ausgang und Rückweg haben.

### Z3. Entscheidungsbeispiele
P = pass, A = assertion failure, C = crash, T = timeout, I = invalid, L = sandbox limit. P,A oder A,P: zwei Läufe, inkonsistent. P,P,A: drei, inkonsistent. A,A,C: drei, unterschiedliche Fehlerarten, inkonsistent. A,A,A: beobachtet dreimal fehlgeschlagen, noch Prüfung auf alte Fehler/irrelevante Tests nötig. P,P,P: dreimal bestanden, keine Stabilitätsgarantie. P,T: zwei, Timeout separat; T allein: ein Lauf. I oder L: nicht beweiskräftig, nicht als zufallsabhängiger Codefehler zählen.

### Z4. Ausgang und Schnittstellen
Im `_look`-Pfad die eine Prüfung durch die begrenzte Zustandsauswertung ersetzen; **vor** dem Verbergen von pass und vor der Deduplizierung. `output.py` muss inkonsistent in Text, JSON, SARIF und GitHub-Ausgabe als eigener, nicht bewiesener Befund darstellen; `proves` darf ihn nicht als Beweis zählen. Geprüfte alte Fehler/Sandbox-Grenzen wie bisher behandeln. Exit 1 für sichtbaren inkonsistenten Befund; wenn Dateien nicht geprüft wurden, bleibt vorhandener Exit 2 vorrangig. Keine unüberprüften Modelleingaben als Terminalbefehle ausführen. Die Schnittstelle braucht Regressionstests; diese Anleitung ist kein fertiger Patch.

### Z5. Gegenprobe und Aufwand
Deterministische Fake-Sandbox: Folgen aus Z3 vorgeben, Aufrufzahl und Ergebnis prüfen, keine echte Zufälligkeit oder echten Modelle nötig. Zusätzlich alle Ausgabeformen, invalid/limit, Timeout, alte Fehler, show_all und unveränderten Benchmark prüfen. Auf derselben historischen Folge aus [Dennis' öffentlicher 60-Lauf-Probe](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8204507184) bleiben 16 von 20 Dreiergruppen als gemischt sichtbar. Unabhängige erneute Reihenfolgeprobe: stets drei Läufe = 60; begrenzte Regel = 47 (13 weniger, alle 16 gemischten Gruppen erkannt), 3 alle bestanden, 1 alle fehlgeschlagen. Das ist eine Zählung, **keine gemessene reale Laufzeit**. Für einen PR gleiche lokale Testmenge und Umgebung mit monotoner Uhr messen, Zeiten pro Variante und Anzahl Sandbox-Aufrufe dokumentieren; keine zusätzlichen Modelldienste starten. Siehe [CONTRIBUTING](https://github.com/Reeju2019/provenbugs/blob/main/CONTRIBUTING.md).

### Z6. Falls du nicht weiterkommst
Mit [lokalem Zettelkasten](../Lokal/README.md): [Prüfzettel-JSON herunterladen](Provenbugs-Zettel.json), lokal die HTML-Seite öffnen, Datei auswählen, Vorschau lesen, bewusst annehmen und nach „Original“, „Timeout“, „Ausgabe“, „Gegenprobe“ oder „Rückweg“ suchen. Eingelesene Zettel sind im lokalen Prototyp „Eigene Notiz – ungeprüft“, nicht zertifiziert. Vor Schließen lokal sichern. Alternativ diese Markdown-Datei lesen, die Abschnitte als einzelne Textzettel kopieren oder dem eigenen KI-Assistenten einzeln als Daten geben. Ohne Plugin/Internet nach Download weiterhin lesbar. Fehlende Berechtigung: nur erlaubte öffentliche Quelle oder eigene Testdaten, nicht Zugangssperren umgehen. Ohne Sandbox: nur deterministische Daten-Simulation, echter Programmlauf bleibt offen. Ohne passenden Zettel: LÜCKE nennen und konkrete neue Frage formulieren; kein Ergebnis erfinden.

### Z7. Rückweg
Jeder Lernzettel enthält Ursprung, konkrete Änderung, Soll, Ist, Testergebnis, offene Grenze und Rückweg. Der Empfänger entscheidet selbst. Nur den überprüften Vorschlag im eigenen Fork vorbereiten, nach eigener Freigabe und Projektregeln als PR ans Original anbieten; keine Änderung eines fremden Hauptzweigs. Menschliche Rückmeldung, KI-Mitwirkung und eigene Prüfung getrennt angeben.

## English – same seven steps

### Z1. Need and original
Goal: an intermittent test must not disappear or count as a conclusive bug. Same code, same test, independent sandbox runs. Inspect [review/_look](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/cli.py), [Result](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/sandbox.py) and [output](https://github.com/Reeju2019/provenbugs/blob/main/src/provenbugs/output.py). Record the commit/blob. Change review only; preserve benchmark scoring and saved results.

### Z2. Smallest check
Run twice even after an initial pass. Stop immediately on disagreement and report actual observed counts as inconsistent; if they agree, run a third time. Stop on the first timeout; separate invalid tests and sandbox limits from evidence of a bug. Use the same input/source/test in independent sandbox processes.

### Z3. Test cases
P = pass, A = assertion failure, C = crash, T = timeout, I = invalid, L = sandbox limit. P,A or A,P: inconsistent after two. P,P,A or A,A,C: inconsistent after three. A,A,A: fails repeatedly, still check that the test is relevant and the bug is new. P,P,P: three observed passes, not proof of stability. P,T: stop after two; T alone: stop after one. I/L: separate, not a proof of a code defect.

### Z4. Outputs
Replace the single test in `_look` before pass-hiding and deduplication. Keep mixed findings visible in text, JSON, SARIF and GitHub, with actual counts and a separate non-proven outcome; `proves` must not count mixed cases as proof. Preserve existing baseline/sandbox logic. Choose exit 1 for a visible inconsistent finding; preserve exit 2 if review is incomplete. This is a proposed design, not an integrated patch.

### Z5. Tests and cost
Use a deterministic fake sandbox for Z3, checking call count and result, including all output forms, invalid/limit, timeout, old failures, show_all and unchanged benchmark. Independent replay of the same [public 60-run sample](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8204507184): always three = 60 calls; stop on first disagreement = 47, with all 16 mixed groups still found, 3 all-pass, 1 all-fail. These are counts, not measured wall-clock timings. For a PR measure both policies locally using the same fixed test set and environment and a monotonic timer; report actual duration and call count. No live model needed for these regressions.

### Z6. If blocked
Download the [JSON cards](Provenbugs-Zettel.json) and open the [local notebook](../Lokal/README.md); preview and manually accept the import. Search for original, timeout, output, test, or return path. Its local card status is deliberately unverified. Save before closing. Or read this document directly, use individual cards in a chat, or use a text editor. No plugin/account required. Missing access: use authorized public sources or synthetic test data; never bypass access controls. Missing sandbox: replay data only, report actual integration as untested.

### Z7. Return path
Keep source, observed outcomes, scope, limitation and next step. Work in a permitted fork with license and attribution intact; share only the relevant tested change via the project's contribution workflow. No automatic upstream changes. AI assistance and human decisions remain explicit.

## Status / Stand
Source files read 31.12.2026; deterministic replay and packet schema/limits checked. No production modification, no full new sandbox integration or real timing comparison in this guide. Earlier sample and maintainer feedback are public inputs. New contributions may use the described approach; the original project remains Reeju Bhattacherji's work.

## Nachtrag / Update · 01.01.2027

Der Entwurf ist inzwischen als [PR #126](https://github.com/Reeju2019/provenbugs/pull/126) eingereicht (offen, nicht als angenommen oder neu CI-geprüft zu verstehen). Die [reproduzierbare lokale Laufzeit-Gegenprobe](Provenbugs-Timing/README.md) enthält das Originalskript, die unveränderten historischen Messwerte und die genaue öffentliche Quelle. Die früheren Z5-Angaben bleiben die reine Zählprobe; die tatsächliche Messung ist ein eigener, späterer Nachweis. In diesem PR beendet ein erstes Timeout die Prüfung als Timeout; ein Timeout nach einem vorherigen Nicht-Timeout beendet sie als inkonsistent, mit beobachteten Ergebniszahlen.

The proposal has now been submitted as [PR #126](https://github.com/Reeju2019/provenbugs/pull/126) (open, not accepted or newly CI-verified). The [reproducible local timing replay](Provenbugs-Timing/README.md) contains the original script, unchanged historical timing output and exact public source. The earlier Z5 claims are counts only; actual timing is separate later evidence. In this PR an initial timeout ends the check as a timeout; a timeout after a prior non-timeout ends it as inconsistent, with the observed outcome counts. AI assistance by Navi.
