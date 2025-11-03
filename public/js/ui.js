// Gestion des onglets
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        // Désactiver tous les onglets
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Activer l'onglet sélectionné
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Charger les données au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
    loadPokemons();
    loadDresseurs();
    loadAttaques();
    loadDresseursForCombat();
});

// ========== POKÉMON ==========
async function loadPokemons() {
    try {
        const pokemons = await PokemonAPI.getAll();
        const container = document.getElementById('pokemon-list');
        container.innerHTML = '';

        if (pokemons.length === 0) {
            container.innerHTML = '<p class="loading">Aucun Pokémon trouvé</p>';
            return;
        }

        pokemons.forEach(pokemon => {
            const card = createPokemonCard(pokemon);
            container.appendChild(card);
        });

        // Mettre à jour les selects
        updateSelect('pokemon-select-attaque', pokemons, 'nom', 'id');
        updateSelect('pokemon-select-dresseur', pokemons, 'nom', 'id');
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

function createPokemonCard(pokemon) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>${pokemon.nom}</h3>
        <p><strong>PV:</strong> ${pokemon.lifePoint} / ${pokemon.lifePointMax}</p>
        <p><strong>ID:</strong> ${pokemon.id}</p>
        ${pokemon.attaques && pokemon.attaques.length > 0 ? `
            <p><strong>Attaques (${pokemon.attaques.length}/4):</strong></p>
            <div>
                ${pokemon.attaques.map(attaque => 
                    `<span class="badge badge-blue">${attaque.nom} (${attaque.damage} dmg, ${attaque.usageCount}/${attaque.usageLimit})</span>`
                ).join('')}
            </div>
        ` : '<p>Aucune attaque</p>'}
        <div class="card-actions">
            <button class="btn-soigner" onclick="soignerPokemon(${pokemon.id})">Soigner</button>
            <button class="btn-delete" onclick="deletePokemon(${pokemon.id})">Supprimer</button>
        </div>
    `;
    return card;
}

document.getElementById('pokemon-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const nom = document.getElementById('pokemon-nom').value;
        const lifePoint = parseInt(document.getElementById('pokemon-life').value);
        await PokemonAPI.create(nom, lifePoint);
        showToast('success', 'Pokémon créé', `Le Pokémon ${nom} a été créé avec succès !`);
        document.getElementById('pokemon-form').reset();
        loadPokemons();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

document.getElementById('pokemon-attaque-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const pokemonId = parseInt(document.getElementById('pokemon-select-attaque').value);
        const attaqueId = parseInt(document.getElementById('attaque-select-pokemon').value);
        await PokemonAPI.apprendreAttaque(pokemonId, attaqueId);
        showToast('success', 'Attaque apprise', 'L\'attaque a été apprise avec succès !');
        loadPokemons();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

async function soignerPokemon(id) {
    try {
        await PokemonAPI.soigner(id);
        showToast('success', 'Pokémon soigné', 'Le Pokémon a été soigné et toutes ses attaques ont été réinitialisées !');
        loadPokemons();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

async function deletePokemon(id) {
    const confirmed = await showModal('Supprimer un Pokémon', 'Êtes-vous sûr de vouloir supprimer ce Pokémon ? Cette action est irréversible.');
    if (!confirmed) return;
    try {
        await PokemonAPI.delete(id);
        showToast('success', 'Pokémon supprimé', 'Le Pokémon a été supprimé avec succès.');
        loadPokemons();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

// ========== DRESSEURS ==========
async function loadDresseurs() {
    try {
        const dresseurs = await DresseurAPI.getAll();
        const container = document.getElementById('dresseur-list');
        container.innerHTML = '';

        if (dresseurs.length === 0) {
            container.innerHTML = '<p class="loading">Aucun dresseur trouvé</p>';
            return;
        }

        dresseurs.forEach(dresseur => {
            const card = createDresseurCard(dresseur);
            container.appendChild(card);
        });

        updateSelect('dresseur-select', dresseurs, 'nom', 'id');
        updateSelect('dresseur1-select', dresseurs, 'nom', 'id');
        updateSelect('dresseur2-select', dresseurs, 'nom', 'id');
        updateSelect('dresseur1-arene1', dresseurs, 'nom', 'id');
        updateSelect('dresseur2-arene1', dresseurs, 'nom', 'id');
        updateSelect('dresseur1-deterministe', dresseurs, 'nom', 'id');
        updateSelect('dresseur2-deterministe', dresseurs, 'nom', 'id');
        updateSelect('dresseur1-arene2', dresseurs, 'nom', 'id');
        updateSelect('dresseur2-arene2', dresseurs, 'nom', 'id');
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

function createDresseurCard(dresseur) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>${dresseur.nom}</h3>
        <p><strong>Niveau:</strong> ${dresseur.level}</p>
        <p><strong>Expérience:</strong> ${dresseur.experience} / 10</p>
        <p><strong>ID:</strong> ${dresseur.id}</p>
        ${dresseur.pokemons && dresseur.pokemons.length > 0 ? `
            <p><strong>Pokémon (${dresseur.pokemons.length}):</strong></p>
            <div>
                ${dresseur.pokemons.map(pokemon => 
                    `<span class="badge badge-yellow">${pokemon.nom} (${pokemon.lifePoint}/${pokemon.lifePointMax} PV)</span>`
                ).join('')}
            </div>
        ` : '<p>Aucun Pokémon</p>'}
        <div class="card-actions">
            <button class="btn-soigner" onclick="soignerDresseur(${dresseur.id})">Soigner tous les Pokémon</button>
            <button class="btn-delete" onclick="deleteDresseur(${dresseur.id})">Supprimer</button>
        </div>
    `;
    return card;
}

document.getElementById('dresseur-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const nom = document.getElementById('dresseur-nom').value;
        await DresseurAPI.create(nom);
        showToast('success', 'Dresseur créé', `Le dresseur ${nom} a été créé avec succès !`);
        document.getElementById('dresseur-form').reset();
        loadDresseurs();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

document.getElementById('dresseur-pokemon-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const dresseurId = parseInt(document.getElementById('dresseur-select').value);
        const pokemonId = parseInt(document.getElementById('pokemon-select-dresseur').value);
        await DresseurAPI.ajouterPokemon(dresseurId, pokemonId);
        showToast('success', 'Pokémon ajouté', 'Le Pokémon a été ajouté au dresseur avec succès !');
        loadDresseurs();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

async function soignerDresseur(id) {
    try {
        await DresseurAPI.soignerTousPokemons(id);
        showToast('success', 'Tous les Pokémon soignés', 'Tous les Pokémon du dresseur ont été soignés et leurs attaques réinitialisées !');
        loadDresseurs();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

async function deleteDresseur(id) {
    const confirmed = await showModal('Supprimer un Dresseur', 'Êtes-vous sûr de vouloir supprimer ce dresseur ? Cette action est irréversible.');
    if (!confirmed) return;
    try {
        await DresseurAPI.delete(id);
        showToast('success', 'Dresseur supprimé', 'Le dresseur a été supprimé avec succès.');
        loadDresseurs();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

// ========== ATTAQUES ==========
async function loadAttaques() {
    try {
        const attaques = await AttaqueAPI.getAll();
        const container = document.getElementById('attaque-list');
        container.innerHTML = '';

        if (attaques.length === 0) {
            container.innerHTML = '<p class="loading">Aucune attaque trouvée</p>';
            return;
        }

        attaques.forEach(attaque => {
            const card = createAttaqueCard(attaque);
            container.appendChild(card);
        });

        updateSelect('attaque-select-pokemon', attaques, 'nom', 'id');
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

async function loadAttaquesForPokemon() {
    await loadAttaques();
}

function createAttaqueCard(attaque) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>${attaque.nom}</h3>
        <p><strong>Dégâts:</strong> ${attaque.damage}</p>
        <p><strong>Usage:</strong> ${attaque.usageCount || 0} / ${attaque.usageLimit}</p>
        <p><strong>ID:</strong> ${attaque.id}</p>
        <div class="card-actions">
            <button class="btn-delete" onclick="deleteAttaque(${attaque.id})">Supprimer</button>
        </div>
    `;
    return card;
}

document.getElementById('attaque-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const nom = document.getElementById('attaque-nom').value;
        const damage = parseInt(document.getElementById('attaque-damage').value);
        const usageLimit = parseInt(document.getElementById('attaque-usage').value);
        await AttaqueAPI.create(nom, damage, usageLimit);
        showToast('success', 'Attaque créée', `L'attaque ${nom} a été créée avec succès !`);
        document.getElementById('attaque-form').reset();
        loadAttaques();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

async function deleteAttaque(id) {
    const confirmed = await showModal('Supprimer une Attaque', 'Êtes-vous sûr de vouloir supprimer cette attaque ? Cette action est irréversible.');
    if (!confirmed) return;
    try {
        await AttaqueAPI.delete(id);
        showToast('success', 'Attaque supprimée', 'L\'attaque a été supprimée avec succès.');
        loadAttaques();
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
}

// ========== COMBATS ==========
async function loadDresseursForCombat() {
    await loadDresseurs();
}

document.getElementById('combat-aleatoire-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const dresseurId1 = parseInt(document.getElementById('dresseur1-select').value);
        const dresseurId2 = parseInt(document.getElementById('dresseur2-select').value);
        const result = await CombatAPI.defiAleatoire(dresseurId1, dresseurId2);
        displayCombatResult(result);
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

document.getElementById('arene1-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const dresseurId1 = parseInt(document.getElementById('dresseur1-arene1').value);
        const dresseurId2 = parseInt(document.getElementById('dresseur2-arene1').value);
        const result = await CombatAPI.arene1(dresseurId1, dresseurId2);
        displayAreneResult(result);
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

document.getElementById('combat-deterministe-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const dresseurId1 = parseInt(document.getElementById('dresseur1-deterministe').value);
        const dresseurId2 = parseInt(document.getElementById('dresseur2-deterministe').value);
        const result = await CombatAPI.defiDeterministe(dresseurId1, dresseurId2);
        displayCombatResult(result);
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

document.getElementById('arene2-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        const dresseurId1 = parseInt(document.getElementById('dresseur1-arene2').value);
        const dresseurId2 = parseInt(document.getElementById('dresseur2-arene2').value);
        const result = await CombatAPI.arene2(dresseurId1, dresseurId2);
        displayArene2Result(result);
    } catch (error) {
        showToast('error', 'Erreur', error.message);
    }
});

function displayCombatResult(result) {
    const container = document.getElementById('combat-result');
    container.innerHTML = `
        <h3>Résultat du Combat</h3>
        <div class="winner">🏆 Gagnant: ${result.gagnant}</div>
        <p><strong>Pokémon 1:</strong> ${result.pokemon1} (${result.pvFinal1} PV restants)</p>
        <p><strong>Pokémon 2:</strong> ${result.pokemon2} (${result.pvFinal2} PV restants)</p>
        <p><strong>Tours:</strong> ${result.tours}</p>
        ${result.historique ? `
            <div class="historique">
                <h4>Historique du combat:</h4>
                ${result.historique.map(h => `<p>${h}</p>`).join('')}
            </div>
        ` : ''}
    `;
}

function displayAreneResult(result) {
    const container = document.getElementById('combat-result');
    container.innerHTML = `
        <h3>Résultat de l'Arène 1</h3>
        <div class="winner">🏆 Gagnant Final: ${result.gagnantFinal}</div>
        <p><strong>Victoires Dresseur 1:</strong> ${result.victoiresDresseur1}</p>
        <p><strong>Victoires Dresseur 2:</strong> ${result.victoiresDresseur2}</p>
        <p><strong>Niveau Final Dresseur 1:</strong> ${result.niveauFinalDresseur1} (Exp: ${result.experienceFinaleDresseur1})</p>
        <p><strong>Niveau Final Dresseur 2:</strong> ${result.niveauFinalDresseur2} (Exp: ${result.experienceFinaleDresseur2})</p>
        <p><strong>Total de combats:</strong> ${result.totalCombats}</p>
    `;
}

function displayArene2Result(result) {
    const container = document.getElementById('combat-result');
    container.innerHTML = `
        <h3>Résultat de l'Arène 2</h3>
        <div class="winner">🏆 Gagnant Final: ${result.gagnantFinal || 'Match nul'}</div>
        <p><strong>Combats effectués:</strong> ${result.combatsEffectues}</p>
        <p><strong>Pokémon vivants Dresseur 1:</strong> ${result.dresseur1PokemonsVivants}</p>
        <p><strong>Pokémon vivants Dresseur 2:</strong> ${result.dresseur2PokemonsVivants}</p>
    `;
}

// ========== UTILITAIRES ==========
function updateSelect(selectId, items, labelField, valueField) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    const currentValue = select.value;
    select.innerHTML = '<option value="">-- Sélectionner --</option>';
    
    items.forEach(item => {
        const option = document.createElement('option');
        option.value = item[valueField];
        option.textContent = item[labelField];
        select.appendChild(option);
    });
    
    if (currentValue) {
        select.value = currentValue;
    }
}

function showError(containerId, message) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `<div class="error">❌ ${message}</div>`;
    }
}

// ========== MODALE MODERNE ==========
function showModal(title, message) {
    return new Promise((resolve) => {
        const overlay = document.getElementById('modal-overlay');
        const modalTitle = document.getElementById('modal-title');
        const modalMessage = document.getElementById('modal-message');
        const confirmBtn = document.getElementById('modal-confirm-btn');

        modalTitle.textContent = title;
        modalMessage.textContent = message;
        
        overlay.classList.add('show');

        const handleConfirm = () => {
            closeModal();
            resolve(true);
        };

        const handleCancel = () => {
            closeModal();
            resolve(false);
        };

        confirmBtn.onclick = handleConfirm;
        
        // Fermer en cliquant sur l'overlay
        overlay.onclick = (e) => {
            if (e.target === overlay) {
                handleCancel();
            }
        };

        // Fermer avec Échap
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                handleCancel();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('show');
}

// ========== TOAST NOTIFICATIONS ==========
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;

    container.appendChild(toast);

    // Animation d'entrée
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 10);

    // Suppression automatique après 5 secondes
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

function showSuccess(message) {
    showToast('success', 'Succès', message);
}

// Fonctions pour les boutons inline
window.soignerPokemon = soignerPokemon;
window.deletePokemon = deletePokemon;
window.soignerDresseur = soignerDresseur;
window.deleteDresseur = deleteDresseur;
window.deleteAttaque = deleteAttaque;
window.closeModal = closeModal;

