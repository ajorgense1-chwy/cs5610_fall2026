import { json } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';


// http://localhost:5173/games/tictactoe/6aeab6f8a92dfaaa1704ddee/move
// handles the page's POST to /games/tictactoe/7/moves
export async function POST({ request, url, fetch, params }) {
  const { xPosition, yPosition } = await request.json();
  const gameId = params.tictactoeId;
  // http://localhost:3000/api/games/tictactoe/{gameId}/move
  const updateMoveRequest = await fetch(API_URL + '/api/tictactoe/' + gameId + '/move', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ xPosition: xPosition, yPosition: yPosition})

  })

  return Response.text(await updateMoveRequest.text())
}




  // const { xPosition, yPosition, tictactoeId } = await request.json();
  // const res = await fetch(API_URL + '/api/tictactoe/' + tictactoeId + '/move', {
  //   method: 'POST',
  //   headers: { 'content-type': 'application/json' },
  //   body: JSON.stringify({ xPosition: Number(xPosition), yPosition: Number(yPosition) })
  // });
  
  // return Response.json({success: true});
// }
