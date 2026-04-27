// ============================================================
// MenuScene.js — Pantalla de inicio del juego
// ============================================================

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, height / 3, 'El Primer Semestre', {
      fontSize: '48px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 3 + 60, 'UCE — Pedagogía en Informática', {
      fontSize: '18px',
      color: '#aaaaaa'
    }).setOrigin(0.5);

    const btnNueva = this.add.text(width / 2, height / 2 + 40, '▶  Nueva Partida', {
      fontSize: '24px',
      color: '#00ff99'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btnNueva.on('pointerover', () => btnNueva.setColor('#ffffff'));
    btnNueva.on('pointerout',  () => btnNueva.setColor('#00ff99'));
    btnNueva.on('pointerdown', () => this.scene.start('GameScene'));
  }
}
