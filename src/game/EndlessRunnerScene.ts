import Phaser from 'phaser';
import { soundEngine } from '../audio/soundEngine';
import {
  CostumeId,
  GameHudState,
  MagicItemType,
  PetId,
} from '../types/game';
import {
  buildMomoTextures,
  buildPetTexture,
  buildSharedGameTextures,
  MomoPose,
} from './phaserTextures';
import { TouchInputState } from './MomoPhaserGame';

export interface EndlessResult {
  score: number;
  coinsEarned: number;
  distanceMeters: number;
  quizzesSolved: number;
  enemiesDefeated: number;
}

export interface EndlessBridgeCallbacks {
  costume: CostumeId;
  pet: PetId;
  onHudUpdate: (hud: GameHudState) => void;
  onMysteryBox: (seed: number) => void;
  onRunEnd: (result: EndlessResult) => void;
  onBannerToast: (msg: string) => void;
}

interface EndlessEnemy {
  sprite: Phaser.Physics.Arcade.Sprite;
  type: 'jelly_bob' | 'choco_ball' | 'angry_donut';
  minX: number;
  maxX: number;
  dir: number;
}

export class EndlessRunnerScene extends Phaser.Scene {
  private callbacks: EndlessBridgeCallbacks;
  private player!: Phaser.Physics.Arcade.Sprite;
  private petSprite?: Phaser.GameObjects.Sprite;
  private shieldRing?: Phaser.GameObjects.Arc;
  private rainbowAura?: Phaser.GameObjects.Arc;

  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private bouncePads!: Phaser.Physics.Arcade.StaticGroup;
  private coins!: Phaser.Physics.Arcade.Group;
  private magicItems!: Phaser.Physics.Arcade.Group;
  private mysteryBoxes!: Phaser.Physics.Arcade.StaticGroup;
  private enemies: EndlessEnemy[] = [];

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyA!: Phaser.Input.Keyboard.Key;
  private keyD!: Phaser.Input.Keyboard.Key;
  private keyW!: Phaser.Input.Keyboard.Key;
  private keyE!: Phaser.Input.Keyboard.Key;
  private keySpace!: Phaser.Input.Keyboard.Key;

  public touchInput: TouchInputState = {
    left: false,
    right: false,
    jump: false,
    special: false,
  };
  private prevTouchJump = false;
  private prevTouchSpecial = false;

  private lives = 5;
  private maxLives = 6;
  private score = 0;
  private coinsCollected = 0;
  private quizzesAnswered = 0;
  private enemiesDefeated = 0;
  private combo = 0;
  private comboExpiresAt = 0;
  private maxDistance = 0;

  private generatedUntilX = 0;
  private chunkCount = 0;
  private safeGroundX = 120;
  private safeGroundY = 420;

  private activeBoxSprite: Phaser.Physics.Arcade.Sprite | null = null;
  private jumpsUsed = 0;
  private invulnerableUntil = 0;
  private specialCooldownUntil = 0;
  private laughUntil = 0;
  private cryUntil = 0;
  private flyUntil = 0;
  private speedUntil = 0;
  private hasShield = false;
  private rainbowUntil = 0;
  private isPausedByModal = false;
  private isGameOver = false;
  private currentPose: MomoPose = 'idle';
  private lastHudPush = 0;

  private starEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;
  private bubbleEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;

  constructor(callbacks: EndlessBridgeCallbacks) {
    super('EndlessRunnerScene');
    this.callbacks = callbacks;
  }

  create() {
    this.enemies = [];
    this.lives = 5;
    this.score = 0;
    this.coinsCollected = 0;
    this.quizzesAnswered = 0;
    this.enemiesDefeated = 0;
    this.combo = 0;
    this.maxDistance = 0;
    this.generatedUntilX = 0;
    this.chunkCount = 0;
    this.safeGroundX = 120;
    this.safeGroundY = 420;
    this.isPausedByModal = false;
    this.isGameOver = false;
    this.flyUntil = 0;
    this.speedUntil = 0;
    this.hasShield = false;
    this.rainbowUntil = 0;

    buildSharedGameTextures(this);
    buildMomoTextures(this, this.callbacks.costume);
    buildPetTexture(this, this.callbacks.pet);

    // Huge sky tile fixed to camera
    const skyKey = 'endless_sky';
    if (this.textures.exists(skyKey)) this.textures.remove(skyKey);
    const skyCanvas = this.textures.createCanvas(skyKey, 32, 560);
    if (skyCanvas) {
      const ctx = skyCanvas.getContext();
      const grad = ctx.createLinearGradient(0, 0, 0, 560);
      grad.addColorStop(0, '#AEE4FF');
      grad.addColorStop(1, '#FFE3F1');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 560);
      skyCanvas.refresh();
    }
    this.add.tileSprite(0, 0, 1280, 560, skyKey).setOrigin(0, 0).setScrollFactor(0).setDepth(-20);

    // Block texture for endless islands
    const gKey = 'endless_ground';
    if (this.textures.exists(gKey)) this.textures.remove(gKey);
    const gTex = this.textures.createCanvas(gKey, 320, 80);
    if (gTex) {
      const ctx = gTex.getContext();
      ctx.fillStyle = '#FF9AC6';
      ctx.beginPath();
      ctx.roundRect(0, 0, 320, 80, 12);
      ctx.fill();
      ctx.fillStyle = '#FFF6FB';
      ctx.beginPath();
      ctx.roundRect(0, 0, 320, 16, 10);
      ctx.fill();
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(1, 1, 318, 78, 11);
      ctx.stroke();
      gTex.refresh();
    }

    const pKey = 'endless_plat';
    if (this.textures.exists(pKey)) this.textures.remove(pKey);
    const pTex = this.textures.createCanvas(pKey, 160, 26);
    if (pTex) {
      const ctx = pTex.getContext();
      ctx.fillStyle = '#93C5FD';
      ctx.beginPath();
      ctx.roundRect(0, 0, 160, 26, 10);
      ctx.fill();
      ctx.fillStyle = '#EFF6FF';
      ctx.beginPath();
      ctx.roundRect(0, 0, 160, 10, 8);
      ctx.fill();
      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(1, 1, 158, 24, 9);
      ctx.stroke();
      pTex.refresh();
    }

    this.starEmitter = this.add.particles(0, 0, 'particle_star', {
      speed: { min: 70, max: 180 },
      scale: { start: 1.1, end: 0 },
      lifespan: 500,
      gravityY: 200,
      emitting: false,
    });
    this.bubbleEmitter = this.add.particles(0, 0, 'particle_bubble', {
      speed: { min: 50, max: 140 },
      scale: { start: 1.2, end: 0.2 },
      lifespan: 600,
      gravityY: -90,
      emitting: false,
    });

    this.platforms = this.physics.add.staticGroup();
    this.bouncePads = this.physics.add.staticGroup();
    this.coins = this.physics.add.group({ allowGravity: false });
    this.magicItems = this.physics.add.group({ allowGravity: false });
    this.mysteryBoxes = this.physics.add.staticGroup();

    this.player = this.physics.add.sprite(120, 420, 'momo_idle');
    this.player.setSize(38, 56).setOffset(17, 22).setDepth(10);

    this.shieldRing = this.add.circle(this.player.x, this.player.y, 38, 0xf472b6, 0.22);
    this.shieldRing.setStrokeStyle(3, 0xf472b6).setVisible(false).setDepth(9);

    this.rainbowAura = this.add.circle(this.player.x, this.player.y, 44, 0xfde047, 0.2);
    this.rainbowAura.setStrokeStyle(3, 0xfacc15).setVisible(false).setDepth(9);

    if (this.callbacks.pet !== 'none') {
      this.petSprite = this.add.sprite(74, 420, 'pet_active').setDepth(9);
    }

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.overlap(this.player, this.bouncePads, (_p, padObj) => {
      this.player.setVelocityY(-680);
      this.jumpsUsed = 1;
      soundEngine.playJump();
      const pad = padObj as Phaser.Physics.Arcade.Sprite;
      this.tweens.add({ targets: pad, scaleY: 0.65, duration: 110, yoyo: true });
    });
    this.physics.add.overlap(this.player, this.coins, (_p, cObj) => {
      const coin = cObj as Phaser.Physics.Arcade.Sprite;
      this.starEmitter?.emitParticleAt(coin.x, coin.y, 5);
      coin.destroy();
      this.bumpCombo();
      this.coinsCollected += 1;
      this.score += 10 * Math.min(4, Math.max(1, this.combo));
      soundEngine.playCoin();
    });
    this.physics.add.overlap(this.player, this.magicItems, (_p, mObj) => {
      const m = mObj as Phaser.Physics.Arcade.Sprite;
      const t = m.getData('itemType') as MagicItemType;
      m.destroy();
      this.applyMagicItem(t);
    });
    this.physics.add.overlap(this.player, this.mysteryBoxes, (_p, bObj) => {
      const box = bObj as Phaser.Physics.Arcade.Sprite;
      if (box.getData('opened') || this.isPausedByModal) return;
      this.activeBoxSprite = box;
      this.isPausedByModal = true;
      this.physics.pause();
      soundEngine.playPowerUp();
      this.callbacks.onMysteryBox(this.chunkCount * 13 + Math.floor(Math.random() * 100));
    });

    this.cameras.main.setBounds(0, 0, 1000000, 560);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.1);

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
      this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    // Generate initial segments
    while (this.generatedUntilX < 2400) {
      this.spawnNextChunk();
    }

    this.pushHud(true);
    this.callbacks.onBannerToast('Mode Lari Tanpa Akhir! Berlari sejauh mungkin!');
  }

  private spawnNextChunk() {
    const idx = this.chunkCount++;
    const x0 = this.generatedUntilX;

    // Ground blocks (320px wide each, 2 blocks = 640px island + 160px gap)
    const numBlocks = idx === 0 ? 3 : 2;
    for (let i = 0; i < numBlocks; i++) {
      const gx = x0 + i * 320 + 160;
      const g = this.platforms.create(gx, 520, 'endless_ground') as Phaser.Physics.Arcade.Sprite;
      g.refreshBody();
    }
    const islandWidth = numBlocks * 320;

    // Decorative cloud / tree
    this.add.image(x0 + 220, 86 + (idx % 3) * 28, 'cloud_smile').setDepth(-14);
    this.add.image(x0 + 340, 440, 'candy_tree').setDepth(-8).setAlpha(0.8);

    // Mid-air platform & coins
    const platX = x0 + 260 + (idx % 2) * 140;
    const platY = 345 - (idx % 3) * 35;
    const p = this.platforms.create(platX, platY, 'endless_plat') as Phaser.Physics.Arcade.Sprite;
    p.refreshBody();

    for (let c = 0; c < 4; c++) {
      const cx = x0 + 140 + c * 95;
      const cy = c % 2 === 0 ? 440 : platY - 46;
      const coin = this.coins.create(cx, cy, 'coin') as Phaser.Physics.Arcade.Sprite;
      coin.setData('baseY', cy);
    }

    // Every 2nd chunk has a Mystery Box or Magic Item
    if (idx > 0 && idx % 3 === 0) {
      const box = this.mysteryBoxes.create(platX, platY - 52, 'mystery_box') as Phaser.Physics.Arcade.Sprite;
      box.refreshBody();
    } else if (idx % 2 === 1) {
      const items: MagicItemType[] = ['golden_carrot', 'blue_candy', 'pink_candy', 'yellow_candy', 'rainbow_star', 'green_candy'];
      const pick = items[idx % items.length];
      const sp = this.magicItems.create(platX, platY - 46, `item_${pick}`) as Phaser.Physics.Arcade.Sprite;
      sp.setData('itemType', pick);
      sp.setData('baseY', platY - 46);
    }

    // Bounce pad on odd chunks
    if (idx % 2 === 1) {
      const pad = this.bouncePads.create(x0 + 130, 472, 'jelly_pad') as Phaser.Physics.Arcade.Sprite;
      pad.refreshBody();
    }

    // Enemy from chunk 1+
    if (idx >= 1) {
      const eTypes: ('jelly_bob' | 'choco_ball' | 'angry_donut')[] = ['jelly_bob', 'choco_ball', 'angry_donut'];
      const eType = eTypes[idx % eTypes.length];
      const ex = x0 + islandWidth * 0.6;
      const sp = this.physics.add.sprite(ex, 455, `enemy_${eType}`);
      this.physics.add.collider(sp, this.platforms);
      const enemyObj: EndlessEnemy = {
        sprite: sp,
        type: eType,
        minX: x0 + 110,
        maxX: x0 + islandWidth - 90,
        dir: -1,
      };
      this.physics.add.overlap(this.player, sp, () => this.onTouchEnemy(enemyObj));
      this.enemies.push(enemyObj);
    }

    const gap = Math.min(185, 130 + idx * 4);
    this.generatedUntilX = x0 + islandWidth + gap;
  }

  private bumpCombo() {
    const now = this.time.now;
    this.combo = now < this.comboExpiresAt ? this.combo + 1 : 1;
    this.comboExpiresAt = now + 3000;
  }

  public applyMagicItem(itemType: MagicItemType) {
    const now = this.time.now;
    this.laughUntil = now + 800;
    soundEngine.playPowerUp();
    if (itemType === 'green_candy') this.lives = Math.min(this.maxLives, this.lives + 1);
    if (itemType === 'blue_candy') this.flyUntil = now + 9000;
    if (itemType === 'yellow_candy') this.speedUntil = now + 9000;
    if (itemType === 'pink_candy') this.hasShield = true;
    if (itemType === 'golden_carrot') this.score += 100;
    if (itemType === 'rainbow_star') this.rainbowUntil = now + 8500;
    this.pushHud(true);
  }

  public resolveMysteryBox(rewardCoins: number, bonusItem?: MagicItemType) {
    if (this.activeBoxSprite) {
      this.activeBoxSprite.setData('opened', true);
      this.activeBoxSprite.setTexture('mystery_box_done');
    }
    this.coinsCollected += rewardCoins;
    this.score += rewardCoins * 15;
    this.quizzesAnswered += 1;
    soundEngine.playQuizCorrect();
    if (bonusItem) this.applyMagicItem(bonusItem);
    this.isPausedByModal = false;
    this.physics.resume();
    this.pushHud(true);
  }

  public skipMysteryBox() {
    if (this.activeBoxSprite) {
      this.activeBoxSprite.setData('opened', true);
      this.activeBoxSprite.setTexture('mystery_box_done');
    }
    this.isPausedByModal = false;
    this.physics.resume();
    this.pushHud(true);
  }

  private onTouchEnemy(e: EndlessEnemy) {
    if (!e.sprite.active || this.isGameOver) return;
    const now = this.time.now;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const isStomping = body.velocity.y > 20 && this.player.y < e.sprite.y - 10;
    if (now < this.rainbowUntil || isStomping) {
      if (isStomping) {
        this.player.setVelocityY(-430);
        this.jumpsUsed = 1;
      }
      this.bubbleEmitter?.emitParticleAt(e.sprite.x, e.sprite.y, 12);
      soundEngine.playBubblePop();
      e.sprite.destroy();
      this.enemiesDefeated += 1;
      this.bumpCombo();
      this.score += 70;
      return;
    }
    this.hurtMomo(false);
  }

  private hurtMomo(fromPit: boolean) {
    if (this.isGameOver) return;
    const now = this.time.now;
    if (!fromPit && now < this.invulnerableUntil) return;
    if (!fromPit && this.hasShield) {
      this.hasShield = false;
      this.invulnerableUntil = now + 1500;
      soundEngine.playBubblePop();
      return;
    }

    this.lives -= 1;
    this.combo = 0;
    this.cryUntil = now + 800;
    this.invulnerableUntil = now + 1700;
    soundEngine.playHurt();

    if (fromPit) {
      this.player.setPosition(Math.max(120, this.safeGroundX), this.safeGroundY);
      this.player.setVelocity(0, 0);
    } else {
      this.player.setVelocityY(-260);
    }

    if (this.lives <= 0) {
      this.isGameOver = true;
      this.player.setVelocity(0, 0);
      this.player.setTexture('momo_cry');
      soundEngine.playVictory();
      this.time.delayedCall(900, () => {
        this.callbacks.onRunEnd({
          score: this.score,
          coinsEarned: this.coinsCollected + Math.floor(this.maxDistance / 20),
          distanceMeters: this.maxDistance,
          quizzesSolved: this.quizzesAnswered,
          enemiesDefeated: this.enemiesDefeated,
        });
      });
    }
    this.pushHud(true);
  }

  public setExternalPause(paused: boolean) {
    this.isPausedByModal = paused;
    if (paused) this.physics.pause();
    else this.physics.resume();
  }

  update(time: number) {
    if (this.isPausedByModal || this.isGameOver) return;

    if (this.combo > 0 && time > this.comboExpiresAt) this.combo = 0;

    // Generate ahead infinitely
    while (this.generatedUntilX < this.player.x + 1600) {
      this.spawnNextChunk();
    }

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down;
    if (onGround) {
      this.jumpsUsed = 0;
      this.safeGroundX = this.player.x;
      this.safeGroundY = this.player.y - 12;
    }

    this.maxDistance = Math.max(this.maxDistance, Math.floor(this.player.x / 30));

    const leftDown = this.cursors?.left?.isDown || this.keyA?.isDown || this.touchInput.left;
    const rightDown = this.cursors?.right?.isDown || this.keyD?.isDown || this.touchInput.right;
    const jumpJustPressed =
      Phaser.Input.Keyboard.JustDown(this.keySpace) ||
      Phaser.Input.Keyboard.JustDown(this.keyW) ||
      (this.cursors?.up ? Phaser.Input.Keyboard.JustDown(this.cursors.up) : false) ||
      (this.touchInput.jump && !this.prevTouchJump);
    this.prevTouchJump = this.touchInput.jump;

    const specialJustPressed =
      Phaser.Input.Keyboard.JustDown(this.keyE) ||
      (this.touchInput.special && !this.prevTouchSpecial);
    this.prevTouchSpecial = this.touchInput.special;

    const speed = time < this.speedUntil || time < this.rainbowUntil ? 360 : 265;
    if (leftDown) {
      this.player.setVelocityX(-speed);
      this.player.setFlipX(true);
    } else if (rightDown) {
      this.player.setVelocityX(speed);
      this.player.setFlipX(false);
    } else {
      this.player.setVelocityX(0);
    }

    if (jumpJustPressed) {
      if (time < this.flyUntil) {
        this.player.setVelocityY(-375);
        soundEngine.playDoubleJump();
      } else if (onGround) {
        this.player.setVelocityY(-505);
        this.jumpsUsed = 1;
        soundEngine.playJump();
      } else if (this.jumpsUsed < 2) {
        this.player.setVelocityY(-465);
        this.jumpsUsed = 2;
        soundEngine.playDoubleJump();
      }
    }

    if (specialJustPressed && time > this.specialCooldownUntil) {
      this.specialCooldownUntil = time + 1600;
      soundEngine.playDoubleJump();
      this.starEmitter?.emitParticleAt(this.player.x, this.player.y, 12);
      const dir = this.player.flipX ? -1 : 1;
      this.player.setVelocityX(dir * 380);
    }

    if (this.player.x < Math.max(0, this.cameras.main.scrollX - 60)) {
      this.player.x = Math.max(0, this.cameras.main.scrollX - 60);
    }

    if (this.player.y > 620) {
      this.hurtMomo(true);
    }

    this.coins.getChildren().forEach((c) => {
      const sp = c as Phaser.Physics.Arcade.Sprite;
      if (!sp || !sp.active) return;
      if (sp.x < this.player.x - 900) {
        sp.destroy();
        return;
      }
      const baseY = sp.getData('baseY') as number;
      sp.y = baseY + Math.sin(time * 0.005 + sp.x * 0.02) * 5;
      if (this.callbacks.pet !== 'none') {
        const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, sp.x, sp.y);
        if (d < 175) {
          sp.x = Phaser.Math.Linear(sp.x, this.player.x, 0.12);
          sp.setData('baseY', Phaser.Math.Linear(baseY, this.player.y, 0.12));
        }
      }
    });

    this.enemies.forEach((e) => {
      if (!e.sprite.active) return;
      if (e.sprite.x < this.player.x - 900) {
        e.sprite.destroy();
        return;
      }
      if (e.type === 'jelly_bob') {
        const b = e.sprite.body as Phaser.Physics.Arcade.Body;
        if (b.blocked.down) e.sprite.setVelocityY(-260);
        e.sprite.setVelocityX(e.dir * 85);
      } else if (e.type === 'choco_ball') {
        e.sprite.setVelocityX(e.dir * 125);
        e.sprite.angle += e.dir * 4;
      } else {
        e.sprite.setVelocityX(e.dir * 100);
      }
      if (e.sprite.x < e.minX) e.dir = 1;
      if (e.sprite.x > e.maxX) e.dir = -1;
      e.sprite.setFlipX(e.dir > 0);
    });

    if (this.petSprite) {
      const tx = this.player.x + (this.player.flipX ? 44 : -44);
      const ty = this.player.y - 6 + Math.sin(time * 0.008) * 6;
      this.petSprite.x = Phaser.Math.Linear(this.petSprite.x, tx, 0.1);
      this.petSprite.y = Phaser.Math.Linear(this.petSprite.y, ty, 0.12);
    }

    if (this.shieldRing) {
      this.shieldRing.setPosition(this.player.x, this.player.y).setVisible(this.hasShield);
    }
    if (this.rainbowAura) {
      this.rainbowAura.setPosition(this.player.x, this.player.y).setVisible(time < this.rainbowUntil);
    }

    this.player.setAlpha(time < this.invulnerableUntil ? (Math.sin(time * 0.03) > 0 ? 0.5 : 1) : 1);

    let pose: MomoPose = 'idle';
    if (time < this.cryUntil) pose = 'cry';
    else if (time < this.laughUntil) pose = 'laugh';
    else if (!onGround) pose = this.jumpsUsed >= 2 ? 'doubleJump' : 'jump';
    else if (Math.abs(body.velocity.x) > 280) pose = Math.floor(time / 100) % 2 === 0 ? 'run1' : 'run2';
    else if (Math.abs(body.velocity.x) > 10) pose = Math.floor(time / 140) % 2 === 0 ? 'walk1' : 'walk2';
    if (pose !== this.currentPose) {
      this.currentPose = pose;
      this.player.setTexture(`momo_${pose}`);
    }

    if (time - this.lastHudPush > 200) this.pushHud(false);
  }

  private pushHud(force: boolean) {
    const now = this.time.now;
    if (!force && now - this.lastHudPush < 200) return;
    this.lastHudPush = now;
    this.callbacks.onHudUpdate({
      worldId: 0,
      lives: Math.max(0, this.lives),
      maxLives: this.maxLives,
      score: this.score,
      coins: this.coinsCollected,
      quizzesAnswered: this.quizzesAnswered,
      totalQuizzes: 0,
      gemsCollected: 0,
      totalGems: 0,
      combo: this.combo,
      progressPct: 0,
      checkpointReached: false,
      activePowerUps: {
        fly: Math.max(0, Math.ceil((this.flyUntil - now) / 1000)),
        speed: Math.max(0, Math.ceil((this.speedUntil - now) / 1000)),
        shield: this.hasShield,
        mini: 0,
        rainbow: Math.max(0, Math.ceil((this.rainbowUntil - now) / 1000)),
      },
      fairyUsed: false,
      distanceMeters: this.maxDistance,
      hintText: null,
    });
  }
}
