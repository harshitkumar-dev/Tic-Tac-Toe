let gameInfo=document.querySelector('.gameInfo');
let boxes=document.querySelectorAll('.box');
let newGameBtn=document.querySelector('.btn');

let currentPlayer;
let gameGrid;
let winningPosition=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];


// initialize the game
function initialize(){
    currentPlayer='X';
    gameInfo.textContent=`Current Player: ${currentPlayer}`;
    
    //emptying the boxes

    gameGrid=["","","","","","","","",""];
    
    //make boxes empty
    boxes.forEach((box,index) => {
    box.textContent="";
    box.style.pointerEvents='all';
    box.classList=`box box${index+1}`;        
    });

    newGameBtn.classList.remove('active');
}
initialize();

//taking player input 

boxes.forEach((box,index)=>{
    box.addEventListener('click',()=>{
        handleClick(index);
    });
});

newGameBtn.addEventListener('click',initialize);

 //swap turn
 function swapTurns(){
    currentPlayer= currentPlayer==="X" ? "O" : "X";
 }




//handling click
 function handleClick(index){
    if(gameGrid[index]===""){
        boxes[index].style.pointerEvents="none";
        boxes[index].textContent=currentPlayer;
        gameGrid[index]=currentPlayer;
        swapTurns();
        gameInfo.textContent=`Current Player : ${currentPlayer}`;
        checkGameOver();
    }
 }

// check if the game is over or not
 function checkGameOver(){
    let winner="";
    winningPosition.forEach((position)=>
    {
        if((gameGrid[position[0]]!==""|| gameGrid[position[1]]!==""|| gameGrid[position[2]]!=="")  && (gameGrid[position[0]] === gameGrid[position[1]]) && (gameGrid[position[1]] === gameGrid[position[2]]))
    {
            boxes.forEach((box) => {
                box.style.pointerEvents = "none";
            });

            winner = gameGrid[position[0]] === "X" ? "X" : "O";

            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }
    
        });
 if (winner !== "") {
        gameInfo.textContent = `Winner is - ${winner}`;
        newGameBtn.classList.add("active");
        return;
    }


    // Here is not winner yet Check for tie
    let fillCount = 0;
    gameGrid.forEach((box) => {
        if (box !== "") {
            fillCount++;
        }
    });

    if (fillCount === 9) {
        gameInfo.textContent = "Game Tied !";
        newGameBtn.classList.add("active");
    }
}