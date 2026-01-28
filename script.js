// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a20);

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 5, 12);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Controls (WORKING VERSION)
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 5;
controls.maxDistance = 20;

// Lights
const light1 = new THREE.PointLight(0xffffff, 1);
light1.position.set(5, 10, 5);
scene.add(light1);

scene.add(new THREE.AmbientLight(0xffffff, 0.6));

// Table
const table = new THREE.Mesh(
  new THREE.CylinderGeometry(5, 5, 0.5, 32),
  new THREE.MeshStandardMaterial({ color: 0x555555 })
);

table.position.y = -0.5;
scene.add(table);

// Cake
const cake = new THREE.Mesh(
  new THREE.CylinderGeometry(2, 2, 1.2, 32),
  new THREE.MeshStandardMaterial({ color: 0xffc0cb })
);

cake.position.y = 0.7;
scene.add(cake);

// Candles
for (let i = 0; i < 5; i++) {

  const candle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );

  candle.position.set(
    Math.cos(i) * 0.7,
    1.4,
    Math.sin(i) * 0.7
  );

  scene.add(candle);
}

// Photos
const loader = new THREE.TextureLoader();

const photos = [
  "pic1.jpg",
  "pic2.jpg",
  "pic3.jpg",
  "pic4.jpg"
];

photos.forEach((img, i) => {

  const tex = loader.load(img);

  const frame = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshStandardMaterial({ map: tex })
  );

  frame.position.set(
    Math.cos(i * 1.5) * 4,
    1,
    Math.sin(i * 1.5) * 4
  );

  frame.lookAt(0, 1, 0);

  scene.add(frame);
});

// Card
const card = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 1.5),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);

card.position.set(0, 1, -3);
card.name = "card";

scene.add(card);

// Raycaster
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Click
window.addEventListener("click", (e) => {

  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const hits = raycaster.intersectObjects(scene.children);

  hits.forEach(hit => {
    if (hit.object.name === "card") {
      openPopup();
    }
  });
});

// Popup
function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

window.closePopup = closePopup;

// Stars
const stars = new THREE.BufferGeometry();
const starCount = 1500;

const positions = [];

for (let i = 0; i < starCount; i++) {

  positions.push(
    (Math.random() - 0.5) * 400,
    Math.random() * 200,
    (Math.random() - 0.5) * 400
  );
}

stars.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(positions, 3)
);

const starMat = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.7
});

const starField = new THREE.Points(stars, starMat);
scene.add(starField);

// Resize
window.addEventListener("resize", () => {

  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animate
function animate() {

  requestAnimationFrame(animate);

  cake.rotation.y += 0.002;

  controls.update();

  renderer.render(scene, camera);
}

animate();