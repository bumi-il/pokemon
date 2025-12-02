import { config } from 'dotenv';
config();

import connectToDB from './db/connection.js';
import express from 'express';
import cors from 'cors';
import { getAllPokemons, getPokemonByID } from './controllers/controller.js';

const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', getAllPokemons);
app.get('/:id', getPokemonByID);

const run = async () => {
    try {
        await connectToDB();
        app.listen(PORT, () => console.log(`Connected to MongoDB & Running on http://localhost:${PORT} 🤟`))
    } catch (error) {
        console.log(error);
    }
};
run();
