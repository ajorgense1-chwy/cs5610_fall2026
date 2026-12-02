import { API_URL, PUBLIC_SOCKET_URL } from '#lib/server/api.js';
 
export async function load({ params, fetch }) {
  const requestURL = API_URL + '/api/tictactoe/' + params.tictactoeId;
  const response = await fetch(requestURL);
  return {
    game: await response.json(),
    socketUrl: PUBLIC_SOCKET_URL // where the browser opens its socket
  };
}
