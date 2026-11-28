/*
https://pixabay.com/sound-effects/8bit-ringtone-free-to-use-loopable-44702/
https://pixabay.com/sound-effects/sfx-jump-07-80241/
https://pixabay.com/sound-effects/victory-85561/
https://pixabay.com/sound-effects/8bit-music-for-game-68698/
https://pixabay.com/sound-effects/8-bit-wrong-2-84407/
*/

//card class to hold the link and animal
class Card{
    constructor(animal, link, id){
        this.animal = animal;
        this.link = link;

    }
}


//https://www.geeksforgeeks.org/javascript/how-to-shuffle-the-elements-of-an-array-in-javascript/#
function fisherYatesShuffle(arr) {
  	for (let i = arr.length - 1; i > 0; i--) {
    	const j = Math.floor(Math.random() * (i + 1));
    	[arr[i], arr[j]] = [arr[j], arr[i]];
  	}
  	return arr;
}

//animal pictures array for cards
const animalPics = [new Card('anteater','/images/anteater.svg'), new Card('cat','/images/cat.svg'), new Card('pig', '/images/pig.svg'),
    new Card('chicken', '/images/chicken.svg'), new Card('dove','/images/dove.svg'), new Card('duck','/images/duck.svg'),
    new Card('elephant','/images/elephant.svg'), new Card('frog','/images/frog.svg'), new Card('gecko','/images/gecko.svg'), 
    new Card('rabbit','/images/rabbit.svg'), new Card('squirrell','/images/squirrell.svg'), new Card('turtle','/images/turtle.svg'),
    new Card('anteater','/images/anteater.svg'), new Card('cat','/images/cat.svg'), new Card('chicken', '/images/chicken.svg'),
    new Card('dove','/images/dove.svg'), new Card('duck','/images/duck.svg'), new Card('pig', '/images/pig.svg'),
    new Card('elephant','/images/elephant.svg'), new Card('frog','/images/frog.svg'), new Card('gecko','/images/gecko.svg'), 
    new Card('rabbit','/images/rabbit.svg'), new Card('squirrell','/images/squirrell.svg'), new Card('turtle','/images/turtle.svg')
];

document.getElementById("songButton").addEventListener("click", playSong);
document.getElementById("loopButton").addEventListener("click", playLoop);
document.getElementById("silence").addEventListener("click", noMusic);

//get audio elements and set them to loop
song = document.getElementById("song");
loop = document.getElementById("loop");
loop.loop = true;
song.loop = true;

//play and pause songs
function playSong(){
    song.play();
    loop.pause();
}

function playLoop(){
    loop.play();
    song.pause();
}

function noMusic(){
    loop.pause();
    song.pause();
}

let cards = [];

//variables
const gameBoard = document.querySelector(".board");
let firstCard, secondCard;
let lock = false;
let score = 0;
let progress = 0;

document.getElementById("restart").addEventListener("click", restart);

document.getElementById("score").textContent = score;
createCards();


function createCards(){

    //shuffle pictures
    cards = fisherYatesShuffle(animalPics);

    //create card elements
    for (let card of cards) {
        const cardElement = document.createElement("div");
        cardElement.classList.add("card");
        cardElement.setAttribute("data-name", card.animal);
        cardElement.innerHTML = `
        <div class="front">
            <img class="front-image" src=${card.link} alt=${card.animal}/>
        </div>
        <div class="back"></div>
        `;
        gameBoard.appendChild(cardElement);
        cardElement.addEventListener("click", flipCard);
        cardElement.addEventListener("click", clickSound);
    }
}

//play click sounds
function clickSound(){
        document.getElementById("click").play();
}

//update score and flip cards
function flipCard(){

    if (lock){
        return;
    }

    if (this === firstCard){
        return;
    }

    this.classList.add("flipped");

    if(!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    score++;
    document.getElementById("score").textContent = score;

    lock = true;

    checkForMatch();
}

//check if a match was made
function checkForMatch(){
    let isMatch = firstCard.dataset.name === secondCard.dataset.name;

    isMatch ? disableCards() : unFlipCards();
}


//take successful cards out of play
function disableCards(){
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    document.getElementById("win").play();

    resetBoard();
    progress++;

    if (progress === 12){
        victory();
    }
}

//reset failed cards
function unFlipCards() {
    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetBoard();
    }, 1000);
    document.getElementById("wrong").play();
}

//reset vars
function resetBoard() {
  firstCard = null;
  secondCard = null;
  lock = false;
}

//reset whole game
function restart(){
    resetBoard();
    gameBoard.innerHTML = "";
    document.querySelector(".winDiv").innerHTML="";
    document.getElementById("winmsg").innerHTML="";
    createCards();
    score = 0;
    progress = 0;
    document.getElementById("score").textContent = score;
}

function victory(){
    const win = document.createElement("img");
    const winmsg = document.getElementById("winmsg");
    
    win.src = "/images/trophy.svg";
    win.alt = "trophy";
    win.id="win";
    winDiv = document.querySelector(".winDiv");
    winmsg.innerHTML = "You Win!";
    winDiv.appendChild(win);
}