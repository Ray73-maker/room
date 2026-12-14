// 사람 몸(src/character/)의 크기와 자세를 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import { createBody, DEFAULT_LOOK } from '../src/character/body.js';
import { applyPose } from '../src/character/poses.js';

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
