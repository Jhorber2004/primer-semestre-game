// ============================================================
// GameScene.js — Escena principal: mapa + jugador + NPCs
// ============================================================

import Player from '../entities/Player.js';
import NPC    from '../entities/NPC.js';
import { dialogs } from '../data/dialogs.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
  // 1. PRIMERO el mapa
  const map      = this.make.tilemap({ key: 'facultad' });
  const tileset  = map.addTilesetImage('tileset', 'tiles');
  const suelo    = map.createLayer('Suelo', tileset, 0, 0);
  const objetos  = map.createLayer('Objetos', tileset, 0, 0);
  const colisiones = map.createLayer('Colisiones', tileset, 0, 0);
 colisiones.setCollisionByExclusion([-1, 0]);
  colisiones.setVisible(false);

  // 2. DESPUÉS el jugador
  this.player = new Player(this, 200, 200);

  // 3. DESPUÉS los NPCs
  this.npc_fausto = new NPC(this, 600, 200, 'Don Fausto', 'fausto', dialogs.don_fausto);
  this.npc_mishel = new NPC(this, 700, 350, 'Mishel', 'mishel', dialogs.mishel);
  this.npc_tito   = new NPC(this, 400, 400, 'Tito', 'tito', dialogs.tito);

  // 4. DESPUÉS las colisiones
  this.physics.add.collider(this.player.sprite, colisiones);

  // 5. DESPUÉS la cámara
  this.cameras.main.startFollow(this.player.sprite);
  this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

  // 6. UI
  this.scene.launch('UIScene');
}
  update() {
    this.player.update();
    this.npc_fausto.checkInteraction(this.player);
    this.npc_mishel.checkInteraction(this.player);
    this.npc_tito.checkInteraction(this.player);
  }
}
