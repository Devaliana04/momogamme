import Phaser from 'phaser';
import { CostumeId, MagicItemType, PetId } from '../types/game';

const STROKE = '#4B2E59';

function createCanvasTex(
  scene: Phaser.Scene,
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void
) {
  if (scene.textures.exists(key)) {
    scene.textures.remove(key);
  }
  const tex = scene.textures.createCanvas(key, w, h);
  if (!tex) return;
  const ctx = tex.getContext();
  ctx.clearRect(0, 0, w, h);
  draw(ctx);
  tex.refresh();
}

export type MomoPose =
  | 'idle'
  | 'walk1'
  | 'walk2'
  | 'run1'
  | 'run2'
  | 'jump'
  | 'doubleJump'
  | 'dance1'
  | 'dance2'
  | 'cry'
  | 'sleep'
  | 'laugh';

const MOMO_POSES: MomoPose[] = [
  'idle',
  'walk1',
  'walk2',
  'run1',
  'run2',
  'jump',
  'doubleJump',
  'dance1',
  'dance2',
  'cry',
  'sleep',
  'laugh',
];

function drawMomoPose(
  ctx: CanvasRenderingContext2D,
  costume: CostumeId,
  pose: MomoPose
) {
  ctx.save();
  const w = 72;
  const h = 84;
  ctx.translate(w / 2, h - 10);

  let bounceY = 0;
  let tilt = 0;
  let earAngle = 0.18;
  let legOffset = 0;
  let armAngle = 0.25;

  if (pose === 'walk1') {
    bounceY = -2;
    legOffset = 5;
    earAngle = 0.28;
  } else if (pose === 'walk2') {
    bounceY = 0;
    legOffset = -5;
    earAngle = 0.12;
  } else if (pose === 'run1') {
    bounceY = -3;
    tilt = 0.12;
    legOffset = 8;
    earAngle = 0.45;
  } else if (pose === 'run2') {
    bounceY = -1;
    tilt = 0.14;
    legOffset = -8;
    earAngle = 0.35;
  } else if (pose === 'jump') {
    bounceY = -4;
    earAngle = -0.15;
    armAngle = -0.6;
  } else if (pose === 'doubleJump') {
    bounceY = -4;
    tilt = 0.25;
    earAngle = -0.3;
    armAngle = -0.8;
  } else if (pose === 'dance1') {
    bounceY = -4;
    tilt = -0.1;
    armAngle = -0.9;
  } else if (pose === 'dance2') {
    bounceY = -4;
    tilt = 0.1;
    armAngle = -0.7;
  } else if (pose === 'sleep') {
    bounceY = 6;
    earAngle = 0.7;
  } else if (pose === 'laugh') {
    bounceY = -3;
    armAngle = -0.7;
  }

  ctx.translate(0, bounceY);
  ctx.rotate(tilt);

  // Cape for superhero, wizard, candy_king
  if (costume === 'superhero' || costume === 'wizard' || costume === 'candy_king') {
    ctx.fillStyle =
      costume === 'superhero'
        ? '#FF5C8D'
        : costume === 'wizard'
          ? '#9333EA'
          : '#C084FC';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-13, -34);
    ctx.quadraticCurveTo(-24, -12, -16, -2);
    ctx.lineTo(14, -2);
    ctx.quadraticCurveTo(22, -12, 13, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Bee wings
  if (costume === 'bee') {
    ctx.fillStyle = 'rgba(224,247,255,0.9)';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-18, -28, 9, 5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(18, -28, 9, 5, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Tail
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = STROKE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-16, -15, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Feet
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-8 + legOffset, -3, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(8 - legOffset, -3, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Body
  const bodyColor =
    costume === 'dinosaur'
      ? '#86EFAC'
      : costume === 'bee'
        ? '#FDE047'
        : costume === 'cat'
          ? '#FFE4C4'
          : '#FFFFFF';
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.ellipse(0, -19, 15, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bee stripes
  if (costume === 'bee') {
    ctx.fillStyle = '#6B3E26';
    ctx.fillRect(-13, -22, 26, 3.5);
    ctx.fillRect(-12, -15, 24, 3.5);
  }
  if (costume === 'astronaut') {
    ctx.fillStyle = '#BAE6FD';
    ctx.fillRect(-7, -24, 14, 9);
    ctx.strokeRect(-7, -24, 14, 9);
  }
  if (costume === 'chef') {
    ctx.fillStyle = '#FFF7ED';
    ctx.fillRect(-9, -25, 18, 13);
    ctx.strokeRect(-9, -25, 18, 13);
  }

  // Carrot bag
  ctx.strokeStyle = '#854D27';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-10, -29);
  ctx.lineTo(10, -15);
  ctx.stroke();
  ctx.fillStyle = '#FF8C32';
  ctx.strokeStyle = STROKE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(6, -18);
  ctx.lineTo(15, -18);
  ctx.lineTo(10.5, -7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4ADE80';
  ctx.beginPath();
  ctx.arc(10.5, -20, 3, 0, Math.PI * 2);
  ctx.fill();

  // Arms
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = STROKE;
  ctx.lineWidth = 2.2;
  ctx.save();
  ctx.translate(-14, -22);
  ctx.rotate(armAngle);
  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(14, -22);
  ctx.rotate(-armAngle);
  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Ears
  if (costume === 'cat') {
    ctx.fillStyle = '#FFE4C4';
    ctx.beginPath();
    ctx.moveTo(-15, -52);
    ctx.lineTo(-19, -68);
    ctx.lineTo(-4, -58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(15, -52);
    ctx.lineTo(19, -68);
    ctx.lineTo(4, -58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (costume === 'panda') {
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(-14, -58, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(14, -58, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Left bunny ear
    ctx.save();
    ctx.translate(-9, -54);
    ctx.rotate(-earAngle);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(0, -10, 5.5, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFA8C8';
    ctx.beginPath();
    ctx.ellipse(0, -9, 2.8, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Right bunny ear
    ctx.save();
    ctx.translate(9, -54);
    ctx.rotate(earAngle);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(0, -10, 5.5, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFA8C8';
    ctx.beginPath();
    ctx.ellipse(0, -9, 2.8, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Head
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = STROKE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, -43, 19, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (costume === 'panda') {
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.ellipse(-7, -44, 5, 4, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(7, -44, 5, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  if (costume === 'superhero') {
    ctx.fillStyle = '#FF5C8D';
    ctx.fillRect(-15, -48, 30, 8);
  }

  // Pink Cheeks
  ctx.fillStyle = 'rgba(255,146,184,0.85)';
  ctx.beginPath();
  ctx.ellipse(-12, -39, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12, -39, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face expression
  ctx.strokeStyle = STROKE;
  ctx.fillStyle = costume === 'panda' ? '#FFFFFF' : STROKE;
  ctx.lineWidth = 2;
  if (pose === 'sleep') {
    ctx.beginPath();
    ctx.arc(-7, -44, 3.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -44, 3.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  } else if (pose === 'cry') {
    ctx.beginPath();
    ctx.arc(-7, -43, 3.5, Math.PI + 0.2, -0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -43, 3.5, Math.PI + 0.2, -0.2);
    ctx.stroke();
    ctx.fillStyle = '#60A5FA';
    ctx.beginPath();
    ctx.ellipse(-9, -37, 2, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(9, -37, 2, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === 'laugh' || pose === 'dance1' || pose === 'dance2') {
    ctx.beginPath();
    ctx.arc(-7, -43, 3.5, Math.PI + 0.2, -0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -43, 3.5, Math.PI + 0.2, -0.2);
    ctx.stroke();
    ctx.fillStyle = '#FF6B9D';
    ctx.beginPath();
    ctx.arc(0, -37, 4, 0, Math.PI);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(-7, -44, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(7, -44, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = costume === 'panda' ? STROKE : '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-8, -45, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6, -45, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Cute nose & smile
    ctx.fillStyle = '#FF73A6';
    ctx.beginPath();
    ctx.arc(0, -40, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hats
  if (costume === 'wizard') {
    ctx.fillStyle = '#9333EA';
    ctx.strokeStyle = STROKE;
    ctx.beginPath();
    ctx.ellipse(0, -56, 17, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -57);
    ctx.lineTo(0, -72);
    ctx.lineTo(10, -57);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (costume === 'chef') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = STROKE;
    ctx.beginPath();
    ctx.arc(0, -61, 10, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-10, -61, 20, 6);
    ctx.strokeRect(-10, -61, 20, 6);
  } else if (costume === 'candy_king') {
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = STROKE;
    ctx.beginPath();
    ctx.moveTo(-10, -56);
    ctx.lineTo(-10, -67);
    ctx.lineTo(-4, -62);
    ctx.lineTo(0, -70);
    ctx.lineTo(4, -62);
    ctx.lineTo(10, -67);
    ctx.lineTo(10, -56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (costume === 'unicorn') {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = STROKE;
    ctx.beginPath();
    ctx.moveTo(-3, -57);
    ctx.lineTo(0, -71);
    ctx.lineTo(3, -57);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (costume === 'astronaut') {
    ctx.strokeStyle = '#38BDF8';
    ctx.fillStyle = 'rgba(186,230,253,0.22)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -43, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (costume === 'dinosaur') {
    ctx.strokeStyle = '#22C55E';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -43, 20, Math.PI + 0.3, -0.3);
    ctx.stroke();
  }

  ctx.restore();
}

export function buildMomoTextures(scene: Phaser.Scene, costume: CostumeId) {
  MOMO_POSES.forEach((pose) => {
    createCanvasTex(scene, `momo_${pose}`, 72, 84, (ctx) => {
      drawMomoPose(ctx, costume, pose);
    });
  });
}

export function buildPetTexture(scene: Phaser.Scene, petId: PetId) {
  if (petId === 'none') return;
  createCanvasTex(scene, `pet_active`, 44, 44, (ctx) => {
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    const colorMap: Record<Exclude<PetId, 'none'>, string> = {
      kitty: '#FFE4C4',
      baby_panda: '#FFFFFF',
      mini_dragon: '#6EE7B7',
      yellow_duck: '#FDE047',
      little_unicorn: '#FDF2F8',
      hamster: '#FED7AA',
    };
    ctx.fillStyle = colorMap[petId];
    ctx.beginPath();
    ctx.arc(22, 24, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ears or horn
    if (petId === 'little_unicorn') {
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(19, 12);
      ctx.lineTo(22, 3);
      ctx.lineTo(25, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (petId !== 'yellow_duck') {
      ctx.fillStyle = petId === 'baby_panda' ? '#334155' : colorMap[petId];
      ctx.beginPath();
      ctx.arc(13, 13, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(31, 13, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Eyes & cheeks
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(17, 23, 2.2, 0, Math.PI * 2);
    ctx.arc(27, 23, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF92B8';
    ctx.beginPath();
    ctx.arc(13, 27, 2.5, 0, Math.PI * 2);
    ctx.arc(31, 27, 2.5, 0, Math.PI * 2);
    ctx.fill();
    if (petId === 'yellow_duck') {
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.ellipse(22, 27, 5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

export function buildSharedGameTextures(scene: Phaser.Scene) {
  // Coin
  createCanvasTex(scene, 'coin', 32, 32, (ctx) => {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(16, 16, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(14, 10, 4, 12);
  });

  // Mystery Box
  createCanvasTex(scene, 'mystery_box', 44, 44, (ctx) => {
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(3, 3, 38, 38, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFBEB';
    ctx.font = 'bold 24px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 22, 23);
  });

  // Opened Mystery Box
  createCanvasTex(scene, 'mystery_box_done', 44, 44, (ctx) => {
    ctx.fillStyle = '#E2E8F0';
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(3, 3, 38, 38, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓', 22, 23);
  });

  // Magic items
  const candyItems: Record<MagicItemType, string> = {
    green_candy: '#34D399',
    blue_candy: '#60A5FA',
    yellow_candy: '#FACC15',
    pink_candy: '#F472B6',
    purple_candy: '#C084FC',
    golden_carrot: '#FB923C',
    rainbow_star: '#EC4899',
  };

  (Object.keys(candyItems) as MagicItemType[]).forEach((item) => {
    createCanvasTex(scene, `item_${item}`, 36, 36, (ctx) => {
      ctx.strokeStyle = STROKE;
      ctx.lineWidth = 2.2;
      if (item === 'golden_carrot') {
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.moveTo(11, 12);
        ctx.lineTo(25, 12);
        ctx.lineTo(18, 32);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(18, 9, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (item === 'rainbow_star') {
        const grad = ctx.createLinearGradient(0, 0, 36, 36);
        grad.addColorStop(0, '#FF7EB6');
        grad.addColorStop(0.5, '#FDE047');
        grad.addColorStop(1, '#60A5FA');
        ctx.fillStyle = grad;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 15 : 7;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const x = 18 + Math.cos(a) * r;
          const y = 18 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = candyItems[item];
        ctx.beginPath();
        ctx.moveTo(3, 12);
        ctx.lineTo(10, 18);
        ctx.lineTo(3, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(33, 12);
        ctx.lineTo(26, 18);
        ctx.lineTo(33, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(18, 18, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(18, 18, 5, Math.PI + 0.4, -0.4);
        ctx.stroke();
      }
    });
  });

  // Enemies
  createCanvasTex(scene, 'enemy_jelly_bob', 48, 46, (ctx) => {
    ctx.fillStyle = '#6EE7B7';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(6, 42);
    ctx.quadraticCurveTo(6, 8, 24, 8);
    ctx.quadraticCurveTo(42, 8, 42, 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(17, 26, 3, 0, Math.PI * 2);
    ctx.arc(31, 26, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(24, 31, 4, 0, Math.PI);
    ctx.stroke();
  });

  createCanvasTex(scene, 'enemy_choco_ball', 44, 44, (ctx) => {
    ctx.fillStyle = '#8B5A3C';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(22, 22, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FDE68A';
    ctx.beginPath();
    ctx.arc(22, 16, 11, Math.PI + 0.3, -0.3);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(16, 23, 3.5, 0, Math.PI * 2);
    ctx.arc(28, 23, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(16, 23, 1.8, 0, Math.PI * 2);
    ctx.arc(28, 23, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  createCanvasTex(scene, 'enemy_angry_donut', 48, 48, (ctx) => {
    ctx.fillStyle = '#FDBA74';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(24, 24, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.arc(24, 24, 17, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#FFF5FA';
    ctx.beginPath();
    ctx.arc(24, 24, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(16, 20, 2.5, 0, Math.PI * 2);
    ctx.arc(32, 20, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, 15);
    ctx.lineTo(19, 17);
    ctx.moveTo(36, 15);
    ctx.lineTo(29, 17);
    ctx.stroke();
  });

  createCanvasTex(scene, 'enemy_sleepy_cloud', 58, 46, (ctx) => {
    ctx.fillStyle = '#E0E7FF';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(17, 27, 11, 0, Math.PI * 2);
    ctx.arc(29, 18, 13, 0, Math.PI * 2);
    ctx.arc(41, 27, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E0E7FF';
    ctx.fillRect(14, 21, 30, 16);
    ctx.strokeStyle = STROKE;
    ctx.beginPath();
    ctx.arc(21, 26, 3, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(37, 26, 3, 0, Math.PI);
    ctx.stroke();
  });

  createCanvasTex(scene, 'cloud_sneeze', 22, 22, (ctx) => {
    ctx.fillStyle = '#BAE6FD';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(11, 11, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  createCanvasTex(scene, 'enemy_king_marshmallow', 96, 108, (ctx) => {
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 3.5;
    // Crown
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(28, 28);
    ctx.lineTo(32, 8);
    ctx.lineTo(42, 20);
    ctx.lineTo(48, 4);
    ctx.lineTo(54, 20);
    ctx.lineTo(64, 8);
    ctx.lineTo(68, 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Marshmallow body
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(14, 26, 68, 72, 22);
    ctx.fill();
    ctx.stroke();
    // Cheeks
    ctx.fillStyle = '#FF92B8';
    ctx.beginPath();
    ctx.ellipse(28, 64, 7, 4.5, 0, 0, Math.PI * 2);
    ctx.ellipse(68, 64, 7, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eyes & Smile
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(36, 54, 5, 0, Math.PI * 2);
    ctx.arc(60, 54, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(48, 67, 8, 0.2, Math.PI - 0.2);
    ctx.stroke();
  });

  // Fairy with Golden Heart
  createCanvasTex(scene, 'fairy_heart', 54, 54, (ctx) => {
    ctx.fillStyle = 'rgba(224,242,254,0.9)';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(15, 22, 10, 6, -0.5, 0, Math.PI * 2);
    ctx.ellipse(39, 22, 10, 6, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F9A8D4';
    ctx.beginPath();
    ctx.arc(27, 22, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Golden Heart
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(23, 39, 5, 0, Math.PI * 2);
    ctx.arc(31, 39, 5, 0, Math.PI * 2);
    ctx.moveTo(18, 41);
    ctx.lineTo(27, 50);
    ctx.lineTo(36, 41);
    ctx.fill();
  });

  // Checkpoint flag
  createCanvasTex(scene, 'checkpoint_off', 40, 76, (ctx) => {
    ctx.fillStyle = '#CBD5E1';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.fillRect(10, 8, 6, 66);
    ctx.strokeRect(10, 8, 6, 66);
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.moveTo(16, 10);
    ctx.lineTo(36, 19);
    ctx.lineTo(16, 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  createCanvasTex(scene, 'checkpoint_on', 40, 76, (ctx) => {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.fillRect(10, 8, 6, 66);
    ctx.strokeRect(10, 8, 6, 66);
    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.moveTo(16, 10);
    ctx.lineTo(38, 19);
    ctx.lineTo(16, 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Goal Gate
  createCanvasTex(scene, 'goal_gate', 90, 118, (ctx) => {
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 3;
    const colors = ['#FF7EB6', '#FDE047', '#6EE7B7', '#7DD3FC'];
    colors.forEach((c, idx) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(45, 76, 36 - idx * 6, Math.PI, 0);
      ctx.stroke();
    });
    ctx.fillStyle = '#FFFDF9';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.fillRect(8, 76, 14, 40);
    ctx.strokeRect(8, 76, 14, 40);
    ctx.fillRect(68, 76, 14, 40);
    ctx.strokeRect(68, 76, 14, 40);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(45, 22, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Jelly Bounce Pad
  createCanvasTex(scene, 'jelly_pad', 64, 24, (ctx) => {
    ctx.fillStyle = '#F472B6';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(2, 4, 60, 18, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FBCFE8';
    ctx.fillRect(12, 7, 40, 4);
  });

  // Scenery decorations
  createCanvasTex(scene, 'cloud_smile', 120, 66, (ctx) => {
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.strokeStyle = '#C7D2FE';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(34, 38, 20, 0, Math.PI * 2);
    ctx.arc(60, 26, 24, 0, Math.PI * 2);
    ctx.arc(86, 38, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(28, 28, 64, 26);
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(50, 36, 2.5, 0, Math.PI * 2);
    ctx.arc(70, 36, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF92B8';
    ctx.beginPath();
    ctx.arc(43, 41, 3.5, 0, Math.PI * 2);
    ctx.arc(77, 41, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(60, 39, 4.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  });

  createCanvasTex(scene, 'candy_tree', 72, 118, (ctx) => {
    ctx.fillStyle = '#F5D0A9';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.fillRect(30, 56, 12, 60);
    ctx.strokeRect(30, 56, 12, 60);
    ctx.fillStyle = '#FF85B3';
    ctx.beginPath();
    ctx.arc(36, 38, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(36, 38, 18, 0, Math.PI * 1.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(36, 38, 9, Math.PI, Math.PI * 2.3);
    ctx.stroke();
  });

  createCanvasTex(scene, 'butterfly', 28, 24, (ctx) => {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(8, 12, 7, 9, -0.3, 0, Math.PI * 2);
    ctx.ellipse(20, 12, 7, 9, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = STROKE;
    ctx.fillRect(13, 6, 2, 13);
  });

  createCanvasTex(scene, 'particle_star', 16, 16, (ctx) => {
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 7.5 : 3.2;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = 8 + Math.cos(a) * r;
      const y = 8 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  });

  createCanvasTex(scene, 'particle_bubble', 18, 18, (ctx) => {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(9, 9, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Secret Rainbow Gem
  createCanvasTex(scene, 'secret_gem', 38, 38, (ctx) => {
    const grad = ctx.createLinearGradient(4, 4, 34, 34);
    grad.addColorStop(0, '#F472B6');
    grad.addColorStop(0.5, '#38BDF8');
    grad.addColorStop(1, '#A78BFA');
    ctx.fillStyle = grad;
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(19, 3);
    ctx.lineTo(34, 16);
    ctx.lineTo(19, 35);
    ctx.lineTo(4, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(19, 6);
    ctx.lineTo(25, 16);
    ctx.lineTo(19, 28);
    ctx.stroke();
  });

  // Speed Boost Pad
  createCanvasTex(scene, 'speed_pad', 76, 18, (ctx) => {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(2, 2, 72, 14, 7);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#EC4899';
    ctx.lineWidth = 2.6;
    [20, 38, 56].forEach((cx) => {
      ctx.beginPath();
      ctx.moveTo(cx - 5, 5);
      ctx.lineTo(cx + 3, 9);
      ctx.lineTo(cx - 5, 13);
      ctx.stroke();
    });
  });

  // Cute NPC Candy Friend
  createCanvasTex(scene, 'npc_friend', 46, 56, (ctx) => {
    ctx.strokeStyle = STROKE;
    ctx.lineWidth = 2.5;
    ctx.fillStyle = '#FBCFE8';
    ctx.beginPath();
    ctx.roundRect(11, 24, 24, 26, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF5FA';
    ctx.beginPath();
    ctx.arc(23, 18, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(23, 6, 6, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = STROKE;
    ctx.beginPath();
    ctx.arc(18, 18, 2, 0, Math.PI * 2);
    ctx.arc(28, 18, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF92B8';
    ctx.beginPath();
    ctx.arc(14, 22, 2.5, 0, Math.PI * 2);
    ctx.arc(32, 22, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
}
