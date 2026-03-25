import axios from 'axios';

// 🐶 Dog API instance
export const dogAPI = {
    getRandomDog: async () => {
        const response = await axios.get('https://dog.ceo/api/breeds/image/random');
        return response.data; // { message: 'url', status: 'success' }
    }
};

// 😂 Joke API instance
export const jokeAPI = {
    getRandomJoke: async () => {
        const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
        return response.data; // { type, setup, punchline, id }
    }
};

// 👤 Random User API instance
export const userAPI = {
    getRandomUser: async () => {
        const response = await axios.get('https://randomuser.me/api/');
        return response.data.results[0];
    }
};

// 🌍 RestCountries API instance
export const countryAPI = {
    getCountryByName: async (name) => {
        const response = await axios.get(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`);
        return response.data; // Array of matches
    }
};
