# Dokumentation: js.js

## Übersicht

Diese Datei steuert die Hauptfunktionen der Pokémon-Webseite:

- Pokémon-Liste anzeigen und filtern
- Pokémon nach Typ filtern
- Zufälliges Pokémon anzeigen
- Einzelnes Pokémon anzeigen (Detailansicht)

## Globale Variablen

- `typeColors`: Ein Objekt, das jedem Pokémon-Typ eine Farbe zuweist (für Badges).
- `allPokemon`: Ein Array, das alle geladenen Gen-1-Pokémon speichert.

## Hilfsfunktionen

- `capitalize(word)`: Gibt das Wort mit großem Anfangsbuchstaben zurück.
- `setText(id, text)`: Setzt den Text-Inhalt eines Elements mit der angegebenen ID.
- `setImage(id, src, alt)`: Setzt das Bild (src und alt) eines Elements mit der angegebenen ID.

## Hauptfunktionen

### `fetchGen1Pokemon()`

- Holt alle 151 Gen-1-Pokémon von der PokéAPI.
- Speichert sie in `allPokemon`.
- Ruft `renderPokemonList()` und `populateTypeFilter()` auf.

### `renderPokemonList(pokemonList)`

- Zeigt eine Liste von Pokémon als Karten an.
- Jede Karte zeigt das Bild, den Namen und die Typen (als farbige Badges).
- Klick auf eine Karte führt zur Detailseite (`singlepokemon.html?name=...`).

### `populateTypeFilter()`

- Füllt das Dropdown-Menü mit allen verfügbaren Typen.
- Ermöglicht das Filtern der Liste nach Typ.
- "Filter löschen" zeigt wieder alle Pokémon an.

## Zufalls-Pokémon

### `getRandomPokemon()`

- Holt ein zufälliges Gen-1-Pokémon.
- Zeigt Bild, Name und Typen an.
- Button ist während des Ladens deaktiviert (Cooldown).

## Einzelnes Pokémon (Detailansicht)

### `loadSinglePokemon()`

- Holt den Namen aus der URL (`?name=...`).
- Lädt die Daten des Pokémon von der PokéAPI.
- Zeigt das Bild und den Namen an.
- Holt die Beschreibung (Flavor Text) aus der Spezies-API und zeigt sie an.
- Wird nur auf der Seite `singlepokemon.html` automatisch ausgeführt.

## Event Listener

`DOMContentLoaded`:

- Ruft auf normalen Seiten `fetchGen1Pokemon()` auf.
- Ruft auf der Detailseite `loadSinglePokemon()` auf (nur wenn die URL mit `singlepokemon.html` endet).
