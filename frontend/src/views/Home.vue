<template>
    <div>
        <div @click="blokCards = !blokCards">{{ blokCards ? 'card' : 'block' }}</div>
        <div class="pokemons" :style="blokCards && { gridTemplateColumns: '1fr'}">
            <PokemonCard v-for="(pokemon, index) in pokemonsStore.filteredPokemons" :key="index" :pokemon="pokemon" />
        </div>
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';
import PokemonCard from '../components/PokemonCard.vue';
export default {
    components: { PokemonCard },
    data() {
        return {
            pokemonsStore: usePokemonsStore(),
            blokCards: false,
        }
    },

    created() {
        this.pokemonsStore.compareMode = false
        this.pokemonsStore.selectedMainPokemon = null
        this.pokemonsStore.selectedSecondaryPokemon = null
        this.pokemonsStore.showCompareStats = false
    },

    computed: {

    },
}
</script>

<style scoped>
.pokemons {
    padding: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
}
</style>