
//makes a variable/function/class available outside its file.
export const TMDB_CONFIG = {

    //Key: Value
    BASE_URL: 'https://api.themoviedb.org/3',

    //process.env = holds environment variables.
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,  // process.env = way to access environment variables.

    headers: {

        //Has 2 properties
        accept: 'application/json',
        
        // Bearer = an authentication method tells API that we'r sending a token.
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}


export const fetchMovies = async ({query}: {query: string}) => {
    const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const reponse = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    });

    if(!reponse.ok){

        //@ts-ignore
        throw new Error('Failed to fetch movies', reponse.statusText)
    }

    const data = await reponse.json();

    return data.results;
}