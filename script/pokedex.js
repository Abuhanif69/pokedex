const loader = document.getElementById('loader')

const poke_container = document.getElementById('poke-container')
const pokemon_count = 150
const colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
}

const main_types = Object.keys(colors)

const fetchPokemons = async () => {
    loader.style.display = 'block'

    const promises = []
    for (let i = 1; i <= pokemon_count; i++) {
        promises.push(getPokemon(i))
    }

    await Promise.all(promises)

    loader.style.display = 'none'
}


const getPokemon = async (id) => {
    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${id}`
        const res = await fetch(url)
        const data = await res.json()
        createPokemonCard(data)
    } catch (error) {
        console.error('Error fetching Pokémon:', error)
    }
}

const createPokemonCard = (pokemon) => {
    const pokemonEl = document.createElement('div')
    pokemonEl.classList.add('pokemon')

    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1)
    const id = pokemon.id.toString().padStart(3, '0')

    const poke_types = pokemon.types.map(type => type.type.name)
    const type = main_types.find(type => poke_types.indexOf(type) > -1)
    const color = colors[type]

    pokemonEl.style.backgroundColor = color

    const pokemoninnerHTML = `
        <div class="img-container">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${pokemon.name}">    
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name">${name}</h3>
            <small class="type">Type: <span>${type}</span></small>
        </div> 
        `

    pokemonEl.innerHTML = pokemoninnerHTML

    poke_container.appendChild(pokemonEl)
}

fetchPokemons()

const search = document.getElementById('search')

search.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase()
    const pokemonEls = document.querySelectorAll('.pokemon')

    pokemonEls.forEach(pokemon => {
        const name = pokemon.querySelector('.name').innerText.toLowerCase()

        if (name.includes(value)) {
            pokemon.style.display = 'block'
        } else {
            pokemon.style.display = 'none'
        }
    })
})
