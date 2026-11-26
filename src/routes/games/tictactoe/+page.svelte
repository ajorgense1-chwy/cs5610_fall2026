<!-- <script>
  import ToDoItem from "#lib/todoList/toDoItem.svelte";
    import TicTacToeCell from "./TicTacToeCell.svelte";
    import {
        getCurrentPlayerState, 
        updateCurrentPlayerState
    } from './TicTacToeState.svelte.js';

    const boardData = $state(
        [['X', undefined, undefined],
        [undefined, 'Y', undefined],
        [undefined, undefined,'X']]
    )


    function updateBoardData(x, y, nextValue = 'X') {
        boardData[x][y] = nextValue;
        updateCurrentPlayerState();
    }

</script> -->

<script>
    let props = $props()

    let games = $derived(props.data.gameData);
    
</script>
<style>


    .board {
        /* display: grid; */
        /* grid-template-columns: repeat(3, 20px); */
    }

</style>

<div class="list">
    {#each games as game, rowIdx }
        <div>    
            <a href={`/games/tictactoe/${game._id}`}>Game ID {game._id}</a>
        </div>
    {/each}

    <form method="POST" action="?/create">
        <button>Create New Game</button>

    </form>

</div>