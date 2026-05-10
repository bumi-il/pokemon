<template>
    <div @click="handleRouteChange" class="pokemon-card">
        <div>
            <p>#{{ pokemon.id }}</p>
            <div class="symbols">
                <p class="chat" @click.stop="handleChat"
                    :style="pokemonStore.pokemonsWithChat.includes(pokemon.id) && { backgroundColor: '#cfc' }">💬</p>
                <p class="like" @click.stop="handleLike" :style="pokemon.liked && { backgroundColor: '#cfc' }">👍</p>
            </div>
        </div>
        <h2>{{ pokemon.name }}</h2>
        <img :src="pokemon.sprites.best_front_default || 'pokemon-no-img.png'" :alt="pokemon.name">
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    props: ['pokemon'],

    data() {
        return {
            pokemonStore: usePokemonsStore(),
        }
    },

    methods: {
        handleLike() {
            if (this.pokemon.liked) {
                this.pokemonStore.unLike(this.pokemon.id)
            } else {
                this.pokemonStore.like(this.pokemon.id)
            }
        },

        handleChat() {
            this.pokemonStore.chatMode = true
            this.handleRouteChange()
        },

        handleRouteChange() {
            this.$router.push('/pokemon/' + this.pokemon.id)
        }
    },

    created() {

    },
}
</script>

<style scoped>
.pokemon-card {
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
    padding: 1rem;
    border-radius: 1rem;
    border: 2px solid transparent;
    transition: border 0.2s ease-in-out;
    color: black;
    text-decoration: none;
    cursor: pointer;
}

.pokemon-card:hover {
    border: 2px solid #050;
}

.pokemon-card>div {
    display: flex;
    justify-content: space-between;
}

.symbols {
    display: flex;
    gap: 5px;
}

.chat {
    background-color: #ccc;
    border-radius: .5rem;
    padding: .2rem;
}

.like {
    background-color: #ccc;
    border-radius: .5rem;
    padding: .2rem;
    scale: 1;
    transition: scale .1s ease-in-out;
}

.like:hover {
    scale: 1.1;
}

.pokemon-card>img {
    width: 100%;
}
</style>
