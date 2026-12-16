// 재질 모음. 물건을 만드는 쪽은 여기서 이름으로 재질을 받아 써요.
//
//   ctx.materials.get('wall')         함께 쓰는 재질(고치면 그 재질을 쓰는 모든 물건이 바뀌어요)
//   ctx.materials.clone('ledDiffuser') 그 물건만 따로 바꿔야 할 때 쓰는 사본(예: 켜지면 빛나는 전등 확산판)
//
// 사용자가 정한 것: 밝은 나무 바닥, 흰 벽, 흰 가구.
// 지금은 무늬 없는 단색 재질이에요. 색과 거칠기만 그럴듯하게 맞춰 뒀고,
// 무늬(나뭇결, 벽지 결 등)는 다음 단계에서 이 파일의 재질을 바꿔 넣어요.
// 벽·바닥·천장의 UV는 미터 단위라서 무늬를 넣을 때 repeat 값이 곧 "1 m에 몇 번"이에요.

import { DoubleSide, MeshStandardMaterial } from 'three';

/** 이름 → 재질 설정. color는 sRGB 16진수예요(three가 선형으로 바꿔 줘요). */
const DEFINITIONS = {
  // 집 뼈대
  wall: { color: 0xecebe6, roughness: 0.92, dithering: true },
  // 천장 판 윗면도 그림자 지도에 그려야, 천장과 벽이 만나는 선으로 햇빛이 새지 않아요.
  ceiling: { color: 0xf1f0ec, roughness: 0.96, dithering: true, shadowSide: DoubleSide },
  floor: { color: 0xc9aa80, roughness: 0.48, dithering: true },
  baseboard: { color: 0xdcdad4, roughness: 0.4 }, // 벽보다 한 단계 짙고 살짝 윤기 있게 해서 벽과 구분돼요
  moulding: { color: 0xeeede9, roughness: 0.6 },
  // 바깥벽·지붕·바닥판. 그림자 지도에 앞뒤 면을 모두 그려야 벽 밑동으로 빛이 새지 않아요.
  exterior: { color: 0xb9b3a8, roughness: 0.9, shadowSide: DoubleSide },

  // 문
  doorLeaf: { color: 0xf0efea, roughness: 0.5 },
  doorFrame: { color: 0xeeede8, roughness: 0.5 },
  metalHandle: { color: 0xc9c9c6, roughness: 0.38, metalness: 1 },
  chrome: { color: 0xe6e6e6, roughness: 0.08, metalness: 1 },

  // 창
  windowFrame: { color: 0xf2f2ee, roughness: 0.38 },
  // 창유리: transmission을 쓰면 장면을 한 번 더 그려야 해서, 거의 투명한 검은 판에 반사광만 얹어요.
  // 확산색이 검정이라 햇빛을 받아도 뿌옇게 뜨지 않고, 뒤쪽 풍경을 8%쯤만 어둡게 해요.
  glass: {
    color: 0x040706,
    roughness: 0.03,
    metalness: 0,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    side: DoubleSide,
    envMapIntensity: 1,
  },
  blindSlat: { color: 0xeeeeea, roughness: 0.55, side: DoubleSide },

  // 가구
  furnitureWhite: { color: 0xf0efeb, roughness: 0.5 },
  // 주방(2026-12-16): 상판, 스테인리스 개수대, 가전(냉장고·전자레인지)의 은회색, 뒷벽 타일
  counterTop: { color: 0xdedcd7, roughness: 0.32 },
  steel: { color: 0xb8bbbd, roughness: 0.28, metalness: 1 },
  appliance: { color: 0xd4d5d6, roughness: 0.34, metalness: 0.35 },
  backsplash: { color: 0xf3f2ee, roughness: 0.18 },
  // 거울 틀: 흰 벽에 묻히지 않게 조금 짙은 연회색이에요(사용자가 고름, 2026-12-13).
  mirrorFrame: { color: 0xb4b2ad, roughness: 0.45 },
  mattress: { color: 0xe9e6de, roughness: 0.95 },
  bedding: { color: 0xe1e3e6, roughness: 0.95 },
  pillow: { color: 0xf2f1ed, roughness: 0.95 },
  chairFabric: { color: 0x3b3e43, roughness: 0.96 },
  plasticDark: { color: 0x1f2023, roughness: 0.5 },
  plasticWhite: { color: 0xededea, roughness: 0.42 },

  // 조명과 전기
  lampBody: { color: 0xefefec, roughness: 0.42 },
  bookCover: { color: 0xffffff, roughness: 0.78 }, // 책 표지(책마다 색은 따로 곱해요)
  laptopBody: { color: 0xa9abaf, roughness: 0.38, metalness: 0.25 },
  laptopScreen: { color: 0x0c0d10, roughness: 0.18 },
  laptopKeys: { color: 0x2b2d31, roughness: 0.6 },
  // 전등 확산판: emissiveIntensity가 곧 휘도예요(장면 단위 1 = 1000 cd/m²). 꺼진 상태로 시작해요.
  ledDiffuser: { color: 0xf4f4f2, roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0 },
  lampFrame: { color: 0xdedcd6, roughness: 0.45 }, // 천장 등의 빛나지 않는 테
  gasket: { color: 0x55585c, roughness: 0.8 }, // 창유리 둘레의 고무 패킹
  latch: { color: 0xc9c9c5, roughness: 0.32, metalness: 0.3 }, // 창 잠금쇠
  insectScreen: { color: 0x2a2c2e, roughness: 0.9, transparent: true, opacity: 0.3, depthWrite: false, side: DoubleSide }, // 방충망
  switchPlate: { color: 0xf3f3f0, roughness: 0.38 },
  // 스위치의 위치 표시등: 등이 꺼져 있을 때만 은은하게 켜져서 어두운 방에서 스위치를 찾게 해 줘요.
  switchLed: { color: 0x3a2a1c, roughness: 0.5, emissive: 0xff9a4a, emissiveIntensity: 0 },
};

export const MATERIAL_NAMES = Object.freeze(Object.keys(DEFINITIONS));

/** 재질 모음을 만들어요. */
export function createMaterials() {
  const shared = new Map();
  const clones = new Set();

  function make(name) {
    const def = DEFINITIONS[name];
    if (!def) {
      throw new Error(`'${name}'이라는 재질은 없어요. 쓸 수 있는 이름: ${MATERIAL_NAMES.join(', ')}`);
    }
    const material = new MeshStandardMaterial(def);
    material.name = name;
    return material;
  }

  return {
    /** 함께 쓰는 재질을 돌려줘요. */
    get(name) {
      let material = shared.get(name);
      if (!material) {
        material = make(name);
        shared.set(name, material);
      }
      return material;
    },

    /** 따로 고쳐 쓸 사본을 돌려줘요. */
    clone(name) {
      const material = this.get(name).clone();
      material.name = `${name} (사본)`;
      clones.add(material);
      return material;
    },

    has(name) {
      return name in DEFINITIONS;
    },

    names() {
      return MATERIAL_NAMES;
    },

    dispose() {
      for (const m of shared.values()) m.dispose();
      for (const m of clones) m.dispose();
      shared.clear();
      clones.clear();
    },
  };
}
