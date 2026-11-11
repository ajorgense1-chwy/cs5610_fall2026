import { json } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';


// http://localhost:5173/games/tictactoe/6aeab6f8a92dfaaa1704ddee/move
// handles the page's POST to /games/7/moves
export async function GET({ request, url, fetch }) {

    const requestUrl = API_URL + '/api/' + url.pathname.replace('/games/', '');
    const res = await fetch(requestUrl, {
    method: 'GET',
  });
  

  return Response.json(await res.json());
}
