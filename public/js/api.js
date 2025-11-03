const API_BASE_URL = 'http://localhost:3000/api';

// Fonctions API génériques
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Une erreur est survenue');
        }

        if (response.status === 204) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// API Pokémon
const PokemonAPI = {
    getAll: () => apiCall('/pokemons'),
    getById: (id) => apiCall(`/pokemons/${id}`),
    create: (nom, lifePoint) => apiCall('/pokemons', {
        method: 'POST',
        body: JSON.stringify({ nom, lifePoint }),
    }),
    update: (id, nom, lifePoint) => apiCall(`/pokemons/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ nom, lifePoint }),
    }),
    delete: (id) => apiCall(`/pokemons/${id}`, {
        method: 'DELETE',
    }),
    apprendreAttaque: (pokemonId, attaqueId) => apiCall(`/pokemons/${pokemonId}/attaques`, {
        method: 'POST',
        body: JSON.stringify({ attaqueId }),
    }),
    retirerAttaque: (pokemonId, attaqueId) => apiCall(`/pokemons/${pokemonId}/attaques/${attaqueId}`, {
        method: 'DELETE',
    }),
    soigner: (id) => apiCall(`/pokemons/${id}/soigner`, {
        method: 'POST',
    }),
};

// API Dresseurs
const DresseurAPI = {
    getAll: () => apiCall('/dresseurs'),
    getById: (id) => apiCall(`/dresseurs/${id}`),
    create: (nom) => apiCall('/dresseurs', {
        method: 'POST',
        body: JSON.stringify({ nom }),
    }),
    update: (id, nom, level, experience) => apiCall(`/dresseurs/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ nom, level, experience }),
    }),
    delete: (id) => apiCall(`/dresseurs/${id}`, {
        method: 'DELETE',
    }),
    ajouterPokemon: (dresseurId, pokemonId) => apiCall(`/dresseurs/${dresseurId}/pokemons`, {
        method: 'POST',
        body: JSON.stringify({ pokemonId }),
    }),
    retirerPokemon: (dresseurId, pokemonId) => apiCall(`/dresseurs/${dresseurId}/pokemons/${pokemonId}`, {
        method: 'DELETE',
    }),
    soignerTousPokemons: (id) => apiCall(`/dresseurs/${id}/soigner`, {
        method: 'POST',
    }),
    gagnerExperience: (id, experience) => apiCall(`/dresseurs/${id}/experience`, {
        method: 'POST',
        body: JSON.stringify({ experience }),
    }),
};

// API Attaques
const AttaqueAPI = {
    getAll: () => apiCall('/attaques'),
    getById: (id) => apiCall(`/attaques/${id}`),
    create: (nom, damage, usageLimit) => apiCall('/attaques', {
        method: 'POST',
        body: JSON.stringify({ nom, damage, usageLimit }),
    }),
    update: (id, nom, damage, usageLimit) => apiCall(`/attaques/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ nom, damage, usageLimit }),
    }),
    delete: (id) => apiCall(`/attaques/${id}`, {
        method: 'DELETE',
    }),
};

// API Combats
const CombatAPI = {
    defiAleatoire: (dresseurId1, dresseurId2) => apiCall('/combats/defi-aleatoire', {
        method: 'POST',
        body: JSON.stringify({ dresseurId1, dresseurId2 }),
    }),
    arene1: (dresseurId1, dresseurId2) => apiCall('/combats/arene1', {
        method: 'POST',
        body: JSON.stringify({ dresseurId1, dresseurId2 }),
    }),
    defiDeterministe: (dresseurId1, dresseurId2) => apiCall('/combats/defi-deterministe', {
        method: 'POST',
        body: JSON.stringify({ dresseurId1, dresseurId2 }),
    }),
    arene2: (dresseurId1, dresseurId2) => apiCall('/combats/arene2', {
        method: 'POST',
        body: JSON.stringify({ dresseurId1, dresseurId2 }),
    }),
};

