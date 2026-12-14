let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));
  
  afficherPokemons(pokemons);
});

function afficherPokemons(pokemons) {
  
  let html_allPokemons = document.getElementById("pokedex");

  while( html_allPokemons.firstChild ) 
    html_allPokemons.removeChild( html_allPokemons.firstChild );

  for (const pokemon of pokemons) {
     const card = `
     <li class="card">
      <a href="pokemon.html?id=${pokemon.id}"> 
        <h2 class="card-title">${pokemon.id}</h2>
        <h3>${pokemon.name}</h3>
        <img src="${pokemon.image}" alt="${pokemon.name}">
        <h3>${pokemon.types}</h3>
        <h3>attack: ${pokemon.attack}</h3>
        <h3>capacity: ${pokemon.ability}</h3>
        <button class="favorite-btn">★</button>
      </a>
    </li>`;

    html_allPokemons.insertAdjacentHTML("beforeend", card) ;
  }
  activerFavoris();
}

function activerFavoris() {
  htlm_allFavorites = document.querySelectorAll(".favorite-btn")
  
  for (const el of htlm_allFavorites) {
    el.addEventListener('click',  function() { el.classList.toggle("is-favorite"); })
  }
}


let html_idSortingButton = document.getElementById("sorting-by-id") ;
let html_nmSortingButton = document.getElementById("sorting-by-name") ;
let html_pwSortingButton = document.getElementById("sorting-by-attack") ;

html_idSortingButton.addEventListener('click', sorting_by_id ) ;
html_nmSortingButton.addEventListener('click', sorting_by_name ) ;
html_pwSortingButton.addEventListener('click', sorting_by_attack ) ;


function sorting_by_id(){ 
  pokemons.sort( (a, b) => a.id - b.id ) ; 
  afficherPokemons(pokemons) ; 
}

function sorting_by_name(){ 
  pokemons.sort( (a, b) => a.name.localeCompare(b.name) ) ; 
  afficherPokemons(pokemons) ;  
}

function sorting_by_attack(){ 
  pokemons.sort( (a, b) => b.attack - a.attack ) ; 
  afficherPokemons(pokemons) ; 
}