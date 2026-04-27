// ============================================================
// BootScene.js — Primera escena que corre
// Solo carga lo mínimo para mostrar la pantalla de carga
// ============================================================

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Aquí cargarías el logo y la barra de progreso
    // Por ahora vacío hasta tener los assets
  }

  create() {
    this.scene.start('PreloadScene');
  }
}
