// ============================================================
// NPC.js — Personajes con los que Alex puede interactuar
// Detecta proximidad y lanza DialogScene al presionar E
// ============================================================

export default class NPC {
  constructor(scene, x, y, name, portraitKey, dialog) {
    this.scene             = scene;
    this.name              = name;
    this.portraitKey       = portraitKey;
    this.dialog            = dialog || [];
    this.interactionRadius = 80;
    this.interactKey       = scene.input.keyboard.addKey('E');
    this.indicatorVisible  = false;

    // Placeholder visual
    const g = scene.add.graphics();
    g.fillStyle(0xff6644, 1);
    g.fillRect(-16, -24, 32, 48);
    g.fillStyle(0xffcc99, 1);
    g.fillCircle(0, -32, 10);

    // Nombre flotante
    this.nameLabel = scene.add.text(x, y - 48, name, {
      fontSize: '11px',
      color: '#ffffff',
      backgroundColor: '#00000099',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);

    // Indicador "Presiona E"
    this.indicator = scene.add.text(x, y - 68, '[ E ]', {
      fontSize: '11px',
      color: '#ffff00',
      backgroundColor: '#00000099',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5).setVisible(false);

    this.sprite = scene.physics.add.existing(g);
    this.sprite.x = x;
    this.sprite.y = y;
    this.sprite.body.setImmovable(true);
    this.sprite.body.setSize(32, 48);
    this.sprite.body.setOffset(-16, -24);
  }

  checkInteraction(player) {
    const dist = Phaser.Math.Distance.Between(
      player.sprite.x, player.sprite.y,
      this.sprite.x,   this.sprite.y
    );

    const inRange = dist < this.interactionRadius;

    // Muestra u oculta el indicador
    this.indicator.setVisible(inRange);

    if (inRange && Phaser.Input.Keyboard.JustDown(this.interactKey)) {
      this.startDialog();
    }
  }

  startDialog() {
    this.scene.scene.launch('DialogScene', {
      npcName:     this.name,
      portraitKey: this.portraitKey,
      dialog:      this.dialog
    });
    this.scene.scene.pause('GameScene');
  }
}
