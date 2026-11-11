import { API_URL } from "#lib/server/api.js";

export async function load({ params, fetch }) {

    // http://localhost:3000/api/tictactoe
    const requestURL = API_URL + '/api/tictactoe/' + params.tictactoeId;
    const response = await fetch(requestURL);
    const jsonResponse = await response.json();

    return { 
        game: jsonResponse
    };

}