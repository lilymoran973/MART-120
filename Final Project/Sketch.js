let starX = 0;
let starY = 50;

function setup() {
    createCanvas(800,500);
}
function draw() {
    let skyColor = map(mouseX, 0, width,20,100);
    background(15,20,skyColor);

    //Mountains
    noStroke();
    fill(40,44,75);
    triangle(-80,440,150,170,380,440);
    triangle(200,440,420,200,640,440);
    triangle(450,440,680,180,900,440);

    //Snow on top of the Mountains
    fill(180,180,205);
    triangle(105,223,150,170,195,223);
    triangle(385,238,420,200,455,238);
    triangle(645,220,680,180,715,220);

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
    ellipse(350,435,70,85);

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

    //Fireflies
    noStroke();
    for (let i=0; i < 25; i++) {
        let flyX = (i * 113 + frameCount * 0.5) % width;
        let flyY = 280 + (i*31) % 150;
        flyY = flyY + sin(frameCount * 0.03 + i) * 20;

        //Foreflies glowing
        fill(230,255,100,30);
        circle(flyX,flyY,18);

        //Fireflies center
        fill(230,255,100);
        circle(flyX,flyY,5);
    }
        //Flowers
        for (let x= 25; x <width; x+=45) {
            
            //Stems on the Flowers
            stroke(70,120,75);
            strokeWeight(2);
            line(x,495,x,480);

            //Petals
            noStroke();
            if (mouseIsPressed) {
                fill(180,130,255);
            } else {
                fill(255,150,190);
            }
            circle(x-5,480,8);
            circle(x+5,480,8);
            circle(x,475,8);
            circle(x,485,8);

            //flower centers
            fill(255,220,100);
            circle(x,480,6);
        }
        
        //Pond
        noStroke();
        fill(40,75,110);
        ellipse(620,450,260,55);

        //Water is moving
        for (let i= 0; i < 5; i++) {
            let ripple = sin(frameCount * 0.04 + i) *15;
            fill(180,200,230,100);
            ellipse(620,435 + i * 7, 60 + ripple, 2);
        }
            //Body of the Owl
            fill(130,105,85);
            ellipse(180,350,35,45);

            //owls wings
            fill(95,75,60);
            ellipse(165,350,12,30);
            ellipse(195,350,12,30);

            //Owls head
            fill(150,125,100);
            circle(180,330,35);

            //eyes for the owl
            fill(255,220,120);
            circle(172,330,14);
            circle(188,330,14);

            //rest of the eyes
            fill(20);
            circle(172,330,6);
            circle(188,330,6);

            //beak
            fill(230,150,50);
            triangle(176,338,184,338,180,346);
}