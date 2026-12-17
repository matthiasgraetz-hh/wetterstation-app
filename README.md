# Wetterstation

Persönliche Wetterstation als installierbare Web-App:

- Stationsmodell wie auf synoptischen Wetterkarten: Bedeckung in Achteln, Windfiedern, Wettersymbol (ww), Druck und Drucktendenz
- Wolkenstockwerke (tief, mittel, hoch) und ein Vertikalschnitt über 24 Stunden
- Wolkengattungen C<sub>L</sub>, C<sub>M</sub>, C<sub>H</sub>, aus dem Modellprofil diagnostiziert, mit WMO-Symbolen
- Ausblick auf die nächsten drei Stunden und die Nacht, mit Hinweisen zur Sternbeobachtung

## Installieren auf Android

1. Die Adresse der Seite in Chrome öffnen.
2. Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

Ohne Netz zeigt die App die zuletzt geladenen Daten.

## Daten und Quellen

- Wetterdaten: [Open-Meteo](https://open-meteo.com) (CC BY 4.0), ohne API-Schlüssel
- Ortssuche: Open-Meteo Geocoding
- Wolkensymbole: World Weather Symbols der OGC MetOcean DWG (CC BY 4.0), über die Schrift der Python-Bibliothek MetPy

Diese Seite ist eine reine Ausgabe. Entwickelt wird in einem separaten Repository.
