<template>
    <div :class="pokemonStore.showCompareStats ? 'compare-stats show' : 'compare-stats'">
        <button @click="pokemonStore.showCompareStats = false">close</button>
        <div class="content">
            <div>More Content Here</div>
        </div>
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';

export default {
    data() {
        return {
            pokemonStore: usePokemonsStore(),
        }
    },
}
</script>

<style scoped>
.compare-stats {
    height: 0px;
    background-color: #e9ecef;
    position: relative;
    transition: height .5s ease-in-out;
    overflow-y: hidden;
    z-index: 100;
    border-bottom: 2px dashed #050;
}

.show {
    height: 100vh;
    overflow-y: scroll;
}

.content {
    margin: 2rem 2rem 5rem 2rem;
    height: 2000px;
    background-color: white;
}
</style>