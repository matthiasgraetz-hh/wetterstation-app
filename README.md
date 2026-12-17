# Wetterstation

Persönliche Wetterstation als installierbare Web-App:

- Stationsmodell wie auf synoptischen Wetterkarten: Bedeckung in Achteln, Windfiedern, Wettersymbol (ww), Druck und Drucktendenz
- Wolkenstockwerke (tief, mittel, hoch) und ein Vertikalschnitt über 24 Stunden
- Wolkengattungen C<sub>L</sub>, C<sub>M</sub>, C<sub>H</sub>, aus dem Modellprofil diagnostiziert, mit WMO-Symbolen
- Regenradar des DWD mit Animation (letzte Stunde und 2 h Vorhersage)
- Skew-T-Diagramm aus dem Modellprofil
- Ausblick auf die nächsten drei Stunden und fünf Nächte, mit Hinweisen zur Sternbeobachtung und Rotlicht-Modus

## Installieren auf Android

1. Die Adresse der Seite in Chrome öffnen.
2. Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

Ohne Netz zeigt die App die zuletzt geladenen Daten.

## Daten und Quellen

- Wetterdaten: [Open-Meteo](https://open-meteo.com) (CC BY 4.0), ohne API-Schlüssel
- Ortssuche: Open-Meteo Geocoding
- Regenradar: Datenbasis Deutscher Wetterdienst (Kartendienst maps.dwd.de)
- Wolkensymbole: World Weather Symbols der OGC MetOcean DWG (CC BY 4.0), über die Schrift der Python-Bibliothek MetPy

Diese Seite ist eine reine Ausgabe. Entwickelt wird in einem separaten Repository.
