let starX = 0;
let starY = 50;

function setup() {
    createCanvas(800,500);
}
function draw() {
    let skyColor = map(mouseX, 0, width,20,100);
    background(15,20,skyColor);

    // Moon glowing
    noStroke();
    fill(255,240,180,20);
    circle(600,120,170);
    circle(600,120,140);
    circle(600,120,110);

    //moon changing its colors
    if (mouseIsPressed) {
        fill(220,170,255);
    } else {
        fill(255,240,190);
    }
    circle(600,120,90);

    //Stars
    for(let i=0; i<50; i++) {
        let x = (i * 137) % width;
        let y = (i * 73) % 350;
        let glow = 180 + sin(frameCount * 0.05 + i) * 75;

        fill(255,255,255, glow);
        circle(x,y,4);
    }

    // Shooting Stars
    stroke(255,230,180);
    strokeWeight(3);
    line(starX -35, starY - 15,starX,starY);
    noStroke();
    fill(255);
    circle(starX,starY,7);

    //Movement 
    starX = starX + 4;
    starY = starY + 1;

    //Resetting the shooting star
    if (starX > width || starY >350) {
        starX = 0;
        starY = 50;
    }

    //The Ground
    fill(10,15,25);
    rect(0,440,width,60);

    //Trees
    for (let x= 20; x < width; x += 80) {
        fill(10,15,25);
        rect(x- 5,410,10,50);
        triangle(x - 40,430, x, 320, x + 40,430);
        triangle(x - 30,390, x, 290, x+ 30,390);
    }

    // Foxs trail
    noStroke();
    push();
    translate(410,440);
    rotate(-0.4 +sin(frameCount * 0.05) * 0.15);
    fill(220,120,47);
    ellipse(0,0,120,38);
    fill(255,240,216);
    ellipse(41,0,38,26);
    pop();

    //Foxs Body
    fill(220,120,47);
    ellipse(350,435,40,60);

    //Foxs Chest
    fill(255,240,216);
    ellipse(350,435,40,60);

    //Foxs ears
    fill(220,120,47);
    triangle(315,385,310,335,345,365);
    triangle(385,385,390,335,355,365);

    //The Inside of the ears
    fill (94,57,51);
    triangle(320,369,317,346,335,365);
    triangle(380,369,383,346,365,365);

    //Foxs head
    fill(220,120,47);
    ellipse(350,385,80,65);

    //Foxs cheeks
    fill(255,240,216);
    ellipse(332,398,40,28);
    ellipse(368,398,40,28);

    //blinking eyes
    fill(25);
    if (frameCount % 180 <10) {
        ellipse(333,381,8,2);
        ellipse(367,381,8,2);
    } else {
        circle(333,381,8);
        circle(367,381,8);
    }

    //Foxs nose
    ellipse(350,402,12,8);

    //Foxs Paws
    fill(94,57,51);
    ellipse(330,470,24,16);
    ellipse(370,470,24,16);
}