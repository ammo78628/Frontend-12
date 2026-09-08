let square1 = document.getElementById("sq1");
let square2 = document.getElementById("sq2");
let isdragging = false;

//this below change the message of top about the collision
let msg = document.getElementById("msg");

let sqrpositionX = 0;
let sqrpositionY = 0;

//below element variable tracks which element is clicked and moved 
let thisElemnt=null;


//This getCoordinates(event) func give us position of the moving square and also check which square is selected
function getCoordinates(event) {
    isdragging = true;
    thisElemnt = event.currentTarget;
    sqrpositionX = event.clientX - thisElemnt.offsetLeft;
    sqrpositionY = event.clientY - thisElemnt.offsetTop;
    thisElemnt.style.cursor = "pointer";
}

//this moving function works when we move the mpouse in window but when if we have clicked the one of the 2 square
function moving(event) {
    if (isdragging){
        thisElemnt.style.left =  event.clientX-sqrpositionX +'px';
        thisElemnt.style.top =  event.clientY - sqrpositionY +'px';

        //this below function element.getBoundingClientRect(); gives use left,right,top and bottom position of the square from screen
        let sqr1coordes = square1.getBoundingClientRect();
        let sqr2coordes = square2.getBoundingClientRect();


        //this is the logic behind the collision by just checking how far is square from the 2nd square
        let iscolliding = 
        sqr1coordes.left < sqr2coordes.right &&
        sqr1coordes.right > sqr2coordes.left &&
        sqr1coordes.top <sqr2coordes.bottom &&
        sqr1coordes.bottom > sqr2coordes.top;

        //this changes the message when we intersect or collide the square
        if (iscolliding) {
          msg.innerText = "Collision Detected!!!💥"
        }else{
          msg.innerText = "Moving... No Collision!"
        }
    }
}

//this endmove function is resetting the dragging if mouse click is stopped
function endmove(){
    isdragging = false;
    thisElemnt = null;
};

//So the below listener works when we click the squareand gives us position and starts dragging
square1.addEventListener('mousedown',getCoordinates);
square2.addEventListener('mousedown',getCoordinates);

//and this below listener make sure that the dragging works and square moves when we move the mouse 
window.addEventListener('mousemove',moving);

//and this below listener make sure that the dragging stops when we unclick the mouse leftbutton 
window.addEventListener('mouseup',endmove);


//this is just preventing the selection of the h1 tag so you don't get annoyed
msg.addEventListener('selectstart',(e)=>{
    e.preventDefault();
});