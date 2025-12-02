import mongoose from 'mongoose';

const pokemonSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    abilities: {
        type: Array,
    },
    base_experience: {
        type: Number,
    },
    cries: {
        type: Object,
    },
    height: {
        type: Number,
    },
    weight: {
        type: Number,
    },
    sprites: {
        type: Object,
    },
    stats: {
        type: Array,
    }
});

export default mongoose.model('Pokemon', pokemonSchema);
