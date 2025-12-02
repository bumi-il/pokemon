<template>
    <div class="favorites">
        <PokemonCard v-for="(pokemon, index) in pokemonStore.favorites" :key="index" :pokemon="pokemon" />
    </div>
</template>

<script>
import PokemonCard from '@/components/PokemonCard.vue';
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    components: { PokemonCard },

    data() {
        return {
            pokemonStore: usePokemonsStore(),
        }
    },
}
</script>

<style scoped>
.favorites {
    padding: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
}
</style>