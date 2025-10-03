let x = 0;
let color = 0;
let frames = 0;

function setup() {
createCanvas (2000, 2000)

colorMode(HSB);
}

function draw() {
background(0);

noStroke();

translate (width / 2, height / 2);
scale (x);
rotate (x / 10);
x += 1;

frames += 1

fill (color, 90, 90);
rect(0, 0, 1);
color += 1;
if (color >= 360){
    color = 0
}
}