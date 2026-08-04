/*-------------------------------- Constants --------------------------------*/
const choices = ['O' , 'X'];
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7 ,8],



  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],


  [0, 4, 8],
  [2, 4, 6]
];


/*---------------------------- Variables (state) ----------------------------*/
let board = ['', '', '', '', '', '', '', '', ''];
let player1 ='O'
let player2 ='X'
let turn = player1
let winner = false
let whowin = null
let tie = false
let trying



/*------------------------ Cached Element References ------------------------*/
const squareEls =document.querySelectorAll('.sqr')
const messageEl = document.querySelector('#message')
const display =document.querySelector('.display')
const resetButton = document.querySelector('#reset')

/*-------------------------------- Functions --------------------------------*/
function render(){
    updateBoard();
    updateMessage();
}

function updateBoard() {
  board.forEach((cellValue, index) => {
    squareEls[index].textContent = cellValue;
  });
}

function updateMessage(){

if (winner === false && tie === false){
    messageEl.textContent = turn +' Player Turn'
}
else if(winner === false && tie === true){
    messageEl.textContent = 'Game Finished with tie'
}
else{
    messageEl.textContent = 'Congrats Player ' + whowin + ' win the match!!' 
}


}


function clickonBoard(event){
console.log("Clicked On Board")
const squareIndex = event.target.id;
if ( winner === true || tie === true){
    return
}
if (board[squareIndex] !== '') {
    messageEl.textContent = 'Square is already taken!';
    return
  }
  if (tie === true || winner === true) {
    return
  }

  placePiece(squareIndex);

  checkForWinner();
  checkForTie();

  updateBoard();

  switchPlayerTurn()

  updateMessage();
}

function placePiece(index) {
  board[index] = turn;
  console.log("Updated Board Array:", board);
}

function checkForWinner() {
  for (let comb of winningCombos) {
    const positionA = comb[0];
    const positionB = comb[1];
    const positionC = comb[2];

    if (
      board[positionA] !== '' &&
      board[positionA] === board[positionB] &&
      board[positionA] === board[positionC]
    ) {
      winner = true;
      whowin = board[positionA];
      break;
    }
  }
updateMessage();
placePiece(squareEls);
checkForWinner();
updateBoard();
}





function placePiece(index){
    board[index] = turn
    console.log(board);
}

function checkForWinner() {
  for (let comb of winningCombos) {
    const positionA = comb[0];
    const positionB = comb[1];
    const positionC = comb[2];

    if (board[positionA] !== '' && board[positionA] === board[positionB] && board[positionA] === board[positionC]) {
      winner = true;
      whowin = board[positionA];
      break;
    }
  }
}


function checkForTie(){
    if (!board.includes('') && winner === false){
        tie = true
    }
}
 
function switchPlayerTurn(){
     if (!winner) {
    if (turn === player1) {
      turn = player2;
    } else {
      turn = player1;
    }
  }

}

function reset(){
    board = ['', '', '', '', '', '', '', '', ''];
    turn = player1;
    winner = false;
    whowin = null;
    tie = false;
    updateBoard();
    updateMessage();
}


/*----------------------------- Event Listeners -----------------------------*/


for(let oneSquareEls of squareEls){
    oneSquareEls.addEventListener('click' ,clickonBoard)
}

updateMessage();


resetButton.addEventListener('click' , reset)
//event.target.textContent = turn
