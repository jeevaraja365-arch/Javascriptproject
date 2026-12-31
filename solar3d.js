import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// LOAD REALISTIC PLANET TEXTURES

const textureLoader = new THREE.TextureLoader();

const planetTextures = {
    Sun: textureLoader.load('./sun.jpg'),
    Mercury: textureLoader.load('./mercury.jpg'),
    Venus: textureLoader.load('./venus.jpg'),
    Earth: textureLoader.load('./earth.jpg'),
    Mars: textureLoader.load('./mars.jpg'),
    Jupiter: textureLoader.load('./jupitar.jpg'),
    Saturn: textureLoader.load('./saturn.jpg'),
    Uranus: textureLoader.load('./uranus.jpg'),
    Neptune: textureLoader.load('./neptune.jpg')
};

Object.values(planetTextures).forEach(texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
});
// SCENE
const container = document.getElementById('solar3d-container');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    45,
    800 / 400,
    0.1,
    1000
);

camera.position.set(0, 22, 32);

camera.position.set(0, 22, 32);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(
    container.clientWidth || 800,
    container.clientHeight || 400
);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// MOUSE CONTROLS
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 12;
controls.maxDistance = 65;

// LIGHTING
const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambientLight);

const sunLight = new THREE.PointLight(0xffffff, 180);
scene.add(sunLight);

// SUN
const sunGeometry = new THREE.SphereGeometry(2.5, 64, 64);

const sunMaterial = new THREE.MeshBasicMaterial({
    map: planetTextures.Sun
});

const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// SUN GLOW
const glow = new THREE.PointLight(0xff9900, 5, 18);
scene.add(glow);

// PLANET DATA
const planets = [
    { name: 'Mercury', radius: 0.35, distance: 4, color: 0xaaa49b, speed: 1.6 },
    { name: 'Venus', radius: 0.58, distance: 5.5, color: 0xe6b66a, speed: 1.2 },
    { name: 'Earth', radius: 0.65, distance: 7, color: 0x1688ff, speed: 1.0 },
    { name: 'Mars', radius: 0.48, distance: 8.5, color: 0xd94b24, speed: 0.8 },
    { name: 'Jupiter', radius: 1.25, distance: 11, color: 0xc69b70, speed: 0.45 },
    { name: 'Saturn', radius: 1.05, distance: 14, color: 0xd9bd83, speed: 0.35 },
    { name: 'Uranus', radius: 0.85, distance: 17, color: 0x65d9e5, speed: 0.25 },
    { name: 'Neptune', radius: 0.82, distance: 20, color: 0x2455d8, speed: 0.20 }
];

// CREATE PLANETS
const planetObjects = [];

// PLANET SELECTION
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const planetInfo = {
    Mercury: {
        type: "Terrestrial Planet",
        diameter: "4,879 km",
        distance: "57.9 million km",
        orbit: "88 Earth days",
        moons: "0",
        temperature: "167°C"
    },
    Venus: {
        type: "Terrestrial Planet",
        diameter: "12,104 km",
        distance: "108.2 million km",
        orbit: "225 Earth days",
        moons: "0",
        temperature: "464°C"
    },
    Earth: {
        type: "Terrestrial Planet",
        diameter: "12,742 km",
        distance: "149.6 million km",
        orbit: "365.25 days",
        moons: "1",
        temperature: "15°C"
    },
    Mars: {
        type: "Terrestrial Planet",
        diameter: "6,779 km",
        distance: "227.9 million km",
        orbit: "687 Earth days",
        moons: "2",
        temperature: "-65°C"
    },
    Jupiter: {
        type: "Gas Giant",
        diameter: "139,820 km",
        distance: "778.6 million km",
        orbit: "11.86 Earth years",
        moons: "95",
        temperature: "-110°C"
    },
    Saturn: {
        type: "Gas Giant",
        diameter: "116,460 km",
        distance: "1.43 billion km",
        orbit: "29.45 Earth years",
        moons: "274",
        temperature: "-140°C"
    },
    Uranus: {
        type: "Ice Giant",
        diameter: "50,724 km",
        distance: "2.87 billion km",
        orbit: "84 Earth years",
        moons: "28",
        temperature: "-195°C"
    },
    Neptune: {
        type: "Ice Giant",
        diameter: "49,244 km",
        distance: "4.50 billion km",
        orbit: "165 Earth years",
        moons: "16",
        temperature: "-200°C"
    }
};

planets.forEach((data, index) => {

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // ORBIT PATH
    const orbitGeometry = new THREE.TorusGeometry(
        data.distance,
        0.018,
        8,
        180
    );

    const orbitMaterial = new THREE.MeshBasicMaterial({
        color: 0x777799,
        transparent: true,
        opacity: 0.55
    });

    const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
    orbit.rotation.x = Math.PI / 2;
    scene.add(orbit);

    // PLANET
    const geometry = new THREE.SphereGeometry(
        data.radius,
        48,
        48
    );

    const material = new THREE.MeshStandardMaterial({
    map: planetTextures[data.name],
    roughness: 0.85,
    metalness: 0.02
});

    const planet = new THREE.Mesh(geometry, material);

    planet.position.x = data.distance;

    orbitGroup.add(planet);

    // SATURN RINGS
    if (data.name === 'Saturn') {

        const ringGeometry = new THREE.RingGeometry(1.35, 2.0, 80);

        const ringMaterial = new THREE.MeshStandardMaterial({
            color: 0xc9ae7c,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85
        });

        const rings = new THREE.Mesh(ringGeometry, ringMaterial);

        rings.rotation.x = -Math.PI / 2;
        planet.add(rings);
    }

    planetObjects.push({
        group: orbitGroup,
        planet: planet,
        speed: data.speed
    });
});

// STARS
const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 1500; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 180,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 180
    );
}

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.12
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// ANIMATION
function animate() {

    requestAnimationFrame(animate);

    sun.rotation.y += 0.003;

    planetObjects.forEach((item) => {

        item.group.rotation.y += 0.003 * item.speed;

        item.planet.rotation.y += 0.01;
    });

    controls.update();

    renderer.render(scene, camera);
}

animate();

// PLANET CLICK DETECTION

renderer.domElement.addEventListener('click', function(event) {

    const rect = renderer.domElement.getBoundingClientRect();

    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const planetMeshes = planetObjects.map(item => item.planet);

    const intersects = raycaster.intersectObjects(planetMeshes);

    if (intersects.length > 0) {

        const selectedPlanet = intersects[0].object;

        const index = planetObjects.findIndex(
            item => item.planet === selectedPlanet
        );

        const selectedName = planets[index].name;
        const info = planetInfo[selectedName];

        document.getElementById('infoPlanetName').textContent = selectedName;
        document.getElementById('infoPlanetType').textContent = info.type;
        document.getElementById('infoDiameter').textContent = info.diameter;
        document.getElementById('infoDistance').textContent = info.distance;
        document.getElementById('infoOrbit').textContent = info.orbit;
        document.getElementById('infoMoons').textContent = info.moons;
        document.getElementById('infoTemperature').textContent = info.temperature;
    }

});
// RESPONSIVE SCREEN

function resizeSolarSystem() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener('resize', resizeSolarSystem);

// Make resize function available to navigation
window.resizeSolarSystem = resizeSolarSystem;