function setup() {
  createCanvas(600, 800);
}

function draw() {
  background(220);

  // Loop through the platforms array and draw every platform
  for (const platform of platforms) {
    platform.draw();
  }
}

class Platform {
   constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
  }

  draw() {
    strokeWeight(2);
    fill("blue");
    rect(this.xPos, this.yPos, this.width, this.height);
  }
}

// Create BreakingPlatform 
class BreakingPlatform extends Platform {
  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.isBroken = false;
  }

  draw() {
    if(!this.isBroken){
    fill("yellow");
    rect(this.xPos, this.yPos, this.width, this.height);
    }
  }
}

let platforms = [
  new Platform(100, 220, 100, 50),
  new BreakingPlatform(220, 300, 100, 50),
  new Platform(340, 270, 100, 50),
];