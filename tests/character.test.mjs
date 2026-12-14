// 사람 몸(src/character/)의 크기와 자세를 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import { createBody, DEFAULT_LOOK } from '../src/character/body.js';
import { applyPose, gait } from '../src/character/poses.js';
import { CHARACTER } from '../src/layout.js';

function eyeY(body) {
  body.root.updateMatrixWorld(true);
  return body.bones.head.localToWorld(body.eye.clone()).y;
}
function lowestAnkle(body) {
  body.root.updateMatrixWorld(true);
  return Math.min(body.bones.footR.getWorldPosition(new Vector3()).y, body.bones.footL.getWorldPosition(new Vector3()).y);
}

test('173 cm 몸: 머리 꼭대기와 눈높이', () => {
  const body = createBody(DEFAULT_LOOK);
  body.root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(body.root, true);
  assert.ok(Math.abs(box.max.y - 1.75) < 0.04, `머리 꼭대기 ${box.max.y.toFixed(3)}`);
  assert.ok(box.min.y > -0.02 && box.min.y < 0.03, `발바닥 ${box.min.y.toFixed(3)}`);
  assert.ok(Math.abs(eyeY(body) - 1.612) < 0.01, '눈높이');
});

test('키를 바꾸면 몸 전체가 같은 비율로 바뀌어요', () => {
  const body = createBody({ ...DEFAULT_LOOK, height: 1.6 });
  assert.ok(Math.abs(eyeY(body) - 1.612 * (1.6 / 1.73)) < 0.01);
});

test('살갗 무게는 꼭짓점마다 합이 1', () => {
  const body = createBody(DEFAULT_LOOK);
  const skinned = body.meshes.find((m) => m.isSkinnedMesh);
  const w = skinned.geometry.getAttribute('skinWeight');
  for (let i = 0; i < w.count; i++) {
    const s = w.getX(i) + w.getY(i) + w.getZ(i) + w.getW(i);
    assert.ok(Math.abs(s - 1) < 1e-4, `꼭짓점 ${i}: ${s}`);
  }
});

test('수그리고 앉으면 눈이 낮아지고, 발목은 땅 위에 있어요', () => {
  const body = createBody(DEFAULT_LOOK);
  const stand = eyeY(body) - lowestAnkle(body);
  applyPose(body.bones, { stand: 0, crouch: 1, sit: 0, lie: 0 });
  const crouch = eyeY(body) - lowestAnkle(body);
  applyPose(body.bones, { stand: 0, crouch: 0, sit: 1, lie: 0 });
  const sit = eyeY(body) - lowestAnkle(body);
  assert.ok(crouch < stand - 0.4 && crouch > 0.6, `수그린 눈높이(발목 위) ${crouch.toFixed(2)}`);
  // 의자 좌판 0.47 m + 앉은 눈 0.78 m = 1.25 m, 발목은 바닥에서 0.08 m쯤
  assert.ok(Math.abs(sit - 1.17) < 0.1, `앉은 눈높이(발목 위) ${sit.toFixed(2)}`);
});

test('내 몸(회색 마네킹): 키 173 cm, 눈높이, 살갗 무게', () => {
  const body = createBody(CHARACTER.self);
  body.root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(body.root, true);
  assert.ok(Math.abs(box.max.y - 1.73) < 0.02, `머리 꼭대기 ${box.max.y.toFixed(3)}`);
  assert.ok(box.min.y > -0.01 && box.min.y < 0.02, `발바닥 ${box.min.y.toFixed(3)}`);
  assert.ok(Math.abs(eyeY(body) - 1.612) < 0.01, '눈높이');
  const w = body.meshes[0].geometry.getAttribute('skinWeight');
  for (let i = 0; i < w.count; i++) {
    const s = w.getX(i) + w.getY(i) + w.getZ(i) + w.getW(i);
    assert.ok(Math.abs(s - 1) < 1e-4, `꼭짓점 ${i}: ${s}`);
  }
  // 팔을 벌린 자세로 묶은 뒤 원래대로 돌려놓았어요.
  assert.ok(Math.abs(body.bones.upperArmR.rotation.z) < 1e-9 && Math.abs(body.bones.upperArmL.rotation.z) < 1e-9);
});

test('걸음새: 뒤꿈치로 닿고, 디딘 동안 발바닥이 평평하고, 발끝으로 밀고, 무릎을 굽혀 앞으로 가져와요', () => {
  const at = (pct) => gait((pct / 100) * Math.PI * 2);
  assert.ok(at(0).foot > 12 && at(0).hip > 15, '뒤꿈치 닿기: 발끝이 들리고 다리가 앞');
  for (const pct of [20, 30, 40]) assert.ok(Math.abs(at(pct).foot) < 4, `디딘 동안 발바닥 ${pct}%`);
  assert.ok(at(58).foot < -20, '발끝으로 밀기');
  assert.ok(at(72).knee > 50, '앞으로 가져올 때 무릎이 크게 굽어요');
  assert.ok(at(50).hip < -8, '뒤로 민 다리');
  const run = gait(4.2, 1);
  assert.ok(run.knee > 90, '달리면 무릎이 더 굽어요');
});

test('걸음을 여러 번 적용해도 엉덩이 흔들림이 쌓이지 않아요(몸이 기울거나 눕지 않아요)', () => {
  const body = createBody(DEFAULT_LOOK);
  const w = { stand: 1, crouch: 0, sit: 0, lie: 0 };
  for (let i = 0; i < 600; i++) applyPose(body.bones, w, { pitch: 0, walk: { phase: i * 0.08, amount: 1, run: 0 } });
  const h = body.bones.hips.rotation;
  for (const v of [h.x, h.y, h.z]) assert.ok(Math.abs(v) < 0.1, `엉덩이 회전 ${v}`);
  applyPose(body.bones, w, { pitch: 0 });
  for (const v of [h.x, h.y, h.z]) assert.equal(v, 0);
});
