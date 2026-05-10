import { API } from '@/api/api';
import { defineStore } from 'pinia';

export const usePokemonsStore = defineStore('Pokemons', {
    state: () => ({
        pokemons: null,
        compareMode: false,
        chatMode: false,
        chatInput: '',
        selectedMainPokemon: null,
        selectedSecondaryPokemon: null,
        showCompareStats: false,
        pokemonsWithChat: null,
        filters: {
            userInput: '',
            height: {
                min: null,
                max: null,
            },
            weight: {
                min: null,
                max: null,
            },
            withChat: false,
        },
        sortType: 'id',
        order: 'ascending',
        sorts: {
            id: {
                ascending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => a.id - b.id);
                },
                descending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => b.id - a.id);
                },
            },
            name: {
                ascending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => a.name.localeCompare(b.name));
                },
                descending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => b.name.localeCompare(a.name));
                },
            },
            height: {
                ascending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => a.height - b.height);
                },
                descending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => b.height - a.height);
                },
            },
            weight: {
                ascending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => a.weight - b.weight);
                },
                descending: (filteredPokemons) => {
                    return filteredPokemons.sort((a, b) => b.weight - a.weight);
                },
            },
            stats: {
                ascending: (filteredPokemons) => {
                    return filteredPokemons.sort(
                        (a, b) =>
                            Object.values(a.stats).reduce((acc, stat) => acc + stat, 0) -
                            Object.values(b.stats).reduce((acc, stat) => acc + stat, 0),
                    );
                },
                descending: (filteredPokemons) => {
                    return filteredPokemons.sort(
                        (a, b) =>
                            Object.values(b.stats).reduce((acc, stat) => acc + stat, 0) -
                            Object.values(a.stats).reduce((acc, stat) => acc + stat, 0),
                    );
                },
            },
        },
    }),

    getters: {
        filteredPokemons() {
            let filteredPokemonsArr = this.pokemons;
            if (this.filters.userInput) {
                filteredPokemonsArr = filteredPokemonsArr.filter((pokemon) =>
                    pokemon.name.includes(this.filters.userInput),
                );
            }
            if (this.filters.height.min) {
                filteredPokemonsArr = filteredPokemonsArr.filter(
                    (pokemon) => pokemon.height / 10 >= this.filters.height.min,
                );
            }
            if (this.filters.height.max) {
                filteredPokemonsArr = filteredPokemonsArr.filter(
                    (pokemon) => pokemon.height / 10 <= this.filters.height.max,
                );
            }
            if (this.filters.weight.min) {
                filteredPokemonsArr = filteredPokemonsArr.filter(
                    (pokemon) => pokemon.weight / 10 >= this.filters.weight.min,
                );
            }
            if (this.filters.weight.max) {
                filteredPokemonsArr = filteredPokemonsArr.filter(
                    (pokemon) => pokemon.weight / 10 <= this.filters.weight.max,
                );
            }
            if (this.filters.withChat) {
                filteredPokemonsArr = filteredPokemonsArr.filter((pokemon) =>
                    this.pokemonsWithChat.includes(pokemon.id),
                );
            }
            return this.sorts[this.sortType][this.order](filteredPokemonsArr);
            // return filteredPokemonsArr
        },

        favorites() {
            return this.pokemons.filter((pokemon) => pokemon.liked);
        },

        bothPokemonsSelected() {
            return this.compareMode && this.selectedMainPokemon && this.selectedSecondaryPokemon;
        },

        highestTotalStat() {
            if (!this.bothPokemonsSelected) return null;
            const totalMain = this.totalStats(this.selectedMainPokemon.stats);
            const totalSecondary = this.totalStats(this.selectedSecondaryPokemon.stats);
            return Math.max(totalMain, totalSecondary);
        },
    },

    actions: {
        async getAllPokemons() {
            // localStorage.setItem('pokemons', 'null');
            const localData = localStorage.getItem('pokemons');

            if (localData && localData !== 'null') {
                this.pokemons = await JSON.parse(localData);
            } else {
                const res = await API.getAllPokemons();
                if (!res?.success) {
                    return;
                }
                this.pokemons = res.data.map((pokemon) => {
                    pokemon.liked = false;
                    return pokemon;
                });
                localStorage.setItem('pokemons', JSON.stringify(this.pokemons));
            }
        },

        async getAllPokemonsThatHaveCats() {
            const res = await API.getAllPokemonsThatHaveChat('0');
            if (!res?.success) {
                this.pokemonsWithChat = [];
                return;
            }
            this.pokemonsWithChat = res.data;
        },

        like(id) {
            this.pokemons.find((pokemon) => pokemon.id === id).liked = true;
            localStorage.setItem('pokemons', JSON.stringify(this.pokemons));
        },

        unLike(id) {
            this.pokemons.find((pokemon) => pokemon.id === id).liked = false;
            localStorage.setItem('pokemons', JSON.stringify(this.pokemons));
        },

        totalStats(stats) {
            return Object.values(stats).reduce((acc, stat) => acc + stat, 0);
        },

        cleanFilters() {
            this.filters.height.min = null;
            this.filters.height.max = null;
            this.filters.weight.min = null;
            this.filters.weight.max = null;
        },
    },
});
