import { API_URL } from "#lib/server/api.js";

export async function load({ params, fetch }) {

    // http://localhost:3000/api/tictactoe
    const requestURL = API_URL + '/api/tictactoe';
    console.log(requestURL);
    const response = await fetch(requestURL);
    const jsonResponse = await response.json();
    console.log(jsonResponse)

    return { 
        games: jsonResponse
    };

}