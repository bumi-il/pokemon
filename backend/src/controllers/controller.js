import Pokemon from '../models/Pokemon.js';

export const getAllPokemons = async (req, res) => {
    try {
        const pokemons = await Pokemon.find({});
        return res.status(200).json({ success: true, data: pokemons });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, data: error });
    }
};

export const getPokemonByID = async (req, res) => {
    try {
        const id = req.params.id
        const pokemon = await Pokemon.findOne({id})
        return res.status(200).json({ success: true, data: pokemon });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, data: error });
    }
};


