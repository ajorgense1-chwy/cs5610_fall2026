import { API_URL } from "#lib/server/api.js";
import { redirect } from "@sveltejs/kit";

async function createGameFnc( { fetch, cookies } ) {
    const sessionId = cookies.get('sessionId');
    const newGameUrl = API_URL + '/api/tictactoe'
    const newGameResponse = await fetch(newGameUrl, { 
        method: 'POST',
        headers: { 'content-type': 'application/json', 'cookie': `sessionId=${sessionId}` }
    });
    const gameResponseJson = await newGameResponse.json();

    const newGameId = gameResponseJson.newGameId;

    redirect(303, '/games/tictactoe/' + newGameId)
}

export const actions = {
    create: createGameFnc,
}

export async function load({ params, fetch, cookies }) {
    const sessionId = cookies.get('sessionId');

    // http://localhost:3000/api/tictactoe
    const getGameListUrl = API_URL + '/api/tictactoe';

    const response = await fetch(getGameListUrl, { method: 'GET',
        headers: { 'content-type': 'application/json', 'cookie': `sessionId=${sessionId}` }
     });
    const gameJSON = await response.json();

    // console.log(gameJSON);

    return {
        gameData: gameJSON
    }


    // // http://localhost:3000/api/tictactoe
    // const requestURL = API_URL + '/api/tictactoe';
    // console.log(requestURL);
    // const response = await fetch(requestURL);
    // const jsonResponse = await response.json();
    // console.log(jsonResponse)

    // return { 
    //     games: jsonResponse
    // };

}