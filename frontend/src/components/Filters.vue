<template>
    <div class="filters" v-if="pokemonStore.pokemons" @click.stop>
        <input class="name-filter" v-model="pokemonStore.filters.userInput" placeholder="Search">
        <p @click="showMoreFilters = !showMoreFilters">{{ showMoreFilters ? 'Hide Filters.' : 'More Filters' }}</p>
        <div :class="showMoreFilters ? 'filters-cont show' : 'filters-cont'">
            <p class="clean" @click="handleClean">clean filters</p>
            <div>
                <input type="checkbox" v-model="pokemonStore.filters.withChat" id="checkbox">
                <label for="checkbox">With Chat</label>
            </div>
            <div class="range">
                <p>Height <span>(m)</span></p>
                <div>
                    <input type="number" v-model="pokemonStore.filters.height.min" placeholder="min">
                    <input type="number" v-model="pokemonStore.filters.height.max" placeholder="max">
                </div>
            </div>
            <div class="range">
                <p>Weight <span>(kg)</span></p>
                <div>
                    <input type="number" v-model="pokemonStore.filters.weight.min" placeholder="min">
                    <input type="number" v-model="pokemonStore.filters.weight.max" placeholder="max">
                </div>
            </div>
        </div>
        <Sort />
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';
import Sort from './Sort.vue';

export default {
    components: { Sort },

    data() {
        return {
            pokemonStore: usePokemonsStore(),
            showMoreFilters: false,
        }
    },

    methods: {
        handleClean() {
            this.pokemonStore.cleanFilters()
            this.showMoreFilters = false
        }
    },

    mounted() {
        document.body.addEventListener('click', () => this.showMoreFilters = false)
    },

    unmounted() {
        document.body.removeEventListener('click', () => { })
    },
}
</script>

<style scoped>
.filters {
    display: flex;
    align-items: center;
    gap: 5px;
    background-color: #050;
    border: 2px solid white;
    padding: 5px 10px 5px 5px;
    border-radius: 2rem;
    position: relative;
}

.name-filter {
    padding: .5rem 1rem;
    border-radius: 1rem;
    border: none;
}

.filters>p {
    color: white;
    text-decoration: underline;
    cursor: pointer;
}

.filters-cont {
    height: 0;
    background-color: #cdc;
    position: absolute;
    top: 110%;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow: hidden;
    transition: height .2s ease-in-out;
    padding: 0 .5rem;
}

.show {
    height: 160px;
    padding: 0 .5rem;
}

.clean {
    text-decoration: underline;
    cursor: pointer;
    text-align: right;
}

.range {
    display: flex;
    flex-direction: column;
    gap: .3rem;
}

.range>p>span {
    font-size: 12px;
}

.range>div {
    display: flex;
    gap: .5rem;
}

.range>div>input {
    width: 105px;
}
</style>
