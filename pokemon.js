
const params = new URLSearchParams(document.location.search);
const id = params.get('id');

let pokemon;

fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then((res) => res.json())
    .then((data) => {
        pokemon = {
            id: data.id,
            name: data.name,
            image: data.sprites.other['official-artwork'].front_default,
            types: data.types.map((t) => t.type.name).join(', '),
            attack: data.stats[1].base_stat,
            ability: data.abilities[0].ability.name,
            height: data.height / 10, // en mètres
            weight: data.weight / 10  // en kilogrammes
        };

        afficherPokemon(pokemon);
    })
    .catch((erreur) => {
        console.error(erreur);
        document.getElementById('pokemon-detail').innerHTML = '<p>Pokémon introuvable</p>';
    });

function afficherPokemon(pokemon) {
    console.log(pokemon)

    html_placeHolder = document.getElementById("pokemon-detail")

    const card = `
       
        <div class="detail" > 
           
            <img class="detail-image" src="${pokemon.image}" alt="${pokemon.name}"> 
  
            <div class="detail-info"> 
                <h1>${pokemon.name}</h1>
                <h2 class="card-title"># ${pokemon.id}</h2>
                <h3>${pokemon.types}</h3>
                <h3>attack: ${pokemon.attack}</h3>
                <h3>capacity: ${pokemon.ability}</h3>
                <button class="favorite-btn">★</button>
            </div>
        </div>
        
       

        `;

   html_placeHolder.insertAdjacentHTML("beforeend", card) ;

}
