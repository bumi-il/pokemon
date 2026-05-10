<template>
    <div :style="{ top, left }">
        <img :src="pokemon.sprites?.best_front_default || 'pokemon-no-img.png'" :alt="pokemon.name">
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    data() {
        return {
            pokemonStore: usePokemonsStore(),
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            pokemon: {}
        }
    },

    mounted() {
        this.pokemon = this.pokemonStore.pokemons[Math.floor(Math.random() * this.pokemonStore.pokemons.length)]
    }
}
</script>

<style scoped>
div {
    position: absolute;
    z-index: 100;
    width: 100px;
    height: 100px;
    background-color: #050;
    border-radius: 50%;
    border: 2px solid white;
}

img {
    width: 100%;
    height: 100%;
}
</style>
