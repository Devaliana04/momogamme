import React from 'react';
import { CostumeId, EnemyType, MagicItemType, PetId } from '../../types/game';

export type MomoMood = 'happy' | 'dance' | 'cry' | 'sleep' | 'laugh';

export const MomoCharacterSvg: React.FC<{
  costume?: CostumeId;
  mood?: MomoMood;
  className?: string;
}> = ({ costume = 'classic', mood = 'happy', className = 'w-28 h-28' }) => {
  const stroke = '#4B2E59';
  const bodyColor =
    costume === 'panda'
      ? '#FFFFFF'
      : costume === 'dinosaur'
        ? '#86EFAC'
        : costume === 'bee'
          ? '#FDE047'
          : costume === 'cat'
            ? '#FFE4C4'
            : '#FFFFFF';

  return (
    <svg viewBox="0 0 160 175" className={className} aria-label="Karakter Momo">
      {/* Superhero / Wizard / Candy King Cape */}
      {(costume === 'superhero' || costume === 'wizard' || costume === 'candy_king') && (
        <path
          d={
            costume === 'superhero'
              ? 'M42 96 Q24 146 38 160 L122 160 Q136 146 118 96 Z'
              : 'M46 98 Q32 145 44 158 L116 158 Q128 145 114 98 Z'
          }
          fill={
            costume === 'superhero'
              ? '#FF5C8D'
              : costume === 'wizard'
                ? '#9333EA'
                : '#C084FC'
          }
          stroke={stroke}
          strokeWidth="4"
        />
      )}

      {/* Bee Wings */}
      {costume === 'bee' && (
        <g>
          <ellipse cx="44" cy="108" rx="18" ry="11" transform="rotate(-24 44 108)" fill="#E0F7FF" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="116" cy="108" rx="18" ry="11" transform="rotate(24 116 108)" fill="#E0F7FF" stroke={stroke} strokeWidth="3.5" />
        </g>
      )}

      {/* Dinosaur Spikes on back */}
      {costume === 'dinosaur' && (
        <g fill="#4ADE80" stroke={stroke} strokeWidth="3">
          <polygon points="108,78 126,72 114,90" />
          <polygon points="112,96 130,94 116,110" />
        </g>
      )}

      {/* Fluffy Tail */}
      <circle cx="44" cy="134" r="11" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />

      {/* Bunny Ears (or themed ears) */}
      <g>
        {costume === 'cat' ? (
          <>
            <polygon points="48,54 36,18 70,38" fill="#FFE4C4" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="51,48 43,26 63,39" fill="#FF9EBB" />
            <polygon points="112,54 124,18 90,38" fill="#FFE4C4" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="109,48 117,26 97,39" fill="#FF9EBB" />
          </>
        ) : costume === 'panda' ? (
          <>
            <circle cx="48" cy="40" r="16" fill="#334155" stroke={stroke} strokeWidth="4" />
            <circle cx="112" cy="40" r="16" fill="#334155" stroke={stroke} strokeWidth="4" />
          </>
        ) : (
          <>
            <ellipse cx="58" cy="34" rx="13" ry="30" transform="rotate(-12 58 34)" fill="#FFFFFF" stroke={stroke} strokeWidth="4" />
            <ellipse cx="58" cy="36" rx="7" ry="20" transform="rotate(-12 58 36)" fill="#FFA8C8" />
            <ellipse cx="102" cy="34" rx="13" ry="30" transform="rotate(12 102 34)" fill="#FFFFFF" stroke={stroke} strokeWidth="4" />
            <ellipse cx="102" cy="36" rx="7" ry="20" transform="rotate(12 102 36)" fill="#FFA8C8" />
          </>
        )}
      </g>

      {/* Body */}
      <ellipse cx="80" cy="126" rx="34" ry="30" fill={bodyColor} stroke={stroke} strokeWidth="4" />

      {/* Bee Stripes */}
      {costume === 'bee' && (
        <g fill="#6B3E26">
          <path d="M52 120 Q80 128 108 120 L109 128 Q80 135 51 128 Z" />
          <path d="M54 136 Q80 143 106 136 L104 143 Q80 149 56 143 Z" />
        </g>
      )}

      {/* Astronaut Suit Panel */}
      {costume === 'astronaut' && (
        <rect x="64" y="114" width="32" height="22" rx="6" fill="#BAE6FD" stroke={stroke} strokeWidth="3" />
      )}

      {/* Chef Apron */}
      {costume === 'chef' && (
        <path d="M58 112 L102 112 L106 150 Q80 156 54 150 Z" fill="#FFF7ED" stroke={stroke} strokeWidth="3" />
      )}

      {/* Paws / Arms */}
      <ellipse
        cx="46"
        cy={mood === 'dance' || mood === 'laugh' ? 104 : 118}
        rx="11"
        ry="8"
        transform={mood === 'dance' ? 'rotate(-32 46 104)' : 'rotate(-16 46 118)'}
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth="3.5"
      />
      <ellipse
        cx="114"
        cy={mood === 'dance' || mood === 'laugh' ? 104 : 118}
        rx="11"
        ry="8"
        transform={mood === 'dance' ? 'rotate(32 114 104)' : 'rotate(16 114 118)'}
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth="3.5"
      />

      {/* Carrot Shoulder Bag */}
      <line x1="56" y1="104" x2="104" y2="136" stroke="#854D27" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(94, 122) rotate(12)">
        <path d="M2 8 Q12 4 20 8 L11 32 Q10 34 8 32 Z" fill="#FF8C32" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M7 6 Q5 0 10 2 Q13 -1 15 6" fill="#4ADE80" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Feet */}
      <ellipse cx="64" cy="155" rx="13" ry="8" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />
      <ellipse cx="96" cy="155" rx="13" ry="8" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />

      {/* Head */}
      <ellipse cx="80" cy="76" rx="42" ry="36" fill="#FFFFFF" stroke={stroke} strokeWidth="4" />

      {/* Panda Eye Patches */}
      {costume === 'panda' && (
        <>
          <ellipse cx="62" cy="74" rx="11" ry="9" transform="rotate(-15 62 74)" fill="#334155" />
          <ellipse cx="98" cy="74" rx="11" ry="9" transform="rotate(15 98 74)" fill="#334155" />
        </>
      )}

      {/* Superhero Mask */}
      {costume === 'superhero' && (
        <path
          d="M44 68 Q62 60 80 68 Q98 60 116 68 L112 84 Q96 86 80 78 Q64 86 48 84 Z"
          fill="#FF5C8D"
          stroke={stroke}
          strokeWidth="3"
        />
      )}

      {/* Cheeks */}
      <ellipse cx="51" cy="85" rx="9" ry="5.5" fill="#FF92B8" opacity="0.85" />
      <ellipse cx="109" cy="85" rx="9" ry="5.5" fill="#FF92B8" opacity="0.85" />

      {/* Facial Expressions */}
      {mood === 'sleep' ? (
        <>
          <path d="M56 75 Q63 81 70 75" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 75 Q97 81 104 75" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="80" cy="88" r="3.5" fill="#FF7EB6" />
          <text x="122" y="42" fill="#7C3AED" fontWeight="700" fontSize="14">Z</text>
          <text x="134" y="28" fill="#A855F7" fontWeight="700" fontSize="11">z</text>
        </>
      ) : mood === 'cry' ? (
        <>
          <path d="M55 72 Q63 66 70 74" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 74 Q97 66 105 72" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="56" cy="84" rx="4" ry="7" fill="#60A5FA" />
          <ellipse cx="104" cy="84" rx="4" ry="7" fill="#60A5FA" />
          <path d="M71 92 Q80 84 89 92" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : mood === 'laugh' || mood === 'dance' ? (
        <>
          <path d="M56 74 Q63 65 70 74" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 74 Q97 65 104 74" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="80" cy="81" rx="4.5" ry="3" fill="#FF73A6" />
          <path d="M70 86 Q80 99 90 86 Z" fill="#FF6B9D" stroke={stroke} strokeWidth="2.8" />
        </>
      ) : (
        <>
          <circle cx="63" cy="74" r="6.5" fill={costume === 'panda' ? '#FFFFFF' : stroke} />
          <circle cx="61" cy="71.5" r="2.3" fill={costume === 'panda' ? stroke : '#FFFFFF'} />
          <circle cx="97" cy="74" r="6.5" fill={costume === 'panda' ? '#FFFFFF' : stroke} />
          <circle cx="95" cy="71.5" r="2.3" fill={costume === 'panda' ? stroke : '#FFFFFF'} />
          <ellipse cx="80" cy="81" rx="4.5" ry="3" fill="#FF73A6" />
          <path d="M72 87 Q76 92 80 87 Q84 92 88 87" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* Hats & Accessories per Costume */}
      {costume === 'wizard' && (
        <g>
          <ellipse cx="80" cy="45" rx="38" ry="8" fill="#7E22CE" stroke={stroke} strokeWidth="3.5" />
          <polygon points="56,43 80,6 104,43" fill="#9333EA" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="80,20 83,27 90,27 84,31 86,38 80,34 74,38 76,31 70,27 77,27" fill="#FDE047" />
        </g>
      )}

      {costume === 'chef' && (
        <g>
          <path d="M56 44 C48 22 66 14 80 18 C94 14 112 22 104 44 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />
          <rect x="56" y="38" width="48" height="10" rx="4" fill="#FFF7ED" stroke={stroke} strokeWidth="3" />
        </g>
      )}

      {costume === 'candy_king' && (
        <g>
          <polygon points="56,44 60,18 72,32 80,14 88,32 100,18 104,44" fill="#FACC15" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="80" cy="33" r="4" fill="#EC4899" />
          <circle cx="65" cy="36" r="3" fill="#38BDF8" />
          <circle cx="95" cy="36" r="3" fill="#34D399" />
        </g>
      )}

      {costume === 'unicorn' && (
        <g>
          <polygon points="73,42 80,8 87,42" fill="#FDE047" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M56 44 Q68 35 78 44 Q88 35 104 44" fill="none" stroke="#F472B6" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}

      {costume === 'astronaut' && (
        <circle cx="80" cy="74" r="48" fill="#BAE6FD" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="4" />
      )}

      {costume === 'dinosaur' && (
        <path d="M40 64 Q80 28 120 64" fill="none" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
      )}
    </svg>
  );
};

export const PetSvg: React.FC<{ petId: Exclude<PetId, 'none'>; className?: string }> = ({
  petId,
  className = 'w-20 h-20',
}) => {
  const stroke = '#4B2E59';
  switch (petId) {
    case 'kitty':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Kucing Kecil">
          <polygon points="24,42 20,16 42,30" fill="#FFD19C" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="76,42 80,16 58,30" fill="#FFD19C" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="50" cy="58" rx="30" ry="26" fill="#FFE4C4" stroke={stroke} strokeWidth="3.5" />
          <circle cx="39" cy="55" r="4.5" fill={stroke} />
          <circle cx="61" cy="55" r="4.5" fill={stroke} />
          <ellipse cx="30" cy="63" rx="5.5" ry="3.5" fill="#FF92B8" />
          <ellipse cx="70" cy="63" rx="5.5" ry="3.5" fill="#FF92B8" />
          <polygon points="47,61 53,61 50,65" fill="#FF73A6" />
          <path d="M43 68 Q50 74 57 68" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="84" r="5" fill="#FACC15" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'baby_panda':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Anak Panda">
          <circle cx="27" cy="30" r="11" fill="#334155" stroke={stroke} strokeWidth="3.5" />
          <circle cx="73" cy="30" r="11" fill="#334155" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="50" cy="58" rx="31" ry="27" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="38" cy="55" rx="8" ry="6.5" transform="rotate(-15 38 55)" fill="#334155" />
          <ellipse cx="62" cy="55" rx="8" ry="6.5" transform="rotate(15 62 55)" fill="#334155" />
          <circle cx="38" cy="54" r="2.5" fill="#FFFFFF" />
          <circle cx="62" cy="54" r="2.5" fill="#FFFFFF" />
          <ellipse cx="28" cy="64" rx="5" ry="3" fill="#FF92B8" />
          <ellipse cx="72" cy="64" rx="5" ry="3" fill="#FF92B8" />
          <path d="M44 67 Q50 72 56 67" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'mini_dragon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Naga Mini">
          <polygon points="20,56 8,40 26,44" fill="#A7F3D0" stroke={stroke} strokeWidth="3" />
          <polygon points="80,56 92,40 74,44" fill="#A7F3D0" stroke={stroke} strokeWidth="3" />
          <polygon points="35,28 31,14 43,24" fill="#FDE047" stroke={stroke} strokeWidth="3" />
          <polygon points="65,28 69,14 57,24" fill="#FDE047" stroke={stroke} strokeWidth="3" />
          <ellipse cx="50" cy="56" rx="28" ry="25" fill="#6EE7B7" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="50" cy="67" rx="18" ry="12" fill="#FEF9C3" />
          <circle cx="39" cy="52" r="4.5" fill={stroke} />
          <circle cx="61" cy="52" r="4.5" fill={stroke} />
          <ellipse cx="30" cy="60" rx="5" ry="3" fill="#FF92B8" />
          <ellipse cx="70" cy="60" rx="5" ry="3" fill="#FF92B8" />
          <path d="M43 65 Q50 71 57 65" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'yellow_duck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bebek Kuning">
          <circle cx="50" cy="54" r="28" fill="#FDE047" stroke={stroke} strokeWidth="3.5" />
          <path d="M45 26 Q50 14 56 26" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="39" cy="49" r="4.5" fill={stroke} />
          <circle cx="61" cy="49" r="4.5" fill={stroke} />
          <ellipse cx="29" cy="57" rx="5" ry="3" fill="#FF85A1" />
          <ellipse cx="71" cy="57" rx="5" ry="3" fill="#FF85A1" />
          <ellipse cx="50" cy="60" rx="11" ry="6" fill="#FB923C" stroke={stroke} strokeWidth="3" />
        </svg>
      );
    case 'little_unicorn':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Unicorn Kecil">
          <polygon points="45,28 50,8 55,28" fill="#FACC15" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="50" cy="56" rx="28" ry="25" fill="#FDF2F8" stroke={stroke} strokeWidth="3.5" />
          <path d="M32 35 Q44 25 54 34 Q64 25 70 36" fill="none" stroke="#C084FC" strokeWidth="6" strokeLinecap="round" />
          <circle cx="39" cy="54" r="4.5" fill={stroke} />
          <circle cx="61" cy="54" r="4.5" fill={stroke} />
          <ellipse cx="30" cy="63" rx="5" ry="3" fill="#FF92B8" />
          <ellipse cx="70" cy="63" rx="5" ry="3" fill="#FF92B8" />
          <path d="M44 66 Q50 71 56 66" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'hamster':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Hamster">
          <circle cx="28" cy="34" r="9" fill="#FDBA74" stroke={stroke} strokeWidth="3.5" />
          <circle cx="72" cy="34" r="9" fill="#FDBA74" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="50" cy="58" rx="31" ry="26" fill="#FED7AA" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="50" cy="67" rx="20" ry="15" fill="#FFFBEB" />
          <circle cx="38" cy="53" r="4.5" fill={stroke} />
          <circle cx="62" cy="53" r="4.5" fill={stroke} />
          <ellipse cx="27" cy="63" rx="7" ry="5" fill="#FF85A1" />
          <ellipse cx="73" cy="63" rx="7" ry="5" fill="#FF85A1" />
          <path d="M44 65 Q50 70 56 65" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

export const EnemySvg: React.FC<{ enemy: EnemyType; className?: string }> = ({
  enemy,
  className = 'w-14 h-14',
}) => {
  const stroke = '#4B2E59';
  switch (enemy) {
    case 'jelly_bob':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Jelly Bob">
          <path d="M14 66 Q12 22 40 20 Q68 22 66 66 Z" fill="#6EE7B7" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="32" cy="34" rx="7" ry="4" fill="#FFFFFF" opacity="0.65" />
          <circle cx="31" cy="44" r="4" fill={stroke} />
          <circle cx="49" cy="44" r="4" fill={stroke} />
          <path d="M34 53 Q40 58 46 53" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'choco_ball':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Choco Ball">
          <circle cx="40" cy="42" r="25" fill="#8B5A3C" stroke={stroke} strokeWidth="3.5" />
          <path d="M22 30 Q40 20 58 30" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="43" r="4" fill="#FFFFFF" />
          <circle cx="32" cy="43" r="2" fill={stroke} />
          <circle cx="48" cy="43" r="4" fill="#FFFFFF" />
          <circle cx="48" cy="43" r="2" fill={stroke} />
          <path d="M35 53 Q40 57 45 53" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'angry_donut':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Angry Donut">
          <circle cx="40" cy="42" r="26" fill="#FDBA74" stroke={stroke} strokeWidth="3.5" />
          <path d="M16 38 Q40 50 64 38 A26 26 0 0 0 16 38 Z" fill="#F472B6" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="42" r="8" fill="#FFF5FA" stroke={stroke} strokeWidth="3" />
          <line x1="25" y1="30" x2="34" y2="34" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="55" y1="30" x2="46" y2="34" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="38" r="3" fill={stroke} />
          <circle cx="50" cy="38" r="3" fill={stroke} />
        </svg>
      );
    case 'sleepy_cloud':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Sleepy Cloud">
          <path d="M22 56 Q10 56 12 43 Q14 30 27 31 Q34 18 48 22 Q62 20 65 35 Q74 42 66 56 Z" fill="#E0E7FF" stroke={stroke} strokeWidth="3.5" />
          <path d="M27 42 Q32 46 37 42" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M45 42 Q50 46 55 42" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="41" cy="50" r="3" fill="#F472B6" />
        </svg>
      );
    case 'king_marshmallow':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="King Marshmallow">
          <polygon points="32,26 36,10 46,20 50,8 54,20 64,10 68,26" fill="#FACC15" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="20" y="26" width="60" height="58" rx="20" fill="#FFFFFF" stroke={stroke} strokeWidth="4" />
          <ellipse cx="32" cy="58" rx="6" ry="4" fill="#FF92B8" />
          <ellipse cx="68" cy="58" rx="6" ry="4" fill="#FF92B8" />
          <circle cx="38" cy="49" r="5" fill={stroke} />
          <circle cx="62" cy="49" r="5" fill={stroke} />
          <path d="M42 63 Q50 70 58 63" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const MagicItemSvg: React.FC<{ type: MagicItemType; className?: string }> = ({
  type,
  className = 'w-10 h-10',
}) => {
  const stroke = '#4B2E59';
  if (type === 'golden_carrot') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-label="Wortel Emas">
        <path d="M24 18 Q32 14 40 18 L32 54 Z" fill="#FBBF24" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M26 16 Q24 6 32 10 Q38 5 38 16" fill="#34D399" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'rainbow_star') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-label="Bintang Pelangi">
        <defs>
          <linearGradient id="rstar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF7EB6" />
            <stop offset="50%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>
        <polygon
          points="32,8 39,23 56,25 43,36 47,53 32,45 17,53 21,36 8,25 25,23"
          fill="url(#rstar)"
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  const colorMap: Record<string, string> = {
    green_candy: '#34D399',
    blue_candy: '#60A5FA',
    yellow_candy: '#FACC15',
    pink_candy: '#F472B6',
    purple_candy: '#C084FC',
  };
  const fill = colorMap[type] || '#F472B6';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="Permen Ajaib">
      <polygon points="8,24 20,32 8,40" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      <polygon points="56,24 44,32 56,40" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="15" fill={fill} stroke={stroke} strokeWidth="3" />
      <path d="M25 25 Q32 21 38 26" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export const CoinIconSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="16" fill="#FDE047" stroke="#92400E" strokeWidth="3" />
    <circle cx="20" cy="20" r="11" fill="#FACC15" />
    <rect x="18" y="13" width="4" height="14" rx="2" fill="#FEF08A" />
  </svg>
);

export const HeartIconSvg: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path
      d="M20 34 C12 28 5 21 5 13 C5 8 9 5 13.5 5 C16.5 5 19 6.8 20 9 C21 6.8 23.5 5 26.5 5 C31 5 35 8 35 13 C35 21 28 28 20 34 Z"
      fill={filled ? '#FF5C8D' : '#F3D7E3'}
      stroke="#6B2142"
      strokeWidth="2.8"
    />
  </svg>
);

export const StarIconSvg: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <polygon
      points="20,4 24.5,14 35.5,15.5 27.5,23 29.5,34 20,28.5 10.5,34 12.5,23 4.5,15.5 15.5,14"
      fill={filled ? '#FACC15' : '#E2E8F0'}
      stroke={filled ? '#92400E' : '#94A3B8'}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuizIllustrationSvg: React.FC<{
  kind: string;
  color?: string;
  className?: string;
}> = ({ kind, color = '#FF7EB6', className = 'w-20 h-20' }) => {
  const stroke = '#4B2E59';
  switch (kind) {
    case 'lingkaran':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="28" fill={color} stroke={stroke} strokeWidth="4" />
        </svg>
      );
    case 'persegi':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="14" y="14" width="52" height="52" rx="6" fill={color} stroke={stroke} strokeWidth="4" />
        </svg>
      );
    case 'segitiga':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="40,12 68,64 12,64" fill={color} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'bintang':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="40,10 48,29 69,31 53,45 58,66 40,55 22,66 27,45 11,31 32,29" fill={color} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'hati':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M40 66 C22 54 12 41 12 27 C12 18 19 12 27 12 C33 12 38 16 40 20 C42 16 47 12 53 12 C61 12 68 18 68 27 C68 41 58 54 40 66 Z" fill={color} stroke={stroke} strokeWidth="4" />
        </svg>
      );
    case 'segienam':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <polygon points="40,10 66,25 66,55 40,70 14,55 14,25" fill={color} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'apel':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M40 22 C24 18 14 32 18 50 C22 65 34 68 40 64 C46 68 58 65 62 50 C66 32 56 18 40 22 Z" fill="#FB7185" stroke={stroke} strokeWidth="3.5" />
          <path d="M40 22 Q42 10 50 12" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="48" cy="18" rx="9" ry="4.5" transform="rotate(-25 48 18)" fill="#4ADE80" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'pisang':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M18 54 Q38 68 62 24 Q58 18 52 24 Q38 50 18 46 Q13 48 18 54 Z" fill="#FDE047" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case 'stroberi':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M22 30 Q40 22 58 30 Q62 52 40 66 Q18 52 22 30 Z" fill="#FF5C8D" stroke={stroke} strokeWidth="3.5" />
          <path d="M24 28 L33 18 L40 26 L47 18 L56 28 Z" fill="#4ADE80" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="34" cy="42" r="2" fill="#FEF08A" />
          <circle cx="46" cy="42" r="2" fill="#FEF08A" />
          <circle cx="40" cy="52" r="2" fill="#FEF08A" />
        </svg>
      );
    case 'jeruk':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="44" r="23" fill="#FB923C" stroke={stroke} strokeWidth="3.5" />
          <ellipse cx="47" cy="18" rx="9" ry="4.5" transform="rotate(-20 47 18)" fill="#4ADE80" stroke={stroke} strokeWidth="2.5" />
          <circle cx="32" cy="36" r="3" fill="#FED7AA" />
        </svg>
      );
    case 'semangka':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M12 34 A28 28 0 0 0 68 34 Z" fill="#4ADE80" stroke={stroke} strokeWidth="3.5" />
          <path d="M18 34 A22 22 0 0 0 62 34 Z" fill="#FB7185" />
          <circle cx="32" cy="42" r="2" fill={stroke} />
          <circle cx="40" cy="46" r="2" fill={stroke} />
          <circle cx="48" cy="42" r="2" fill={stroke} />
        </svg>
      );
    case 'anggur':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="32" cy="32" r="9" fill="#A855F7" stroke={stroke} strokeWidth="2.5" />
          <circle cx="48" cy="32" r="9" fill="#A855F7" stroke={stroke} strokeWidth="2.5" />
          <circle cx="26" cy="44" r="9" fill="#C084FC" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="44" r="9" fill="#C084FC" stroke={stroke} strokeWidth="2.5" />
          <circle cx="54" cy="44" r="9" fill="#C084FC" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="57" r="9" fill="#9333EA" stroke={stroke} strokeWidth="2.5" />
          <path d="M40 22 L40 12" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'gajah':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <ellipse cx="20" cy="40" rx="12" ry="18" fill="#93C5FD" stroke={stroke} strokeWidth="3" />
          <ellipse cx="60" cy="40" rx="12" ry="18" fill="#93C5FD" stroke={stroke} strokeWidth="3" />
          <circle cx="40" cy="40" r="19" fill="#BFDBFE" stroke={stroke} strokeWidth="3.5" />
          <path d="M36 46 Q36 66 48 64" fill="none" stroke="#93C5FD" strokeWidth="8" strokeLinecap="round" />
          <circle cx="33" cy="36" r="3" fill={stroke} />
          <circle cx="47" cy="36" r="3" fill={stroke} />
        </svg>
      );
    case 'singa':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="42" r="26" fill="#F59E0B" stroke={stroke} strokeWidth="3.5" />
          <circle cx="40" cy="42" r="18" fill="#FDE68A" stroke={stroke} strokeWidth="3" />
          <circle cx="34" cy="40" r="3" fill={stroke} />
          <circle cx="46" cy="40" r="3" fill={stroke} />
          <polygon points="37,46 43,46 40,50" fill="#B45309" />
        </svg>
      );
    case 'kura':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="62" cy="46" r="9" fill="#86EFAC" stroke={stroke} strokeWidth="3" />
          <circle cx="65" cy="44" r="2" fill={stroke} />
          <path d="M16 52 Q36 20 56 52 Z" fill="#34D399" stroke={stroke} strokeWidth="3.5" />
          <circle cx="24" cy="56" r="5" fill="#86EFAC" stroke={stroke} strokeWidth="2.5" />
          <circle cx="48" cy="56" r="5" fill="#86EFAC" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'kelinci':
      return <MomoCharacterSvg costume="classic" mood="happy" className={className} />;
    case 'kucing':
      return <PetSvg petId="kitty" className={className} />;
    case 'bebek':
      return <PetSvg petId="yellow_duck" className={className} />;
    case 'panda':
      return <PetSvg petId="baby_panda" className={className} />;
    default:
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <circle cx="40" cy="40" r="24" fill={color} stroke={stroke} strokeWidth="3.5" />
        </svg>
      );
  }
};
