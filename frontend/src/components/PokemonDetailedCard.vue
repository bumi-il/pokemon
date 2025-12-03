<template>
    <div class="pokemon-detailed-card" :style="highestTotalStats && { backgroundColor: '#dfd' }">
        <p class="like" @click.stop="handleLike" :style="pokemon.liked && { backgroundColor: '#cfc' }">👍</p>
        <h1>{{ pokemon.name }}</h1>
        <div class="details">
            <div>
                <table class="info">
                    <tbody>
                        <tr>
                            <td>ID</td>
                            <td>#{{ pokemon.id }}</td>
                        </tr>
                        <tr>
                            <td>Height</td>
                            <td>{{ pokemon.height / 10 }}m</td>
                        </tr>
                        <tr>
                            <td>Weight</td>
                            <td>{{ pokemon.weight / 10 }}kg</td>
                        </tr>
                        <tr>
                            <td>{{ pokemon.abilities.length > 1 ? 'Abilities' : 'Ability' }}</td>
                            <td class="abilities">
                                <span v-for="(ability, index) in pokemon.abilities" :key="index">{{ ability }}</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                <img :src="pokemon.sprites.best_front_default || '../pokemon-no-img.png'" :alt="pokemon.name">
                <button class="btn-sound" @click="playSound(pokemon.cries.latest)">Play Sound 🔊</button>
            </div>
            <div>
                <table class="stats">
                    <tbody>
                        <tr v-for="(baseStat, stat, index) in pokemon.stats" :key="index">
                            <td>{{ statsNames[stat] }}</td>
                            <td class="stat-bar" :style="{ width: barWidth + 'px' }">
                                <span class="bar-item" :style="{ width: (baseStat * maxStatDif) + 'px' }">
                                    {{ baseStat }}
                                </span>
                            </td>
                        </tr>
                        <tr>
                            <td>Total</td>
                            <td>{{ totalStats }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div class="temp">
            More Details Here
            <BarChart :pokemon="pokemon" />
            <RadarChart :pokemon="pokemon" />
        </div>
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';
import BarChart from './BarChart.vue';
import RadarChart from './RadarChart.vue';

export default {
    components: { BarChart, RadarChart },

    props: ['pokemon'],

    data() {
        return {
            pokemonStore: usePokemonsStore(),
            statsNames: {
                'hp': 'HP',
                'attack': 'Attack',
                'defense': 'Defense',
                'special-attack': 'Sp. Atk',
                'special-defense': 'Sp. Def',
                'speed': 'Speed'
            },
            playingSound: false,
        }
    },

    mounted() {
        document.querySelector('.compare-select')?.scrollTo(0, 0)
    },

    methods: {
        playSound(src) {
            if (this.playingSound) return
            this.playingSound = true
            const audio = new Audio(src);
            audio.play();
            audio.onended = () => {
                this.playingSound = false;
            };
        },

        handleLike() {
            if (this.pokemon.liked) {
                this.pokemonStore.unLike(this.pokemon.id)
            } else {
                this.pokemonStore.like(this.pokemon.id)
            }
        },
    },

    computed: {
        maxStatDif() {
            const maxStat = Math.max(...Object.values(this.pokemon.stats))
            return this.barWidth / maxStat
        },

        totalStats() {
            return Object.values(this.pokemon.stats).reduce((acc, stat) => acc + stat, 0)
        },

        highestTotalStats() {
            return this.totalStats === this.pokemonStore.highestTotalStat
        },

        barWidth() {
            if (this.pokemonStore.compareMode) {
                return window.innerWidth / 12
            } else {
                return window.innerWidth / 6
            }
        }
    },
}
</script>

<style scoped>
.pokemon-detailed-card {
    animation: fadeIn .2s ease-in-out;
    padding-bottom: 50px;
    direction: ltr;
}

.like {
    background-color: #ccc;
    border-radius: .5rem;
    padding: .2rem;
    scale: 1;
    transition: scale .1s ease-in-out;
    width: fit-content;
    cursor: pointer;
}

h1 {
    text-align: center;
}

.details {
    display: grid;
    grid-template-columns: 2fr 1fr 2fr;
}

.details>div {
    margin: 5px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

table {
    border-spacing: .5rem;
}

td:nth-child(1) {
    text-align: right;
    font-weight: bold;
}

.abilities {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.abilities>span {
    background-color: #afa;
    padding: 5px 10px;
    border-radius: .5rem;
}

img {
    width: 100%;
    animation: bounce 1s infinite ease-in-out;
}

.stat-bar {
    background-color: #e9ecef;
    border-radius: .5rem;
}

.bar-item {
    display: inline-block;
    background-color: green;
    text-align: right;
    padding-right: 5px;
    color: white;
    border-radius: .5rem;
    animation: barGrow .5s ease-in-out;
}

.temp {
    height: 1000px;
    background-color: #e9ecef;
    margin: 10px;
}

@media (max-width: 1000px) {
    .details {
        grid-template-columns: 1fr;
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes barGrow {
    from {
        width: 0;
    }
}

@keyframes bounce {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }

    100% {
        transform: translateY(0);
    }
}
</style>
