let capture;
let model1, model2, model3;
let activeModel = null;
let img; 
let bgm;
let sfxmodel1, sfxmodel2, sfxmodel3;

function preload() {

  model1 = loadModel('model1.obj', true);
  model2 = loadModel('model2.obj', true);
  model3 = loadModel('model3.obj', true);

  img = loadImage('teksturFlower.jpeg');
  
  img = loadImage('teksturRicePlant.jpeg');
  
  img = loadImage('teksturTomato2.jpeg');
  img = loadImage('teksturTomato3.png');
  
  bgm = loadSound('Professor and the Plant.mp3');
  
  sfxmodel1 = loadSound('Rice Plant.mp3');  
  sfxmodel2 = loadSound('Flower.mp3'); 
  sfxmodel3 = loadSound('Tomato.mp3');  
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  capture = createCapture(VIDEO);
  capture.size(640, 480);
  capture.hide();
  
  if (!bgm.isPlaying()) {
    bgm.loop();
  }
  
  let volumeSlider = createSlider(0, 1, 1, 0.01);
  volumeSlider.id('volume-slider');
  volumeSlider.position(35, height / 2 - 50); 
  
  volumeSlider.input(() => {
    bgm.setVolume(volumeSlider.value()); 
  });
  
  let volumeIcon = createDiv('<i class="fas fa-volume-up"></i>');
  volumeIcon.position(20, height / 2 - 95);  
  volumeIcon.style('font-size', '20px');
  volumeIcon.style('color', 'white');
}

function draw() {
  background(200);

  ambientLight(160);
  directionalLight(255, 255, 255, 0.3, 1, -0.4);
  pointLight(255, 255, 255, 0, 0, 200); 

  if (activeModel) {
    push();
    translate(0, 0, 0);  
    rotateX(PI); 
    rotateY(frameCount * 0.02); 
    scale(1.5); 

    specularMaterial(250);
    texture(img); 
    model(activeModel);  
    pop();
  }

  push();
  translate(-width / 2, -height / 2);
  image(capture, 0, 0, width, height);
  pop();
}

function selectAsset(name) {
  
  sfxmodel1.stop();
  sfxmodel2.stop();
  sfxmodel3.stop();
  
  if (name === 'model1') {
    activeModel = model1;
    img = loadImage('teksturFlower.jpeg');  
    sfxmodel1.play();
  } else if (name === 'model2') {
    activeModel = model2;
    img = loadImage('teksturFlower.jpeg');  
    sfxmodel2.play();
  } else if (name === 'model3') {
    activeModel = model3;
    img = loadImage('teksturTomato2.jpeg');
    img = loadImage('teksturTomato3.png');
    sfxmodel3.play();
  }
}

function resetAR() {
  activeModel = null;  
  
  sfxmodel1.stop();
  sfxmodel2.stop();
  sfxmodel3.stop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
