let scene, camera, renderer, controls;
let cakeGroup;

// TERMINAL INTRO TEXT
const terminalLines = [
  "> initializing program...",
  "...",
  "> locating special person",
  "...",
  "> name detected: Fatiha 💖",
  "...",
  "> checking calendar",
  "...",
  "> today is your birthday 🎂",
  "...",
  "> this program was created just for you",
  "...",
  "> thank you for your kindness, creativity, and hard work",
  "...",
  "> you will always be part of this team",
  "...",
  "> wishing you success, happiness, and beautiful new beginnings",
  "...",
  "> press play to continue ✨"
];

const terminal = document.getElementById("terminal");
const title = document.getElementById("title");
const startBtn = document.getElementById("startBtn");

let lineIndex = 0;
let charIndex = 0;

function typeTerminal() {
  if (lineIndex >= terminalLines.length) {
    title.style.display = "block";
    startBtn.style.display = "block";

    title.classList.add("fade-in");
    startBtn.classList.add("fade-in");
    return;
  }

  const currentLine = terminalLines[lineIndex];

  if (charIndex < currentLine.length) {
    terminal.textContent += currentLine.charAt(charIndex);
    charIndex++;
    setTimeout(typeTerminal, 45);
  } else {
    terminal.textContent += "\n";
    charIndex = 0;
    lineIndex++;
    setTimeout(typeTerminal, 450);
  }
}

typeTerminal();


// Start Button
document.getElementById("startBtn").onclick = () => {
  document.getElementById("intro").style.display = "none";
  document.getElementById("music").play();

  init();
  animate();
};

function init() {
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050010);

  // Camera
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 6, 14);

// Big Billboard Tribute
const boardWidth = 12;
const boardHeight = 6;

// Create a canvas for the board texture
const boardCanvas = document.createElement("canvas");
boardCanvas.width = 1024;
boardCanvas.height = 512;
const boardCtx = boardCanvas.getContext("2d");

// Background color of the board
boardCtx.fillStyle = "#1e1e2f"; // dark purple-blue for contrast
boardCtx.fillRect(0, 0, boardCanvas.width, boardCanvas.height);

// Fun gradient for text
const gradient = boardCtx.createLinearGradient(0, 0, boardCanvas.width, 0);
gradient.addColorStop(0, "#ff69b4");
gradient.addColorStop(0.5, "#ffb6c1");
gradient.addColorStop(1, "#ffd1dc");

// Title text
boardCtx.fillStyle = gradient;
boardCtx.font = "bold 64px 'Arial'";
boardCtx.textAlign = "center";
boardCtx.fillText("✨ Thank You Fatiha ✨", boardCanvas.width/2, 120);

// Subtitle
boardCtx.font = "36px cursive";
boardCtx.fillStyle = "#ffffff";
boardCtx.fillText("Our Amazing Graphic Designer 💖", boardCanvas.width/2, 200);

// Fun little doodles (like stars and hearts)
boardCtx.fillStyle = "#ff69b4";
for(let i=0;i<50;i++){
    const x = Math.random()*boardCanvas.width;
    const y = Math.random()*boardCanvas.height;
    const size = Math.random()*10 + 5;
    boardCtx.fillText("★", x, y);
}
for(let i=0;i<30;i++){
    const x = Math.random()*boardCanvas.width;
    const y = Math.random()*boardCanvas.height;
    const size = Math.random()*12 + 5;
    boardCtx.fillText("♥", x, y);
}

// Create Three.js texture
const boardTexture = new THREE.CanvasTexture(boardCanvas);

// Create the board mesh
const board = new THREE.Mesh(
    new THREE.PlaneGeometry(boardWidth, boardHeight),
    new THREE.MeshStandardMaterial({ map: boardTexture, side: THREE.DoubleSide })
);

// Position it in the scene
board.position.set(0, 4, -15); // in front of the table
scene.add(board);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  document.body.appendChild(renderer.domElement);

  // Controls
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // Lights
  const warmLight = new THREE.PointLight(0xffccaa, 1.5, 100);
  warmLight.position.set(0, 10, 10);
  warmLight.castShadow = true;
  scene.add(warmLight);

  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambient);

  // Background (Bokeh Living Room)
  const loader = new THREE.TextureLoader();
  const bgTexture = loader.load("textures/livingroom_bokeh.jpg");
  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 50),
    new THREE.MeshBasicMaterial({ map: bgTexture })
  );
  bg.position.set(0, 10, -30);
  scene.add(bg);

  // Table
  // Texture Loader
const textureLoader = new THREE.TextureLoader();

// Load table texture
const tableTexture = textureLoader.load('/textures/table.jpg');
tableTexture.wrapS = THREE.RepeatWrapping;
tableTexture.wrapT = THREE.RepeatWrapping;
tableTexture.repeat.set(2, 2); // adjust if needed
tableTexture.anisotropy = 16;

// Table material with texture
const tableMaterial = new THREE.MeshStandardMaterial({
  map: tableTexture,
  roughness: 0.6,
  metalness: 0.05
});

// Table mesh
const table = new THREE.Mesh(
  new THREE.BoxGeometry(13, 0.6, 13),
  tableMaterial
);

table.position.y = -0.3;
table.receiveShadow = true;

scene.add(table);

  // Cloth Napkin (Buffalo Plaid)
  const clothTexture = loader.load("textures/purple_black_plaid.jpg");
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshStandardMaterial({ map: clothTexture, side: THREE.DoubleSide })
  );
  cloth.rotation.x = -Math.PI / 2; // flat
  cloth.rotation.z = Math.PI / 4;  // diagonal
  cloth.position.y = 0.01;
  cloth.receiveShadow = true;
  scene.add(cloth);

  // Cake on Plate
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 0.2, 40),
    new THREE.MeshStandardMaterial({ color: 0xdda0dd, metalness: 0.3, roughness: 0.5 })
  );
  plate.position.y = 0.3;
  plate.castShadow = true;
  plate.receiveShadow = true;
  scene.add(plate);

  const cakeColors = [0xffc0cb, 0xffffff, 0xff69b4];
  cakeGroup = new THREE.Group();
  cakeColors.forEach((c, i) => {
    const layer = new THREE.Mesh(
      new THREE.CylinderGeometry(2 - i * 0.3, 2 - i * 0.3, 0.6, 40),
      new THREE.MeshStandardMaterial({ color: c })
    );
    layer.position.y = 0.3 + i * 0.6;
    layer.castShadow = true;
    layer.receiveShadow = true;
    cakeGroup.add(layer);
  });
  cakeGroup.position.y = 0.2;
  scene.add(cakeGroup);

  // Cake Toppings: Strawberries
  const strawberryGeo = new THREE.SphereGeometry(0.2, 16, 16);
  const strawberryMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  const strawberry1 = new THREE.Mesh(strawberryGeo, strawberryMat);
  strawberry1.position.set(0.5, 1.8, 0);
  strawberry1.castShadow = true;
  cakeGroup.add(strawberry1);

  const strawberry2 = strawberry1.clone();
  strawberry2.position.set(-0.5, 1.8, 0);
  cakeGroup.add(strawberry2);

// Candles
for (let i = 0; i < 5; i++) {
  const candle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );

  candle.position.set(
    Math.cos(i) * 0.6,
    2.1,
    Math.sin(i) * 0.6
  );

  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0xff6600
    })
  );

  flame.userData.flicker = true;

  flame.position.y = 0.3;
  candle.add(flame);
  cakeGroup.add(candle);
}

// Gift Box
const gift = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({
    color: 0xff69b4,
    roughness: 0.4
  })
);

gift.position.set(-3, 0.5, 0);
scene.add(gift);

const ribbon = new THREE.Mesh(
  new THREE.BoxGeometry(1.05, 0.1, 0.1),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);
ribbon.position.y = 0.55;
gift.add(ribbon);

  // Pocky Sticks
  const pockyMat = new THREE.MeshStandardMaterial({ color: 0xd2a679 });
  const pocky1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1), pockyMat);
  pocky1.position.set(0.3, 2, 0.3);
  pocky1.rotation.z = -Math.PI / 4;
  cakeGroup.add(pocky1);

  const pocky2 = pocky1.clone();
  pocky2.position.set(-0.3, 2, -0.3);
  pocky2.rotation.z = Math.PI / 4;
  cakeGroup.add(pocky2);

  // Rose-Gold Photo Frames
  const pics = ["pic1.jpg", "pic2.jpg", "pic3.jpg", "pic4.jpg"];
  pics.forEach((p, i) => {
    const tex = loader.load(p);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xb76e79, metalness: 0.7, roughness: 0.3 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2, 0.1), frameMat);
    frame.castShadow = true;

    const photo = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 1.8),
      new THREE.MeshStandardMaterial({ map: tex })
    );
    photo.position.z = 0.06;
    frame.add(photo);

    frame.position.set(Math.cos(i * 1.5) * 5, 1, Math.sin(i * 1.5) * 5);
    frame.lookAt(0, 1, 0);
    scene.add(frame);
  });

  // Greeting Card
 const canvas = document.createElement("canvas");
canvas.width = 512;
canvas.height = 512;
const ctx = canvas.getContext("2d");
ctx.fillStyle = "white";
ctx.fillRect(0, 0, 512, 512);
ctx.fillStyle = "brown";
ctx.font = "bold 64px Arial";
ctx.fillText("🧸", 230, 200);
ctx.font = "32px cursive";
ctx.fillText("Happy Birthday!", 120, 350);;

  const cardTexture = new THREE.CanvasTexture(canvas);
  const card = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshStandardMaterial({ map: cardTexture, transparent: true })
  );
  card.position.set(3, 0.75, 0);
  card.rotation.y = -Math.PI / 6;
  scene.add(card);

// Bold, centered "Open me, Fatiha!" with shadow
ctx.font = "bold 28px Arial";  // bold font
ctx.fillStyle = "#ff1493";     // bright pink
ctx.textAlign = "center";
ctx.shadowColor = "rgba(0,0,0,0.3)";
ctx.shadowBlur = 4;
ctx.fillText("Open me, Fatiha!", 256, 380);

  // Stars (Optional Decoration)
  const starGeo = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 1500; i++) {
    positions.push((Math.random() - 0.5) * 400, Math.random() * 200, (Math.random() - 0.5) * 400);
  }
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1 }));
  scene.add(stars);

// Balloons
const balloons = new THREE.Group();

const balloonColors = [0xff69b4, 0xffc0cb, 0xb19cd9, 0xffd1dc];

for (let i = 0; i < 12; i++) {
  const balloon = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 24, 24),
    new THREE.MeshStandardMaterial({
      color: balloonColors[i % balloonColors.length],
      roughness: 0.3
    })
  );

  balloon.position.set(
    Math.random() * 10 - 5,
    Math.random() * 3 + 3,
    Math.random() * 10 - 5
  );

  balloons.add(balloon);
}


scene.add(balloons);

  // Raycaster for clicking card
  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  window.addEventListener("click", (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(scene.children);
    hit.forEach((h) => {
      if (h.object === card) openPopup();
    });
  });

  // Resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Popup

document.getElementById("cardSound").play();

function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
window.closePopup = closePopup;

// Animate
function animate() {
  requestAnimationFrame(animate);
  if (cakeGroup) cakeGroup.rotation.y += 0.003;
  controls.update();
  scene.traverse((obj) => {
  if (obj.userData.flicker) {
    obj.scale.y = 0.8 + Math.random() * 0.4;
  }
});
  renderer.render(scene, camera);

balloons.children.forEach((b) => {
  b.position.y += 0.002;
  if (b.position.y > 10) {
    b.position.y = 3;
  }
});
card.rotation.y = Math.sin(Date.now() * 0.001) * 0.05;

}