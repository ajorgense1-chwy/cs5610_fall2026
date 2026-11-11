
<script>
      import { page } from '$app/state';

    let props = $props()

    let game = $state(props.data.game);
    // console.log(gam÷e

//               let { data } = $props();
//   let game = $state(data.game);
//   let error = $state('');
    async function selectMove(xPosition, yPosition) {
    const res = await fetch(page.url.pathname + '/move', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ xPosition: xPosition, yPosition: yPosition, tictactoeId: page.params.tictactoeId })
    });

    if (res.ok) {
        const updatedGameBoardResonse = await fetch(page.url.pathname, {
        method: 'GET',
        });
        if(updatedGameBoardResonse.ok) {
            const gameJson = await updatedGameBoardResonse.json()
            console.log(gameJson)
            game = gameJson
        }
    }
      
    // error = res.ok ? '' : body.message;
  }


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

<div class="board">
    {#each game.board as row, rowIdx} 
        {#each game.board[rowIdx] as value, colIdx}
            <div class="cell" onclick={() => selectMove(rowIdx, colIdx)}>

                {value}
            </div>

        {/each}
    {/each}

    <!-- {#each games as game, rowIdx }
        <div>    
            <a href={`/games/tictactoe/${game._id}`}>Game ID {game._id}</a>
        </div>
    {/each} -->

</div>