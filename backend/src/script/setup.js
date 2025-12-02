import { config } from 'dotenv';
config();

import connectToDB from '../db/connection.js';
import Pokemon from '../models/Pokemon.js';

const prepareData = async () => {
    try {
        // cleaning DB
        console.log('Cleaning DB... ⏳');
        const { deletedCount } = await Pokemon.deleteMany({});
        console.log(`Cleaned ${deletedCount} documents.`);
        console.log('DB cleaned 🗑️\n');

        // fetching new data from api
        console.log('Fetching data... 📦');
        console.log('Fetching pokemons');
        const res = await fetch('https://pokeapi.co/api/v2/pokemon');
        const data = await res.json();
        const count = data.count;
        let next = data.next;

        let pokemons = data.results;
        while (next) {
            const res = await fetch(next);
            const data = await res.json();
            next = data.next;
            pokemons = [...pokemons, ...data.results];
        }
        console.log('Fetched ' + count + ' pokemons\n');

        console.log('Fetching Pokemons Details');
        for (let i = 0; i < pokemons.length; i++) {
            console.log('   fetching & saving document ' + (i + 1));

            const res = await fetch(pokemons[i].url);
            const data = await res.json();

            const {
                id,
                name,
                abilities,
                base_experience,
                cries,
                height,
                weight,
                stats,
            } = data;
            const sprites = {
                front_default: data.sprites.front_default,
                best_front_default:
                    data.sprites.other['official-artwork'].front_default,
            };
            const pokemon = new Pokemon({
                id,
                name,
                abilities,
                base_experience,
                cries,
                height,
                weight,
                sprites,
                stats,
            });
            await pokemon.save();
            console.log('   document ' + (i + 1) + ' saved');
        }

        process.exit();
    } catch (error) {
        console.log(error);
    }
};

const runSetup = async () => {
    try {
        await connectToDB();
        console.log('Connected to MongoDB 🤟\n');
        prepareData();
    } catch (error) {
        console.log(error);
    }
};
runSetup();
