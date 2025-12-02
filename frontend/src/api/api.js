const BASE_URL = 'http://localhost:3000';

const fetchData = async (URL) => {
    try {
        const res = await fetch(BASE_URL + URL);
        // await sleep(1000)
        console.log('done');
        
        return res.json();
    } catch (error) {
        console.log(error);
    }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const API = {
    getAllPokemons: () => fetchData('/'),
    getPokemonByID: (id) => fetchData('/' + id),
};
