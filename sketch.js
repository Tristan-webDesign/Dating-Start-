function setup() {
  let canvas=createCanvas(600, 602);
    canvas.parent(Ness);
}

function draw() {
  
  
  
  background(0);

  
  fill(255,255,255);
  //makes a circluar space
  //x-position, y-position, width, height
  strokeWeight(0)
  ellipse(218, 46, 40, 40);
  
  ellipse(197, 71, 40, 40);
  
  ellipse(238, 71, 40, 40);
  
  //x, y, width, height, radius optional
  rect(210,65,16,50)
  stroke("black")
  strokeWeight(10)
  fill(255,255,255)
  rect(200,380,90,130)//neck
  rect(60,480,380,330, 200)
  
  //head
  strokeWeight(7.8)
  //x1,y1,
  fill(255, 255, 255);
  stroke("black")
  triangle(50,140, 580,298, 100,480);
  
  //eyes
  strokeWeight(0)
  fill(0);
  ellipse(129,270,106,96);
  fill(255,255,255)
  ellipse(126,270,20,20);
  fill(0);
  ellipse(290,280,106,96);
  fill(25,255,255)
  ellipse(290,280,35,35);
  fill(0)
  ellipse(290,280,10,10);
  
  //mouth
  fill(0)
  rect(100,330,190,80,5,5,800,800)
  fill(255,255,255)
  rect(106,336,178,68,5,5,800,800)
  
  fill(0)
  rect(220,330,9,80)//3
  rect(119,330,9,74)//1
  rect(256,330,9,76)//4
  rect(150,330,9,80)//2
  rect(180,330,9,80)//5
  
  fill(0)
  triangle(209,550, 274,550, 240,600)
  triangle(209,550, 274,550, 243,490)
  fill(255,255,255)
  rect(75,220,106,33)
  rect(240,232,106,28)
strokeWeight(10)
  stroke("white")
  line(215,114,277,153)
  line(278,217,220,160)
  line(276,154,220,160)
  
  //horns
  strokeWeight(6)
  line(130,75,70,154)
  line(130,75,200,300)
  line(320,230,400,135)
  line(400,135,430,260)
  line(110,105,141,119)
  line(92,125,151,150)
  line(350,200,419,226)
  line(370,171,413,190)
}