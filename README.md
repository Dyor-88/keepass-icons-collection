# KeePass IT Icons

Icons für IT-Dokumentation und Passwort-Einträge: Hersteller, Software, Server,
Netzwerk, Sicherheit und Smart Home. Die Sammlung enthält **318 ausgewählte
Marken** und **34 allgemeine IT-Symbole**. Für jedes Symbol liegen SVG sowie
transparente PNG-Dateien in **16, 32, 64 und 128 px** vor.

> [!NOTE]
> Der Katalog basiert auf `simple-icons@16.41.0` und `lucide-static@0.577.0`
> (Stand: 22.12.2026). Eine wöchentliche GitHub Action prüft neue passende
> Versionen und erzeugt die Dateien erneut. Der Katalog nennt die Quelle und
> eine eventuell vorhandene Einzellizenz pro Markenicon.

## Herunterladen und in KeePass verwenden

1. Über **Code → Download ZIP** das Repository herunterladen und entpacken.
2. Unter `icons/brands/<name>/` oder `icons/generic/<name>/` ein Symbol wählen.
3. In **KeePass 2** den Eintrag öffnen, oben rechts auf sein Icon klicken und
   über **Hinzufügen** beispielsweise `<name>-32.png` importieren.
4. Für Vorlagen eine Gruppe anlegen und unter **Datei → Datenbankeinstellungen
   → Erweitert** als Vorlagengruppe festlegen. Vorlagen können eigene Icons,
   Zusatzfelder und typische Benutzernamen enthalten.

Die Dateien liegen direkt im Repository. Auf einem PC reichen meist 16 oder
32 px; auf hochauflösenden Displays können 64 oder 128 px besser aussehen.

## Beispiele

| Zweck | Pfad | Mögliche Zusatzfelder in KeePass |
| --- | --- | --- |
| Windows-/Linux-Server | `icons/generic/server/` | Hostname, IP, Standort, Betriebssystem, RDP/SSH, iLO |
| Switch/Firewall | `icons/generic/switch/`, `icons/generic/firewall/` | Management-IP, Modell, Seriennummer, VLAN |
| Softwarelizenz | `icons/generic/software-license/` | Produkt, Version, Lizenzschlüssel, Ablaufdatum |
| UniFi, Synology, Proxmox | `icons/brands/ubiquiti/`, `icons/brands/synology/`, `icons/brands/proxmox/` | URL, Benutzer, Standort |

**Ein Eintrag pro Konto/Zugang** ist meist übersichtlicher als ein einziger
Eintrag mit allen Passwörtern eines Geräts. Gemeinsame Gerätedaten können im
Titel, in Zusatzfeldern oder in einer eigenen Dokumentation stehen.

## Katalog erweitern

- `catalog/brands.json`: ausgewählte Slugs aus [Simple Icons](https://simpleicons.org/).
- `catalog/generic.json`: Namen und [Lucide](https://lucide.dev/)-Icon-Namen.
- `catalog/generated.json`: maschinenlesbarer Katalog mit Originalquelle,
  Paketversion und, soweit upstream angegeben, Einzellizenz.
- `catalog/missing-requested.json`: häufig gewünschte Hersteller, für die
  diese Quelle derzeit kein Icon liefert. Insbesondere Hikvision und Mobotix
  werden daher **nicht** durch ein fremdes oder erfundenes Logo ersetzt.

Zum Bauen: `npm ci && npm run build`. `npm run build:all` erzeugt optional
alle im aktuell installierten Simple-Icons-Paket vorhandenen Marken; das
überschreibt den lokalen `icons/`-Ordner und den generierten Katalog. Für eine
gezielte Ergänzung einen verfügbaren Slug zu `catalog/brands.json` hinzufügen
und `npm run build` ausführen.

## Quellen und Rechte

Der Generator und die Auswahlkataloge stehen unter der [ISC-Lizenz](LICENSE).
Die allgemeinen Symbole stammen aus [Lucide](https://github.com/lucide-icons/lucide)
(ISC). Die Hersteller-SVGs stammen aus [Simple Icons](https://github.com/simple-icons/simple-icons).
Die Rechte und Markenhinweise der jeweiligen Hersteller bleiben unberührt;
die Lizenz von Simple Icons allein erteilt keine Markenrechte für alle
enthaltenen Logos. Vor einer Weiterverwendung außerhalb des eigenen
Passwortmanagers die Einzellizenz und Markenrichtlinien prüfen. Dieses
Repository steht mit den Markeninhabern nicht in Verbindung.

Diese Sammlung ist eigenständig und enthält keine Dateien aus
`Rhodney/keepass-icons`.
