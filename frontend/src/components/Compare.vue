<template>
    <div v-if="showComponent" class="compare-select">
        <div class="compare-header">
            <p>{{ !pokemonStore.selectedSecondaryPokemon ? 'Select A Pokemon To Compare' : '' }}</p>
            <div>
                <button v-if="pokemonStore.selectedSecondaryPokemon"
                    @click="pokemonStore.selectedSecondaryPokemon = null">back</button>
                <button @click="pokemonStore.compareMode = false">close</button>
            </div>
        </div>
        <PokemonDetailedCard v-if="pokemonStore.selectedSecondaryPokemon"
            :pokemon="pokemonStore.selectedSecondaryPokemon" :greenBG="pokemonStore.betterPokemon === 'secondary'" />
        <div class="cards" v-else>
            <div class="compare-pokemon" v-for="(pokemon, index) in pokemonStore.pokemons" :key="index"
                @click="pokemonStore.selectedSecondaryPokemon = pokemon">
                <p>#{{ pokemon.id }}</p>
                <h2>{{ pokemon.name }}</h2>
                <img :src="pokemon.sprites.best_front_default || '../pokemon-no-img.png'">
            </div>
        </div>
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';
import PokemonDetailedCard from './PokemonDetailedCard.vue';

export default {
    components: { PokemonDetailedCard },
    data() {
        return {
            pokemonStore: usePokemonsStore(),
            showComponent: false,
        }
    },

    mounted() {
        const timeout = setTimeout(() => {
            this.showComponent = true
        }, 500);
    },
}
</script>

<style scoped>
.compare-select {
    flex: 1;
    padding: .5rem;
    height: calc(100vh - 2rem);
    overflow-y: auto;
    overflow-x: hidden;
    
}

.compare-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: .5rem;
    height: 25px;
}

.compare-header>div {
    display: flex;
    gap: 5px;
    padding: 0 5px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: .5rem;
    margin-bottom: 30px;
}

.compare-pokemon {
    padding: .5rem;
    border: 1px solid black;
    border-radius: .5rem;
    animation: fadeIn .2s ease-in-out;
    background-color: #fff;
    cursor: pointer;
    transition: background-color .2s ease-in-out;
}

.compare-pokemon:hover {
    background-color: #eee;
}

.compare-pokemon>img {
    width: 100%;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>