# Pokémon API Website

School project: a small website about the first-generation Pokémon. All data comes live from the [PokéAPI](https://pokeapi.co). The site itself is in German.

> **Note:** This is an early school project from my 2nd year at HTL Spengergasse (2024/25), when we were just learning HTML, CSS and JavaScript. It's left as it was handed in, so the code and design are still beginner-level.

![Pokémon list](docs/pokemon-list.png)

## Features

- **Home:** shows a random Pokémon at the press of a button, with a short cooldown so you can't spam the API.
- **Pokémon list:** all 151 Gen 1 Pokémon as cards, with their types as colored badges, plus a filter by type.
- **Detail page:** click a card to see that Pokémon with its Pokédex description (from the species endpoint).
- **Impressum / disclaimer page.**

## Built with

- HTML, CSS, [Bootstrap 5](https://getbootstrap.com) and Bootstrap Icons (from a CDN)
- Plain JavaScript with `fetch`, no framework, all in `js/js.js`

## Run it

No build step. Open `index.html` in a browser; you need internet for the PokéAPI data.

## Docs

- [`docs/js-dokumentation.md`](docs/js-dokumentation.md): what every function in `js.js` does (German)
- [`docs/wireframe.png`](docs/wireframe.png): my first sketch of the home page

---

Pokémon is a trademark of Nintendo, Creatures and Game Freak. This is a school project and not affiliated with them.
