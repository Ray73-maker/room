// three의 셰이더에서 고쳐 쓰는 곳이에요. 재질이 만들어지기 전에 한 번 불러요.
import { ShaderChunk } from 'three';

/**
 * 요철 무늬(bump map)로 겉면 방향을 기울이는 계산이 화소 하나에서 0으로 나누기가 되면
 * 숫자가 아닌 값(NaN)이 나와요. 그 화소 하나가 반사광 측정점 전체를 망쳐서, 벽과 천장에
 * 네모난 얼룩이 생겼어요(작은 그림으로 방을 둘러볼 때 특히 잘 생겨요).
 * 계산이 깨지면 기울이지 않은 원래 방향을 쓰게 해요.
 */
export function applyShaderFixes() {
  const from = 'return normalize( abs( fDet ) * surf_norm - vGrad );';
  const to = [
    'vec3 bumped = abs( fDet ) * surf_norm - vGrad;',
    '\t\tfloat bumpedLengthSq = dot( bumped, bumped );',
    '\t\treturn ( bumpedLengthSq > 1e-12 && bumpedLengthSq < 1e12 ) ? bumped * inversesqrt( bumpedLengthSq ) : surf_norm;',
  ].join('\n');
  const chunk = ShaderChunk.bumpmap_pars_fragment;
  if (chunk.includes(to)) return;
  if (!chunk.includes(from)) throw new Error('three의 bumpmap_pars_fragment 모양이 바뀌어서 고칠 자리를 찾지 못했어요.');
  ShaderChunk.bumpmap_pars_fragment = chunk.replace(from, to);
}
