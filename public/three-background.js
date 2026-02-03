// Three.js Background Animation
let scene, camera, renderer, particles;

function initThreeJS() {
  const canvas = document.getElementById('canvas');
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x0a0e27, 1);
  camera.position.z = 50;

  // Create particle system
  const geometry = new THREE.BufferGeometry();
  const vertices = [];
  const speeds = [];

  for (let i = 0; i < 150; i++) {
    vertices.push(
      (Math.random() - 0.5) * 200,
      (Math.random() - 0.5) * 200,
      (Math.random() - 0.5) * 200
    );
    speeds.push(
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.2
    );
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));

  const material = new THREE.PointsMaterial({
    color: 0x667eea,
    size: 1.5,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Add lights
  const light = new THREE.PointLight(0xffffff, 0.5);
  light.position.set(50, 50, 50);
  scene.add(light);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);

    particles.rotation.x += 0.0002;
    particles.rotation.y += 0.0003;

    const positions = geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += speeds[i / 3 * 3] * 0.3;
      positions[i + 1] += speeds[i / 3 * 3 + 1] * 0.3;
      positions[i + 2] += speeds[i / 3 * 3 + 2] * 0.3;

      // Bounce particles
      if (Math.abs(positions[i]) > 100) speeds[i / 3 * 3] *= -1;
      if (Math.abs(positions[i + 1]) > 100) speeds[i / 3 * 3 + 1] *= -1;
      if (Math.abs(positions[i + 2]) > 100) speeds[i / 3 * 3 + 2] *= -1;
    }
    geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();

  // Handle window resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initThreeJS);
