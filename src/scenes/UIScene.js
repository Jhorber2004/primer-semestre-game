// ============================================================
// UIScene.js — HUD siempre visible sobre el mapa
// Capítulo actual + Puntos de Conocimiento + botón Diario
// ============================================================

export default class UIScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UIScene' });
  }

  create() {
    const { width } = this.scale;

    this.add.rectangle(0, 0, width, 36, 0x050510, 0.93).setOrigin(0);

    this.chapterText = this.add.text(16, 8, '📖 Capítulo 1: El primer día', {
      fontSize: '13px', color: '#aaaacc'
    });

    this.pkText = this.add.text(width - 20, 8, '⭐ PK: 0', {
      fontSize: '13px', color: '#00ff99'
    }).setOrigin(1, 0);

    const btnDiario = this.add.text(width / 2, 8, '📓 Diario de Alex', {
      fontSize: '13px', color: '#ffffff'
    }).setOrigin(0.5, 0).setInteractive({ useHandCursor: true });

    btnDiario.on('pointerover', () => btnDiario.setColor('#00ff99'));
    btnDiario.on('pointerout',  () => btnDiario.setColor('#ffffff'));
    btnDiario.on('pointerdown', () => {
      this.scene.launch('JournalScene');
      this.scene.pause('GameScene');
    });
  }

  updatePK(value) {
    this.pkText.setText(`⭐ PK: ${value}`);
  }

  updateChapter(text) {
    this.chapterText.setText(`📖 ${text}`);
  }
}
