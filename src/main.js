// ============================================================
// main.js — Punto de entrada del juego
// Aquí se configura Phaser y se registran todas las escenas
// ============================================================

import BootScene     from './scenes/BootScene.js';
import PreloadScene  from './scenes/PreloadScene.js';
import MenuScene     from './scenes/MenuScene.js';
import GameScene     from './scenes/GameScene.js';
import DialogScene   from './scenes/DialogScene.js';
import UIScene       from './scenes/UIScene.js';
import JournalScene  from './scenes/JournalScene.js';

const config = {
  type: Phaser.AUTO,       // Phaser elige automáticamente WebGL o Canvas
  width: 960,
  height: 540,
  backgroundColor: '#1a1a2e',
  physics: {
    default: 'arcade',     // Motor de física simple, perfecto para top-down 2D
    arcade: {
      gravity: { y: 0 },  // Sin gravedad porque es vista superior
      debug: false         // Cambia a true para ver las cajas de colisión
    }
  },
  scene: [
    BootScene,     // 1. Carga assets mínimos
    PreloadScene,  // 2. Carga todos los assets del juego
    MenuScene,     // 3. Pantalla de inicio
    GameScene,     // 4. El juego principal (mapa + movimiento)
    DialogScene,   // 5. Sistema de diálogos con NPCs
    UIScene,       // 6. HUD: XP, diario, capítulo actual
    JournalScene   // 7. Diario de Alex (pantalla de progreso)
  ]
};

const game = new Phaser.Game(config);
