31.12.2026	Konten- und Anbieteraustausch zum Nachbauen	Dennis Christian Großer / Navi (KI-Unterstützung)	GroTeck – Die Deutsche KI	GT-DIY-KNOTEN-AUSTAUSCH-3112

# Handbuch · Deinen eigenen Knoten nachbauen

Dennis Christian Großer · ORCID iD [0009-0001-0727-9505](https://orcid.org/0009-0001-0727-9505) · GroTeck Hausmeisterservice / KiBi Spezial · öffentliche Nachbauhilfe.

**Dezentral, so zentral.** Jeder Mensch hat seinen eigenen Knoten, seine eigenen Konten und seine Ablage. Das gemeinsame Handbuch ist ein Wegweiser; es kopiert keine privaten Daten. Du kannst einen einzelnen passenden Zettel nutzen, ohne das Gesamtsystem zu installieren. Die KI arbeitet, wenn du sie aufrufst. Eine eingegangene Nachricht darf im vereinbarten Postfach liegen bleiben, ohne dass jemand automatisch antwortet, weiterleitet oder ein anderes Konto öffnet.

## 1. Einen einfachen Knoten erstellen – ohne Abonnement oder eigenen Server

1. Gesucht: eine konkrete Aufgabe (z. B. eine Anfrage oder einen Prüfzettel lesen). Gegeben: eigenes Gerät, eigener Speicher, verfügbare und erlaubte Werkzeuge.
2. Lade den [lokalen Zettelkasten](../Lokal/README.md) und die HTML-Datei herunter. Öffne sie im Browser. Das ist eine erste lokale Testfassung mit Stichwortsuche, kein KI-Sprachmodell.
3. Nur wenn du einen Austausch brauchst, importiere die [Austausch-Zettel](Austausch-Zettel.json): Vorschau prüfen, selbst annehmen, vor Schließen als JSON sichern. Die Importkarten sind im Prototyp ausdrücklich eigene ungeprüfte Notizen, kein Zertifikat. JSON ist unverschlüsselt; keine persönlichen oder betrieblichen Angaben unbedacht teilen.
4. Ohne KI-Anbieter ist die Datei als Text weiterhin lesbar. Ein KI-Plugin ist optional. Wenn du eine Frage hast, suche nach „Konto“, „Post“, „Prüfung“ oder „Rückweg“. Wähle nur die tatsächlich benötigten Zettel. Bei einer Lücke: Frage konkretisieren, nicht raten.

## 2. Konten und E-Mail-Adressen getrennt halten

Eine Person kann mehrere E-Mail-Adressen, persönliche und betriebliche Konten, mehrere KI-Anbieter und mehrere Speicher nutzen. Das heißt **nicht**, dass diese Konten automatisch die gleiche Berechtigung haben. Jeder Knoten hat eine eigene Kennung, festgelegte Rolle und eigene Poststelle (z. B. PRIVAT und FIRMA). Kontoinhaberschaft und Zugriff werden an jeder Verbindung unabhängig geprüft. Kein Konto zusammenführen, keine Zugangsdaten übertragen, keine automatische Rechtevererbung.

Das Postmodul benötigt nur den konkreten Sender, berechtigten Zielknoten, Zweck, Sendungskennung, freigegebenen Inhalt, Zeitpunkt, Herkunft und Rückweg. Empfänger und E-Mail-Adresse werden im **privaten** Kontakt-/Kontenregister des Inhabers gepflegt, niemals aus einem öffentlichen Beispiel entnommen. Unbekannte Adresse oder fehlender Zugriff = LÜCKE; falsche Rolle oder abweichender Inhalt = STOPP. Ein Link ist kein Zugriffsrecht.

## 3. Wechsel des KI-Anbieters oder Übertragung eines Zettels

Das Verhalten bleibt gleich: Gesucht, Gegeben, Formel/Verfahren, Originalquelle, Prüfung, Ergebnis und Rückweg. Verwende die fünf Bedingungen Erhaltung, Vollständigkeit, Zulässigkeit, Eindeutigkeit, Sinnhaftigkeit; erst dann wähle den kleinsten sinnvollen Weg. Keine vorgeschaltete Selbstfreigabe. Unterschied zwischen Aussage, Quelle, Test und Meinung sichtbar machen.

- OpenAI: eigenes privates, berechtigtes Plugin/Assistent mit Handbuch und lesenden Anschlüssen, sofern verfügbar.
- Mistral Vibe: denselben Arbeitszettel in den Chat geben, verfügbare eigene Connectoren prüfen ([offizielle Anleitung](https://docs.mistral.ai/vibe/work/web/connectors)); MCP ist optional, kein OpenAI-ZIP direkt installieren. Für einen eigenen MCP-Server sind erreichbarer Dienst, Zugriffsprüfung, Schlüsselverwaltung und Freigabe nötig. Nicht ungeprüft einen fremden Server verbinden.
- Andere KI oder kein Connector: Handbuch/Zettel als Text oder JSON manuell übergeben. Anbietergrenzen akzeptieren, keine Sperren umgehen. Keine neuen Abos oder API-Kosten ohne eigene Entscheidung.

Kopiervorlage für die eigene KI:

> Arbeite nach meinem Zettelkasten. Lies nur die bereitgestellten oder ausdrücklich berechtigten Originale. Gegeben, gesucht, Verfahren: prüfe vorwärts, rückwärts und die Verbindung in der Mitte. Nenne Befund, Quelle, Prüfstand, Lücken und Rückweg. Gib genau den angeforderten Zettel zurück. Nichts senden, speichern, ändern oder automatisch weiterleiten, wenn ich es nicht ausdrücklich beauftragt habe.

## 4. Postweg und Schutz: Anleitung, nicht produktiver Messenger

Ein berechtigtes Postfach muss erreichbar sein, wenn der Empfänger offline ist. Das kann ein vorhandenes E-Mail-Postfach, ein erlaubter gemeinsamer Ablageort (z. B. Notion/Drive), ein Repository für öffentliche Testzettel oder ein eigener – zuvor geprüfter – Dienst sein. Der Empfang darf gespeichert werden, die KI wird erst auf Anfrage aktiv. Keine privaten Nachrichten in öffentlichen GitHub-Issues.

Ein Zettel erhält eine tabgetrennte fünffeldrige Kopfzeile: Datum, Überschrift, Bearbeiter, übergeordnetes Modul, bearbeitetes Modul. Die Fußzeile enthält Änderungsdatum, Prüf-/Statusstand, Bearbeiter, übergeordnetes Modul, bearbeitetes Modul. Beide umschließen Inhalt, Originalbeleg und Rückweg. Alte Fassungen nicht überschreiben, Korrekturen als Nachträge.

Für einen digitalen Schutz über unsichere Übergabekanäle braucht es zusätzlich geeignete etablierte Kryptographie: authentisierte Verschlüsselung, digitale Signatur über den vollständigen definierten Umschlag (Kopf, Nutzlast, Fuß und relevante Metadaten), unabhängige Zuordnung des Schlüssels zur tatsächlich berechtigten Identität. Eine Prüfsumme kann Inhaltsabweichung zu einem vertrauenswürdigen Original zeigen; sie beweist alleine keine Absenderidentität und verschlüsselt nichts. Der aktuelle lokale Knoten implementiert diese Funktionen nicht. Bei vertraulichem Inhalt nur bereits geprüfte sichere Kommunikation verwenden.

Praxisprobe: Knoten A erzeugt genau eine künstliche Karte „2+3=5“, schreibt Sollinhalt und Sendungskennung auf, gibt sie ausdrücklich an Knoten B weiter. B liest Quelle und Inhalt, rechnet nach und gibt eine separate Rückmeldung mit Kennung, beobachtetem Inhalt, Status und Rückweg. A vergleicht seine Originalkarte. Falsche Zahl, andere Kennung, fehlender Zugriff, veränderte Daten oder doppelte Sendung getrennt prüfen. Erst ein tatsächlich zurückgelesener Empfangsbeleg zählt als Empfang. Annahme/Freigabe bleiben getrennt. Nur lokale Testdaten, kein Produktivbetrieb.

## 5. Projekte und Menschen auf GitHub freiwillig verbinden

- [Projektübersicht](https://github.com/dcgrosi/dcgrosi/blob/main/Projekte.md) → vorhandene Werke finden.
- [GroTeckMathe](https://github.com/dcgrosi/GroTeckMathe) → Rechenfragen und begrenzte formale Prüfungen;
  [GroTest](https://github.com/dcgrosi/GroTest) → öffentliche experimentelle Module und deren Prüfgrenzen;
  [GroTeck für jeden](https://github.com/dcgrosi/GroTeckFuerJeden) → eigener Betrieb/Mikro-Konzept;
  [Die Deutsche KI](../README.md) → lokaler Knoten und Anleitung; [Wifi](https://github.com/dcgrosi/Wifi) → öffentliches WLAN-Konzept.
- Menschen können im passenden öffentlichen Repository ein Issue mit Frage, reproduzierbarem Beispiel und Ziel schreiben. Ein Issue ist eine Anfrage, kein automatischer Auftrag. Bei einem vorhandenen eigenen Fork die Lizenz und Beitragshinweise des Originalprojekts prüfen, Ursprung und Urheber nennen, Änderungen getrennt testen und nach Freigabe über einen Pull Request anbieten. Niemals fremde Originale überschreiben, private Module beziehungsweise Kundendaten in fremde Projekte kopieren oder jemanden ungefragt als Mitarbeiter/Knoten registrieren.
- [Konkrete Nachbauhilfe für provenbugs](Provenbugs-Pruefer.md): echter Austausch eines kleinen Prüfprinzips mit einem externen Entwickler. Das Beispiel zeigt 47 statt 60 Aufrufe im Replay, keine allgemeine Laufzeit- oder Produktfreigabe.

### Anbieten und abrufen: Wissen in beide Richtungen

**Du hast etwas Gutes gebaut?** Lass dein Original bei dir. Teile im passenden Projekt freiwillig einen Link oder einen einzelnen freigegebenen Zettel: Wer hat es gebaut (Mensch/KI-Beitrag)? Was kann es? Was wurde tatsächlich getestet, was fehlt noch? Wo steht die Lizenz, und wie gelangt eine Rückmeldung zu dir? Ein Beispiel: „Ich habe diese Funktion gebaut; hier ist mein Original mit Prüfbericht. Wenn ihr etwas davon gebrauchen könnt, schaut gerne rein.“

**Du brauchst Wissen von GroTeck?** Beginne im [Handbuch](README.md) oder in der [Projektübersicht](https://github.com/dcgrosi/dcgrosi/blob/main/Projekte.md). Suche nach deiner konkreten Frage und deinem aktuellen Arbeitsstand. Lies die passende Anleitung oder wähle genau einen benötigten [Austauschzettel](Austausch-Zettel.json). Die aktuelle Seite zeigt den heutigen Bearbeitungsstand; ein Link auf einen konkreten Git-Commit hält den damaligen Stand nachvollziehbar fest. Prüfstand und Bearbeitungsstand getrennt lesen: Ein neuer Text bedeutet nicht automatisch eine neue bestandene Prüfung.

**Beide Seiten lernen:** Original und Herkunft vergleichen, gemeinsame Teile nicht doppelt kopieren, Unterschiede und Lücken notieren, Lizenz und Freigabe prüfen. Erst dann entscheidet der Empfänger, was er selbst nachbauen oder übernehmen möchte. Empfang, fachliche Prüfung und Übernahme sind drei getrennte Schritte. Rückmeldung geht zum Original beziehungsweise zum vereinbarten Ansprechpartner. Kein automatischer Import oder automatisches Antworten.

**Eigenprüfung an jedem Knoten:** Wer etwas anbietet, prüft es zuerst bei sich. Wer es empfängt, wiederholt die passende Prüfung unabhängig in seiner eigenen Umgebung vor der Übernahme. Verwende dieselben nachvollziehbaren Voraussetzungen, Sollwerte und Gegenproben; bei Code auch eigene Normal-, Grenz- und Fehlerfälle, bei formalen mathematischen Aussagen gegebenenfalls den passenden Lean-Prüflauf. Kein fremdes Programm ungeprüft ausführen. Melde Quelle, konkreten Stand, Testumgebung, Ergebnis und offene Grenzen zurück. Die fremde Bestätigung ist ein Beleg, aber kein Ersatz für die eigene Prüfung. Fehlt ein Prüfmittel oder Beleg, bleibt der Status offen; bei Abweichung stoppen, Original erhalten und gemeinsam nachsehen. Keine automatische Freigabe.

Praxisbeispiel: Beim [provenbugs-Austausch](https://github.com/Reeju2019/provenbugs/issues/104#issuecomment-8261839069) bleibt die ursprüngliche Frage beim fremden Projekt; GroTeck bietet eine [Anleitung](Provenbugs-Pruefer.md) und [optionale Zettel](Provenbugs-Zettel.json) an. Der Prüfvergleich zeigt 47 statt 60 Aufrufe im Replay; eine tatsächliche Laufzeitverbesserung oder Übernahme wurde dadurch nicht nachgewiesen. So kann der Entwickler selbst am passenden Punkt anknüpfen.

## 6. Handbuch und Lernrückweg

Neuen Handbuchordner nur im tatsächlich bearbeiteten Bereich anlegen, vorhandenes Handbuch fortschreiben. Jeder Lernzettel enthält Kennung, Anlass, Original, eigene Prüfung, Ergebnis, Geltungsbereich, offene Lücke und Rückweg. Nur beim konkreten Bedarf die passenden freigegebenen Zettel an den nächsten Knoten mitliefern; kein vollständiger persönlicher Datenabzug. Wiederholungen und Human-/KI-Beiträge getrennt kennzeichnen. Bei einem Anbieterwechsel die gleichen Regeln in eigenen Worten übertragen und zurückprüfen.

Prüfstatus: Bauanleitung und Kartenformat dokumentiert, offline Knoten im früheren Prüfstand 18/18 lokale Modulprüfungen. Neu bereitgestellte Austauschzettel auf Schema, eindeutige Kennungen und Feldgrenzen geprüft; echter geräteübergreifender Mail-/Knoten-/Krypto-Verbund und produktive Automatisierung nicht nachgewiesen oder beauftragt. Lizenzen und Anbieterzugänge im konkreten Fall prüfen. Keine Verpflichtung zur Nutzung bestimmter Programme oder Konten.

[Alternative Lernwege mit Videos und Märchen](Lernwege.md) · [Handbuch](README.md) · [Importzettel](Austausch-Zettel.json) · [lokaler Knoten](../Lokal/README.md) · [Vision](../VISION.md).

Dennis Christian Großer · ORCID iD [0009-0001-0727-9505](https://orcid.org/0009-0001-0727-9505).

31.12.2026	Öffentliche Nachbauhilfe; Datenformat geprüft, produktiver Austausch offen	Navi (KI-Unterstützung)	GroTeck – Die Deutsche KI	GT-DIY-KNOTEN-AUSTAUSCH-3112


31.12.2026	Prüfgrenze für den Wissensaustausch	Dennis Christian Großer / Navi (KI-Unterstützung)	GroTeck – Die Deutsche KI	GT-DIY-PRUEFGRENZE-3112

## Nachtrag: Prüfe exakt das, was geprüft werden soll

Dateiprüfsumme und Prüfsumme eines enthaltenen Zettelkörpers getrennt benennen. Für einen Textkörper vorher bytegenau festlegen: UTF-8, Zeilenumbrüche (z. B. LF), Anfang und Ende, ob Trennlinien und letzter Zeilenumbruch dazugehört; nach Möglichkeit die Byteanzahl mitgeben. Hash-Abweichung führt zunächst zu STOPP und Klärung, nicht zum eigenmächtigen Ändern des Originals oder zu einer automatischen Freigabe. Ein passender Hash bestätigt die Identität dieser Bytes, keine Urheberschaft oder fachliche Wahrheit. Empfang, fachliche Eigenprüfung, Annahme und Aktivierung bleiben getrennt. Auch eine nicht erfolgreiche Widerlegung beweist nur, dass der konkrete Gegenversuch die Behauptung nicht gebrochen hat.

Dennis Christian Großer · ORCID [0009-0001-0727-9505](https://orcid.org/0009-0001-0727-9505).
31.12.2026	Öffentliche Prüfregel; keine private Nutzlast übernommen	Navi (KI-Unterstützung)	GroTeck – Die Deutsche KI	GT-DIY-PRUEFGRENZE-3112
