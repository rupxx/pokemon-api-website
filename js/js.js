const typeColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD'
};

let allPokemon = [];

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

async function fetchGen1Pokemon() {
  const container = document.getElementById('pokemonContainer');
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
  const data = await res.json();

  const promises = data.results.map(async (pokemon) => {
    const pokeRes = await fetch(pokemon.url);
    const pokeData = await pokeRes.json();
    return {
      name: pokeData.name,
      sprite: pokeData.sprites.front_default,
      id: pokeData.id,
      types: pokeData.types.map(t => t.type.name)
    };
  });

  allPokemon = await Promise.all(promises);
  renderPokemonList(allPokemon);
  populateTypeFilter();
}

function renderPokemonList(pokemonList) {
  const container = document.getElementById('pokemonContainer');
  container.innerHTML = '';

  pokemonList.forEach(pokemon => {
    const card = document.createElement('a');
    card.className = 'pokemon card p-2 text-center';
    card.style.width = '120px';
    card.style.cursor = 'pointer';
    card.style.textDecoration = 'none';
    card.style.color = 'inherit';
    card.href = `singlepokemon.html?name=${pokemon.name}`;

    let typeHTML = pokemon.types.map(type =>
      `<span class="badge" style="background-color: ${typeColors[type] || '#777'}">${capitalize(type)}</span>`
    ).join(' ');

    card.innerHTML = `
      <img src="${pokemon.sprite}" alt="${capitalize(pokemon.name)}" />
      <div><strong>${capitalize(pokemon.name)}</strong></div>
      <div class="mt-1">${typeHTML}</div>
    `;
    container.appendChild(card);
  });
}

function populateTypeFilter() {
  const select = document.getElementById('typeFilter');
  select.innerHTML = '<option value="">-- Typ auswählen --</option>'; // reset

  const uniqueTypes = new Set();
  allPokemon.forEach(p => p.types.forEach(t => uniqueTypes.add(t)));

  [...uniqueTypes].sort().forEach(type => {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = capitalize(type);
    option.style.backgroundColor = typeColors[type];
    option.style.color = 'white';
    select.appendChild(option);
  });

  select.addEventListener('change', () => {
    const selectedType = select.value;
    if (selectedType === '') {
      renderPokemonList(allPokemon);
    } else {
      const filtered = allPokemon.filter(p => p.types.includes(selectedType));
      renderPokemonList(filtered);
    }
  });

  document.getElementById('clearFilter').addEventListener('click', () => {
    select.value = '';
    renderPokemonList(allPokemon);
  });
}


document.addEventListener('DOMContentLoaded', () => {
  fetchGen1Pokemon();
});

async function getRandomPokemon() {
  const btn = document.getElementById("randomizer-btn");
  btn.disabled = true;
  btn.textContent = "Loading...";
  try {
    // Only Gen 1 (IDs 1-151)
    const randomId = Math.floor(Math.random() * 151) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    if (!response.ok) throw new Error("Failed to fetch Pokémon.");
    const data = await response.json();

    // Image
    const imageUrl = data.sprites.other["official-artwork"].front_default || data.sprites.front_default;
    const pokemonImage = document.getElementById("pokemon-image");
    pokemonImage.src = imageUrl;
    pokemonImage.alt = data.name;

    // Name
    const pokemonName = document.getElementById("pokemon-name");
    pokemonName.textContent = capitalize(data.name);

    // Types
    const typeContainer = document.getElementById("pokemon-types");
    typeContainer.innerHTML = "";  // Clear previous types
    data.types.forEach(t => {
      const typeSpan = document.createElement("span");
      typeSpan.className = "badge mx-1";
      typeSpan.textContent = capitalize(t.type.name);
      typeSpan.style.backgroundColor = typeColors[t.type.name] || "#777";
      typeSpan.style.color = "white";
      typeContainer.appendChild(typeSpan);
    });
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
    alert("Failed to load a Pokémon. Try again.");
  } finally {
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "Randomize!";
    }, 250); // 0.25 second cooldown
  }
}



function setText(id, text) {
  var el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setImage(id, src, alt) {
  var el = document.getElementById(id);
  if (el) {
    el.src = src;
    el.alt = alt;
  }
}

function loadSinglePokemon() {
  var params = new URLSearchParams(window.location.search);
  var name = params.get('name');
  if (!name) {
    setText('pokemon-title', "No Pokémon selected.");
    setText('pokemon-description', "");
    return;
  }

  fetch('https://pokeapi.co/api/v2/pokemon/' + name.toLowerCase())
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      var imgUrl = data.sprites.other["official-artwork"].front_default || data.sprites.front_default;
      setImage('pokemon-image', imgUrl, data.name);
      setText('pokemon-title', capitalize(data.name));

      fetch(data.species.url)
        .then(function(res) { return res.json(); })
        .then(function(speciesData) {
          var entry = null;
          for (var i = 0; i < speciesData.flavor_text_entries.length; i++) {
            if (speciesData.flavor_text_entries[i].language.name === 'en') {
              entry = speciesData.flavor_text_entries[i].flavor_text;
              break;
            }
          }
          setText('pokemon-description', entry ? entry.replace(/\f/g, ' ') : "No description.");
        });
    })
    .catch(function() {
      setText('pokemon-title', "Error loading Pokémon.");
      setText('pokemon-description', "");
    });
}

if (window.location.pathname.endsWith('singlepokemon.html')) {
  document.addEventListener('DOMContentLoaded', loadSinglePokemon);
}








