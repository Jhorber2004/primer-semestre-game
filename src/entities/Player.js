// ============================================================
// Player.js — Personaje controlado por el jugador (Alex)
// Movimiento con WASD o flechas, interacción con E
// ============================================================

export default class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.speed = 160;

    // Placeholder visual — reemplazar con sprite real:
    // this.sprite = scene.physics.add.sprite(x, y, 'alex');
    const g = scene.add.graphics();
    g.fillStyle(0x00ff99, 1);
    g.fillRect(-16, -24, 32, 48);
    g.fillStyle(0xffd700, 1);
    g.fillCircle(0, -32, 10); // Cabeza

    this.sprite = scene.physics.add.existing(g);
    this.sprite.x = x;
    this.sprite.y = y;
    this.sprite.body.setSize(32, 48);
    this.sprite.body.setOffset(-16, -24);

    // Teclas
    this.keys = scene.input.keyboard.addKeys({
      up:       Phaser.Input.Keyboard.KeyCodes.W,
      down:     Phaser.Input.Keyboard.KeyCodes.S,
      left:     Phaser.Input.Keyboard.KeyCodes.A,
      right:    Phaser.Input.Keyboard.KeyCodes.D,
      up2:      Phaser.Input.Keyboard.KeyCodes.UP,
      down2:    Phaser.Input.Keyboard.KeyCodes.DOWN,
      left2:    Phaser.Input.Keyboard.KeyCodes.LEFT,
      right2:   Phaser.Input.Keyboard.KeyCodes.RIGHT,
      interact: Phaser.Input.Keyboard.KeyCodes.E
    });
  }

  update() {
    const { keys, sprite, speed } = this;
    const body = sprite.body;

    body.setVelocity(0);

    if (keys.left.isDown  || keys.left2.isDown)  body.setVelocityX(-speed);
    if (keys.right.isDown || keys.right2.isDown) body.setVelocityX(speed);
    if (keys.up.isDown    || keys.up2.isDown)    body.setVelocityY(-speed);
    if (keys.down.isDown  || keys.down2.isDown)  body.setVelocityY(speed);

    // Normaliza velocidad diagonal
    if (body.velocity.x !== 0 && body.velocity.y !== 0) {
      body.velocity.normalize().scale(speed);
    }
  }

  getPosition() {
    return { x: this.sprite.x, y: this.sprite.y };
  }

  // Congela al jugador durante diálogos
  freeze()   { this.sprite.body.setVelocity(0); }
  unfreeze() { /* el update se encarga al reanudar */ }
}
