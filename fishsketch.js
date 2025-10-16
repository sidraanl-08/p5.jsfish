//variables to move fish
let fishX = 180;
let fishY = 200;

//array for bubbles
let bubbles = []; //each bubble has some properties


function setup () {
    createCanvas(400,400);
}

function draw() {
    background("lightblue");

////calling all custom functions
fishbody();
deepocean();
rocks(200, 380, 50, 20); //rocks have coordinates as arguments
rocks(300, 390, 40, 15);
rocks(100, 385, 60, 25);
button1();
button2();



 ///fish movements > arrow keys
if (keyIsDown(LEFT_ARROW)) fishX -= 10;
if (keyIsDown(RIGHT_ARROW)) fishX += 10;
if (keyIsDown(UP_ARROW)) fishY -= 10;
if (keyIsDown(DOWN_ARROW)) fishY += 10;

///fish within canvas
///constrain function to keep fish within canvas
fishX = constrain (fishX, 50, width-50);
fishY = constrain (fishY, 25, height-25);

//animate bubbles
//using for loop to keep bubbles coming
for (let i = 0; i < bubbles.length; i++) {
    fill("white")
    ///i is number of bubble and 0,1,2 are properties
    ellipse(bubbles[i][0], bubbles[i][1], bubbles[i][2]);
    //bubble moves up
    bubbles[i][1] -= 2;
 }
}


///custom functions for fish
///fish body
function fishbody () {
    fill("pink")
    stroke("black")
    strokeWeight(3)
    ellipse(fishX, fishY, 100, 50);
    fill("yellow")
    triangle(fishX-50, fishY, fishX-70, fishY-10, fishX-70, fishY+10);
    fill("black")
    ellipse(fishX+35, fishY-5, 15);
}

//make bubbles 
function mousePressed () {
    //bubbles are infront of fish
    let bubbleX = fishX + 50;
    //bubbles are same height as fish
    let bubbleY = fishY;
    //bubbles get random sizes between 20,10
    let bubblesize = random(20,10)
    
    //add bubbles to empty array above
    bubbles.push([bubbleX, bubbleY, bubblesize]);
}

//deep ocean
function deepocean () {
    stroke("blue");
    fill("darkblue")
    rect(0, 300, 400, 100);
}

//rocks 
function rocks (x,y,w,h) {
  fill(100); // gray color
  stroke(50);
  strokeWeight(2);
  ellipse(x, y, w, h);
}

//button1 
function button1 () {
    fill("#FFA500")
    stroke("#333333")
    strokeWeight(3)
    rect(0, 1, 160, 40, 10);
    stroke("black")
    textSize(14);
    fill("#FFFFFF")
    text("use keys for movement", 10, 30)
}

//button2 
function button2 () {
    fill("orange")
    stroke("black")
    strokeWeight(3)
    rect(250, 1, 150, 44, 12);
    stroke("black")
    textSize(12);
    fill("#FFFFFF")
    text("click mouse to see bubbles", 250, 30)
}
