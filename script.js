document.addEventListener('DOMContentLoaded', () => {

    const searchButton = document.getElementById('search-button');
    const pokemonInput = document.getElementById('pokemon-input');
    const pokemonInfoDiv = document.getElementById('pokemon-info');
    const historyList = document.getElementById('history-list');

    // HISTÓRICO (Limpa ao recarregar a página)
    const searchHistory = [];

    searchButton.addEventListener('click', () => {
        const pokemonNameOrId = pokemonInput.value.toLowerCase().trim();
        
        if (pokemonNameOrId) {
            fetchPokemon(pokemonNameOrId);
        } else {
            pokemonInfoDiv.innerHTML = '<p>Por favor, digite o nome ou ID do Pokémon.</p>';
        }
    });

    async function fetchPokemon(query) {

        pokemonInfoDiv.innerHTML = '<p>Carregando...</p>';
        
        try {
            const apiUrl = `https://pokeapi.co/api/v2/pokemon/${query}`;
            const response = await fetch(apiUrl);

            if (!response.ok) throw new Error('Pokémon não encontrado!');

            const data = await response.json();

            // ADICIONAR AO HISTÓRICO
            addToHistory(data.name);

            displayPokemon(data);

        } catch (error) {
            pokemonInfoDiv.innerHTML = `<p class="text-danger">Erro: ${error.message}</p>`;
        }
    }

    // Exibir dados do Pokémon
    function displayPokemon(pokemon) {
        const types = pokemon.types
            .map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1))
            .join(', ');

        pokemonInfoDiv.innerHTML = `
            <h2 class="text-primary text-center text-capitalize">${pokemon.name} (#${pokemon.id})</h2>
            <img src="${pokemon.sprites.front_default}" class="d-block mx-auto" alt="${pokemon.name}">
            <p><strong>Tipo(s):</strong> ${types}</p>
            <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
        `;
    }

    // -------------------------
    // HISTÓRICO
    // -------------------------

    function addToHistory(name) {
        if (!searchHistory.includes(name)) {
            searchHistory.push(name);
        }
        displayHistory();
    }

    function displayHistory() {
        historyList.innerHTML = "";

        searchHistory.forEach(pokemonName => {
            const li = document.createElement("li");
            li.className = "list-group-item list-group-item-action text-capitalize";
            li.style.cursor = "pointer";
            li.textContent = pokemonName;

            // CLICAR REFAZ A BUSCA
            li.addEventListener("click", () => {
                fetchPokemon(pokemonName.toLowerCase());
            });

            historyList.appendChild(li);
        });
    }

});
