const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("statusText");

const playerScore = document.getElementById("playerScore");
const aiScore = document.getElementById("aiScore");
const drawScore = document.getElementById("drawScore");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

let gameBoard = ["","","","","","","","",""];

let gameActive = true;

let player = "X";
let ai = "O";

let playerWins = 0;
let aiWins = 0;
let draws = 0;

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

// Player Click
cells.forEach(cell=>{
    cell.addEventListener("click",playerMove);
});

restartBtn.addEventListener("click",resetBoard);

newGameBtn.addEventListener("click",newMatch);

function playerMove(){

    const index=this.dataset.index;

    if(gameBoard[index]!=="" || !gameActive)
        return;

    gameBoard[index]=player;

    this.textContent="X";

    this.classList.add("x");

    if(checkWinner(player)){
        statusText.textContent="🎉 You Win!";
        playerWins++;
        playerScore.textContent=playerWins;
        gameActive=false;
        return;
    }

    if(isDraw()){
        statusText.textContent="🤝 Draw!";
        draws++;
        drawScore.textContent=draws;
        gameActive=false;
        return;
    }

    statusText.textContent="🤖 AI Thinking...";

    setTimeout(aiMove,500);

}

function aiMove(){

    if(!gameActive)
        return;

    const move=getBestMove(gameBoard);

    if(move==-1)
        return;

    gameBoard[move]=ai;

    cells[move].textContent="O";

    cells[move].classList.add("o");

    if(checkWinner(ai)){
        statusText.textContent="🤖 AI Wins!";
        aiWins++;
        aiScore.textContent=aiWins;
        gameActive=false;
        return;
    }

    if(isDraw()){
        statusText.textContent="🤝 Draw!";
        draws++;
        drawScore.textContent=draws;
        gameActive=false;
        return;
    }

    statusText.textContent="Your Turn (X)";

}

function checkWinner(symbol){

    return winPatterns.some(pattern=>{

        return pattern.every(index=>gameBoard[index]===symbol);

    });

}

function isDraw(){

    return gameBoard.every(cell=>cell!="");

}

function resetBoard(){

    gameBoard=["","","","","","","","",""];

    cells.forEach(cell=>{

        cell.textContent="";

        cell.classList.remove("x","o");

    });

    gameActive=true;

    statusText.textContent="Your Turn (X)";

}

function newMatch(){

    resetBoard();

    playerWins=0;
    aiWins=0;
    draws=0;

    playerScore.textContent=0;
    aiScore.textContent=0;
    drawScore.textContent=0;

}