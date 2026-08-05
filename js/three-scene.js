/**
 * Three.js Neural Network Scene
 * Creates the immersive 3D background with particles, neural connections,
 * animated geometry, dynamic lighting, and post-processing effects.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import vertexShader from '../shaders/vertex.glsl';
import fragmentShader from '../shaders/fragment.glsl';

export class ThreeScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.mouse = new THREE.Vector2(0, 0);
    this.targetMouse = new THREE.Vector2(0, 0);
    this.clock = new THREE.Clock();
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isMobile = window.innerWidth < 768;
    this.scrollY = 0;
    this.nodes = [];
    this.connections = [];

    this.init();
  }

  init() {
    this.createRenderer();
    this.createScene();
    this.createCamera();
    this.createLights();
    this.createParticles();
    this.createNeuralNetwork();
    this.createCoreGeometry();
    this.createPostProcessing();
    this.addEventListeners();
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
  }

  createScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x050505, 0.035);
  }

  createCamera() {
    this.camera = new THREE.PerspectiveCamera(60, this.width / this.height, 0.1, 100);
    this.camera.position.set(0, 0, 20);
    this.camera.lookAt(0, 0, 0);
  }

  createLights() {
    // Ambient light for base illumination
    const ambient = new THREE.AmbientLight(0x0a0a2e, 0.5);
    this.scene.add(ambient);

    // Dynamic point lights
    this.light1 = new THREE.PointLight(0x00d4ff, 2, 30);
    this.light1.position.set(5, 5, 5);
    this.scene.add(this.light1);

    this.light2 = new THREE.PointLight(0x7c3aed, 1.5, 30);
    this.light2.position.set(-5, -3, 5);
    this.scene.add(this.light2);

    this.light3 = new THREE.PointLight(0x00ffc8, 1, 25);
    this.light3.position.set(0, 5, -5);
    this.scene.add(this.light3);
  }

  createParticles() {
    const count = this.isMobile ? 800 : 2000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randomness = new Float32Array(count);

    const colorPalette = [
      new THREE.Color(0x00d4ff),
      new THREE.Color(0x7c3aed),
      new THREE.Color(0x00ffc8),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Distribute in a sphere
      const radius = 15 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      scales[i] = 0.5 + Math.random() * 1.5;
      randomness[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('aRandomness', new THREE.BufferAttribute(randomness, 1));

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uSize: { value: 40 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    this.particles = new THREE.Points(geometry, this.particleMaterial);
    this.scene.add(this.particles);
  }

  createNeuralNetwork() {
    const nodeCount = this.isMobile ? 20 : 40;

    // Create nodes
    const nodeGeometry = new THREE.SphereGeometry(0.08, 8, 8);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.8,
    });

    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial.clone());
      const spread = 12;
      node.position.set(
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread
      );
      node.userData = {
        originalPos: node.position.clone(),
        speed: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      };
      this.scene.add(node);
      this.nodes.push(node);
    }

    // Create connections between nearby nodes
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
    });

    const maxDist = 5;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dist = this.nodes[i].position.distanceTo(this.nodes[j].position);
        if (dist < maxDist) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            this.nodes[i].position,
            this.nodes[j].position,
          ]);
          const line = new THREE.Line(lineGeometry, connectionMaterial.clone());
          line.userData = { nodeA: i, nodeB: j, maxDist };
          this.scene.add(line);
          this.connections.push(line);
        }
      }
    }
  }

  createCoreGeometry() {
    // Central wireframe icosahedron — the "AI Core"
    const icoGeometry = new THREE.IcosahedronGeometry(2.5, 1);
    const icoMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    this.coreIco = new THREE.Mesh(icoGeometry, icoMaterial);
    this.scene.add(this.coreIco);

    // Inner glow sphere
    const glowGeometry = new THREE.SphereGeometry(1.8, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.03,
    });
    this.coreGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    this.scene.add(this.coreGlow);

    // Energy ring
    const ringGeometry = new THREE.TorusGeometry(3.5, 0.02, 8, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.2,
    });
    this.ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
    this.ring1.rotation.x = Math.PI * 0.5;
    this.scene.add(this.ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4, 0.015, 8, 100),
      new THREE.MeshBasicMaterial({ color: 0x00ffc8, transparent: true, opacity: 0.1 })
    );
    ring2.rotation.x = Math.PI * 0.3;
    ring2.rotation.y = Math.PI * 0.2;
    this.ring2 = ring2;
    this.scene.add(this.ring2);
  }

  createPostProcessing() {
    if (this.isMobile) {
      this.composer = null;
      return;
    }

    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      0.8,   // strength
      0.4,   // radius
      0.85   // threshold
    );
    this.composer.addPass(bloomPass);

    // Film grain shader
    const filmGrainShader = {
      uniforms: {
        tDiffuse: { value: null },
        uTime: { value: 0 },
        uIntensity: { value: 0.04 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;
        
        float random(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }
        
        void main() {
          vec4 color = texture2D(tDiffuse, vUv);
          float grain = random(vUv + uTime) * uIntensity;
          color.rgb += grain - uIntensity * 0.5;
          gl_FragColor = color;
        }
      `,
    };

    this.grainPass = new ShaderPass(filmGrainShader);
    this.composer.addPass(this.grainPass);
  }

  addEventListeners() {
    window.addEventListener('mousemove', (e) => {
      this.targetMouse.x = (e.clientX / this.width) * 2 - 1;
      this.targetMouse.y = -(e.clientY / this.height) * 2 + 1;
    });

    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.isMobile = this.width < 768;

    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (this.composer) {
      this.composer.setSize(this.width, this.height);
    }
  }

  updateScroll(scrollY) {
    this.scrollY = scrollY;
  }

  animate() {
    if (this.isReducedMotion) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const elapsed = this.clock.getElapsedTime();

    // Smooth mouse following
    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

    // Camera parallax
    this.camera.position.x = this.mouse.x * 2;
    this.camera.position.y = this.mouse.y * 1.5 - this.scrollY * 0.003;
    this.camera.lookAt(0, -this.scrollY * 0.002, 0);

    // Update particle shader time
    if (this.particleMaterial) {
      this.particleMaterial.uniforms.uTime.value = elapsed;
    }

    // Rotate particles slowly
    if (this.particles) {
      this.particles.rotation.y = elapsed * 0.02;
      this.particles.rotation.x = Math.sin(elapsed * 0.01) * 0.1;
    }

    // Animate core geometry
    if (this.coreIco) {
      this.coreIco.rotation.x = elapsed * 0.15;
      this.coreIco.rotation.y = elapsed * 0.1;
      this.coreIco.rotation.z = elapsed * 0.05;
      // Gentle breathing
      const scale = 1 + Math.sin(elapsed * 0.5) * 0.05;
      this.coreIco.scale.setScalar(scale);
    }

    if (this.coreGlow) {
      const glowScale = 1 + Math.sin(elapsed * 0.8) * 0.1;
      this.coreGlow.scale.setScalar(glowScale);
      this.coreGlow.material.opacity = 0.02 + Math.sin(elapsed) * 0.01;
    }

    // Rings rotation
    if (this.ring1) {
      this.ring1.rotation.z = elapsed * 0.2;
    }
    if (this.ring2) {
      this.ring2.rotation.z = -elapsed * 0.15;
      this.ring2.rotation.x = Math.PI * 0.3 + Math.sin(elapsed * 0.3) * 0.2;
    }

    // Animate neural network nodes
    for (const node of this.nodes) {
      const { originalPos, speed, phase } = node.userData;
      node.position.x = originalPos.x + Math.sin(elapsed * speed + phase) * 0.3;
      node.position.y = originalPos.y + Math.cos(elapsed * speed * 0.7 + phase) * 0.3;
      node.position.z = originalPos.z + Math.sin(elapsed * speed * 0.5 + phase * 2) * 0.2;

      // Pulse opacity
      node.material.opacity = 0.4 + Math.sin(elapsed * 2 + phase) * 0.4;
    }

    // Update connection lines
    for (const conn of this.connections) {
      const { nodeA, nodeB, maxDist } = conn.userData;
      const posA = this.nodes[nodeA].position;
      const posB = this.nodes[nodeB].position;

      const positions = conn.geometry.attributes.position.array;
      positions[0] = posA.x; positions[1] = posA.y; positions[2] = posA.z;
      positions[3] = posB.x; positions[4] = posB.y; positions[5] = posB.z;
      conn.geometry.attributes.position.needsUpdate = true;

      // Fade based on distance
      const dist = posA.distanceTo(posB);
      conn.material.opacity = Math.max(0, 0.1 * (1 - dist / maxDist));
    }

    // Animate lights
    this.light1.position.x = Math.sin(elapsed * 0.3) * 8;
    this.light1.position.y = Math.cos(elapsed * 0.4) * 6;
    this.light2.position.x = Math.cos(elapsed * 0.25) * 7;
    this.light2.position.z = Math.sin(elapsed * 0.35) * 5;
    this.light3.position.y = Math.sin(elapsed * 0.5) * 5;

    // Scene fades as user scrolls past hero
    const fadeStart = this.height * 0.3;
    const fadeEnd = this.height * 1.5;
    const opacity = 1 - Math.min(1, Math.max(0, (this.scrollY - fadeStart) / (fadeEnd - fadeStart)));
    this.scene.traverse((child) => {
      if (child.material && child !== this.particles) {
        // Skip particles — they have their own shader
      }
    });
    // Simply scale down the canvas opacity via CSS is more performant
    this.canvas.style.opacity = Math.max(0.15, opacity);

    // Update grain time
    if (this.grainPass) {
      this.grainPass.uniforms.uTime.value = elapsed;
    }

    // Render
    if (this.composer && !this.isMobile) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  dispose() {
    this.renderer.dispose();
    this.scene.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    });
  }
}
