export const liveGame = $state({
  status: 'idle', game: null, activeUsers: [], error: null
});

let websocket = null;
let socketUrl = null;
let socketGameId = null;
let retryTimer = null;

export function connect(url, gameId) {
    socketUrl = url;
    socketGameId = gameId
    websocket = new WebSocket(url + '?gameId=' + gameId);
    websocket.onopen = handleOpen;
    websocket.onmessage = handleMessage
}

function handleOpen() {
    liveGame.status = 'open'
}

export function sendMessage(msg) {
  if (websocket && websocket.readyState === 1) {
    websocket.send(JSON.stringify(msg));
  }
}



/* event.data =  { type: 'game', 
            game: room.game,
            onlineUsers: onlineConnections
*/
function handleMessage(event) {
    const data = JSON.parse(event.data);
    if(data.type === 'game') {
        liveGame.game = data.game;
        liveGame.activeUsers = data.onlineUsers
        liveGame.error = null;
    }

}