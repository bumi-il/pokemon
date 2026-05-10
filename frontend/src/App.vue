<template>
    <div class="app">
        <header>
            <component :is="componentName"></component>
            <div class="links">
                <RouterLink to="/favorites">Favorites</RouterLink>
                <RouterLink to="/about">About</RouterLink>
            </div>
            <RouterLink class="header-name" to="/">Pokemon Lib</RouterLink>
        </header>
        <CatchMe v-if="pokemonsLoaded" />
        <router-view v-if="pokemonsLoaded"></router-view>
        <div v-else>Loading...</div>
    </div>
</template>

<script>
import Back from './components/Back.vue';
import CatchMe from './components/CatchMe.vue';
import Filters from './components/Filters.vue';
import { usePokemonsStore } from './stores/Pokemons';

export default {
    components: { Filters, Back, CatchMe },

    data() {
        return {
            pokemonStore: usePokemonsStore()
        }
    },

    created() {
        const getData = async () => {
            await this.pokemonStore.getAllPokemons()
            await this.pokemonStore.getAllPokemonsThatHaveCats()
        }

        getData()
    },

    methods: {

    },

    computed: {
        componentName() {
            if (this.$route.path === '/') {
                return Filters
            }
            return Back
        },

        pokemonsLoaded() {
            return this.pokemonStore.pokemons !== null
        }
    },
}
</script>

<style scoped>
.app {
    position: relative;
}

header {
    background-color: #050;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    position: sticky;
    top: 0;
    z-index: 1;
}

header>a {
    text-decoration: none;
    color: white;
}

.links {
    margin: 0 10px;
    padding: 5px 10px;
    border-radius: 2rem;
    font-size: 20px;
    border: 2px solid white;
    flex-grow: 1;
    display: flex;
    justify-content: space-around;
}

.links>a {
    text-decoration: none;
    color: white;
}

.header-name {
    font-size: 30px;
    font-weight: bold;
    letter-spacing: 5px;
    text-align: right;
}
</style>
