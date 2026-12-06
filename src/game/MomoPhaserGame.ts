import Phaser from 'phaser';
import { soundEngine } from '../audio/soundEngine';
import { WORLDS } from '../data/gameData';
import {
  CostumeId,
  GameHudState,
  LevelSummary,
  MagicItemType,
  PetId,
} from '../types/game';
import { getLevelBlueprint, LevelBlueprint } from './levelData';
import {
  buildMomoTextures,
  buildPetTexture,
  buildSharedGameTextures,
  MomoPose,
} from './phaserTextures';

export interface TouchInputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  special: boolean;
}

export interface PhaserBridgeCallbacks {
  worldId: number;
  costume: CostumeId;
  pet: PetId;
  onHudUpdate: (hud: GameHudState) => void;
  onMysteryBox: (boxIndex: number) => void;
  onVictory: (summary: LevelSummary) => void;
  onGameOver: () => void;
  onBannerToast: (msg: string) => void;
}

interface EnemyData {
  sprite: Phaser.Physics.Arcade.Sprite;
  type: string;
  startX: number;
  patrolWidth: number;
  dir: number;
  sneezeTimer: number;
  hp: number;
}

export class CandyAdventureScene extends Phaser.Scene {
  private callbacks!: PhaserBridgeCallbacks;
  private blueprint!: LevelBlueprint;

  private player!: Phaser.Physics.Arcade.Sprite;
  private petSprite?: Phaser.GameObjects.Sprite;
  private shieldRing?: Phaser.GameObjects.Arc;
  private rainbowAura?: Phaser.GameObjects.Arc;
  private sleepBubble?: Phaser.GameObjects.Text;

  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private movingPlatforms: {
    sprite: Phaser.Physics.Arcade.Image;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
    speed: number;
    phase: number;
  }[] = [];
  private crumblePlatforms: {
    sprite: Phaser.Physics.Arcade.Image;
    origX: number;
    origY: number;
    state: 'solid' | 'shaking' | 'fallen';
    timer: number;
  }[] = [];

  private bouncePads!: Phaser.Physics.Arcade.StaticGroup;
  private speedPads!: Phaser.Physics.Arcade.StaticGroup;
  private windZones: { x: number; y: number; w: number; h: number }[] = [];
  private coins!: Phaser.Physics.Arcade.Group;
  private secretGems!: Phaser.Physics.Arcade.Group;
  private magicItems!: Phaser.Physics.Arcade.Group;
  private mysteryBoxes!: Phaser.Physics.Arcade.StaticGroup;
  private sneezeBullets!: Phaser.Physics.Arcade.Group;
  private npcGroup!: Phaser.Physics.Arcade.StaticGroup;
  private enemyList: EnemyData[] = [];
  private checkpointSprites: Phaser.Physics.Arcade.Sprite[] = [];
  private reachedCheckpointIndices = new Set<number>();
  private goalSprite!: Phaser.Physics.Arcade.Sprite;
  private goalLocked = false;
  private bossRef: EnemyData | null = null;
  private bossMaxHp = 3;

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

  // Game state
  private lives = 5;
  private maxLives = 6;
  private score = 0;
  private coinsCollected = 0;
  private quizzesAnswered = 0;
  private gemsCollected = 0;
  private enemiesDefeated = 0;
  private combo = 0;
  private maxCombo = 0;
  private comboExpiresAt = 0;

  private openedBoxIndices = new Set<number>();
  private talkedNpcIndices = new Set<number>();
  private activeBoxSprite: Phaser.Physics.Arcade.Sprite | null = null;
  private activeBoxIndex = -1;

  private spawnX = 90;
  private spawnY = 430;
  private fairyUsed = false;

  private jumpsUsed = 0;
  private invulnerableUntil = 0;
  private specialCooldownUntil = 0;
  private idleSeconds = 0;
  private laughUntil = 0;
  private cryUntil = 0;
  private isVictoryOrOver = false;
  private isPausedByModal = false;

  // Powerups
  private flyUntil = 0;
  private speedUntil = 0;
  private hasShield = false;
  private miniUntil = 0;
  private rainbowUntil = 0;

  private starEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;
  private bubbleEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;

  private currentPose: MomoPose = 'idle';
  private lastHudPush = 0;

  constructor(callbacks: PhaserBridgeCallbacks) {
    super('CandyAdventureScene');
    this.callbacks = callbacks;
  }

  create() {
    this.movingPlatforms = [];
    this.crumblePlatforms = [];
    this.windZones = [];
    this.enemyList = [];
    this.checkpointSprites = [];
    this.reachedCheckpointIndices.clear();
    this.openedBoxIndices.clear();
    this.talkedNpcIndices.clear();
    this.activeBoxSprite = null;
    this.activeBoxIndex = -1;
    this.bossRef = null;

    this.lives = 5;
    this.score = 0;
    this.coinsCollected = 0;
    this.quizzesAnswered = 0;
    this.gemsCollected = 0;
    this.enemiesDefeated = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboExpiresAt = 0;
    this.spawnX = 90;
    this.spawnY = 430;
    this.fairyUsed = false;
    this.isVictoryOrOver = false;
    this.isPausedByModal = false;
    this.flyUntil = 0;
    this.speedUntil = 0;
    this.hasShield = false;
    this.miniUntil = 0;
    this.rainbowUntil = 0;

    const worldCfg = WORLDS.find((w) => w.id === this.callbacks.worldId) || WORLDS[0];
    this.blueprint = getLevelBlueprint(worldCfg.id);
    this.bossMaxHp = worldCfg.id === 12 ? 5 : worldCfg.id === 8 ? 4 : 3;

    buildSharedGameTextures(this);
    buildMomoTextures(this, this.callbacks.costume);
    buildPetTexture(this, this.callbacks.pet);

    this.physics.world.setBounds(0, 0, this.blueprint.width, this.blueprint.height + 160);
    this.cameras.main.setBounds(0, 0, this.blueprint.width, this.blueprint.height);

    this.drawParallaxWorld(worldCfg);

    // Particle emitters
    this.starEmitter = this.add.particles(0, 0, 'particle_star', {
      speed: { min: 70, max: 190 },
      scale: { start: 1.1, end: 0 },
      lifespan: 550,
      gravityY: 200,
      emitting: false,
    });
    this.bubbleEmitter = this.add.particles(0, 0, 'particle_bubble', {
      speed: { min: 50, max: 140 },
      scale: { start: 1.2, end: 0.2 },
      lifespan: 650,
      gravityY: -90,
      emitting: false,
    });

    // Wind updraft visual columns
    this.windZones = this.blueprint.windZones;
    this.windZones.forEach((wz) => {
      const col = this.add.rectangle(wz.x + wz.w / 2, wz.y + wz.h / 2, wz.w, wz.h, 0xbae6fd, 0.25);
      col.setStrokeStyle(2, 0x7dd3fc, 0.45);
      col.setDepth(-2);
      for (let i = 0; i < 4; i++) {
        const b = this.add
          .image(wz.x + 14 + ((i * 19) % (wz.w - 24)), wz.y + wz.h - 15 - i * 50, 'particle_bubble')
          .setDepth(-1)
          .setAlpha(0.75);
        this.tweens.add({
          targets: b,
          y: wz.y + 12,
          alpha: 0.15,
          duration: 1300 + i * 240,
          repeat: -1,
        });
      }
    });

    // Build level geometry
    this.platforms = this.physics.add.staticGroup();
    this.buildPlatforms(worldCfg);

    // Bounce pads
    this.bouncePads = this.physics.add.staticGroup();
    this.blueprint.bouncePads.forEach((p) => {
      const pad = this.bouncePads.create(p.x, p.y, 'jelly_pad') as Phaser.Physics.Arcade.Sprite;
      pad.refreshBody();
    });

    // Speed pads
    this.speedPads = this.physics.add.staticGroup();
    this.blueprint.speedPads.forEach((p) => {
      const pad = this.speedPads.create(p.x, p.y, 'speed_pad') as Phaser.Physics.Arcade.Sprite;
      pad.refreshBody();
    });

    // Coins
    this.coins = this.physics.add.group({ allowGravity: false });
    this.blueprint.coins.forEach((c) => {
      const coin = this.coins.create(c.x, c.y, 'coin') as Phaser.Physics.Arcade.Sprite;
      coin.setData('baseY', c.y);
    });

    // Secret Gems
    this.secretGems = this.physics.add.group({ allowGravity: false });
    this.blueprint.secretGems.forEach((g) => {
      const gem = this.secretGems.create(g.x, g.y, 'secret_gem') as Phaser.Physics.Arcade.Sprite;
      gem.setData('baseY', g.y);
    });

    // Magic Items
    this.magicItems = this.physics.add.group({ allowGravity: false });
    this.blueprint.magicItems.forEach((m) => {
      const sp = this.magicItems.create(m.x, m.y, `item_${m.type}`) as Phaser.Physics.Arcade.Sprite;
      sp.setData('itemType', m.type);
      sp.setData('baseY', m.y);
    });

    // Mystery Boxes
    this.mysteryBoxes = this.physics.add.staticGroup();
    this.blueprint.mysteryBoxes.forEach((b, idx) => {
      const box = this.mysteryBoxes.create(b.x, b.y, 'mystery_box') as Phaser.Physics.Arcade.Sprite;
      box.setData('boxIndex', idx);
      box.refreshBody();
    });

    // NPC Friends
    this.npcGroup = this.physics.add.staticGroup();
    this.blueprint.npcs.forEach((npc, idx) => {
      const sp = this.npcGroup.create(npc.x, npc.y, 'npc_friend') as Phaser.Physics.Arcade.Sprite;
      sp.setData('npcIndex', idx);
      sp.setData('npcName', npc.name);
      sp.setData('npcLine', npc.line);
      sp.refreshBody();
      this.add
        .text(npc.x, npc.y - 42, npc.name, {
          fontFamily: 'Fredoka, sans-serif',
          fontSize: '12px',
          color: '#6B2142',
          backgroundColor: '#FFFFFFD9',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(5);
    });

    // Checkpoints
    this.blueprint.checkpoints.forEach((cp, idx) => {
      const flag = this.physics.add.staticSprite(cp.x, cp.y - 36, 'checkpoint_off');
      flag.setData('cpIndex', idx);
      this.checkpointSprites.push(flag);
    });

    // Goal Gate
    this.goalLocked = !!worldCfg.hasBoss;
    this.goalSprite = this.physics.add.staticSprite(
      this.blueprint.goal.x,
      this.blueprint.goal.y - 56,
      'goal_gate'
    );
    if (this.goalLocked) {
      this.goalSprite.setAlpha(0.45);
    }

    // Player Momo
    this.player = this.physics.add.sprite(this.spawnX, this.spawnY, 'momo_idle');
    this.player.setCollideWorldBounds(false);
    this.player.setBounce(0.05);
    this.player.setSize(38, 56);
    this.player.setOffset(17, 22);
    this.player.setDepth(10);

    // Shield & Rainbow aura rings
    this.shieldRing = this.add.circle(this.player.x, this.player.y, 38, 0xf472b6, 0.22);
    this.shieldRing.setStrokeStyle(3, 0xf472b6);
    this.shieldRing.setVisible(false).setDepth(9);

    this.rainbowAura = this.add.circle(this.player.x, this.player.y, 44, 0xfde047, 0.2);
    this.rainbowAura.setStrokeStyle(3, 0xfacc15);
    this.rainbowAura.setVisible(false).setDepth(9);

    this.sleepBubble = this.add
      .text(this.player.x + 18, this.player.y - 45, 'Zzz', {
        fontFamily: 'Fredoka, sans-serif',
        fontSize: '18px',
        color: '#7C3AED',
        backgroundColor: '#FFFFFFCC',
        padding: { x: 6, y: 2 },
      })
      .setVisible(false)
      .setDepth(12);

    // Pet companion
    if (this.callbacks.pet !== 'none') {
      this.petSprite = this.add.sprite(this.spawnX - 48, this.spawnY, 'pet_active');
      this.petSprite.setDepth(9);
    }

    // Enemies
    this.sneezeBullets = this.physics.add.group({ allowGravity: false });
    this.spawnEnemies();

    // Colliders
    this.physics.add.collider(this.player, this.platforms, this.onPlatformTouch, undefined, this);
    this.movingPlatforms.forEach((mp) => {
      this.physics.add.collider(this.player, mp.sprite);
    });
    this.crumblePlatforms.forEach((cp) => {
      this.physics.add.collider(this.player, cp.sprite, () => {
        const pb = this.player.body as Phaser.Physics.Arcade.Body;
        if (cp.state === 'solid' && pb.blocked.down) {
          cp.state = 'shaking';
          cp.timer = 0.72;
        }
      });
    });

    this.physics.add.overlap(this.player, this.bouncePads, this.onBouncePad, undefined, this);
    this.physics.add.overlap(this.player, this.speedPads, this.onSpeedPad, undefined, this);
    this.physics.add.overlap(this.player, this.coins, this.onCollectCoin, undefined, this);
    this.physics.add.overlap(this.player, this.secretGems, this.onCollectGem, undefined, this);
    this.physics.add.overlap(this.player, this.magicItems, this.onCollectMagicItem, undefined, this);
    this.physics.add.overlap(this.player, this.mysteryBoxes, this.onTouchMysteryBox, undefined, this);
    this.physics.add.overlap(this.player, this.npcGroup, this.onTouchNpc, undefined, this);
    this.checkpointSprites.forEach((flag, idx) => {
      this.physics.add.overlap(this.player, flag, () => this.onReachCheckpoint(idx), undefined, this);
    });
    this.physics.add.overlap(this.player, this.goalSprite, this.onReachGoal, undefined, this);
    this.physics.add.overlap(this.player, this.sneezeBullets, this.onHitSneeze, undefined, this);

    this.enemyList.forEach((e) => {
      this.physics.add.collider(e.sprite, this.platforms);
      this.physics.add.overlap(this.player, e.sprite, () => this.onTouchEnemy(e), undefined, this);
    });

    // Camera follow
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // Keyboard controls
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
      this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    this.pushHud(true);
    this.callbacks.onBannerToast(`Selamat datang di ${worldCfg.name} (${worldCfg.subtitle})!`);
  }

  private drawParallaxWorld(worldCfg: (typeof WORLDS)[number]) {
    const W = this.blueprint.width;
    const H = this.blueprint.height;

    const skyTexKey = `sky_${worldCfg.id}`;
    if (this.textures.exists(skyTexKey)) this.textures.remove(skyTexKey);
    const skyCanvas = this.textures.createCanvas(skyTexKey, 32, H);
    if (skyCanvas) {
      const ctx = skyCanvas.getContext();
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, worldCfg.skyTop);
      grad.addColorStop(1, worldCfg.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, H);
      skyCanvas.refresh();
    }
    this.add
      .tileSprite(0, 0, 1280, H, skyTexKey)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(-20);

    const rainbowG = this.add.graphics().setScrollFactor(0.15).setDepth(-18);
    const rColors = [0xff8ab8, 0xfdba74, 0xfde047, 0x86efac, 0x93c5fd, 0xd8b4fe];
    rColors.forEach((col, i) => {
      rainbowG.lineStyle(12, col, 0.55);
      rainbowG.beginPath();
      rainbowG.arc(540, 420, 260 - i * 12, Math.PI, 0, false);
      rainbowG.strokePath();
    });

    const hills = this.add.graphics().setScrollFactor(0.3).setDepth(-15);
    for (let x = -100; x < W * 0.45; x += 280) {
      hills.fillStyle(Phaser.Display.Color.HexStringToColor(worldCfg.groundColor).color, 0.25);
      hills.fillEllipse(x + 140, H - 40, 340, 220);
    }

    for (let x = 90; x < W; x += 240) {
      const star = this.add
        .image(x, 55 + ((x * 7) % 110), 'particle_star')
        .setScrollFactor(0.25)
        .setDepth(-16)
        .setAlpha(0.8);
      this.tweens.add({
        targets: star,
        alpha: 0.25,
        scale: 0.75,
        duration: 1200 + (x % 500),
        yoyo: true,
        repeat: -1,
      });
    }

    for (let x = 140; x < W; x += 440) {
      const cloud = this.add
        .image(x, 86 + ((x * 3) % 70), 'cloud_smile')
        .setScrollFactor(0.45)
        .setDepth(-14);
      this.tweens.add({
        targets: cloud,
        x: x + 36,
        duration: 4500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    for (let x = 180; x < W - 200; x += 380) {
      this.add.image(x, H - 120, 'candy_tree').setScrollFactor(0.75).setDepth(-8).setAlpha(0.85);
      const bfly = this.add
        .image(x + 60, 240 + (x % 90), 'butterfly')
        .setScrollFactor(0.85)
        .setDepth(-6);
      this.tweens.add({
        targets: bfly,
        y: bfly.y - 26,
        x: bfly.x + 28,
        duration: 1800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    if (worldCfg.id === 2) {
      const choco = this.add.graphics().setDepth(-4);
      choco.fillStyle(0x7c3f21, 0.85);
      choco.fillRect(0, H - 36, W, 36);
    } else if (worldCfg.id === 10) {
      const sea = this.add.graphics().setDepth(-4);
      sea.fillStyle(0x0d9488, 0.45);
      sea.fillRect(0, H - 36, W, 36);
    }
  }

  private buildPlatforms(worldCfg: (typeof WORLDS)[number]) {
    const H = this.blueprint.height;
    const baseHex = Phaser.Display.Color.HexStringToColor(worldCfg.groundColor).color;
    const trimHex = Phaser.Display.Color.HexStringToColor(worldCfg.groundTrim).color;

    const makeBlockTexture = (
      key: string,
      w: number,
      h: number,
      slippery?: boolean,
      crumble?: boolean
    ) => {
      if (this.textures.exists(key)) this.textures.remove(key);
      const tex = this.textures.createCanvas(key, w, h);
      if (!tex) return;
      const ctx = tex.getContext();
      ctx.fillStyle = slippery
        ? '#A5F3FC'
        : crumble
          ? '#FDE68A'
          : `#${baseHex.toString(16).padStart(6, '0')}`;
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, 12);
      ctx.fill();
      ctx.fillStyle = slippery
        ? '#FFFFFF'
        : crumble
          ? '#D97706'
          : `#${trimHex.toString(16).padStart(6, '0')}`;
      ctx.beginPath();
      ctx.roundRect(0, 0, w, Math.min(14, h * 0.4), 10);
      ctx.fill();

      if (crumble) {
        ctx.strokeStyle = '#92400E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.3, 4);
        ctx.lineTo(w * 0.38, h - 4);
        ctx.moveTo(w * 0.65, 4);
        ctx.lineTo(w * 0.58, h - 4);
        ctx.stroke();
      }

      ctx.strokeStyle = '#4B2E59';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(1, 1, w - 2, h - 2, 11);
      ctx.stroke();
      tex.refresh();
    };

    this.blueprint.groundSegments.forEach((seg, idx) => {
      const key = `ground_${worldCfg.id}_${idx}`;
      makeBlockTexture(key, seg.w, 80);
      const g = this.platforms.create(seg.x + seg.w / 2, H - 40, key) as Phaser.Physics.Arcade.Sprite;
      g.refreshBody();
    });

    this.blueprint.platforms.forEach((p, idx) => {
      const key = `plat_${worldCfg.id}_${idx}`;
      makeBlockTexture(key, p.w, p.h, p.slippery, p.crumble);
      if (p.moving) {
        const mp = this.physics.add.image(p.x + p.w / 2, p.y, key);
        mp.setImmovable(true);
        (mp.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
        this.movingPlatforms.push({
          sprite: mp,
          startX: p.x + p.w / 2,
          startY: p.y,
          dx: p.moving.dx || 0,
          dy: p.moving.dy || 0,
          speed: p.moving.speed || 1.5,
          phase: idx * 0.8,
        });
      } else if (p.crumble) {
        const cp = this.physics.add.image(p.x + p.w / 2, p.y, key);
        cp.setImmovable(true);
        (cp.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
        this.crumblePlatforms.push({
          sprite: cp,
          origX: p.x + p.w / 2,
          origY: p.y,
          state: 'solid',
          timer: 0,
        });
      } else {
        const plat = this.platforms.create(p.x + p.w / 2, p.y, key) as Phaser.Physics.Arcade.Sprite;
        plat.setData('slippery', !!p.slippery);
        plat.refreshBody();
      }
    });
  }

  private spawnEnemies() {
    this.blueprint.enemies.forEach((spawn) => {
      const sp = this.physics.add.sprite(spawn.x, spawn.y, `enemy_${spawn.type}`);
      sp.setCollideWorldBounds(false);
      if (spawn.type === 'sleepy_cloud') {
        (sp.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
      }
      if (spawn.type === 'king_marshmallow') {
        sp.setBounce(0.35);
      }
      const data: EnemyData = {
        sprite: sp,
        type: spawn.type,
        startX: spawn.x,
        patrolWidth: spawn.patrolWidth || 180,
        dir: -1,
        sneezeTimer: 0,
        hp: spawn.type === 'king_marshmallow' ? this.bossMaxHp : 1,
      };
      this.enemyList.push(data);
      if (spawn.type === 'king_marshmallow') {
        this.bossRef = data;
      }
    });
  }

  private bumpCombo() {
    const now = this.time.now;
    if (now < this.comboExpiresAt) {
      this.combo += 1;
    } else {
      this.combo = 1;
    }
    this.comboExpiresAt = now + 3200;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    if (this.combo === 5 || this.combo === 10 || this.combo === 15) {
      soundEngine.playCombo(this.combo);
      this.callbacks.onBannerToast(`Combo x${this.combo}! Skor Momo berlipat ganda!`);
    }
  }

  private onPlatformTouch(playerObj: unknown, platObj: unknown) {
    const plat = platObj as Phaser.Physics.Arcade.Sprite;
    const p = playerObj as Phaser.Physics.Arcade.Sprite;
    p.setData('onSlippery', !!(plat.getData && plat.getData('slippery')));
  }

  private onBouncePad(_p: unknown, padObj: unknown) {
    const pad = padObj as Phaser.Physics.Arcade.Sprite;
    this.player.setVelocityY(-690);
    this.jumpsUsed = 1;
    soundEngine.playJump();
    this.tweens.add({
      targets: pad,
      scaleY: 0.65,
      duration: 110,
      yoyo: true,
    });
  }

  private onSpeedPad() {
    const now = this.time.now;
    if (now > this.speedUntil - 2000) {
      soundEngine.playSpeedBoost();
      this.callbacks.onBannerToast('Karpet Turbo! Momo melesat cepat!');
    }
    this.speedUntil = Math.max(this.speedUntil, now + 4500);
    this.starEmitter?.emitParticleAt(this.player.x, this.player.y + 18, 5);
  }

  private onCollectCoin(_p: unknown, coinObj: unknown) {
    const coin = coinObj as Phaser.Physics.Arcade.Sprite;
    this.starEmitter?.emitParticleAt(coin.x, coin.y, 6);
    coin.destroy();
    this.bumpCombo();
    this.coinsCollected += 1;
    this.score += 10 * Math.min(4, Math.max(1, this.combo));
    soundEngine.playCoin();
    this.pushHud(true);
  }

  private onCollectGem(_p: unknown, gemObj: unknown) {
    const gem = gemObj as Phaser.Physics.Arcade.Sprite;
    this.starEmitter?.emitParticleAt(gem.x, gem.y, 18);
    gem.destroy();
    this.bumpCombo();
    this.gemsCollected += 1;
    this.coinsCollected += 5;
    this.score += 150;
    soundEngine.playGem();
    this.laughUntil = this.time.now + 1000;
    this.callbacks.onBannerToast(
      `Permata Pelangi ${this.gemsCollected}/${this.blueprint.secretGems.length} ditemukan! (+5 Koin)`
    );
    this.pushHud(true);
  }

  private onCollectMagicItem(_p: unknown, itemObj: unknown) {
    const item = itemObj as Phaser.Physics.Arcade.Sprite;
    const itemType = item.getData('itemType') as MagicItemType;
    this.starEmitter?.emitParticleAt(item.x, item.y, 12);
    item.destroy();
    this.applyMagicItem(itemType);
  }

  public applyMagicItem(itemType: MagicItemType) {
    const now = this.time.now;
    this.laughUntil = now + 900;
    soundEngine.playPowerUp();
    soundEngine.playLaugh();

    switch (itemType) {
      case 'green_candy':
        this.lives = Math.min(this.maxLives, this.lives + 1);
        this.callbacks.onBannerToast('Permen Hijau! Momo mendapat +1 Nyawa!');
        break;
      case 'blue_candy':
        this.flyUntil = now + 9000;
        this.callbacks.onBannerToast('Permen Biru! Tekan Lompat di udara untuk terbang!');
        break;
      case 'yellow_candy':
        this.speedUntil = now + 9000;
        this.callbacks.onBannerToast('Permen Kuning! Momo berlari super cepat!');
        break;
      case 'pink_candy':
        this.hasShield = true;
        this.callbacks.onBannerToast('Permen Pink! Pelindung gelembung ajaib aktif!');
        break;
      case 'purple_candy':
        this.miniUntil = now + 9000;
        this.player.setScale(0.72);
        this.callbacks.onBannerToast('Permen Ungu! Momo menjadi mungil menggemaskan!');
        break;
      case 'golden_carrot':
        this.score += 100;
        this.callbacks.onBannerToast('Wortel Emas! +100 Poin untuk Momo!');
        break;
      case 'rainbow_star':
        this.rainbowUntil = now + 8500;
        this.callbacks.onBannerToast('Bintang Pelangi! Kekuatan spesial penuh warna aktif!');
        break;
    }
    this.pushHud(true);
  }

  private onTouchNpc(_p: unknown, npcObj: unknown) {
    const sp = npcObj as Phaser.Physics.Arcade.Sprite;
    const idx = sp.getData('npcIndex') as number;
    if (this.talkedNpcIndices.has(idx)) return;
    this.talkedNpcIndices.add(idx);
    const name = sp.getData('npcName') as string;
    const line = sp.getData('npcLine') as string;
    this.coinsCollected += 10;
    this.score += 75;
    soundEngine.playLaugh();
    this.starEmitter?.emitParticleAt(sp.x, sp.y - 20, 12);
    this.callbacks.onBannerToast(`${name}: "${line}" (+10 Koin Hadiah!)`);
    this.pushHud(true);
  }

  private onTouchMysteryBox(_p: unknown, boxObj: unknown) {
    const box = boxObj as Phaser.Physics.Arcade.Sprite;
    const idx = box.getData('boxIndex') as number;
    if (this.openedBoxIndices.has(idx) || this.isPausedByModal) return;

    this.activeBoxSprite = box;
    this.activeBoxIndex = idx;
    this.isPausedByModal = true;
    this.physics.pause();
    soundEngine.playPowerUp();
    this.callbacks.onMysteryBox(idx);
  }

  public resolveMysteryBox(rewardCoins: number, bonusItem?: MagicItemType) {
    if (this.activeBoxSprite && this.activeBoxIndex >= 0) {
      this.openedBoxIndices.add(this.activeBoxIndex);
      this.activeBoxSprite.setTexture('mystery_box_done');
      this.starEmitter?.emitParticleAt(this.activeBoxSprite.x, this.activeBoxSprite.y - 12, 16);
    }
    this.coinsCollected += rewardCoins;
    this.score += rewardCoins * 15;
    this.quizzesAnswered += 1;
    this.laughUntil = this.time.now + 1200;
    soundEngine.playQuizCorrect();
    soundEngine.playLaugh();
    if (bonusItem) {
      this.applyMagicItem(bonusItem);
    }
    this.isPausedByModal = false;
    this.physics.resume();
    this.pushHud(true);
  }

  public skipMysteryBox() {
    if (this.activeBoxSprite && this.activeBoxIndex >= 0) {
      this.openedBoxIndices.add(this.activeBoxIndex);
      this.activeBoxSprite.setTexture('mystery_box_done');
    }
    this.isPausedByModal = false;
    this.physics.resume();
    this.callbacks.onBannerToast('Soal dilewati. Lanjutkan petualangan Momo!');
    this.pushHud(true);
  }

  private onReachCheckpoint(idx: number) {
    if (this.reachedCheckpointIndices.has(idx)) return;
    this.reachedCheckpointIndices.add(idx);
    const cp = this.blueprint.checkpoints[idx];
    const flag = this.checkpointSprites[idx];
    this.spawnX = cp.x;
    this.spawnY = cp.y - 46;
    flag.setTexture('checkpoint_on');
    this.starEmitter?.emitParticleAt(flag.x, flag.y - 20, 14);
    soundEngine.playCheckpoint();
    this.callbacks.onBannerToast(`Checkpoint ${idx + 1} tercapai! Progres aman tersimpan!`);
    this.pushHud(true);
  }

  private onReachGoal() {
    if (this.isVictoryOrOver) return;
    if (this.goalLocked) {
      this.callbacks.onBannerToast('Kalahkan King Marshmallow dulu dengan melompat di atas kepalanya!');
      return;
    }

    this.isVictoryOrOver = true;
    this.player.setVelocity(0, 0);
    this.currentPose = 'dance1';
    this.player.setTexture('momo_dance1');
    soundEngine.playVictory();
    this.starEmitter?.emitParticleAt(this.player.x, this.player.y - 20, 28);

    const stars = this.lives >= 4 && this.coinsCollected >= 12 ? 3 : this.lives >= 2 ? 2 : 1;
    const summary: LevelSummary = {
      worldId: this.blueprint.worldId,
      score: this.score + this.lives * 50,
      coinsEarned: this.coinsCollected + 20,
      stars,
      quizzesSolved: this.quizzesAnswered,
      gemsCollected: this.gemsCollected,
      enemiesDefeated: this.enemiesDefeated,
      maxCombo: this.maxCombo,
      livesLeft: this.lives,
    };

    this.time.delayedCall(900, () => {
      this.callbacks.onVictory(summary);
    });
  }

  private onHitSneeze(_p: unknown, bulletObj: unknown) {
    const bullet = bulletObj as Phaser.Physics.Arcade.Sprite;
    this.bubbleEmitter?.emitParticleAt(bullet.x, bullet.y, 6);
    bullet.destroy();
    this.hurtMomo();
  }

  private onTouchEnemy(enemy: EnemyData) {
    if (!enemy.sprite.active || this.isVictoryOrOver) return;
    const now = this.time.now;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const isStomping =
      body.velocity.y > 20 && this.player.y < enemy.sprite.y - 10;

    if (now < this.rainbowUntil || isStomping) {
      if (isStomping) {
        this.player.setVelocityY(-430);
        this.jumpsUsed = 1;
      }
      enemy.hp -= 1;
      if (enemy.hp <= 0) {
        this.defeatEnemy(enemy);
      } else {
        soundEngine.playBubblePop();
        this.starEmitter?.emitParticleAt(enemy.sprite.x, enemy.sprite.y - 24, 14);
        this.score += 100;
        this.callbacks.onBannerToast(
          `Hebat! King Marshmallow tersisa ${enemy.hp} langkah lagi!`
        );
        this.pushHud(true);
      }
      return;
    }

    this.hurtMomo();
  }

  private defeatEnemy(enemy: EnemyData) {
    this.bubbleEmitter?.emitParticleAt(enemy.sprite.x, enemy.sprite.y, 14);
    this.starEmitter?.emitParticleAt(enemy.sprite.x, enemy.sprite.y, 10);
    soundEngine.playBubblePop();
    this.bumpCombo();
    this.enemiesDefeated += 1;
    this.score += enemy.type === 'king_marshmallow' ? 350 : 60;
    enemy.sprite.destroy();

    if (enemy.type === 'king_marshmallow') {
      this.goalLocked = false;
      this.goalSprite.setAlpha(1);
      soundEngine.playLaugh();
      this.callbacks.onBannerToast(
        'Hore! King Marshmallow berubah menjadi gelembung pelangi! Masuk ke Gerbang Kemenangan!'
      );
    }
    this.pushHud(true);
  }

  private hurtMomo(fromPit = false) {
    if (this.isVictoryOrOver) return;
    const now = this.time.now;
    if (!fromPit && now < this.invulnerableUntil) return;

    if (!fromPit && this.hasShield) {
      this.hasShield = false;
      this.invulnerableUntil = now + 1500;
      this.bubbleEmitter?.emitParticleAt(this.player.x, this.player.y, 12);
      soundEngine.playBubblePop();
      this.callbacks.onBannerToast('Pelindung Gelembung melindungi Momo!');
      this.pushHud(true);
      return;
    }

    this.lives -= 1;
    this.combo = 0;
    this.cryUntil = now + 900;
    this.invulnerableUntil = now + 1800;
    soundEngine.playHurt();

    if (fromPit) {
      this.player.setPosition(this.spawnX, this.spawnY);
      this.player.setVelocity(0, 0);
    } else {
      this.player.setVelocityY(-260);
    }

    if (this.lives === 1 && !this.fairyUsed) {
      this.triggerFairyRescue();
    }

    if (this.lives <= 0) {
      this.isVictoryOrOver = true;
      this.player.setVelocity(0, 0);
      this.player.setTexture('momo_cry');
      this.time.delayedCall(900, () => {
        this.callbacks.onGameOver();
      });
    }
    this.pushHud(true);
  }

  private triggerFairyRescue() {
    this.fairyUsed = true;
    const fairy = this.add
      .sprite(this.player.x + 120, this.player.y - 140, 'fairy_heart')
      .setDepth(15);
    soundEngine.playFairy();
    this.tweens.add({
      targets: fairy,
      x: this.player.x,
      y: this.player.y - 35,
      duration: 900,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.lives = Math.min(this.maxLives, this.lives + 3);
        this.starEmitter?.emitParticleAt(this.player.x, this.player.y - 20, 20);
        this.callbacks.onBannerToast('Peri Kecil membawa Hati Emas! +3 Nyawa untuk Momo!');
        this.pushHud(true);
        this.tweens.add({
          targets: fairy,
          y: fairy.y - 90,
          alpha: 0,
          duration: 700,
          onComplete: () => fairy.destroy(),
        });
      },
    });
  }

  private triggerSpecialAbility() {
    const now = this.time.now;
    if (now < this.specialCooldownUntil) return;
    this.specialCooldownUntil = now + 1800;

    soundEngine.playDoubleJump();
    this.starEmitter?.emitParticleAt(this.player.x, this.player.y, 14);
    const dir = this.player.flipX ? -1 : 1;
    this.player.setVelocityX(dir * 380);
    if (now < this.flyUntil) {
      this.player.setVelocityY(-340);
    }

    this.enemyList.forEach((e) => {
      if (!e.sprite.active) return;
      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        e.sprite.x,
        e.sprite.y
      );
      if (dist < 120) {
        e.hp -= 1;
        if (e.hp <= 0) {
          this.defeatEnemy(e);
        } else {
          this.starEmitter?.emitParticleAt(e.sprite.x, e.sprite.y, 12);
          this.callbacks.onBannerToast(
            `Gelombang Bintang mengenai King Marshmallow! Sisa ${e.hp}!`
          );
          this.pushHud(true);
        }
      }
    });
  }

  public setExternalPause(paused: boolean) {
    this.isPausedByModal = paused;
    if (paused) this.physics.pause();
    else this.physics.resume();
  }

  public showWorldHint() {
    const hints = this.blueprint.hints;
    const chosen = hints[Math.floor(Math.random() * hints.length)];
    this.callbacks.onBannerToast(`Petunjuk: ${chosen}`);
  }

  update(time: number, delta: number) {
    if (this.isPausedByModal || this.isVictoryOrOver) return;

    const dt = delta / 1000;
    if (this.combo > 0 && time > this.comboExpiresAt) {
      this.combo = 0;
    }

    // Moving platforms
    this.movingPlatforms.forEach((mp) => {
      const prevX = mp.sprite.x;
      const prevY = mp.sprite.y;
      mp.phase += dt * mp.speed;
      mp.sprite.x = mp.startX + Math.sin(mp.phase) * mp.dx;
      mp.sprite.y = mp.startY + Math.sin(mp.phase) * mp.dy;
      const body = mp.sprite.body as Phaser.Physics.Arcade.Body;
      body.updateFromGameObject();
      const playerBody = this.player.body as Phaser.Physics.Arcade.Body | null;
      if (
        playerBody &&
        (playerBody.blocked.down || playerBody.touching.down) &&
        Math.abs(this.player.x - mp.sprite.x) < mp.sprite.width / 2 + 16 &&
        Math.abs(this.player.y + 30 - mp.sprite.y) < 38
      ) {
        this.player.x += mp.sprite.x - prevX;
        this.player.y += mp.sprite.y - prevY;
      }
    });

    // Crumble platforms
    this.crumblePlatforms.forEach((cp) => {
      if (cp.state === 'shaking') {
        cp.timer -= dt;
        cp.sprite.x = cp.origX + Math.sin(time * 0.08) * 3;
        if (cp.timer <= 0) {
          cp.state = 'fallen';
          cp.timer = 3.2;
          cp.sprite.setVisible(false);
          (cp.sprite.body as Phaser.Physics.Arcade.Body).enable = false;
        }
      } else if (cp.state === 'fallen') {
        cp.timer -= dt;
        if (cp.timer <= 0) {
          cp.state = 'solid';
          cp.sprite.x = cp.origX;
          cp.sprite.setVisible(true);
          (cp.sprite.body as Phaser.Physics.Arcade.Body).enable = true;
        }
      }
    });

    // Floating coins, gems & magic items animation
    this.coins.getChildren().forEach((c) => {
      const sp = c as Phaser.Physics.Arcade.Sprite;
      if (!sp || !sp.active) return;
      const baseY = sp.getData('baseY') as number;
      sp.y = baseY + Math.sin(time * 0.005 + sp.x * 0.02) * 5;
      if (this.callbacks.pet !== 'none') {
        const magnetRange =
          this.callbacks.pet === 'little_unicorn' || this.callbacks.pet === 'baby_panda'
            ? 200
            : 150;
        const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, sp.x, sp.y);
        if (d < magnetRange) {
          sp.x = Phaser.Math.Linear(sp.x, this.player.x, 0.12);
          sp.setData('baseY', Phaser.Math.Linear(baseY, this.player.y, 0.12));
        }
      }
    });

    this.secretGems.getChildren().forEach((g) => {
      const sp = g as Phaser.Physics.Arcade.Sprite;
      if (!sp || !sp.active) return;
      const baseY = sp.getData('baseY') as number;
      sp.y = baseY + Math.sin(time * 0.004 + sp.x * 0.01) * 7;
    });

    this.magicItems.getChildren().forEach((m) => {
      const sp = m as Phaser.Physics.Arcade.Sprite;
      if (!sp || !sp.active) return;
      const baseY = sp.getData('baseY') as number;
      sp.y = baseY + Math.sin(time * 0.004 + sp.x * 0.03) * 6;
    });

    if (this.miniUntil > 0 && time > this.miniUntil) {
      this.miniUntil = 0;
      this.player.setScale(1);
    }

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down;
    if (onGround) {
      this.jumpsUsed = 0;
    }

    // Wind updraft check
    for (const wz of this.windZones) {
      if (
        this.player.x >= wz.x &&
        this.player.x <= wz.x + wz.w &&
        this.player.y >= wz.y &&
        this.player.y <= wz.y + wz.h
      ) {
        body.velocity.y = Math.min(body.velocity.y, -260);
        this.jumpsUsed = 1;
      }
    }

    const leftDown =
      this.cursors?.left?.isDown || this.keyA?.isDown || this.touchInput.left;
    const rightDown =
      this.cursors?.right?.isDown || this.keyD?.isDown || this.touchInput.right;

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

    const speedBoost = time < this.speedUntil || time < this.rainbowUntil;
    const moveSpeed = speedBoost ? 355 : 250;
    const onSlippery = !!this.player.getData('onSlippery');

    if (leftDown) {
      this.player.setVelocityX(-moveSpeed);
      this.player.setFlipX(true);
      this.idleSeconds = 0;
    } else if (rightDown) {
      this.player.setVelocityX(moveSpeed);
      this.player.setFlipX(false);
      this.idleSeconds = 0;
    } else {
      if (onSlippery && onGround) {
        this.player.setVelocityX(body.velocity.x * 0.94);
      } else {
        this.player.setVelocityX(0);
      }
      if (onGround) {
        this.idleSeconds += dt;
      }
    }

    if (jumpJustPressed) {
      this.idleSeconds = 0;
      if (time < this.flyUntil) {
        this.player.setVelocityY(-375);
        soundEngine.playDoubleJump();
        this.starEmitter?.emitParticleAt(this.player.x, this.player.y + 20, 4);
      } else if (onGround) {
        this.player.setVelocityY(-505);
        this.jumpsUsed = 1;
        soundEngine.playJump();
      } else if (this.jumpsUsed < 2) {
        this.player.setVelocityY(-465);
        this.jumpsUsed = 2;
        soundEngine.playDoubleJump();
        this.bubbleEmitter?.emitParticleAt(this.player.x, this.player.y + 24, 6);
      }
    }

    if (specialJustPressed) {
      this.idleSeconds = 0;
      this.triggerSpecialAbility();
    }

    if (this.player.y > this.blueprint.height + 70) {
      this.hurtMomo(true);
    }

    this.updateEnemies(dt);

    if (this.petSprite) {
      const targetX = this.player.x + (this.player.flipX ? 46 : -46);
      const targetY = this.player.y - 6 + Math.sin(time * 0.008) * 6;
      this.petSprite.x = Phaser.Math.Linear(this.petSprite.x, targetX, 0.09);
      this.petSprite.y = Phaser.Math.Linear(this.petSprite.y, targetY, 0.12);
      this.petSprite.setFlipX(this.player.flipX);
    }

    if (this.shieldRing) {
      this.shieldRing.setPosition(this.player.x, this.player.y);
      this.shieldRing.setVisible(this.hasShield);
    }
    if (this.rainbowAura) {
      this.rainbowAura.setPosition(this.player.x, this.player.y);
      this.rainbowAura.setVisible(time < this.rainbowUntil);
    }

    if (time < this.invulnerableUntil) {
      this.player.setAlpha(Math.sin(time * 0.03) > 0 ? 0.5 : 1);
    } else {
      this.player.setAlpha(1);
    }

    this.updateMomoPose(time, onGround, body.velocity.x);

    if (time - this.lastHudPush > 200) {
      this.pushHud(false);
    }
  }

  private updateEnemies(dt: number) {
    this.enemyList.forEach((e) => {
      if (!e.sprite.active) return;

      if (e.type === 'jelly_bob') {
        const b = e.sprite.body as Phaser.Physics.Arcade.Body;
        if (b.blocked.down) {
          e.sprite.setVelocityY(-270);
        }
        e.sprite.setVelocityX(e.dir * 85);
      } else if (e.type === 'choco_ball') {
        e.sprite.setVelocityX(e.dir * 125);
        e.sprite.angle += e.dir * 4;
      } else if (e.type === 'angry_donut') {
        const dist = Phaser.Math.Distance.Between(
          this.player.x,
          this.player.y,
          e.sprite.x,
          e.sprite.y
        );
        if (dist < 260) {
          e.dir = this.player.x < e.sprite.x ? -1 : 1;
          e.sprite.setVelocityX(e.dir * 140);
        } else {
          e.sprite.setVelocityX(e.dir * 82);
        }
      } else if (e.type === 'sleepy_cloud') {
        e.sprite.setVelocityX(e.dir * 60);
        e.sneezeTimer += dt;
        if (e.sneezeTimer > 2.8) {
          e.sneezeTimer = 0;
          const dist = Math.abs(this.player.x - e.sprite.x);
          if (dist < 420) {
            soundEngine.playSneeze();
            const puff = this.sneezeBullets.create(
              e.sprite.x,
              e.sprite.y + 18,
              'cloud_sneeze'
            ) as Phaser.Physics.Arcade.Sprite;
            puff.setVelocity(this.player.x < e.sprite.x ? -150 : 150, 95);
            this.time.delayedCall(2600, () => {
              if (puff.active) puff.destroy();
            });
          }
        }
      } else if (e.type === 'king_marshmallow') {
        const b = e.sprite.body as Phaser.Physics.Arcade.Body;
        if (b.blocked.down) {
          e.sprite.setVelocityY(-330);
        }
        e.sprite.setVelocityX(e.dir * 125);
      }

      if (e.sprite.x < e.startX - e.patrolWidth / 2) e.dir = 1;
      if (e.sprite.x > e.startX + e.patrolWidth / 2) e.dir = -1;
      e.sprite.setFlipX(e.dir > 0);
    });
  }

  private updateMomoPose(time: number, onGround: boolean, vx: number) {
    let pose: MomoPose = 'idle';

    if (time < this.cryUntil) {
      pose = 'cry';
    } else if (time < this.laughUntil) {
      pose = 'laugh';
    } else if (!onGround) {
      pose = this.jumpsUsed >= 2 ? 'doubleJump' : 'jump';
    } else if (Math.abs(vx) > 280) {
      pose = Math.floor(time / 100) % 2 === 0 ? 'run1' : 'run2';
    } else if (Math.abs(vx) > 10) {
      pose = Math.floor(time / 140) % 2 === 0 ? 'walk1' : 'walk2';
    } else if (this.idleSeconds >= 5) {
      pose = 'sleep';
    }

    if (pose !== this.currentPose) {
      this.currentPose = pose;
      this.player.setTexture(`momo_${pose}`);
    }

    if (this.sleepBubble) {
      this.sleepBubble.setVisible(pose === 'sleep');
      this.sleepBubble.setPosition(
        this.player.x + 14,
        this.player.y - 46 + Math.sin(time * 0.005) * 4
      );
    }
  }

  private pushHud(force: boolean) {
    const now = this.time.now;
    if (!force && now - this.lastHudPush < 200) return;
    this.lastHudPush = now;

    const pct = Math.max(
      0,
      Math.min(100, Math.round((this.player.x / Math.max(1, this.blueprint.goal.x)) * 100))
    );

    this.callbacks.onHudUpdate({
      worldId: this.blueprint.worldId,
      lives: Math.max(0, this.lives),
      maxLives: this.maxLives,
      score: this.score,
      coins: this.coinsCollected,
      quizzesAnswered: this.quizzesAnswered,
      totalQuizzes: this.blueprint.mysteryBoxes.length,
      gemsCollected: this.gemsCollected,
      totalGems: this.blueprint.secretGems.length,
      combo: this.combo,
      progressPct: pct,
      checkpointReached: this.reachedCheckpointIndices.size > 0,
      activePowerUps: {
        fly: Math.max(0, Math.ceil((this.flyUntil - now) / 1000)),
        speed: Math.max(0, Math.ceil((this.speedUntil - now) / 1000)),
        shield: this.hasShield,
        mini: Math.max(0, Math.ceil((this.miniUntil - now) / 1000)),
        rainbow: Math.max(0, Math.ceil((this.rainbowUntil - now) / 1000)),
      },
      fairyUsed: this.fairyUsed,
      bossHp: this.bossRef ? Math.max(0, this.bossRef.hp) : undefined,
      bossMaxHp: this.bossRef ? this.bossMaxHp : undefined,
      hintText: null,
    });
  }
}
