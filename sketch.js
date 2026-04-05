//Characters
let goku;
let normalEnemies;
let fanEnemies;

//Score and Health
let score = 0;
let health = 100;

//Video BG
let vid;
let playing = true;

//Kamehameha
let kameActive = false;
let kameTime = 0;
let kameCharge = 0;  

//Add 1 array to let p5 read my two images
let gokuIdle = []; 
//Add array to read all the sprite of attack ani
let gokuAttack = [];
//Add array to read all Kame Sprite
let gokuKame = [];
//Enemies
let enemy1 = [];

//Add frame countdown for normal attack
let currentFrame = 0; //To count
let attackFrame = 0; //Count each frame
let isAttacking = false; //Check if normal attack activate. Use for both kame and normal attack
let attackTimer = 0; //Help me create a number delay time before do something
let attackSpeed = 2.5;

//Create 2 variables for normal attack
let meleeAttack = false;
let meleeTimer = 0;

//Add frame countdown for Kame ani
let kameAttackFrame = 0;
let kameAttack = false;
let kameTimer = 0;       // ← Separate timer for Kame
let kameSpeed = 15;

//Add timer for Kame to match with anim
let delayTime = 45;

//Enemy bullets
let bullets = [];

function preload()
{
  //Idle
  gokuIdle[0] = loadImage("images/sprite/idle/goku-idle-0.png");
  gokuIdle[1] = loadImage("images/sprite/idle/goku-idle-1.png");
  
  //Attack
  for(let i = 0; i < 5; i++)
    {
      gokuAttack[i] = loadImage("images/sprite/attack/goku-attack-" + i + ".png");
    }
  //Kame
  for(let i = 0; i < 4; i++)
    {
      gokuKame[i] = loadImage("images/sprite/kame/goku-kame-" + i + ".png");
    }
  //Enemies
  enemy1[0] = loadImage("images/ene_sprite/enemy-1.png")
  
}

function setup() {
  createCanvas(800, 600);
  vid = createVideo("bg-preview.mp4");
  vid.size(800, 600);
  vid.volume(0);
  vid.loop();
  vid.hide();
  // Create Goku (main character)
  goku = new Sprite(400, 400, 20, 40);
  goku.img = gokuIdle[0];
  goku.scale = 1.5;
  goku.physics = KIN;
  goku.color = color(255, 215, 0); 
  // Create groups of normalEnemies
  normalEnemies = new Group();
  fanEnemies = new Group();
  
}

// ===Bullet === Reference by: https://editor.p5js.org/LonelySol/sketches/vnODHVkKO
class Bullet
  {
    constructor(x, y, target)
    {
      this.pos = createVector(x, y); //The target position
      this.vel = createVector(-10, 0);
    }
    move()
    {
      this.pos.add(this.vel);
    }
    show()
    {
      fill(255, 221, 0);
      circle(this.pos.x, this.pos.y, 20); //The bullet
      fill(255, 145, 0);
      circle(this.pos.x, this.pos.y, 15);
    }
  }

function spawnnormalEnemies() // Technically I made 2 types enemies but now they didn't have the sprite yet
{
  if (frameCount % 120 == 0) 
  {
    let rand = random(100);
    //Normal enemies
    if (rand < 65)
      {
        let e = new Sprite(810, random(100, 500), 50, 85);
        e.image = 'images/ene_sprite/enemy-2.png'
        e.color = color(200, 50, 50);
        e.vel.x = -2;
        normalEnemies.add(e);
      }
    //Fan bullet enemies
    else
      {
        let fe = new Sprite(810, random(100, 500), 50, 85);
        fe.image = 'images/ene_sprite/enemy-1.png'
        fe.color = color(40, 0, 237);  
        fe.vel.x = -2;
        fe.hasShot = false;
        fe.shootTimer = 60;   // Will shoot bullet every 1s         
        fanEnemies.add(fe);   
        
      }
  }
}


function gokuNormalAttack() //AI Guide Link: https://grok.com/c/691bc1f8-7493-4bf6-8427-5656d23a2003
{
  if (frameCount % 10 === 0) 
    {        
      currentFrame = (currentFrame + 1) % 2;   // 0 → 1 → 0 → 1...
      goku.img = gokuIdle[currentFrame];
    }
  
  //Draw circle of normal attack
  if (meleeAttack)
    {
      meleeTimer++
      //Detect Enemy
      for(let e of normalEnemies)
        {
          if(dist(e.x, e.y, goku.x, goku.y) < 100)
            {
              e.remove();
              score += 20;
            }
        }
      for(let fe of fanEnemies)
        {
          if(dist(fe.x, fe.y, goku.x, goku.y) < 100)
            {
              fe.remove();
              score += 20;
            }
        }
      if(meleeTimer >= 0) // This can help me reset the attack pattern immediately
        {
          meleeAttack = false;
        }
    }
  if (isAttacking)
  {
      // Frame increase
      attackTimer++;
      if(attackTimer >= attackSpeed) // Delay the attack to match with animation
        {
          attackTimer = 0;
          attackFrame++;
      }
  
  // Goku attacking ani
  if (attackFrame < 5)
    {
      goku.img = gokuAttack[attackFrame];
    }    
  else
    {
      // Done 5 frames → return to idle
      isAttacking = false;
      meleeAttack = false;
      goku.img = gokuIdle[0];  
    }  
  }
}

function gokuKameAttack()
{
  if (kameAttack)
    {
      kameTimer++;
      if(kameTimer >= kameSpeed) //Delay the trigger to match with anim Kame
        {
          kameTimer = 0;
          kameAttackFrame++;
        }
      // Goku kamehameha ani
      if (kameAttackFrame < 4)
        {
          goku.img = gokuKame[kameAttackFrame];
        }
      else
        {
          kameAttack = false;
          kameAttackFrame = 0;    
          kameTimer = 0; 
        }
      }
   //Draw Kamehameha
  if (kameActive && kameCharge >= 600) 
    {
      kameTime++;
      if (kameTime >= delayTime)
        {
          
          //Draw the blue light
          fill(89, 202, 255);
          rect(goku.x + 30, goku.y - 22, kameTime * 6, 20);
          circle(goku.x + 40, goku.y - 12, 40);
          
          fill(156, 228, 255);
          rect(goku.x + 35, goku.y - 18, kameTime * 6, 12);
          circle(goku.x + 40, goku.y - 12, 30);
          fill(194, 241, 255);
          circle(goku.x + 30, goku.y - 12, 20);
    
          //Reach 2s explode
          if(kameTime >= 60 && kameTime <= 70)
          {
            fill(89, 202, 255);
            circle(goku.x + kameTime * 6, goku.y - 15, kameTime * 6);
            fill(156, 228, 255);
            rect(goku.x + 45, goku.y - 18, kameTime * 6, 12);
            circle(goku.x + kameTime * 6, goku.y - 15, 300);
            fill(194, 241, 255);
            circle(goku.x + kameTime * 6, goku.y - 15, 200);
        
        
            //Detect Enemy to destroy
            for(let e of normalEnemies)
            {
              if(dist(e.x, e.y, goku.x + kameTime * 6, goku.y - 15) < kameTime * 3 + 20)
              {
                e.remove();
                score += 20;
              }
            }
            //Detect fanEnemy to destroy
            for(let e of fanEnemies)
            {
              if(dist(e.x, e.y, goku.x + kameTime * 6, goku.y - 15) < kameTime * 3 + 20)
              {
                e.remove();
                score += 20;
              }
            }
          }
          if (kameTime > 70) 
          {
            kameActive = false;  // Stop the Kame line
            kameCharge = 0;
          }
        } 
    }
}

function ScoreandHealth()
{
  textSize(20);
  fill(0);
  text("Score: " + score, 50, 50);
  fill(0, 230, 84);
  text("Health: " + health, 50, height - 30);

  // Game over if out of health
  if (health <= 0) 
  {
    noLoop(); //Stop the game
    textSize(50);
    fill(255, 0, 0);
    textAlign(CENTER);
    stroke(0);     
    strokeWeight(6);
    text("GAME OVER", width / 2, height / 2);
  }
  // Win if the score reach 100
  if (score == 100)
  {
    noLoop(); //Stop the game
    textSize(50);
    fill(0, 191, 67);
    textAlign(CENTER);
    text("WIN!!", width / 2, height / 2);
  }
  if (score > 100)
  {
    noLoop(); //Stop the game
    textSize(50);
    fill(0, 191, 67);
    textAlign(CENTER);
    text("WIN!!", width / 2, height / 2);
  }
}

function draw() 
{
  background(135, 206, 235); // Sky blue
  let img = vid.get();
  image(img, 0, 0);
  noStroke();
  
  //Create normalEnemies
  spawnnormalEnemies();
  
  //Move Bullet
  for (i = 0; i < bullets.length; i++)
    {
      bullets[i].move();
      bullets[i].show();
    }
  //Identify Bullet
  for(let fe of fanEnemies)
    {
      fe.shootTimer--;       // countdown every frame
      if (fe.shootTimer <= 0) 
      {      // time to shoot!
        bullets.push(new Bullet(fe.x - 30, fe.y));
        fe.shootTimer = 60;  // reset timer (shoot again after 1s)
      }
    }
  
  //Ani goku Idle. 
  gokuNormalAttack();
  
  //Goku kamehameha
  gokuKameAttack();

  // Move Goku with the mouse
  moveWithMouse();

  // Collision test: Goku got hit by enemy → blood loss
  normalEnemies.collide(goku, hitEnemy);
  fanEnemies.collide(goku, hitEnemy);
  
  //Bullet hit
  for (let i = bullets.length - 1; i >= 0; i--)
    {
      let b = bullets[i];
      if (dist(b.pos.x, b.pos.y, goku.x, goku.y) < 35) 
      {  
        health -= 10;                                     
        bullets.splice(i, 1); //Erase the bullet
      }
    }
  
  //Charge Kamehameha
  chargeKameBar();
  
  // Score and Health
  ScoreandHealth()
}



// Move Goku with the mouse
function moveWithMouse() //Move character
{
  goku.moveTowards(mouseX, mouseY);
}

// Shoot beam when clicking the mouse (right)
function mousePressed() //I want to push the right click but for now it is just as it is..
{
  if (mouseButton == RIGHT && !kameActive && kameCharge >= 600)
    {
       kameActive = true;
       kameTime = 0; 
       kameAttack = true;
       kameAttackFrame = 0;
    }
  if (mouseButton == LEFT && !meleeAttack)
    {
      meleeAttack = true;
      meleeTimer = 0;
      isAttacking = true;
      attackFrame = 0;
    }
}

// When Goku got hit
function hitEnemy(enemy, gokuSprite) {
  enemy.remove();
  health -= 20;
}

//Charge Kamehameha function
function chargeKameBar()
{
  kameCharge = min(kameCharge + 1, 600); //Max is 600, min is based on the progress of kameCharge
  fill(112, 110, 105);
  rect(50, 520, 200, 20)
  let enegyBarWidth = kameCharge / 600 * 200; //Empty energy bar width
  fill(255, 150, 46);
  rect(50, 520, enegyBarWidth, 20)
}




