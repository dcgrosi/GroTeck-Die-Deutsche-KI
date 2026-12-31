31.12.2026 · GT-DE-KI-LOKAL-3112 · Dennis Christian Großer · [ORCID 0009-0001-0727-9505](https://orcid.org/0009-0001-0727-9505) · GroTeck Hausmeisterservice / KiBi Spezial · öffentlich

# Mein lokaler Knoten – erste Entwicklungsstufe

**[index.html herunterladen](index.html)** (GitHub: Datei öffnen, dann „Download raw file“). Lokal auf dem Gerät im Browser öffnen; Internet, Anmeldung, API-Schlüssel und Installation eines Servers sind für den Prototyp nicht nötig. Das Öffnen externer Quellenlinks ist freiwillig und benötigt Internet.

- Acht Startzettel aus der [öffentlichen Vision](../VISION.md), mit festgeschriebener Originalquelle und Kennung.
- Stichwortsuche; ohne passenden Zettel wird eine Lücke gemeldet.
- Eigene Zettel (Titel, Inhalt, Herkunft) im lokalen Arbeitsspeicher; ausdrücklich ungeprüft.
- Einen Zettel oder eine private Sicherung bewusst als JSON herunterladen; empfangene Datei erst ansehen, dann selbst annehmen. Wiederholung ohne Duplikat; Konflikt statt Überschreiben.
- Vor dem Schließen sichern; JSON ist unverschlüsselt, private Sicherungen nicht ohne Prüfung weitergeben. Diese Fassung speichert nicht automatisch.

## Prüfstand

18/18 Modulprüfungen in einer simulierten DOM-Umgebung mit Node 24. Zwei getrennte Instanzen, Suche, Lücke, Pflichtfelder, Einzelübergabe, Vorschau, Annahme, Wiederholung, Konflikte, Statusgrenzen und statischer Netz-/Textausgabecheck. Reproduzierbar mit `node test_offline.mjs`. HTML-SHA-256: `0f510f5e0aafad185f3efb68787e4c3631999f3849493d042499510a62c22355`.

Der echte Chromium-Gerätetest war in der Prüfumgebung nicht ausführbar (Browser-Binary fehlt). Handy-, Browser- und Gerätekompatibilität, verschlüsselte Speicherung, echte Übertragungen und unabhängige Sicherheitsprüfung bleiben offen. Keine KI-Sprachmodellgewichte, kein neuronales Training und keine produktive KI-Gesamtinfrastruktur in dieser Stufe. Die [Android-Entwicklung Denki-App / Luna](https://github.com/dcgrosi/Denki-App/tree/fb2f97dbdecc1264b094b9828f05f5637da3731a/android) besteht separat.

## Optionale Austauschzettel

[Eigenen Knoten und Kontenaustausch nachbauen](../Handbuch/Austausch-Nachbauen.md) · [Austausch-Zettel.json](../Handbuch/Austausch-Zettel.json). Nur bei Bedarf herunterladen, Vorschau lesen und bewusst annehmen. Sie enthalten keine persönlichen E-Mail-Adressen oder Zugangsdaten; der lokale Knoten bleibt offline und arbeitet ohne automatische Kopplung.

## Weitere Module

Bedarf ermitteln, vorhandenen freigegebenen Baustein vergleichen, Herkunft und Schnittstellen prüfen, isolierte Gegenprobe ausführen, Freigabe und Rückweg dokumentieren. Private Originale oder persönliche Zettel gelangen nicht in dieses öffentliche Repository. Der nächste Baustein ist ein optionaler lokaler Modelladapter, erst nach Geräte- und Datenschutzprüfung. Mitwirken: Fragen, reproduzierbare Fehler und Vorschläge über GitHub Issues; eine verbindliche Lizenz für weitere Code-Nutzung ist noch festzulegen.

[Projektübersicht](../README.md) · [Vision](../VISION.md) · [Prüfskript](test_offline.mjs)

31.12.2026 · GT-DE-KI-LOKAL-3112 · prototypischer Wissensknoten · kein Produktivnachweis


## Zuerst: Mein Fähigkeitskompass

[faehigkeitskompass.html herunterladen](faehigkeitskompass.html) und lokal im Browser öffnen. Wähle dein Gerät, echten RAM und freien Speicher. Unbekannte Angaben bleiben offen. Der Kompass empfiehlt einen kleinen Einstieg und bietet eine freiwillige deutsche Offline-Sprachausgabeprobe, nur mit einer vom Browser als lokal gemeldeten Stimme. Keine Aufnahme, Speicherung, Telemetrie, Installation oder automatische Modulauswahl. Der Textweg bleibt verfügbar.

[Prüfskript](test_faehigkeitskompass.mjs): `node test_faehigkeitskompass.mjs`; 1.440 Auswahlkombinationen, 7.216/7.216 isolierte Einzelprüfungen bestanden. HTML-SHA-256: `34970db9c0cab2257950018670a6d08b4041ff09ed80ec800de52eba6e2d8862`. Echte Handy-/Offline-Hörprobe und Sprachaufnahme-/Modelladapter weiterhin offen; keine Kompatibilitäts- oder Sicherheitsgarantie. Erst selbst prüfen, dann passende Module bewusst auswählen.

GT-DE-KI-FAEHIGKEIT-3112 · 31.12.2026 · GroTeck Hausmeisterservice / KiBi Spezial · KI-unterstützter Forschungsprototyp.
