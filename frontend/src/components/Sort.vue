<template>
    <div class="sorts-cont" @click.stop>
        <p @click="showSorts = !showSorts">Sort</p>
        <div v-if="showSorts" class="sorts">
            <div v-for="(sortType, index) in Object.keys(pokemonStore.sorts)" :key="index"
                @click="pokemonStore.sortType = sortType">
                <span>{{ sortType }}</span>
            </div>
        </div>
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    data() {
        return {
            pokemonStore: usePokemonsStore(),
            showSorts: false,
        }
    },

    mounted() {
        document.body.addEventListener('click', () => this.showSorts = false)
    },

    unmounted() {
        document.body.removeEventListener('click', () => { })
    },
}
</script>

<style scoped>
.sorts-cont {
    position: relative;
}

.sorts-cont>p {
    color: white;
    text-decoration: underline;
    border: 2px solid white;
    border-radius: 1rem;
    padding: 0 1rem;
    cursor: pointer;
}

.sorts {
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #cdc;
    padding: 10px;
}

.sorts>div {
    cursor: pointer;
    display: flex;
    justify-content: space-between;
}
</style>