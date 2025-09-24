//global variables:
let posX, posY, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);

  posX = width/2;
  posY = height/2;
  d = 100;
}

function draw() {
 background(40,140,120,40);
 stroke(200,140,0);
  fill (200,0,0);
  circle(50,50,300);
  circle(50,50,200);
  circle(50,50,100);
  stroke('pink');
  circle(350,350,300);
  circle(350,350,200);
  circle(350,350,100);
 rectMode(CENTER);
 stroke('red');
 strokeWeight(3);
 fill(22,222,211,10);
  circle(posX,posY,d);
  fill('orange');
  noStroke();
  circle(posX,posY,d/2);
  stroke('green');
  strokeWeight(5);
noFill();
fill('lilac');
  rect(posX,posY,d/4);
  posX += 0.5;
  posY += 0.5;
  //posY += 1;
  //posX = posX-1; this is long way
  rect(posX,posY/2,d/3);
  

}
