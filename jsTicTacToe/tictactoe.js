
const xImageURL = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/1083533/x.png';
const oImageURL = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/1083533/circle.png';

function assignImages(item, owner) {
    //create an <img> element with x image src
    const img = document.createElement('img');
    img.src = owner=='x' ? xImageURL : oImageURL;
    
    //append the img element to the clicked grid item
    item.appendChild(img);
    item.removeEventListener('click', onClick);
    //alert('You clicked a grid item!');
    // remove the container from freeBoxes array
    const index = freeBoxes.indexOf(item);
    freeBoxes.splice(index, 1);
}
function onClick(event) {
    const item = event.target;
    assignImages(item, 'x');
    
    if(isGameOver()) {
        displayWinner();
    }else {
        computerChooseO();
    }
}
function computerChooseO() {
    const randomIndex = Math.floor(Math.random() * freeBoxes.length);
    const chosenItem = freeBoxes[randomIndex];
    assignImages(chosenItem, 'o');
    if(isGameOver()) {
        displayWinner();
    }
}

function isGameOver() {
    //check if there is a winner or if there are no more free boxes
    return false; //placeholder
}   
function displayWinner() {
    //display winner message
    alert('Game Over!'); //placeholder
}
const freeBoxes = [];
const gridItems = document.querySelectorAll('#grid div');
for(const item of gridItems) {
    item.addEventListener('click', onClick);
    freeBoxes.push(item);
}