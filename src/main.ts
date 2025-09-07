import * as THREE from 'three';
import { GUI } from 'dat.gui';
import { vec3 } from 'gl-matrix';

// Basic WebGL simulation scaffold
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Example: Add a simple cube
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 5;

// dat.GUI for parameters
const gui = new GUI();
const params = { rotationSpeed: 0.01 };
gui.add(params, 'rotationSpeed', 0, 0.1);

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += params.rotationSpeed;
    cube.rotation.y += params.rotationSpeed;
    renderer.render(scene, camera);
}

animate();

// Example: using gl-matrix for vector math
const v = vec3.fromValues(1, 2, 3);
vec3.normalize(v, v);
console.log('Normalized vector:', v);
