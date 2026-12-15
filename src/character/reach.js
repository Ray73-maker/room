// 손 뻗기: 팔(위팔·아래팔)을 굽히고 펴서 손목을 정한 자리에 가져가고, 손을 정한 방향으로 돌려요.
// 노 손잡이를 쥐는 것처럼 손이 무언가를 잡을 때 써요. 여러 사람이 함께 써요(뼈 이름만 같으면 돼요).
// 뼈는 처음(묶을 때) 돌림이 없는 상태라, 손의 처음 방향은 아래팔에서 손목으로 가는 쪽이에요.
import { Matrix4, Quaternion, Vector3 } from 'three';

const S = new Vector3(), E = new Vector3(), W = new Vector3(), T = new Vector3(), want = new Vector3();
const d = new Vector3(), p = new Vector3(), from = new Vector3(), to = new Vector3();
const qp = new Quaternion(), qpi = new Quaternion(), turn = new Quaternion(), qw = new Quaternion();
const m1 = new Matrix4(), m2 = new Matrix4(), c1 = new Vector3(), c2 = new Vector3(), c3 = new Vector3();
const c4 = new Vector3(), c5 = new Vector3(), c6 = new Vector3();

/** bone의 세상 돌림을 extra(세상 기준 돌림)만큼 더 돌려요(부모는 그대로). */
function turnWorld(bone, extra) {
  bone.parent.getWorldQuaternion(qp);
  qpi.copy(qp).invert();
  bone.quaternion.premultiply(qp).premultiply(extra).premultiply(qpi);
  bone.updateWorldMatrix(false, true);
}

/**
 * 손목(hand 뼈 자리)을 target(세상 좌표)으로 가져가요. 팔꿈치는 pole(세상 방향) 쪽으로 굽어요.
 * 닿지 않으면 그쪽으로 팔을 쭉 뻗어요. 돌림만 바꾸고 뼈 길이는 그대로예요.
 */
export function reachArm(upper, fore, hand, target, pole) {
  upper.updateWorldMatrix(true, true);
  upper.getWorldPosition(S);
  fore.getWorldPosition(E);
  hand.getWorldPosition(W);
  const a = S.distanceTo(E), b = E.distanceTo(W);
  d.subVectors(target, S);
  const dist = Math.min(Math.max(d.length(), Math.abs(a - b) + 1e-3), a + b - 1e-3);
  d.normalize();
  // 팔꿈치가 갈 자리: 어깨에서 목표 쪽으로, 굽는 쪽(pole)으로 비켜서
  const cosA = (a * a + dist * dist - b * b) / (2 * a * dist);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  p.copy(pole).addScaledVector(d, -pole.dot(d));
  if (p.lengthSq() < 1e-8) p.set(0, -1, 0).addScaledVector(d, d.y);
  p.normalize();
  want.copy(S).addScaledVector(d, a * cosA).addScaledVector(p, a * sinA);
  // 위팔: 어깨→팔꿈치를 맞춰요.
  from.subVectors(E, S).normalize();
  to.subVectors(want, S).normalize();
  turnWorld(upper, turn.setFromUnitVectors(from, to));
  // 아래팔: 팔꿈치→손목을 목표로 맞춰요.
  fore.getWorldPosition(E);
  hand.getWorldPosition(W);
  T.copy(S).addScaledVector(d, dist);
  from.subVectors(W, E).normalize();
  to.subVectors(T, E).normalize();
  turnWorld(fore, turn.setFromUnitVectors(from, to));
}

/**
 * 손을 돌려서, 손의 처음 방향 finger(손목→손가락)와 palm(손바닥이 보는 쪽)이 세상의 F, N이 되게 해요.
 * finger·palm은 손 뼈 기준(처음 상태), F·N은 세상 방향이에요. 서로 수직이 아니면 맞춰서 써요.
 */
export function orientHand(hand, finger, palm, F, N) {
  const basis = (m, f, n, a, b) => {
    a.copy(n).addScaledVector(f, -n.dot(f)).normalize();
    b.crossVectors(f, a);
    return m.makeBasis(f, a, b);
  };
  basis(m1, c1.copy(finger).normalize(), palm, c2, c3);
  basis(m2, c4.copy(F).normalize(), N, c5, c6);
  // 세상 돌림 = (세상 바탕) × (손 바탕)ᵀ
  m1.transpose();
  m2.multiply(m1);
  qw.setFromRotationMatrix(m2);
  hand.parent.getWorldQuaternion(qp);
  hand.quaternion.copy(qp.invert().multiply(qw));
  hand.updateWorldMatrix(false, true);
}
