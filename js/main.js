/**
 * App Bootstrap
 * Initializes all modules and orchestrates the application startup.
 */
import { Loader } from './loader.js';
import { Cursor } from './cursor.js';
import { SmoothScroll } from './scroll.js';
import { Animations } from './animations.js';
import { ThreeScene } from './three-scene.js';

// Components
import { Hero } from './components/hero.js';
import { Skills } from './components/skills.js';
import { Contact } from './components/contact.js';

class App {
  constructor() {
    this.modules = {};
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  init() {
    // 1. Initialize Custom Cursor (immediate interaction)
    this.modules.cursor = new Cursor();

    // 2. Initialize Three.js Scene (in background)
    const canvas = document.getElementById('three-canvas');
    if (canvas) {
      this.modules.threeScene = new ThreeScene(canvas);
      // Start render loop
      const render = () => {
        this.modules.threeScene.animate();
        requestAnimationFrame(render);
      };
      render();
    }

    // 3. Initialize Loader (blocks UI until ready)
    this.modules.loader = new Loader(() => this.onLoadComplete());

    // 4. Initialize section components
    this.modules.hero = new Hero();
    this.modules.skills = new Skills();
    this.modules.contact = new Contact();
  }

  onLoadComplete() {
    // 5. Initialize Scroll & Animations only after loader finishes
    this.modules.scroll = new SmoothScroll((scrollY) => {
      if (this.modules.threeScene) {
        this.modules.threeScene.updateScroll(scrollY);
      }
    });

    this.modules.animations = new Animations();
    
    // Trigger hero entrance
    this.modules.animations.playHeroEntrance();
  }
}

// Start app
new App();
