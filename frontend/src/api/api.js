const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/';

const fetchData = async (URL, options = {}) => {
    try {
        const res = await fetch(BASE_URL + URL, options);
        // await sleep(1000)
        console.log('done 🎉');

        return res.json();
    } catch (error) {
        console.log(error);
    }
};

export const API = {
    getAllPokemons: () => fetchData(),
    getPokemonByID: (id) => fetchData(id),
    getChatsByPokemonID: (id) => fetchData(id + '/chat'),
    postChat: (id, body) =>
        fetchData(id + '/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ user_id: 0, ...body }),
        }),
    getAllPokemonsThatHaveChat: (user_id) =>
        fetchData('pokemons_with_chats', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ user_id }),
        }),
};
