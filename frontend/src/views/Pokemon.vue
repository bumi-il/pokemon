<template>
    <div class="pokemon-page">
        <CompareStats />
        <div class="btns">
            <button v-if="!pokemonStore.compareMode && !pokemonStore.chatMode" @click="handleChat">Chat</button>
            <button v-if="!pokemonStore.compareMode && !pokemonStore.chatMode" @click="handleCompare">Compare</button>
        </div>
        <button v-if="pokemonStore.bothPokemonsSelected && !pokemonStore.showCompareStats"
            @click="pokemonStore.showCompareStats = true" class="btn-stats">Stats</button>
        <div class="pokemons-info">
            <div :class="pokemonStore.compareMode || pokemonStore.chatMode ? 'main-pokemon compare' : 'main-pokemon'">
                <PokemonDetailedCard :pokemon="pokemonStore.selectedMainPokemon" />
            </div>
            <Compare v-if="pokemonStore.compareMode" />
            <Chat v-if="pokemonStore.chatMode" />
        </div>
    </div>
</template>

<script>
import Chat from '@/components/Chat.vue';
import Compare from '@/components/Compare.vue';
import CompareStats from '@/components/CompareStats.vue';
import PokemonDetailedCard from '@/components/PokemonDetailedCard.vue';
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    components: { Compare, PokemonDetailedCard, CompareStats, Chat },

    data() {
        return {
            pokemonStore: usePokemonsStore(),
        }
    },

    mounted() {
        window.scrollTo(0, 0)
        document.body.style.overflow = 'hidden'
    },

    unmounted() {
        document.body.style.overflow = 'auto'
    },

    created() {
        this.pokemonStore.filters.userInput = ''
        this.pokemonStore.selectedMainPokemon = this.pokemonStore.pokemons.find((pokemon) => pokemon.id == this.$route.params.id)
    },

    methods: {
        handleCompare() {
            this.pokemonStore.compareMode = true
            this.pokemonStore.selectedSecondaryPokemon = null
        },

        handleChat() {
            this.pokemonStore.chatMode = true
        }
    },
}
</script>

<style scoped>
.pokemon-page {
    /* min-height: 100vh; */
    position: relative;
}

.pokemons-info {
    display: flex;
}

.btns {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: flex;
    gap: 1rem;
}

.btn-stats {
    position: absolute;
    top: 1rem;
    left: 50%;
    transform: translateX(-50%);
}

.main-pokemon {
    width: 100vw;
    transition: width .5s ease-in-out;
    padding: .5rem;
    padding-top: calc(25px + 1rem);
    height: calc(100vh - 2rem);
    overflow-y: auto;
    overflow-x: hidden;
    direction: rtl;
}

.compare {
    border-right: 2px dashed #050;
    width: 50vw;
    animation: bounceLeft .5s ease-in-out;
}

@keyframes bounceLeft {
    0% {
        width: 100vw;
    }

    50% {
        width: 49.9vw;
    }

    75% {
        width: 55vw;
    }

    100% {
        width: 49.9vw;
    }
}
</style>
