const API_KEY = '66c184cf';
const BASE_URL = 'http://www.omdbapi.com';

export const searchMovies = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?s=${query}&page=${page}&apikey=${API_KEY}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return { Error: 'Failed to fetch movies' };
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?i=${imdbID}&plot=full&apikey=${API_KEY}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return { Error: 'Failed to fetch movie details' };
  }
};
