
<script>
  import { onMount } from 'svelte';

  import { page } from '$app/state';

  let props = $props()

  let game = $state(props.data.game);

  import { liveGame, connect, sendMessage } from '#lib/tictactoeSocket.svelte.js'
  let data = props.data;

  function start() {
    connect(data.socketUrl, page.params.tictactoeId);
    return // 
  }

  function play(x, y) {
    sendMessage({ type: 'move', xPosition: x, yPosition: y });
  }


  onMount(start)


    // async function makeMove(xPos, yPos) {
    //     // http://localhost:5173/games/tictactoe/{gameId}/move
    //     const makeMoveResponse = await fetch(page.url.pathname + '/move', {
    //         method: 'POST',
    //         headers: { 'content-type': 'application/json' },
    //         body: JSON.stringify({ xPosition: xPos, yPosition: yPos})

    //     })
    //     if(makeMoveResponse.ok) {
    //         const getBoardRequest = await fetch(page.url.pathname,  {
    //             method: 'GET'
    //         })
    //         const boardJson = await getBoardRequest.json()
    //         game = boardJson
    //     }

    //     console.log(makeMoveResponse.ok)

    // }

    // async function selectMove(xPosition, yPosition) {
    // const res = await fetch(page.url.pathname + '/move', {
    //   method: 'POST',
    //   headers: { 'content-type': 'application/json' },
    //   body: JSON.stringify({ xPosition: xPosition, yPosition: yPosition, tictactoeId: page.params.tictactoeId })
    // });

    // if (res.ok) {
    //     const updatedGameBoardResonse = await fetch(page.url.pathname, {
    //     method: 'GET',
    //     });
    //     if(updatedGameBoardResonse.ok) {
    //         const gameJson = await updatedGameBoardResonse.json()
    //         console.log(gameJson)
    //         game = gameJson
    //     }
    // }
      
    // error = res.ok ? '' : body.message;
//   }


</script>
<style>


    .board {
        display: grid; 
        grid-template-columns: repeat(3, 20px);
            grid-template-rows: repeat(3, 20px);
    }

    .cell {
        border: solid black 1px;
    }

</style>

<!-- <div class="board">
  {#if liveGame.game} 
    <p>
      Online: {liveGame.activeUsers.join(', ')}
    </p>
  {/if} -->

    <!-- {#each game.board as row, rowIdx} 
        {#each game.board[rowIdx] as value, colIdx}
            <div class="cell" onclick={() => makeMove(rowIdx, colIdx)}>

                {value}
            </div>

        {/each}
    {/each} -->

    <!-- {#each games as game, rowIdx }
        <div>    
            <a href={`/games/tictactoe/${game._id}`}>Game ID {game._id}</a>
        </div>
    {/each} -->

<!-- </div> -->

{#if liveGame.game}
  {@const game = liveGame.game}
  <p>X: {game.creator}. O: {game.opponent ?? 'waiting'}.</p>
  <p>Turn: {game.turn}</p>
  <div style="display: grid; grid-template-columns: repeat(3, 48px)">
    {#each game.board as row, x (x)}
      {#each row as value, y (y)}
        <button onclick={function () { play(x, y); }}>
          {value ?? '·'}
        </button>
      {/each}
    {/each}
  </div>
  {#if game.winner}
    <p>{game.winner === 'draw' ? 'A draw.' : game.winner + ' wins.'}</p>
  {/if}
{/if}
